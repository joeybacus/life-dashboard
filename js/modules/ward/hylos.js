/* Hylos and Endorse — one patient's cards from the lab-scraper Google Sheet.

   The red flag button beside Show edits on a patient's page reads the
   HYLOS tab of another Google Sheet (the lab scraper). Every filled cell
   there is one patient's card, its first line the patient's name
   ("🟡 CRUZ, VIRGILIO"), then URGENT / REPEAT / PLAN / IMAGING lines. The app
   finds the card whose name matches this patient and shows it (0.11.57).

   The Endorse button beside it does the same with the ENDORSE tab of the same
   Sheet: a short bedside endorsement script for the night duty (0.11.80).

   Read only: nothing is written to that Sheet. Needs sync script 23.
   On this device only (never synced or backed up, never in the app's code):
     meta 'hylosLink'     { url, spreadsheetId, tab } — both buttons use it
     meta 'hylosCache'    the last URGENT cards read, for when you're offline
     meta 'endorseCache'  the last endorsement scripts read, likewise
     meta 'endorsePrints' a short code of each script's words by the day it was
                          written (last 4 days), to notice an old script with a new date

   0.11.83: a script that isn't from today stays hidden until you ask for it,
   and today's edits show under it (endorse.js). */
import { html, raw } from '../../core/html.js';
import { icon } from '../../core/icons.js';
import { db } from '../../core/db.js';
import { confirmDialog, promptDialog } from '../../core/ui.js';
import { SyncError, callSyncScript } from '../../services/sync.js';
import { LOAD_PROBLEMS, manilaDateKey, parseSheetLink, wardDay, wardStamp } from './model.js';
import { clock, editRows, editsSince, editsToday, scriptAge, scriptPrint, writtenAt } from './endorse.js';

export const HYLOS_SCRIPT_VERSION = 23;
const FRESH_MS = 60_000; // opening it again within a minute doesn't reload

const DECKS = {
  hylos: { id: 'hylos', name: 'Hylos', tab: 'HYLOS', cacheKey: 'hylosCache', label: 'Urgent', icon: 'flag', what: 'URGENT card' },
  endorse: { id: 'endorse', name: 'Endorse', tab: 'ENDORSE', cacheKey: 'endorseCache', label: 'Endorse', icon: 'clipboard', what: 'bedside endorsement script' },
};
for (const deck of Object.values(DECKS)) Object.assign(deck, { open: false, cache: null, loading: false, error: '' });

// edits: { sheet, rows } from the logsheet's EDITS tab, or null when it couldn't be read
const state = { ready: false, link: null, prints: {}, edits: null };
const revealed = new Set(); // old scripts you asked to see: "<day>|<name>|<print>"

async function ready() {
  if (state.ready) return;
  state.link = (await db.get('meta', 'hylosLink'))?.value ?? null;
  for (const deck of Object.values(DECKS)) deck.cache = (await db.get('meta', deck.cacheKey))?.value ?? null;
  state.prints = (await db.get('meta', 'endorsePrints'))?.value ?? {};
  state.ready = true;
}

/* ---------- Is it today's? ---------- */

const printKey = (card) => { const n = nameParts(card.text.split('\n')[0]); return `${n.surname},${n.given.join(' ')}`; };

/** Remember each script's words under the day it was written. */
async function notePrints(cards) {
  const prints = { ...state.prints };
  for (const card of cards) {
    const w = writtenAt(card.text);
    if (w) prints[w.date] = { ...prints[w.date], [printKey(card)]: scriptPrint(card.text) };
  }
  state.prints = Object.fromEntries(Object.entries(prints).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 4));
  await db.put('meta', { key: 'endorsePrints', value: state.prints });
}

/** The earlier day this same script (word for word) was already written on, or null. */
const copiedFrom = (card, date) => Object.keys(state.prints).filter((d) => d < date && state.prints[d][printKey(card)] === scriptPrint(card.text)).sort().at(-1) ?? null;

/** What you edited today, from every device: the EDITS tab of the patient list's own logsheet (read only). */
async function loadEdits(list) {
  const link = list?.link;
  if (!link) { state.edits = null; return; }
  try {
    const res = await callSyncScript('wardSync', { spreadsheetId: link.spreadsheetId, tab: 'EDITS', layout: { name: 'B', hn: 'C', rounds: '' }, cols: ['A', 'D', 'E', 'F'], writes: [] });
    state.edits = /^Edited/.test(res.headings?.[0] ?? '') ? { sheet: link.spreadsheetId, rows: editRows(res.rows) } : null;
  } catch {
    state.edits = null; // no EDITS tab yet, or offline: this device's own edits still show
  }
}

/* ---------- Matching a card to a patient ---------- */

/** "MANAOG, NERISSA ANGELES 60/F" → { surname: 'MANAOG', given: ['NERISSA', 'ANGELES'] } */
export function nameParts(name) {
  const plain = String(name ?? '').normalize('NFD').replace(/\p{M}/gu, '').toUpperCase()
    .replace(/[^A-Z,\s.'-]+[^\s,]*/g, ' ') // drops emoji and words with digits ("60/F")
    .replace(/[.'-]/g, ' ');
  const [before, ...after] = plain.split(',');
  const words = (s) => String(s ?? '').split(/\s+/).filter(Boolean);
  if (after.length) return { surname: words(before).join(''), given: words(after.join(' ')) };
  const all = words(before);
  return { surname: all[0] ?? '', given: all.slice(1), loose: true };
}

/** How well a card's name fits a patient's: 0 none, 1 surname only, 2 surname and first name. */
function fit(card, patient) {
  if (!card.surname || card.surname !== patient.surname) return 0;
  const a = card.given[0];
  const b = patient.given[0];
  if (!a || !b) return 1;
  const short = Math.min(a.length, b.length);
  // the same first name, a shortened one ("MA" for MARIA needs 3+ letters), or an initial ("J")
  if (a === b || ((short >= 3 || short === 1) && (a.startsWith(b) || b.startsWith(a)))) return 2;
  return 0; // a different first name: someone else with the same surname
}

/** The card for this patient, or null. A surname alone (no first name on one side) is enough only when one card has it. */
export function cardFor(cards, name) {
  const patient = nameParts(name);
  if (!patient.surname) return null;
  const scored = (cards ?? []).map((c) => ({ c, n: fit(nameParts(c.text.split('\n')[0]), patient) })).filter((x) => x.n);
  const best = scored.filter((x) => x.n === 2);
  if (best.length) return best[0].c;
  return scored.length === 1 ? scored[0].c : null;
}

/** The card's colour: from its 🔴 🟠 🟡 🟢 dot, else from its fill in the Sheet. */
function toneOf(card) {
  const first = card.text.split('\n')[0];
  if (/🔴/u.test(first)) return 'red';
  if (/🟠|🟡/u.test(first)) return 'yellow';
  if (/🟢/u.test(first)) return 'green';
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(card.bg ?? '');
  if (!m) return 'red';
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16));
  if (r > 200 && g > 200 && b > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 12) return 'red'; // white: no colour given
  if (g > r + 10 && g > b) return 'green';
  if (r >= g && g > b + 30 && g > 150) return 'yellow';
  return 'red';
}

/* ---------- Reading the Sheet ---------- */

function problem(err, deck) {
  if (err instanceof SyncError) {
    if (err.reason === 'bad-action') return `Update the sync script to version ${HYLOS_SCRIPT_VERSION} to read ${deck.name} (Settings → Sync → Update the sync script).`;
    if (err.reason === 'ward-no-tab') return `The linked Google Sheet has no tab named “${deck.tab}” yet.`;
    if (err.reason === 'ward-no-access') return `Couldn’t open the ${deck.name} sheet. Check the link, and that it’s shared with the Google account that owns your LIFE DASHBOARD sheet.`;
    if (LOAD_PROBLEMS[err.reason]) return LOAD_PROBLEMS[err.reason];
    if (err.code === 'offline' || err.code === 'network') return 'You’re offline.';
    return err.message || `Couldn’t read ${deck.name}.`;
  }
  return `Couldn’t read ${deck.name}.`;
}

async function load(deck, redraw, list) {
  if (!state.link || deck.loading) return;
  deck.loading = true;
  deck.error = '';
  redraw();
  try {
    const [res] = await Promise.all([
      callSyncScript('hylosRead', { spreadsheetId: state.link.spreadsheetId, tab: deck.tab }),
      deck.id === 'endorse' ? loadEdits(list) : null,
    ]);
    deck.cache = { cards: Array.isArray(res.cards) ? res.cards : [], fetchedAt: new Date().toISOString(), title: res.title ?? '', tab: res.tab ?? '' };
    await db.put('meta', { key: deck.cacheKey, value: deck.cache });
    if (deck.id === 'endorse') await notePrints(deck.cache.cards);
  } catch (err) {
    deck.error = problem(err, deck);
  } finally {
    deck.loading = false;
    redraw();
  }
}

async function askLink() {
  for (;;) {
    const text = await promptDialog({
      title: 'Link the Hylos sheet',
      label: 'Paste the link to the Google Sheet with the HYLOS and ENDORSE tabs (Share → Copy link).',
      value: state.link?.url ?? '',
      placeholder: 'https://docs.google.com/spreadsheets/d/…',
      confirmLabel: 'Save',
      maxLength: 500,
      dismissible: false,
    });
    if (text == null) return false;
    const parsed = parseSheetLink(text);
    if (parsed.id) {
      state.link = { url: text.trim(), spreadsheetId: parsed.id, tab: DECKS.hylos.tab };
      await db.put('meta', { key: 'hylosLink', value: state.link });
      for (const deck of Object.values(DECKS)) { // both read the new Sheet from now on
        deck.cache = null;
        await db.put('meta', { key: deck.cacheKey, value: null });
      }
      return true;
    }
    const again = await confirmDialog({ title: 'That isn’t a Google Sheets link', message: 'Copy it from the address bar of the Hylos sheet, or use Share → Copy link.', confirmLabel: 'Try again' });
    if (!again) return false;
  }
}

/* ---------- On the patient page ---------- */

const deckButton = (d) => html`<button type="button" class="btn btn--sm hylos-flag hylos-flag--${d.id}${d.open ? ' is-on' : ''}" data-dact="${d.id}" data-focus="b-${d.id}" aria-pressed="${d.open ? 'true' : 'false'}" title="Show this patient’s ${d.what}">${icon(d.icon)}${d.label}</button>`;

/** The Urgent flag and the Endorse button, beside Show edits. */
export const hylosButtons = () => html`<span class="hylos-flags">${Object.values(DECKS).map(deckButton)}</span>`;

/** Your edits today, straight from your own record (never from the script). since: the ones the script may not have. */
function todayBox(p, list, edits, since) {
  const everywhere = state.edits && state.edits.sheet === list?.link?.spreadsheetId;
  return html`<div class="endorse-today">
    <p class="endorse-today__title">${icon('edit')}Your edits today${edits.length ? ` (${edits.length})` : ''}</p>
    ${edits.map((e) => html`<div class="endorse-today__item">
      <p class="endorse-today__what">${e.label}${e.time ? ` · ${clock(e.time)}` : ''}${since.includes(e) ? html` <span class="endorse-today__new">after the script</span>` : ''}</p>
      ${e.after ? html`<p class="endorse-today__text"><span class="endorse-today__tag">Now</span>${e.after}</p>` : ''}
      ${e.before ? html`<p class="endorse-today__text is-old"><span class="endorse-today__tag">Removed</span><s>${e.before}</s></p>` : ''}
    </div>`)}
    ${edits.length ? '' : html`<p class="hylos__empty">${everywhere ? 'No edits recorded today for this patient.' : 'No edits today on this device.'}</p>`}
    ${everywhere ? '' : html`<p class="endorse-today__src">Only edits made on this device: the logsheet’s EDITS tab couldn’t be read.</p>`}
  </div>`;
}

/** The Endorse card: today's script; an old or undated one stays hidden until you ask for it. */
function endorseBody(card, p, list, text) {
  const today = manilaDateKey();
  const edits = editsToday(state.edits?.sheet === list?.link?.spreadsheetId ? state.edits?.rows : null, p.key ? list?.ownEditsToday(p.key) : [], p.key, today);
  if (!card) return todayBox(p, list, edits, []);
  const w = writtenAt(card.text, today);
  const age = scriptAge(w, today);
  const when = w ? `${wardDay(w.date)}${w.time ? `, ${clock(w.time)}` : ''}` : '';
  const warn = (title, more) => html`<div class="endorse-warn" role="alert"><p class="endorse-warn__title">${icon('info')}${title}</p><p>${more}</p></div>`;
  if (age !== 'today') {
    const shown = revealed.has(revealKey(card));
    return html`${warn(age === 'none' ? 'NO DATE ON THIS SCRIPT' : 'NOT TODAY’S SCRIPT', age === 'none'
      ? 'It has no “Written” date the app can read, so it may be old.' : age === 'future' ? `It’s dated ${when}, which hasn’t come yet.` : `Written ${when}. The patient may have changed since.`)}
      <button type="button" class="btn btn--sm endorse-reveal" data-dact="endorse-reveal" data-focus="b-endorse-reveal">${shown ? 'Hide this script' : 'Show it anyway'}</button>
      ${shown ? html`<div class="hylos__card hylos--red endorse-old">${text}</div>` : ''}
      ${todayBox(p, list, edits, [])}`;
  }
  const since = editsSince(edits, w);
  const copy = copiedFrom(card, today);
  return html`${copy ? warn('SAME WORDS AS AN OLDER SCRIPT', `Only the date is new: it matches the script written ${wardDay(copy)}. Check that it was really updated.`) : ''}
    ${since.length ? html`<div class="endorse-warn endorse-warn--since" role="status"><p class="endorse-warn__title">${icon('edit')}${w.time ? 'You edited this patient after this script' : 'This script has no time'}</p><p>${w.time
      ? `It was written at ${clock(w.time)}, so it may not have these:` : 'It may not have these edits from today:'} ${[...new Set(since.map((e) => e.label))].join(', ')}.</p></div>`
      : !copy ? html`<p class="endorse-ok">${icon('check')}Written today${w.time ? `, ${clock(w.time)}` : ''}</p>` : ''}
    <div class="hylos__card hylos--blue">${text}</div>
    ${todayBox(p, list, edits, since)}`;
}

const revealKey = (card) => `${manilaDateKey()}|${printKey(card)}|${scriptPrint(card.text)}`;

function deckCard(d, p, list) {
  if (!d.open) return '';
  const err = d.error ? html`<p class="note ward-note--warn">${icon('info')}<span>${d.error}${d.cache ? ' Showing what was read last.' : ''}</span></p>` : '';
  const section = (body) => html`<section class="hylos hylos--deck-${d.id}" aria-live="polite">
    <div class="hylos__head">
      <span class="hylos__title">${icon(d.icon)}${d.name}${d.cache?.fetchedAt ? html`<span class="hylos__when"> · ${d.loading ? 'updating…' : `updated ${wardStamp(d.cache.fetchedAt)}`}</span>` : ''}</span>
      <span class="hylos__acts">
        <button type="button" class="btn btn--sm btn--ghost${d.loading ? ' is-busy' : ''}" data-dact="${d.id}-refresh"${raw(d.loading ? ' aria-disabled="true"' : '')}>${icon('refresh')}Refresh</button>
        <button type="button" class="btn btn--sm btn--ghost" data-dact="${d.id}-link">${icon('link')}Change link</button>
      </span>
    </div>${err}${body}</section>`;
  if (!d.cache) return section(d.loading ? html`<p class="hylos__empty">Reading ${d.name}…</p>` : '');
  const { cards } = d.cache;
  const card = cardFor(cards, p.name);
  if (!card) {
    return section(html`<p class="hylos__empty">No ${d.name} card for ${p.name}. ${cards.length ? `${d.name} has ${cards.length} card${cards.length === 1 ? '' : 's'}, none with this name.` : `The ${d.tab} tab is empty.`}</p>${d.id === 'endorse' ? endorseBody(null, p, list) : ''}`);
  }
  const body = card.marks?.length
    ? card.marks.map(([t, on]) => (on ? html`<strong class="hylos__mark">${t}</strong>` : html`${t}`))
    : html`${card.text}`;
  return section(d.id === 'endorse' ? endorseBody(card, p, list, body) : html`<div class="hylos__card hylos--${toneOf(card)}">${body}</div>`);
}

/** The cards under the bar, for the buttons that are on. */
export const hylosCards = (p, list) => Object.values(DECKS).map((d) => deckCard(d, p, list));

const isStale = (d) => !d.cache || Date.now() - Date.parse(d.cache.fetchedAt) > FRESH_MS;

/** Another patient's page: read the open cards again when they're more than a minute old. */
export const hylosFresh = (redraw, list) => Promise.all(Object.values(DECKS).filter((d) => d.open && isStale(d)).map((d) => load(d, redraw, list)));

/** Is this button one of ours ("hylos", "endorse-refresh"…)? */
export const isHylosAct = (act) => Object.hasOwn(DECKS, act.split('-')[0]);

/** Urgent or Endorse (or Refresh / Change link under one) was pressed. redraw() redraws the patient page. */
export async function hylosAction(act, redraw, list, p) {
  await ready();
  const [id, op] = act.split('-');
  const deck = DECKS[id];
  if (op === 'reveal') {
    const card = cardFor(deck.cache?.cards, p?.name);
    if (!card) return;
    const key = revealKey(card);
    if (!revealed.delete(key)) revealed.add(key);
    redraw();
    return;
  }
  if (op === 'link') {
    if (!(await askLink())) return;
    await Promise.all(Object.values(DECKS).filter((d) => d.open).map((d) => load(d, redraw, list)));
    return;
  }
  if (op === 'refresh') {
    await load(deck, redraw, list);
    return;
  }
  if (!deck.open && !state.link && !(await askLink())) return;
  deck.open = !deck.open;
  redraw();
  // Endorse also needs today's edits: read again when they haven't been (the scripts are kept between visits, the edits aren't)
  if (deck.open && (isStale(deck) || (deck.id === 'endorse' && !state.edits))) await load(deck, redraw, list);
}
