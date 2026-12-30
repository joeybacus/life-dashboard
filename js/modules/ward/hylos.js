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
     meta 'endorseCache'  the last endorsement scripts read, likewise */
import { html, raw } from '../../core/html.js';
import { icon } from '../../core/icons.js';
import { db } from '../../core/db.js';
import { confirmDialog, promptDialog } from '../../core/ui.js';
import { SyncError, callSyncScript } from '../../services/sync.js';
import { LOAD_PROBLEMS, parseSheetLink, wardStamp } from './model.js';

export const HYLOS_SCRIPT_VERSION = 23;
const FRESH_MS = 60_000; // opening it again within a minute doesn't reload

const DECKS = {
  hylos: { id: 'hylos', name: 'Hylos', tab: 'HYLOS', cacheKey: 'hylosCache', label: 'Urgent', icon: 'flag', what: 'URGENT card' },
  endorse: { id: 'endorse', name: 'Endorse', tab: 'ENDORSE', cacheKey: 'endorseCache', label: 'Endorse', icon: 'clipboard', what: 'bedside endorsement script' },
};
for (const deck of Object.values(DECKS)) Object.assign(deck, { open: false, cache: null, loading: false, error: '' });

const state = { ready: false, link: null };

async function ready() {
  if (state.ready) return;
  state.link = (await db.get('meta', 'hylosLink'))?.value ?? null;
  for (const deck of Object.values(DECKS)) deck.cache = (await db.get('meta', deck.cacheKey))?.value ?? null;
  state.ready = true;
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

async function load(deck, redraw) {
  if (!state.link || deck.loading) return;
  deck.loading = true;
  deck.error = '';
  redraw();
  try {
    const res = await callSyncScript('hylosRead', { spreadsheetId: state.link.spreadsheetId, tab: deck.tab });
    deck.cache = { cards: Array.isArray(res.cards) ? res.cards : [], fetchedAt: new Date().toISOString(), title: res.title ?? '', tab: res.tab ?? '' };
    await db.put('meta', { key: deck.cacheKey, value: deck.cache });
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

function deckCard(d, p) {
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
    return section(html`<p class="hylos__empty">No ${d.name} card for ${p.name}. ${cards.length ? `${d.name} has ${cards.length} card${cards.length === 1 ? '' : 's'}, none with this name.` : `The ${d.tab} tab is empty.`}</p>`);
  }
  const body = card.marks?.length
    ? card.marks.map(([t, on]) => (on ? html`<strong class="hylos__mark">${t}</strong>` : html`${t}`))
    : html`${card.text}`;
  return section(html`<div class="hylos__card hylos--${d.id === 'endorse' ? 'blue' : toneOf(card)}">${body}</div>`);
}

/** The cards under the bar, for the buttons that are on. */
export const hylosCards = (p) => Object.values(DECKS).map((d) => deckCard(d, p));

/** Is this button one of ours ("hylos", "endorse-refresh"…)? */
export const isHylosAct = (act) => Object.hasOwn(DECKS, act.split('-')[0]);

/** Urgent or Endorse (or Refresh / Change link under one) was pressed. redraw() redraws the patient page. */
export async function hylosAction(act, redraw) {
  await ready();
  const [id, op] = act.split('-');
  const deck = DECKS[id];
  if (op === 'link') {
    if (!(await askLink())) return;
    await Promise.all(Object.values(DECKS).filter((d) => d.open).map((d) => load(d, redraw)));
    return;
  }
  if (op === 'refresh') {
    await load(deck, redraw);
    return;
  }
  if (!deck.open && !state.link && !(await askLink())) return;
  deck.open = !deck.open;
  redraw();
  const stale = !deck.cache || Date.now() - Date.parse(deck.cache.fetchedAt) > FRESH_MS;
  if (deck.open && stale) await load(deck, redraw);
}
