/* Ward Patients — the engine: your patient lists (Ward Patients, plus any you
   add), and for each one its patients, rounds, and changes waiting to be
   saved to its ward logsheet (through the sync script, which runs as you in
   your Google account).

   A list's name, headings and columns sync between your devices (store.js);
   they never hold patients. Each device links each list to its logsheet
   itself and keeps that link, the patients, unsaved changes and the rounds
   history to itself.

   Everything you do is saved on this device first, so nothing is lost when
   you're offline or the app closes. Changes wait in a queue and go to the
   logsheet with the next request. Each one carries what the cell held when
   the app loaded it: if someone has changed it since, the script reports a
   conflict and you choose which version to keep. Failed requests are retried
   automatically while the app is open. Adding a column and moving rows go
   straight to the logsheet instead (they need a connection).

   Screens listen with on('ward', …) and read wardList(id).view(). */
import { emit, on } from '../../core/events.js';
import { nowISO } from '../../core/dates.js';
import { uid } from '../../core/ids.js';
import { SyncError, callSyncScript, syncScriptVersion, syncSnapshot } from '../../services/sync.js';
import {
  DEFAULT_LIST_ID, DEFAULT_LIST_NAME, FIXED_HEADINGS, LOAD_PROBLEMS, MAX_TEXT, cleanLocation, cleanName, cleanText, defaultColumns,
  fromSheetTime, hnKey, manilaDateKey, msUntilManilaMidnight, parseSheetLink, previousDateKey, priorityOf,
  CENSUS_SCRIPT_VERSION, CHECK_SCRIPT_VERSION, LAYOUT_SCRIPT_VERSION, NAME_SCRIPT_VERSION, cleanPatientName, isDefaultLayout, layoutOf, locationsOf, scriptForColumn, sheetTimeDay, sortPatients, toSheetTime,
} from './model.js';
import * as store from './store.js';

const SEND_DELAY_MS = 700;               // quick taps go out together
const RETRY_MS = [15, 30, 60, 120, 300].map((s) => s * 1000);
const SESSION_MAX_MS = 12 * 3600e3;      // an unfinished rounds session older than this was forgotten
const RETRYABLE = new Set(['network', 'timeout', 'busy', 'server', 'bad-response']);
// Errors that can come from a change Google can't save (an error page, a timeout)
// Errors that may come from one change Google can't handle. Not 'timeout': a big sheet can simply be slow
// (and often finishes the write anyway), so a slow answer is tried again later, never set aside.
const STUCK_CODES = new Set(['bad-response', 'server']);
// How long to wait for Google when sending changes (Apps Script itself may run for up to 6 minutes)
const WRITE_TIMEOUT_MS = 180_000;
const SLOW = /took too long/i; // a change set aside by an older version only because Google was slow
const SEEN_DAYS = 4; // days of what each box said, kept for reports (today and the three before)
// The first list is the same on every device (a fixed, old date, so a renamed copy always wins)
const SEEDED_AT = '2020-01-01T00:00:00.000Z';
export const CENSUS_ID = 'census';

/** The referral census's columns at first (B Status, E Location, M Diagnosis, K Last rounds, L Next rounds); you can change them. */
export const CENSUS_ROLES = [
  { role: 'status', label: 'Status', col: 'B' },
  { role: 'location', label: 'Location', col: 'E' },
  { role: 'diagnosis', label: 'Diagnosis', col: 'M' },
  { role: 'last', label: 'Last rounds', col: 'K' },
  { role: 'next', label: 'Next rounds', col: 'L' },
  { role: 'waiting', label: 'Waiting for', col: '' },
  { role: 'notes', label: 'Notes', col: '' },
];
export const DUTY_ID = 'duty';
/** The History & admitting PE box on a patient's page saves in these logsheet columns. */
export const HISTORY_COLS = Object.freeze({ history: 'P', pe: 'Q' });

/** Duty Patients' sheet columns at first (A Name, B Age/Gender, C Hospital No., D Arrival, E Labs); you can change them. */
export const DUTY_ROLES = [
  { role: 'age', label: 'Age / Gender', col: 'B' },
  { role: 'sex', label: 'Gender', col: '' },
  { role: 'arrival', label: 'Date and time of arrival', col: 'D' },
  { role: 'labs', label: 'Laboratory results', col: 'E' },
];
export const DUTY_LAYOUT = Object.freeze({ name: 'A', hn: 'C', rounds: '' });
export const censusColumns = (roles) => roles.filter((r) => r.col).map((r) => ({
  id: r.role, col: r.col, label: r.label, role: r.role, ...(r.role === 'location' ? { location: true } : {}),
}));

const lists = new Map();  // list id → WardList, for every list not deleted
let order = [];           // those ids in the order you chose
const days = new Map();   // Manila date → rounds record of every list (today and yesterday, plus any touched)
let today = manilaDateKey();
let midnightTimer = null;

export class WardError extends Error {
  /** code: a LOAD_PROBLEMS key, a sync error code ('network', 'bad-token'…) or 'offline'. */
  constructor(code, { message, data = null, detail = '' } = {}) {
    super(message ?? LOAD_PROBLEMS[code] ?? 'Something went wrong. Please try again.');
    this.code = code;
    this.data = data;
    this.detail = detail; // Google's own words, when the sync script reported a problem
  }
}

function toWardError(err) {
  if (err instanceof WardError) return err;
  if (err instanceof SyncError) {
    if (err.reason === 'bad-action') return new WardError('script-outdated');
    if (LOAD_PROBLEMS[err.reason]) return new WardError(err.reason, { data: err.data });
    return new WardError(err.code, { message: err.message, detail: typeof err.detail === 'string' ? err.detail.slice(0, 300) : '' });
  }
  return new WardError('server', { detail: String(err?.message ?? '').slice(0, 300) });
}

const publish = (list = null) => emit('ward', { list });

/* ---------- Rounds records (one per Manila date, shared by the lists) ---------- */

const emptyDay = (date) => ({ date, lists: {}, updatedAt: null });
const NO_ROUNDS = Object.freeze({ sessions: Object.freeze([]), patients: Object.freeze({}) });

async function dayRecord(date) {
  if (!days.has(date)) days.set(date, (await store.loadDay(date)) ?? emptyDay(date));
  return days.get(date);
}

/** A patient's time this session (ms). It runs only while their page is open: `spent` holds the time
    before, `openAt` when their page was opened. Patients timed before 0.8.0.6 count from the first open. */
function timeSpent(session, key, now = Date.now()) {
  const start = session?.starts?.[key];
  if (!start) return null;
  const spent = session.spent?.[key];
  if (spent == null) return Math.max(0, now - Date.parse(start));
  const at = session.openAt?.[key];
  return spent + (at ? Math.max(0, now - Date.parse(at)) : 0);
}

async function saveDayRecord(day) {
  day.updatedAt = nowISO();
  await store.saveDay(day);
}

/** One list's part of a day, to change (made if missing). */
const partOf = (day, list) => (day.lists[list] ??= { sessions: [], patients: {} });
/** One list's part of a day, to read. */
const peekPart = (date, list) => days.get(date)?.lists[list] ?? NO_ROUNDS;

/* ---------- One list ---------- */

const queueKey = (list, key, kind) => `${list}|${key}|${kind}`;
const sameCell = (c, a, b) => (c === 'E' ? Boolean(a) === Boolean(b) : String(a ?? '') === String(b ?? ''));

class WardList {
  constructor(def) {
    this.id = def.id;
    this.def = def;
    this.link = null;       // this device's logsheet for it (see store.js)
    this.cache = null;      // the last list loaded
    this.queue = new Map(); // queue key → change waiting to be saved
    this.edits = {};        // "<HN key>|<column>" → { <day>: { before, after } }: what you changed in it (the last three days)
    this.seen = {};         // <day> → { cols, rows: { "<HN key>": { <column>: text } } }: what each box said the last time the list loaded that day (the last four days, for reports)
    this.phase = 'idle';    // 'idle' | 'loading'
    this.error = null;      // WardError from the last request, or null
    this.running = null;
    this.again = false;
    this.op = null;         // adding a column or moving rows: goes with the next request
    this.sendTimer = null;
    this.retryTimer = null;
    this.retryStep = 0;
    this.gone = false;
  }

  async load(items) {
    const [link, cache, edits, seen] = await Promise.all([store.loadLink(this.id), store.loadCache(this.id), store.loadEdits(this.id), store.loadSeen(this.id)]);
    this.link = link;
    this.edits = upgradeEdits(edits);
    this.seen = seen && typeof seen === 'object' ? seen : {};
    this.cache = link && cache?.spreadsheetId === link.spreadsheetId ? upgradeCache(cache) : null;
    items.forEach((item) => this.queue.set(item.key, item));
    // The list kept from the last time it loaded is what that day ended with (from before reports, too)
    const fetched = Date.parse(this.cache?.fetchedAt ?? '');
    if (Number.isFinite(fetched) && !this.seen[manilaDateKey(fetched)]) await this.noteSeen(manilaDateKey(fetched));
  }

  dispose() {
    this.gone = true;
    clearTimeout(this.sendTimer);
    clearTimeout(this.retryTimer);
  }

  get name() { return this.def.name; }

  /** Where the name, hospital number and rounds are in the logsheet (letters). */
  layout() {
    return layoutOf(this.def);
  }

  /** What to send the sync script about the layout: nothing for the usual one (older scripts don't know it). */
  layoutField() {
    const L = this.layout();
    return isDefaultLayout(L) ? {} : { layout: L };
  }

  /** Rounded, Name and Hospital No. hidden in the app: { rounded, name, hn }. One of Name and Hospital No. always shows. */
  hidden() {
    const h = this.def.hidden ?? {};
    return { rounded: Boolean(h.rounded) || this.ownPage, name: Boolean(h.name) && !h.hn, hn: Boolean(h.hn) };
  }

  /** The referral census (Referrals): no rounds columns, days in its Last / Next rounds columns. */
  get isCensus() { return this.def.kind === 'referrals'; }

  /** Duty Patients: read from its sheet only (no rounds, nothing written back). */
  get isDuty() { return this.def.kind === 'duty'; }

  /** A sheet with its own page (Referrals, Duty Patients), not one of the patient lists. */
  get ownPage() { return this.isCensus || this.isDuty; }

  /** The values a column takes: its dropdown (sync script 10), else the ones already in it. */
  choicesFor(col) {
    const own = this.cache?.choices?.[col];
    if (Array.isArray(own) && own.length) return { values: own, dropdown: true };
    const seen = [...new Set((this.cache?.rows ?? []).map((r) => String(r.cells?.[col] ?? '').trim()).filter(Boolean))];
    return { values: seen, dropdown: false };
  }

  /** A value in the spelling the column already uses ("Inactive" → "INACTIVE" when that's what it holds). */
  choiceSpelling(col, value) {
    if (typeof value !== 'string' || !value.trim()) return value;
    // Only a dropdown column, or Referrals' Status — never free text like a diagnosis
    const status = (this.def.columns ?? []).some((c) => c.role === 'status' && c.col === col);
    if (!this.cache?.choices?.[col] && !status) return value;
    const want = value.trim().toLowerCase();
    return this.choicesFor(col).values.find((v) => v.toLowerCase() === want) ?? value;
  }

  /** Tick-box columns (type 'check'): read and written as real checkboxes (sync script 11). */
  checkCols() {
    return (this.def.columns ?? []).filter((c) => c.type === 'check').map((c) => c.col);
  }

  /** Columns holding days (Last rounds, Next rounds): sent as dates. */
  dateCols() {
    return (this.def.columns ?? []).filter((c) => c.role === 'last' || c.role === 'next').map((c) => c.col);
  }

  /** Headings of Rounded, Name and Hospital No. (yours, or the usual ones). */
  headings() {
    const own = this.def.headings ?? {};
    return Object.fromEntries(Object.entries(FIXED_HEADINGS).map(([k, v]) => [k, cleanName(own[k]) || v]));
  }

  /**
   * The list's own columns, with whether the last load could read them —
   * readable — and, when not, whether that's only because it was added since
   * (loading: it comes with the next refresh) or the sync script is too old.
   */
  columns() {
    const read = this.cache?.cols ?? null;
    const v7 = Boolean(this.cache?.headings);
    return (this.def.columns ?? []).map((c) => {
      const readable = read ? read.includes(c.col) : c.col === 'C' || c.col === 'D';
      return { ...c, readable, loading: !readable && v7 };
    });
  }

  /** Where the History & admitting PE box saves: { history: 'P', pe: 'Q' } (patient lists only). */
  historyCols() {
    if (this.ownPage) return null;
    return { ...HISTORY_COLS, ...this.def.historyCols };
  }

  /** Letters to ask the logsheet for. */
  textCols() {
    return [...new Set([...(this.def.columns ?? []).map((c) => c.col), ...Object.values(this.historyCols() ?? {})])];
  }

  rowByKey(key) {
    return key ? this.cache?.rows.find((r) => r.key === key) ?? null : null;
  }

  /** Changes to send: not those waiting for your choice, nor ones Google kept failing on (you retry or discard those). */
  outgoing() {
    return [...this.queue.values()].filter((item) => item.state !== 'conflict' && item.problem !== 'stuck' && item.problem !== 'not-a-choice');
  }

  roundsToSheet() {
    return Boolean(this.link) && !this.link.roundsHere;
  }

  /** The rounds session in progress: { date, session } or null. */
  activeSession(now = Date.now()) {
    const key = manilaDateKey(now);
    for (const date of [key, previousDateKey(key)]) {
      const session = peekPart(date, this.id).sessions.findLast((s) => !s.end);
      if (session && now - Date.parse(session.start) < SESSION_MAX_MS) return { date, session };
    }
    return null;
  }

  /* ---------- What the screens draw ---------- */

  view(now = Date.now()) {
    const date = manilaDateKey(now);
    const part = peekPart(date, this.id);
    const active = this.activeSession(now);
    const timing = active?.session ?? part.sessions.at(-1) ?? null; // the session whose opened cards count
    const columns = this.columns();
    const priorityCol = columns.find((c) => c.priority)?.col ?? null;
    const locationCol = columns.find((c) => c.location && c.readable)?.col ?? null;
    const rows = this.cache?.rows ?? [];
    const hxCols = this.historyCols();
    const nameCol = this.layout().name;
    const counts = new Map();
    rows.forEach((r) => { if (r.key) counts.set(r.key, (counts.get(r.key) ?? 0) + 1); });

    const patients = rows.map((r) => {
      const cells = {};
      const items = {};
      const marks = {};
      const edited = {};
      for (const c of columns) {
        if (r.key && this.edits[`${r.key}|${c.col}`]) edited[c.col] = this.edits[`${r.key}|${c.col}`];
        const item = r.key ? this.queue.get(queueKey(this.id, r.key, c.col)) ?? null : null;
        items[c.col] = item;
        cells[c.col] = item ? item.set[c.col] : r.cells?.[c.col] ?? '';
        const runs = item ? null : r.marks?.[c.col];
        if (runs && runs.map((x) => x[0]).join('') === cells[c.col]) marks[c.col] = runs;
      }
      // The History & admitting PE box: its two columns, with your unsaved typing
      const hx = Object.fromEntries(Object.entries(hxCols ?? {}).map(([part, col]) => {
        const item = r.key ? this.queue.get(queueKey(this.id, r.key, col)) ?? null : null;
        return [part, { col, text: item ? item.set[col] : r.cells?.[col] ?? '', item }];
      }));
      const roundsItem = r.key ? this.queue.get(queueKey(this.id, r.key, 'rounds')) ?? null : null;
      const nameItem = r.key && nameCol ? this.queue.get(queueKey(this.id, r.key, nameCol)) ?? null : null; // a new name waiting to be saved
      const entry = r.key ? part.patients[r.key] : null;
      const rounded = Boolean(entry?.rounded);
      const opened = !rounded && r.key ? timing?.starts?.[r.key] ?? null : null;
      const timeMs = opened ? timeSpent(timing, r.key, now) : null;
      const running = Boolean(opened) && (timing.spent?.[r.key] == null || Boolean(timing.openAt?.[r.key]));
      const lastDay = sheetTimeDay(r.end);
      return {
        id: r.key || `row-${r.row}`,
        key: r.key,
        row: r.row,
        name: nameItem ? nameItem.set[nameCol] : r.name, // your new name until the logsheet has it
        nameItem,
        hn: r.hn,
        cells,     // column letter → text (your unsaved edit if there is one)
        items,     // column letter → change waiting to be saved, or null
        marks,     // column letter → [[text, 1 | 0], …]: its bold or red parts in the logsheet (sync script 14)
        hx,        // { history, pe } → { col, text, item }: the History & admitting PE box
        edited,    // column letter → { <day>: { before, after } | null }: what you changed in it here (the last three days)
        roundsItem,
        duplicate: counts.get(r.key) > 1,
        tickable: Boolean(r.key) && counts.get(r.key) === 1,
        priority: priorityCol ? priorityOf(cells[priorityCol]) : null, // { level, tag } or null
        location: locationCol ? cleanLocation(cells[locationCol]) : '',
        rounded,
        start: entry?.start ?? opened,
        end: rounded ? entry.end ?? null : null,
        durationMs: rounded ? entry.durationMs ?? null : null,
        opened,
        timeMs,    // time on their page this session (pauses while it's closed)
        running,   // their page is open, so the timer is going
        lastRounded: !rounded && lastDay && lastDay < date ? fromSheetTime(r.end) : null,
      };
    });

    const keys = new Set(rows.map((r) => r.key).filter(Boolean));
    const queued = [...this.queue.values()];
    const tickable = patients.filter((p) => p.tickable);
    return {
      id: this.id,
      name: this.def.name,
      headings: this.headings(),
      hidden: this.hidden(),
      layout: this.layout(),
      columns,
      locationCol,
      locations: locationsOf(patients),
      // The History & admitting PE box's columns, and whether the last load read them (only then can it be typed in)
      historyCols: hxCols,
      historyReady: Boolean(hxCols) && Object.values(hxCols).every((c) => (this.cache?.cols ?? []).includes(c)),
      // 'location' groups the list by where patients are (once a column is marked location)
      board: this.def.board ?? null, // how the patient dashboard is laid out (board.js)
      arrange: this.def.arrange === 'location' && columns.some((c) => c.location) ? 'location' : 'rounds',
      date,
      link: this.link,
      cache: this.cache,
      phase: this.phase,
      error: this.error,
      editLogProblem: this.editLogProblem ?? null,
      online: navigator.onLine,
      patients: sortPatients(patients),
      total: tickable.length,
      roundedCount: tickable.filter((p) => p.rounded).length,
      noNumber: patients.filter((p) => !p.key).length,
      duplicates: [...new Set(patients.filter((p) => p.duplicate).map((p) => p.hn))],
      sessions: part.sessions,
      active,
      unsaved: queued.length,
      conflicts: queued.filter((i) => i.state === 'conflict'),
      blocked: queued.filter((i) => i.state === 'blocked'),
      orphans: queued.filter((i) => !keys.has(i.patient)),
      headersTaken: this.cache?.headers?.state === 'taken' && this.roundsToSheet(),
    };
  }

  /** A short summary for the Neurology tab and the dashboard card. */
  summary() {
    const base = { id: this.id, name: this.def.name, linked: Boolean(this.link) };
    if (!this.link) return base;
    const v = this.view();
    return { ...base, total: v.total, rounded: v.roundedCount, loaded: Boolean(this.cache), active: Boolean(v.active), unsaved: v.unsaved, noRounds: v.hidden.rounded };
  }

  /* ---------- Talking to the logsheet ---------- */

  scheduleRetry() {
    clearTimeout(this.retryTimer);
    const delay = RETRY_MS[Math.min(this.retryStep, RETRY_MS.length - 1)];
    this.retryStep += 1;
    this.retryTimer = setTimeout(() => this.refresh(), delay);
  }

  /** Send changes (and fetch the list) shortly, so several quick taps go in one request. */
  sendSoon(delay = SEND_DELAY_MS) {
    if (!this.link || this.gone) return;
    clearTimeout(this.sendTimer);
    this.sendTimer = setTimeout(() => {
      this.sendTimer = null;
      this.refresh();
    }, delay);
  }

  /** Save waiting changes, then load the list. Resolves true when the logsheet answered. */
  refresh() {
    if (!this.link || this.gone) return Promise.resolve(false);
    clearTimeout(this.sendTimer);
    this.sendTimer = null;
    if (this.running) {
      this.again = true;
      return this.running;
    }
    this.running = this.request().finally(() => {
      this.running = null;
      if (this.again) {
        this.again = false;
        this.sendSoon(300);
      }
    });
    return this.running;
  }

  /** Like refresh, but waits for a request already on its way first (so a change just made is included). */
  async flush() {
    if (this.running) await this.running.catch(() => {});
    return this.refresh();
  }

  async request(skipWrites = false) {
    const link = this.link;
    const date = manilaDateKey();
    const op = this.op; // adding a column or moving rows rides on this request (never retried later)
    this.op = null;
    const stop = (error) => {
      this.error = error;
      if (op) op.result = { status: error.code };
      publish(this.id);
      return false;
    };
    if (!navigator.onLine) return stop(new WardError('offline', { message: 'You’re offline.' }));
    if (!syncSnapshot().connected) return stop(new WardError('not-connected'));
    const version = syncScriptVersion() ?? 0;
    const layout = this.layout();
    if (!isDefaultLayout(layout) && version < (layout.rounds ? LAYOUT_SCRIPT_VERSION : CENSUS_SCRIPT_VERSION)) return stop(new WardError('script-outdated')); // it would read the wrong columns
    // Changes set aside by an older version only because Google was slow: send them again
    for (const item of this.queue.values()) {
      if (item.state !== 'blocked' || item.problem !== 'stuck' || !SLOW.test(item.detail ?? '')) continue;
      Object.assign(item, { state: 'pending', problem: null, detail: null, failures: 0, rev: item.rev + 1 });
      await store.saveQueueItem(item);
    }
    // What you enter in the app wins (Referrals and patient lists alike) — a change waiting for your choice is simply saved
    for (const item of this.queue.values()) {
      const spelled = this.choiceSpelling(item.kind, item.set?.[item.kind]);
      if (item.state !== 'conflict' && spelled === item.set?.[item.kind]) continue;
      if (spelled !== item.set?.[item.kind]) item.set = { ...item.set, [item.kind]: spelled }; // "Inactive" → "INACTIVE"
      Object.assign(item, { state: item.state === 'conflict' ? 'pending' : item.state, current: null, rev: item.rev + 1 });
      await store.saveQueueItem(item);
    }
    const waiting = this.outgoing();
    const checks = this.checkCols();
    const held = waiting.filter((i) => i.kind !== 'rounds' && version < (i.kind === layout.name ? NAME_SCRIPT_VERSION : checks.includes(i.kind) ? CHECK_SCRIPT_VERSION : scriptForColumn(i.kind, layout)));
    for (const item of held) {
      if (item.problem === 'needs-update') continue;
      Object.assign(item, { state: 'blocked', problem: 'needs-update' });
      await store.saveQueueItem(item);
    }
    const sent = skipWrites ? [] : waiting.filter((i) => !held.includes(i));
    const toSheet = !link.roundsHere && !this.hidden().rounded; // rounds hidden: never add the rounds headings
    const reset = toSheet && (this.cache?.resetDay !== date || sent.some((i) => i.kind === 'rounds' && i.day < date));
    const cols = this.textCols();
    this.phase = 'loading';
    publish(this.id);
    let res;
    try {
      res = await callSyncScript('wardSync', {
        spreadsheetId: link.spreadsheetId,
        tab: link.tab,
        ...this.layoutField(),
        writes: sent.map((i) => ({
          // The app always wins: with nothing expected, your change replaces whatever the cell holds.
          // Except a rounds tick from an earlier day: if the sheet changed since (the daily reset), it's quietly skipped
          ...(i.kind === 'rounds' && !this.isCensus && i.day < date ? { expect: i.expect, quiet: true } : { expect: {} }),
          id: `${i.key}#${i.rev}`, hn: i.hn, set: i.set,
          // Columns other than C and D need sync script 7, which reads them as plain text (always, with your own layout or a tick-box column)
          // For the EDITS tab: the box's name in the app, and when you edited it
          ...(i.kind === 'rounds' ? {} : { label: i.label, at: i.updatedAt }),
          ...(i.kind === 'rounds' || ((i.kind === 'C' || i.kind === 'D') && isDefaultLayout(layout) && !checks.length) ? {} : { text: true }),
        })),
        ...(this.ownPage ? {} : { editLog: true }), // patient lists only: what you edited goes in the logsheet's EDITS tab (sync script 24)
        claim: toSheet,
        resetBefore: reset ? date : undefined,
        cols,
        ...(this.dateCols().length ? { dates: this.dateCols() } : {}),
        ...(checks.length ? { checks } : {}),
        ...(op?.addColumn ? { addColumn: op.addColumn } : {}),
        ...(op?.move ? { move: op.move } : {}),
      }, sent.length || op ? { timeoutMs: WRITE_TIMEOUT_MS } : {});
    } catch (err) {
      this.phase = 'idle';
      if (this.link !== link || this.gone) {
        if (op) op.result = { status: 'invalid' };
        return false;
      }
      this.error = toWardError(err);
      if (op) op.result = { status: this.error.code };
      // Failed while sending changes? One of them may be what Google can't handle: load the list
      // without them, and after two failures set the change aside for you to retry or discard
      if (sent.length && !op && STUCK_CODES.has(this.error.code)) {
        for (const item of sent) {
          const now = this.queue.get(item.key);
          if (!now || now.rev !== item.rev) continue;
          now.failures = (now.failures ?? 0) + 1;
          if (now.failures >= 2) Object.assign(now, { state: 'blocked', problem: 'stuck', detail: this.error.detail || this.error.message });
          await store.saveQueueItem(now);
        }
        publish(this.id);
        return this.request(true);
      }
      if (RETRYABLE.has(this.error.code) && this.outgoing().length) this.scheduleRetry();
      publish(this.id);
      return false;
    }
    this.phase = 'idle';
    if (this.link !== link || this.gone) { // the logsheet was changed or removed meanwhile
      if (op) op.result = { status: 'invalid' };
      return false;
    }
    const added = res.added?.status === 'ok' && res.added.column ? res.added.column : null;
    if (res.editLog) this.editLogProblem = res.editLog.status === 'ok' ? null : res.editLog;
    await this.applyResponse(res, sent, date, reset, added ? [...cols, added] : cols);
    // An older script ignores what it doesn't know
    if (op) op.result = (op.addColumn ? res.added : res.moved) ?? { status: 'needs-update' };
    this.error = null;
    this.retryStep = 0;
    clearTimeout(this.retryTimer);
    if (skipWrites && this.outgoing().length) this.scheduleRetry(); // the list loaded; try the changes again later
    publish(this.id);
    return true;
  }

  /** Try a change Google kept failing on again. */
  async retryChange(key) {
    const item = this.queue.get(key);
    if (!item) return;
    Object.assign(item, { state: 'pending', problem: null, detail: null, failures: 0, rev: item.rev + 1, updatedAt: nowISO() });
    await store.saveQueueItem(item);
    publish(this.id);
    await this.flush();
  }

  async applyResponse(res, sent, date, didReset, cols) {
    const link = this.link;
    // A referral census that suddenly comes back empty is usually still calculating (formulas,
    // IMPORTRANGE): keep the last list on screen and say so, rather than showing nobody
    const emptySince = Date.parse(this.cache?.emptyAt ?? '');
    this.emptyAnswer = this.isCensus && !(res.rows ?? []).length && (this.cache?.rows?.length ?? 0) > 0 && this.cache.spreadsheetId === link.spreadsheetId
      && !(Date.now() - emptySince > 15 * 60e3); // still empty after 15 minutes: it really is empty
    if (this.emptyAnswer) {
      this.cache = { ...this.cache, emptyAt: this.cache.emptyAt ?? nowISO() };
      return;
    }
    const v7 = Array.isArray(res.headings); // sync script 7 or later: reads the list's own columns
    const rows = (res.rows ?? []).map((r) => ({
      row: r.row,
      name: String(r.name ?? ''),
      hn: String(r.hn ?? ''),
      key: hnKey(r.hn),
      cells: v7 && r.cells && typeof r.cells === 'object'
        ? Object.fromEntries(Object.entries(r.cells).map(([c, text]) => [c, String(text ?? '')]))
        : { C: String(r.labs ?? ''), D: String(r.recs ?? '') },
      ...(v7 && r.marks && typeof r.marks === 'object' ? { marks: cleanMarks(r.marks) } : {}),
      ...(typeof r.rounded === 'boolean' ? { rounded: r.rounded, start: String(r.start ?? ''), end: String(r.end ?? '') } : {}),
    }));
    this.cache = {
      spreadsheetId: link.spreadsheetId,
      tab: res.tab ?? link.tab,
      title: res.title ?? link.title,
      fetchedAt: nowISO(),
      headers: res.headers ?? null,
      canEdit: res.canEdit ?? null,
      truncated: Boolean(res.truncated),
      resetDay: didReset ? date : this.cache?.resetDay ?? null,
      cols: v7 ? (res.rows?.[0]?.cells ? Object.keys(res.rows[0].cells) : cols) : ['C', 'D'],
      choices: res.choices && typeof res.choices === 'object' ? res.choices : this.cache?.choices ?? null, // dropdown values per column (sync script 10)
      headings: v7 ? res.headings.map((h) => String(h ?? '')) : null,
      lastColumn: v7 ? Number(res.lastColumn) || 0 : null,
      rows,
    };
    await store.saveCache(this.id, this.cache);
    if ((res.tab && res.tab !== link.tab) || (res.title && res.title !== link.title)) {
      this.link = { ...link, tab: res.tab ?? link.tab, title: res.title ?? link.title };
      await store.saveLink(this.id, this.link);
    }

    for (const item of sent) {
      const result = res.results?.[`${item.key}#${item.rev}`];
      const now = this.queue.get(item.key);
      if (!result || !now) continue;
      const unchanged = now.rev === item.rev;
      if (result.status === 'ok' || result.status === 'same' || result.status === 'skipped') {
        if (unchanged) await this.removeItem(item.key);
        else {
          // Changed again while this was on its way: the logsheet now holds what was sent
          now.expect = Object.fromEntries(Object.keys(now.expect).map((c) => [c, c in item.set ? item.set[c] : now.expect[c]]));
          await store.saveQueueItem(now);
        }
      } else if (unchanged && item.kind === 'rounds' && item.day < date && result.status !== 'conflict') {
        await this.removeItem(item.key); // a tick from an earlier day that can't be saved now: it's in the history
      } else if (unchanged) {
        now.state = result.status === 'conflict' ? 'conflict' : 'blocked';
        now.problem = result.status === 'conflict' ? null : result.status;
        now.current = result.current ?? null;
        now.choices = Array.isArray(result.choices) ? result.choices.map(String).slice(0, 60) : null;
        await store.saveQueueItem(now);
      }
    }

    if (res.headers?.state === 'ours' && !this.link.roundsHere) {
      await this.recordLogsheetRounds(rows, date);
      await this.recordResetTicks(res.reset ?? [], date);
    }
    await this.noteSeen();
  }

  /**
   * Keep today's rounds record in step with the logsheet: patients ticked (or
   * unticked) on another device or by someone else. Your own changes that
   * aren't saved yet win until they are.
   */
  async recordLogsheetRounds(rows, date) {
    const day = await dayRecord(date);
    const part = partOf(day, this.id);
    let changed = false;
    for (const r of rows) {
      if (!r.key || !('rounded' in r) || this.queue.has(queueKey(this.id, r.key, 'rounds'))) continue;
      const when = sheetTimeDay(r.end) || sheetTimeDay(r.start);
      const roundedToday = r.rounded && (!when || when === date);
      const entry = part.patients[r.key];
      if (roundedToday) {
        const end = fromSheetTime(r.end);
        if (entry?.rounded && (!end || toSheetTime(entry.end) === r.end)) continue;
        const start = fromSheetTime(r.start) ?? entry?.start ?? null;
        part.patients[r.key] = {
          hn: r.hn, rounded: true, start, end, durationMs: start && end ? Date.parse(end) - Date.parse(start) : null, source: 'logsheet',
        };
        changed = true;
      } else if (entry?.rounded) {
        part.patients[r.key] = { ...entry, rounded: false, end: null, durationMs: null, source: 'logsheet' };
        changed = true;
      }
    }
    if (changed) await saveDayRecord(day);
  }

  /** Ticks the daily reset just cleared in the logsheet: make sure their day's history has them. */
  async recordResetTicks(reset, date) {
    for (const tick of reset) {
      const when = sheetTimeDay(tick.end) || sheetTimeDay(tick.start);
      const key = hnKey(tick.hn);
      if (!when || when >= date || !key) continue;
      const day = await dayRecord(when);
      const part = partOf(day, this.id);
      if (part.patients[key]?.rounded) continue;
      const start = fromSheetTime(tick.start);
      const end = fromSheetTime(tick.end);
      part.patients[key] = { hn: tick.hn, rounded: true, start, end, durationMs: start && end ? Date.parse(end) - Date.parse(start) : null, source: 'logsheet' };
      await saveDayRecord(day);
    }
  }

  /* ---------- Changes waiting to be saved ---------- */

  async removeItem(key) {
    this.queue.delete(key);
    await store.deleteQueueItem(key);
  }

  /**
   * Queue a change to one patient: a column's text (kind: its letter, set: { H: … })
   * or rounds (kind 'rounds', set: { E, F, G }). A newer change to the same thing
   * replaces the waiting one but keeps what the logsheet held before, so conflicts
   * are still noticed.
   */
  async queueChange(r, kind, set, label = '') {
    const key = queueKey(this.id, r.key, kind);
    const existing = this.queue.get(key);
    const was = kind === this.layout().name ? r.name ?? '' : r.cells?.[kind] ?? ''; // the name isn't one of the list's columns
    const expect = existing?.expect ?? (kind === 'rounds'
      ? { E: Boolean(r.rounded), F: r.start ?? '', G: r.end ?? '' }
      : { [kind]: was });
    // What the app showed before this change (for Show edits)
    if (kind !== 'rounds') await this.noteEdit(r.key, kind, existing ? existing.set[kind] : was, set[kind]);
    if (Object.keys(set).every((c) => sameCell(c, expect[c], set[c]))) {
      // Back to what the logsheet already has: nothing to save
      if (existing) await this.removeItem(key);
      if (kind !== 'rounds') await this.noteSeen();
      return null;
    }
    const item = {
      key,
      list: this.id,
      kind,
      label: label || existing?.label || '',
      patient: r.key,
      hn: r.hn,
      name: r.name,
      day: manilaDateKey(),
      expect,
      set,
      state: existing?.state === 'conflict' ? 'conflict' : 'pending',
      problem: null,
      current: existing?.current ?? null,
      rev: (existing?.rev ?? 0) + 1,
      createdAt: existing?.createdAt ?? nowISO(),
      updatedAt: nowISO(),
    };
    this.queue.set(key, item);
    await store.saveQueueItem(item);
    if (kind !== 'rounds') await this.noteSeen();
    return item;
  }

  /**
   * Remember what you changed in a patient's cell today: the text before your
   * first edit today and after your latest one. Putting back what it held at the
   * start of the day forgets today's edit. Only the last three days are kept.
   */
  /** What you changed for one patient today on this device: [{ label, before, after, at }] (every box, their name and history too). */
  ownEditsToday(key) {
    const today = manilaDateKey();
    const labels = new Map([[this.layout().name, 'Name']]);
    const hx = this.historyCols();
    if (hx) labels.set(hx.history, 'History').set(hx.pe, 'Admitting PE & other data');
    this.columns().forEach((c) => labels.set(c.col, c.label));
    return Object.entries(this.edits).flatMap(([cell, byDay]) => {
      const cut = cell.lastIndexOf('|');
      const edit = cell.slice(0, cut) === key ? byDay[today] : null;
      return edit ? [{ label: labels.get(cell.slice(cut + 1)) ?? `Column ${cell.slice(cut + 1)}`, before: edit.before, after: edit.after, at: edit.at ?? null }] : [];
    });
  }

  async noteEdit(key, col, before, after) {
    if (!key) return;
    const today = manilaDateKey();
    const keep = new Set([today, previousDateKey(today), previousDateKey(previousDateKey(today))]);
    const cell = `${key}|${col}`;
    const edits = {};
    for (const [k, byDay] of Object.entries(this.edits)) {
      const recent = Object.fromEntries(Object.entries(byDay).filter(([d]) => keep.has(d)));
      if (Object.keys(recent).length) edits[k] = recent;
    }
    const byDay = { ...edits[cell] };
    const start = byDay[today] ? byDay[today].before : String(before ?? '');
    if (String(after ?? '') === start) delete byDay[today];
    else byDay[today] = { before: start, after: String(after ?? ''), at: nowISO() };
    if (Object.keys(byDay).length) edits[cell] = byDay;
    else delete edits[cell];
    this.edits = edits;
    await store.saveEdits(this.id, edits);
  }

  /**
   * Remember what every patient's boxes show now (your unsaved edits included)
   * as what they said on this day, so a report can tell what changed since —
   * also in the logsheet itself or on another device. Each day keeps its last
   * look; only the last four days are kept.
   */
  async noteSeen(day = manilaDateKey()) {
    if (!this.cache || this.ownPage) return;
    let oldest = manilaDateKey();
    for (let i = 1; i < SEEN_DAYS; i++) oldest = previousDateKey(oldest);
    if (day < oldest) return;
    const cols = this.textCols().filter((c) => this.cache.cols?.includes(c));
    const rows = {};
    for (const r of this.cache.rows ?? []) {
      if (!r.key || rows[r.key]) continue; // two rows with one number: the first
      rows[r.key] = Object.fromEntries(cols.map((c) => {
        const item = this.queue.get(queueKey(this.id, r.key, c));
        return [c, item ? String(item.set[c] ?? '') : r.cells?.[c] ?? ''];
      }));
    }
    const seen = Object.fromEntries(Object.entries(this.seen).filter(([d]) => d >= oldest && d !== day));
    seen[day] = { cols, rows };
    if (Object.keys(seen).length === Object.keys(this.seen).length && JSON.stringify(seen[day]) === JSON.stringify(this.seen[day])) return;
    this.seen = seen;
    await store.saveSeen(this.id, seen);
  }

  /* ---------- What you do ---------- */

  /** Opening a patient's page during rounds starts their timer, or carries on from where it paused (not once rounded). */
  async notePatientOpened(key) {
    const active = this.activeSession();
    if (!active || !this.rowByKey(key)) return;
    const part = partOf(await dayRecord(manilaDateKey()), this.id);
    if (part.patients[key]?.rounded) return;
    const s = active.session;
    const now = nowISO();
    const first = !s.starts?.[key];
    if (first) s.starts = { ...s.starts, [key]: now };
    if (first || s.spent?.[key] != null) {
      if (first) s.spent = { ...s.spent, [key]: 0 };
      // Only one patient's page is open at a time. One still marked open was left when the app closed:
      // its time stops where it was last counted, without the gap.
      s.openAt = { [key]: now };
    }
    await saveDayRecord(days.get(active.date));
    publish(this.id);
  }

  /** Closing a patient's page (or going to another patient) pauses their timer. */
  async notePatientClosed(key) {
    const active = this.activeSession();
    const s = active?.session;
    if (!s?.starts?.[key] || (s.spent?.[key] != null && !s.openAt?.[key])) return;
    s.spent = { ...s.spent, [key]: timeSpent(s, key) };
    const { [key]: _closed, ...open } = s.openAt ?? {};
    s.openAt = open;
    await saveDayRecord(days.get(active.date));
    publish(this.id);
  }

  /** Start a patient's timer again from now (during rounds, before they're rounded). */
  async restartTimer(key) {
    const active = this.activeSession();
    const r = this.rowByKey(key);
    if (!active || !r) return false;
    const day = await dayRecord(manilaDateKey());
    const part = partOf(day, this.id);
    const entry = part.patients[key];
    if (entry?.rounded) return false;
    const now = nowISO();
    active.session.starts = { ...active.session.starts, [key]: now };
    active.session.spent = { ...active.session.spent, [key]: 0 };
    active.session.openAt = { [key]: now };
    const hadStart = Boolean(entry?.start);
    if (entry) entry.start = null; // an earlier start (kept after an untick) no longer counts
    const sessionDay = days.get(active.date);
    await saveDayRecord(sessionDay);
    if (day !== sessionDay) await saveDayRecord(day);
    if (hadStart && this.roundsToSheet()) await this.queueChange(r, 'rounds', { E: false, F: '', G: '' });
    publish(this.id);
    if (hadStart) this.sendSoon();
    return true;
  }

  /** Tick (rounded = true) or untick a patient. Returns today's entry for them. */
  async setRounded(key, rounded) {
    const r = this.rowByKey(key);
    if (!r) return null;
    const date = manilaDateKey();
    const day = await dayRecord(date);
    const part = partOf(day, this.id);
    const now = nowISO();
    const entry = { hn: r.hn, rounded: false, start: null, end: null, durationMs: null, ...part.patients[key] };
    if (rounded) {
      const timing = this.activeSession()?.session ?? part.sessions.at(-1);
      const start = entry.start ?? timing?.starts?.[key] ?? null;
      const spent = timeSpent(timing, key, Date.parse(now));
      const durationMs = spent ?? (start ? Date.parse(now) - Date.parse(start) : null);
      if (timing?.openAt?.[key]) { // the timer stops here
        timing.spent = { ...timing.spent, [key]: spent };
        const { [key]: _done, ...open } = timing.openAt;
        timing.openAt = open;
        if (this.activeSession()?.session === timing) await saveDayRecord(days.get(this.activeSession().date));
      }
      Object.assign(entry, { hn: r.hn, rounded: true, start, end: now, durationMs, source: 'app' });
    } else {
      Object.assign(entry, { rounded: false, end: null, durationMs: null, source: 'app' }); // the start time stays
    }
    part.patients[key] = entry;
    await saveDayRecord(day);
    if (this.roundsToSheet()) {
      await this.queueChange(r, 'rounds', { E: entry.rounded, F: toSheetTime(entry.start), G: entry.rounded ? toSheetTime(entry.end) : '' });
    }
    publish(this.id);
    this.sendSoon();
    return entry;
  }

  /** Tick (true) or untick a patient's tick-box column (e.g. column A). Shows straight away; saved in the background. */
  async setCheck(key, col, on) {
    const r = this.rowByKey(key);
    if (!r) return null;
    const label = this.def.columns.find((c) => c.col === col)?.label ?? `column ${col}`;
    await this.queueChange(r, col, { [col]: on ? 'TRUE' : 'FALSE' }, label);
    publish(this.id);
    this.sendSoon();
    return true;
  }

  /** Save what's typed in the History & admitting PE box (a moment after you stop typing, without waiting). */
  async saveHistory(key, col, text) {
    const r = this.rowByKey(key);
    if (!r) return false;
    const part = Object.entries(this.historyCols() ?? {}).find(([, c]) => c === col)?.[0];
    if (!part) return false;
    await this.queueChange(r, col, { [col]: cleanText(text).slice(0, MAX_TEXT) }, part === 'pe' ? 'Admitting PE & other data' : 'History');
    publish(this.id);
    this.sendSoon();
    return true;
  }

  /** Save an edited column (e.g. 'C' lab results). Resolves with the change's state afterwards. */
  async saveText(key, col, text) {
    const r = this.rowByKey(key);
    if (!r) throw new WardError('not-found', { message: 'This patient is no longer in the logsheet.' });
    const label = this.def.columns.find((c) => c.col === col)?.label ?? `column ${col}`;
    await this.queueChange(r, col, { [col]: cleanText(text).slice(0, MAX_TEXT) }, label);
    publish(this.id);
    await this.flush();
    const item = this.queue.get(queueKey(this.id, key, col));
    return { saved: !item, state: item?.state ?? 'saved', problem: item?.problem ?? null };
  }

  /** Change a patient's name (in the list's name column). They stay the same patient: the app knows them by hospital number. */
  async saveName(key, text) {
    const r = this.rowByKey(key);
    if (!r) throw new WardError('not-found', { message: 'This patient is no longer in the logsheet.' });
    const col = this.layout().name;
    const name = cleanPatientName(text);
    if (!col || !name) throw new WardError('invalid', { message: 'A patient needs a name.' });
    await this.queueChange(r, col, { [col]: name }, 'Name');
    publish(this.id);
    await this.flush();
    const item = this.queue.get(queueKey(this.id, key, col));
    return { saved: !item, state: item?.state ?? 'saved', problem: item?.problem ?? null };
  }

  async startRounds() {
    if (this.activeSession()) return;
    const day = await dayRecord(manilaDateKey());
    partOf(day, this.id).sessions.push({ id: uid(), start: nowISO(), end: null, starts: {} });
    await saveDayRecord(day);
    publish(this.id);
  }

  /** End the rounds session in progress. Returns it (with its end time), or null. */
  async endRounds() {
    const active = this.activeSession();
    if (!active) return null;
    active.session.end = nowISO();
    await saveDayRecord(days.get(active.date));
    publish(this.id);
    return active.session;
  }

  /**
   * A change someone else's edit got in the way of: keep yours ('mine' — it's
   * saved over theirs) or theirs ('theirs' — yours is dropped).
   */
  async resolveConflict(key, choice) {
    const item = this.queue.get(key);
    if (!item || item.state !== 'conflict') return;
    if (choice === 'mine') {
      item.expect = Object.fromEntries(Object.keys(item.expect).map((c) => [c, item.current && c in item.current ? item.current[c] : item.expect[c]]));
      Object.assign(item, { state: 'pending', current: null, rev: item.rev + 1, updatedAt: nowISO() });
      await store.saveQueueItem(item);
      publish(this.id);
      await this.flush();
      return;
    }
    await this.dropChange(key);
  }

  /** Forget a change that can't be saved (or the conflicting one you chose not to keep). */
  async dropChange(key) {
    const item = this.queue.get(key);
    if (!item) return;
    await this.removeItem(key);
    if (item.kind === 'rounds' && this.cache?.headers?.state === 'ours') await this.recordLogsheetRounds(this.cache.rows, manilaDateKey());
    publish(this.id);
  }

  /** Keep ticks on this device only (when columns E–G can't be used), or start saving them again. */
  async setRoundsHere(on) {
    if (!this.link) return;
    this.link = { ...this.link, roundsHere: on };
    await store.saveLink(this.id, this.link);
    if (on) {
      for (const item of [...this.queue.values()]) if (item.kind === 'rounds') await this.removeItem(item.key);
    } else {
      // Today's ticks so far were kept here: send them to the logsheet too
      const part = partOf(await dayRecord(manilaDateKey()), this.id);
      for (const [key, entry] of Object.entries(part.patients)) {
        const r = this.rowByKey(key);
        if (r && entry.rounded) await this.queueChange(r, 'rounds', { E: true, F: toSheetTime(entry.start), G: toSheetTime(entry.end) });
      }
    }
    publish(this.id);
    this.refresh();
  }

  /* ---------- The logsheet's shape: columns and row order ---------- */

  /** Run something that changes the logsheet itself with the next request. Resolves with its result: { status, … }. */
  async structural(fields) {
    if (!this.link) return { status: 'invalid' };
    const op = { ...fields, result: null };
    this.op = op;
    // A request already on its way was sent without it: wait, then send it with the next one
    for (let tries = 0; tries < 3 && !op.result && this.op === op; tries++) {
      if (this.running) await this.running.catch(() => {});
      if (!op.result && this.op === op) await this.refresh();
    }
    if (this.op === op) this.op = null; // it didn't go (e.g. the logsheet was removed)
    return op.result ?? { status: this.error?.code ?? 'invalid' };
  }

  /** Add a column to the logsheet after all the others, with this heading in row 1. Resolves { status, column }. */
  addLogsheetColumn(heading) {
    return this.structural({ addColumn: { heading: cleanName(heading) } });
  }

  /**
   * Put the patients' rows in the logsheet in a new order.
   * expect: every patient row as loaded ({ row, name, hn }); rowOrder: those row numbers in the new order.
   */
  moveRows(expect, rowOrder) {
    return this.structural({ move: { expect, order: rowOrder } });
  }

  /* ---------- The logsheet link ---------- */

  /** Use a checked logsheet for this list on this device. A different one replaces the old patients and unsaved changes. */
  async useLogsheet(check, { roundsHere = false, test = false } = {}) {
    clearTimeout(this.sendTimer);
    clearTimeout(this.retryTimer);
    const same = this.link?.spreadsheetId === check.spreadsheetId && this.link?.tab === check.tab;
    if (!same) {
      await store.clearLogsheet(this.id);
      this.cache = null;
      this.queue.clear();
      this.edits = {};
      this.seen = {};
    }
    this.link = { url: check.url, spreadsheetId: check.spreadsheetId, tab: check.tab, title: check.title, linkedAt: nowISO(), test, roundsHere };
    this.error = null;
    await store.saveLink(this.id, this.link);
    publish(this.id);
    return this.flush();
  }

  /** Make a practice logsheet with made-up patients in your Google Drive, and use it for this list. */
  async createTestLogsheet() {
    let res;
    try {
      res = await callSyncScript('wardCreateTest');
    } catch (err) {
      throw toWardError(err);
    }
    const check = await checkLogsheet({ url: res.url, tab: res.tab, layout: this.layout() });
    await this.useLogsheet(check, { test: true });
    return check;
  }

  /** Remove the logsheet from this device: link, patients and unsaved changes. The rounds history stays. */
  async forgetLogsheet() {
    clearTimeout(this.sendTimer);
    clearTimeout(this.retryTimer);
    this.link = null;
    this.cache = null;
    this.queue.clear();
    this.edits = {};
    this.seen = {};
    this.error = null;
    await store.clearLogsheet(this.id);
    publish(this.id);
  }

  /* ---------- History ---------- */

  /** Every day with rounds for this list on this device, newest first: [{ date, sessions, patients }]. */
  async history() {
    const byDate = new Map((await store.loadAllDays()).map((d) => [d.date, d]));
    days.forEach((d, date) => byDate.set(date, d));
    return [...byDate.values()]
      .map((d) => ({ date: d.date, ...(d.lists[this.id] ?? NO_ROUNDS) }))
      .filter((d) => d.sessions.length || Object.values(d.patients).some((p) => p.rounded))
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  async deleteHistory() {
    await store.clearHistory(this.id);
    days.forEach((d) => { delete d.lists[this.id]; });
    publish(this.id);
  }

  /** Names for hospital numbers, from the current list (the history keeps numbers only). */
  namesByKey() {
    return new Map((this.cache?.rows ?? []).filter((r) => r.key).map((r) => [r.key, r.name]));
  }
}

/** Edits noted by 0.8.0.9 kept only their days (no text): their whole cell shows as edited. */
function upgradeEdits(edits) {
  return Object.fromEntries(Object.entries(edits ?? {}).map(([cell, byDay]) => [cell,
    Array.isArray(byDay) ? Object.fromEntries(byDay.map((d) => [d, null])) : byDay]));
}

/** A list saved before 0.4.3.1 had labs and recs instead of cells. */
function upgradeCache(cache) {
  if (!cache || cache.cols) return cache;
  return { ...cache, cols: ['C', 'D'], headings: null, lastColumn: null, rows: (cache.rows ?? []).map(({ labs, recs, ...r }) => ({ ...r, cells: { C: labs ?? '', D: recs ?? '' } })) };
}

/* ---------- Your lists ---------- */

const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0) || String(a.createdAt).localeCompare(String(b.createdAt));

/** The patient lists (not deleted), in order — not the referral census, which has its own page. */
export const wardLists = () => order.map((id) => lists.get(id)).filter((l) => l && !l.ownPage);
/** The referral census behind Referrals. */
export const censusList = () => lists.get(CENSUS_ID) ?? null;
/** The sheet behind Duty Patients. */
export const dutyList = () => lists.get(DUTY_ID) ?? null;
/** One list, or null. */
export const wardList = (id) => lists.get(id) ?? null;
/** Summaries of every list, in order. */
export const wardSummaries = () => wardLists().map((l) => l.summary());

let reconciling = Promise.resolve();

/** Bold or red parts of cells from the sync script: { C: [[text, 1 | 0], …] }, anything else dropped. */
function cleanMarks(marks) {
  const out = {};
  for (const [col, runs] of Object.entries(marks)) {
    if (!/^[A-Z]{1,2}$/.test(col) || !Array.isArray(runs)) continue;
    const ok = runs.filter((x) => Array.isArray(x) && typeof x[0] === 'string').map((x) => [x[0], x[1] ? 1 : 0]);
    if (ok.some((x) => x[1])) out[col] = ok;
  }
  return out;
}

/** Bring the lists in memory in line with the saved ones (after a change here, a sync or a restore). */
function reconcile() {
  reconciling = reconciling.then(async () => {
    const all = await store.loadLists();
    const live = all.filter((d) => !d.deletedAt).sort(byOrder);
    const items = live.some((d) => !lists.has(d.id)) ? await store.loadQueue() : [];
    for (const def of live) {
      const existing = lists.get(def.id);
      if (existing) {
        const before = existing.textCols().join();
        existing.def = def;
        if (existing.link && existing.textCols().join() !== before) existing.sendSoon(500); // e.g. a column added on another device
        continue;
      }
      const list = new WardList(def);
      await list.load(items.filter((item) => item.list === def.id));
      lists.set(def.id, list);
      if (list.link && list.outgoing().length) list.sendSoon(4000); // changes left from last time
    }
    for (const [id, list] of lists) {
      if (live.some((d) => d.id === id)) continue;
      list.dispose();
      lists.delete(id);
      // Deleted (here or on another device): its logsheet link, patients, changes and history go too
      if (all.some((d) => d.id === id && d.deletedAt)) await forgetList(id);
    }
    order = live.map((d) => d.id);
    publish();
  }).catch((err) => console.error('Ward lists', err));
  return reconciling;
}

async function forgetList(id) {
  await store.clearLogsheet(id);
  await store.clearHistory(id);
  days.forEach((d) => { delete d.lists[id]; });
}

const stamped = (def, now = nowISO()) => ({ ...def, updatedAt: now });

/** Make a new list (it opens without a logsheet). Resolves with its id. */
export async function createList(name) {
  const now = nowISO();
  const last = wardLists().at(-1)?.def.order ?? -1;
  const def = { id: uid(), name: cleanName(name) || 'Patients', order: last + 1, headings: {}, columns: defaultColumns(), createdAt: now, updatedAt: now, deletedAt: null };
  await store.saveList(def);
  await reconcile();
  return def.id;
}

/** Change a list's name, headings or columns: mutate(def) edits a copy. */
export async function updateList(id, mutate) {
  const list = lists.get(id);
  if (!list) return null;
  const next = structuredClone(list.def);
  mutate(next);
  next.name = cleanName(next.name) || list.def.name;
  await store.saveList(stamped(next));
  await reconcile();
  return list;
}

/** Move a list up (dir -1) or down (1) on the Neurology tab. */
export async function moveList(id, dir) {
  const ids = wardLists().map((l) => l.id);
  const from = ids.indexOf(id);
  const to = from + dir;
  if (from < 0 || to < 0 || to >= ids.length) return;
  ids.splice(to, 0, ids.splice(from, 1)[0]);
  const now = nowISO();
  const changed = ids.map((lid, i) => ({ def: lists.get(lid).def, i })).filter(({ def, i }) => def.order !== i);
  await store.saveLists(changed.map(({ def, i }) => ({ ...def, order: i, updatedAt: now })));
  await reconcile();
}

/** Delete a list on every device (its logsheet isn't touched). */
export async function deleteList(id) {
  const list = lists.get(id);
  if (!list) return;
  const now = nowISO();
  await store.saveList({ ...list.def, deletedAt: now, updatedAt: now });
  await reconcile();
}

/* ---------- The logsheet link (any list) ---------- */

/** Check a pasted link and tab before using them. Throws WardError. */
export async function checkLogsheet({ url, tab, layout = null }) {
  const parsed = parseSheetLink(url);
  if (parsed.error) throw new WardError({ empty: 'link-empty', published: 'link-published' }[parsed.error] ?? 'ward-bad-id');
  if (layout && !isDefaultLayout(layout) && (syncScriptVersion() ?? 0) < (layout.rounds ? LAYOUT_SCRIPT_VERSION : CENSUS_SCRIPT_VERSION)) throw new WardError('script-outdated');
  try {
    const res = await callSyncScript('wardCheck', { spreadsheetId: parsed.id, tab: String(tab ?? '').trim() || 'Sheet1', ...(layout && !isDefaultLayout(layout) ? { layout } : {}) });
    return {
      url: String(url).trim(),
      spreadsheetId: parsed.id,
      tab: res.tab,
      title: res.title,
      tabs: res.tabs ?? [],
      headers: res.headers,
      canEdit: res.canEdit,
      patients: res.patients ?? 0,
    };
  } catch (err) {
    throw toWardError(err);
  }
}

/* ---------- Start-up, midnight ---------- */

async function checkNewDay() {
  const key = manilaDateKey();
  if (key !== today) {
    today = key;
    // Ticks reset at midnight (Manila): today starts with a fresh record
    for (const date of [...days.keys()]) if (date < previousDateKey(key)) days.delete(date);
    await Promise.all([dayRecord(key), dayRecord(previousDateKey(key))]);
    publish();
    wardLists().forEach((list) => list.sendSoon(2000)); // and yesterday's ticks are cleared in the logsheets
  }
  clearTimeout(midnightTimer);
  midnightTimer = setTimeout(checkNewDay, msUntilManilaMidnight() + 1500);
}

export async function initWard() {
  // The first list: what Ward Patients was before there could be several
  await store.seedList({
    id: DEFAULT_LIST_ID, name: DEFAULT_LIST_NAME, order: 0, headings: {}, columns: defaultColumns(),
    createdAt: SEEDED_AT, updatedAt: SEEDED_AT, deletedAt: null,
  });
  // Referrals: the link to your referral census (each device links it itself; its columns sync)
  await store.seedList({
    id: CENSUS_ID, kind: 'referrals', name: 'Referral census', order: 999, headings: {},
    layout: { name: 'I', hn: 'J', rounds: '' }, columns: censusColumns(CENSUS_ROLES), hidden: { rounded: true },
    createdAt: SEEDED_AT, updatedAt: SEEDED_AT, deletedAt: null,
  });
  // Duty Patients: the link to your duty sheet, read only (each device links it itself; its columns sync)
  await store.seedList({
    id: DUTY_ID, kind: 'duty', name: 'Duty Patients', order: 998, headings: {},
    layout: { ...DUTY_LAYOUT }, columns: censusColumns(DUTY_ROLES), hidden: { rounded: true },
    createdAt: SEEDED_AT, updatedAt: SEEDED_AT, deletedAt: null,
  });
  await store.upgradeQueue();
  today = manilaDateKey();
  await Promise.all([dayRecord(today), dayRecord(previousDateKey(today))]);
  await reconcile();
  // A list deleted on another device while this one was closed: tidy up what's left here
  const deleted = (await store.loadLists()).filter((d) => d.deletedAt);
  for (const d of deleted) if (await store.loadLink(d.id)) await forgetList(d.id);

  const sendWaiting = (delay) => [...lists.values()].forEach((list) => { if (list.link && list.outgoing().length) list.sendSoon(delay); });
  window.addEventListener('online', () => {
    publish();
    sendWaiting(1000);
  });
  window.addEventListener('offline', () => publish());
  on('sync', (s) => {
    if (s.scriptOutdated) return;
    [...lists.values()].forEach((list) => {
      if (list.link && [...list.queue.values()].some((i) => i.problem === 'needs-update')) list.sendSoon(800);
    });
  });
  on('data', ({ reason }) => { if (reason === 'sync' || reason === 'restore') reconcile(); }); // lists changed on another device, or a backup was restored
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    checkNewDay();
    sendWaiting(800);
  });
  checkNewDay();
}

/** A list's logsheet link on this device ({ url, spreadsheetId, tab, title, test, roundsHere }), or null. */
export const wardLinkInfo = (id) => lists.get(id)?.link ?? null;
