/* Endorse safety (0.11.83): is a bedside endorsement script really today's, and
   what did you change since it was written? Pure functions, no screen or saving.

   A script's "Written: 12/30/2026, 3:00 PM" line (Manila time) says when it was
   written. Today's edits come from the logsheet's EDITS tab (every device,
   sync script 24) and from this device's own Show edits record — never from
   the script itself. */
import { hnKey, manilaDateKey, toSheetTime } from './model.js';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH = `(${MONTHS.join('|')})[a-z]*\\.?`;
const two = (n) => String(n).padStart(2, '0');

/** When a script says it was written: { date: 'YYYY-MM-DD', time: 'HH:mm' | '' }, or null when it doesn't say. */
export function writtenAt(text, today = manilaDateKey()) {
  const line = String(text ?? '').split('\n').slice(0, 6).find((l) => /\b(written|updated)\b/i.test(l));
  if (!line) return null;
  let y; let m; let d; let hit;
  if ((hit = /(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(line))) [y, m, d] = hit.slice(1).map(Number);
  else if ((hit = new RegExp(`\\b${MONTH}\\s*(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s*(\\d{4})\\b)?`, 'i').exec(line))) [m, d, y] = [MONTHS.indexOf(hit[1].toLowerCase()) + 1, Number(hit[2]), Number(hit[3] ?? 0)];
  else if ((hit = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s*${MONTH}(?:,?\\s*(\\d{4})\\b)?`, 'i').exec(line))) [d, m, y] = [Number(hit[1]), MONTHS.indexOf(hit[2].toLowerCase()) + 1, Number(hit[3] ?? 0)];
  else if ((hit = /\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{4}|\d{2}))?\b/.exec(line))) {
    [m, d, y] = [Number(hit[1]), Number(hit[2]), Number(hit[3] ?? 0)];
    if (m > 12) [m, d] = [d, m];
    if (y && y < 100) y += 2000;
  } else return null;
  if (!y) { // no year: this year, or last year for a December script read in January
    y = Number(today.slice(0, 4));
    if (`${y}-${two(m)}-${two(d)}` > today && m === 12 && today.slice(5, 7) === '01') y -= 1;
  }
  const date = `${y}-${two(m)}-${two(d)}`;
  const real = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(real.getTime()) || real.toISOString().slice(0, 10) !== date) return null;
  const rest = line.slice(hit.index + hit[0].length);
  const t = /\b(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*([ap])\.?\s?m\b/i.exec(rest) ?? /\b(\d{1,2}):(\d{2})\b/.exec(rest) ?? /\b([01]\d|2[0-3])([0-5]\d)\s*h/i.exec(rest);
  let time = '';
  if (t) {
    let h = Number(t[1]);
    if (t[3]) h = (h % 12) + (t[3].toLowerCase() === 'p' ? 12 : 0);
    if (h < 24 && Number(t[2] ?? 0) < 60) time = `${two(h)}:${t[2] ?? '00'}`;
  }
  return { date, time };
}

/** "today" | "old" | "future" | "none" (no date on it). */
export const scriptAge = (written, today = manilaDateKey()) =>
  (!written ? 'none' : written.date === today ? 'today' : written.date < today ? 'old' : 'future');

/** "15:05" → "3:05 PM" */
export const clock = (hhmm) => {
  const [h, m] = String(hhmm).split(':');
  return hhmm ? `${Number(h) % 12 || 12}:${m} ${Number(h) < 12 ? 'AM' : 'PM'}` : '';
};

/** The lines only in one text and only in the other: [before, after] (as the EDITS tab lists them). */
export function changedLines(before, after) {
  const only = (from, other) => {
    const left = String(other ?? '').split('\n').map((l) => l.trim());
    return String(from ?? '').split('\n').filter((l) => {
      if (!l.trim()) return false;
      const i = left.indexOf(l.trim());
      if (i < 0) return true;
      left.splice(i, 1);
      return false;
    }).join('\n');
  };
  return [only(before, after), only(after, before)];
}

/** The EDITS tab's rows (as wardSync sends them) → [{ key, date, time, label, before, after }]. */
export const editRows = (rows) => (rows ?? []).map((r) => ({
  key: hnKey(r.hn), date: String(r.cells?.A ?? '').slice(0, 10), time: String(r.cells?.A ?? '').slice(11, 16),
  label: String(r.cells?.D ?? ''), before: String(r.cells?.E ?? ''), after: String(r.cells?.F ?? ''),
})).filter((r) => r.key && /^\d{4}-\d{2}-\d{2}$/.test(r.date));

/**
 * One patient's edits today, newest first: the EDITS tab's, plus this device's
 * that the tab doesn't have yet (offline, or just typed).
 * own: [{ label, before, after, at }] — at: ISO time, or null (noted by an older version).
 */
export function editsToday(fromTab, own, key, today = manilaDateKey()) {
  const out = (fromTab ?? []).filter((r) => r.key === key && r.date === today);
  for (const e of own ?? []) {
    const time = e.at ? toSheetTime(e.at).slice(11, 16) : '';
    if (out.some((r) => r.label === e.label && (!time || r.time >= time))) continue;
    const word = (v) => (v === 'TRUE' ? 'Ticked' : v === 'FALSE' ? 'Not ticked' : v);
    const [before, after] = changedLines(word(e.before), word(e.after));
    if (before || after) out.push({ key, date: today, time, label: e.label, before, after });
  }
  return out.sort((a, b) => (a.time < b.time ? 1 : a.time > b.time ? -1 : 0));
}

/** The edits a script written today may not have: made at or after its time (all of them when a time is missing). */
export const editsSince = (edits, written) => edits.filter((e) => !written?.time || !e.time || e.time >= written.time);

/** A script's words without its Written line, squeezed to a short code: tells a copy with only a new date. */
export function scriptPrint(text) {
  const body = String(text ?? '').split('\n').filter((l, i) => i > 5 || !/\b(written|updated)\b/i.test(l)).join(' ').replace(/\s+/g, ' ').trim();
  let h = 5381;
  for (let i = 0; i < body.length; i++) h = ((h * 33) ^ body.charCodeAt(i)) >>> 0;
  return `${body.length}.${h.toString(36)}`;
}
