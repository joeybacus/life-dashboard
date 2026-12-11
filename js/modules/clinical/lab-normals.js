/* Lab normal values (0.11.75) — a pop-up from the floating menu on a ward list or a
   patient's page (the ruler button above the chime clock): the normal range of each
   lab test, by group (CBC, electrolytes, ABG, CSF…), with a search box. Edit turns
   every row into boxes you can change, add to or delete; it saves as you type.

   It opens on top of the patient's page, so their results stay open underneath.

   Synced between your devices with no sync script update: the whole table is one
   record in the settings store ({ id: 'lab-normals', rows: [{ id, group, test,
   range, unit, note }], defaults, updatedAt }), like My links, and it is in backup files.
   Until you change something, nothing is saved and the defaults below show:
   common adult ranges in SI units (as the logsheet's labs are written). */
import { html, setHTML } from '../../core/html.js';
import { icon } from '../../core/icons.js';
import { db } from '../../core/db.js';
import { on } from '../../core/events.js';
import { uid } from '../../core/ids.js';
import { nowISO } from '../../core/dates.js';
import { saveRecord } from '../../core/records.js';
import { registerAction } from '../../core/actions.js';
import { confirmDialog, openDialog, toast } from '../../core/ui.js';

const RECORD_ID = 'lab-normals';
const MAX = { group: 60, test: 80, range: 60, unit: 30, note: 200 };

// [group, test, range, unit, note]
const DEFAULTS = [
  ['CBC', 'RBC', '4.0 – 5.5', '×10¹²/L', 'M 4.5–5.9 · F 4.0–5.2'],
  ['CBC', 'Hgb', '120 – 160', 'g/L', 'M 135–175 · F 120–155'],
  ['CBC', 'Hct', '0.37 – 0.47', 'L/L', 'M 0.40–0.52 · F 0.36–0.46'],
  ['CBC', 'MCV', '80 – 100', 'fL', ''],
  ['CBC', 'MCH', '27 – 33', 'pg', ''],
  ['CBC', 'MCHC', '320 – 360', 'g/L', ''],
  ['CBC', 'RDW', '11.5 – 14.5', '%', ''],
  ['CBC', 'WBC', '4.5 – 11.0', '×10⁹/L', ''],
  ['CBC', 'Neutrophils', '0.50 – 0.70', '', ''],
  ['CBC', 'Lymphocytes', '0.20 – 0.40', '', ''],
  ['CBC', 'Monocytes', '0.02 – 0.08', '', ''],
  ['CBC', 'Eosinophils', '0.01 – 0.04', '', ''],
  ['CBC', 'Basophils', '0 – 0.01', '', ''],
  ['CBC', 'Platelets', '150 – 450', '×10⁹/L', ''],
  ['Electrolytes', 'Na', '135 – 145', 'mmol/L', ''],
  ['Electrolytes', 'K', '3.5 – 5.1', 'mmol/L', ''],
  ['Electrolytes', 'Cl', '98 – 107', 'mmol/L', ''],
  ['Electrolytes', 'iCa', '1.12 – 1.32', 'mmol/L', ''],
  ['Electrolytes', 'Ca (total)', '2.10 – 2.55', 'mmol/L', ''],
  ['Electrolytes', 'Mg', '0.66 – 1.07', 'mmol/L', ''],
  ['Electrolytes', 'Phosphorus', '0.81 – 1.45', 'mmol/L', ''],
  ['Electrolytes', 'Serum osmolality', '275 – 295', 'mOsm/kg', ''],
  ['Renal', 'BUN', '2.5 – 7.1', 'mmol/L', ''],
  ['Renal', 'Creatinine', '53 – 115', 'µmol/L', 'M 62–115 · F 53–97'],
  ['Renal', 'eGFR', '≥ 90', 'mL/min/1.73m²', ''],
  ['Renal', 'Uric acid', '0.15 – 0.42', 'mmol/L', ''],
  ['Glucose', 'FBS', '3.9 – 5.6', 'mmol/L', ''],
  ['Glucose', 'RBS', '< 7.8', 'mmol/L', ''],
  ['Glucose', 'HbA1c', '4.0 – 5.6', '%', '5.7–6.4 prediabetes · ≥ 6.5 diabetes'],
  ['Liver', 'ALT', '0 – 41', 'U/L', 'F 0–33'],
  ['Liver', 'AST', '0 – 40', 'U/L', 'F 0–32'],
  ['Liver', 'ALP', '40 – 129', 'U/L', ''],
  ['Liver', 'Total bilirubin', '3.4 – 20.5', 'µmol/L', ''],
  ['Liver', 'Direct bilirubin', '0 – 5.1', 'µmol/L', ''],
  ['Liver', 'Albumin', '35 – 52', 'g/L', ''],
  ['Liver', 'Total protein', '64 – 83', 'g/L', ''],
  ['Liver', 'Ammonia', '11 – 51', 'µmol/L', ''],
  ['Coagulation', 'PT', '11 – 13.5', 's', ''],
  ['Coagulation', 'INR', '0.8 – 1.2', '', ''],
  ['Coagulation', 'aPTT', '25 – 35', 's', ''],
  ['Cardiac', 'hs-Troponin I', '< 34', 'ng/L', 'M < 34 · F < 16'],
  ['Cardiac', 'CK-MB', '0 – 25', 'U/L', ''],
  ['Cardiac', 'CK (total)', '26 – 192', 'U/L', ''],
  ['Lipids', 'Total cholesterol', '< 5.2', 'mmol/L', ''],
  ['Lipids', 'LDL', '< 2.6', 'mmol/L', '< 1.8 after stroke (target)'],
  ['Lipids', 'HDL', '> 1.0', 'mmol/L', ''],
  ['Lipids', 'Triglycerides', '< 1.7', 'mmol/L', ''],
  ['Inflammation', 'CRP', '< 5', 'mg/L', ''],
  ['Inflammation', 'ESR', '0 – 20', 'mm/h', ''],
  ['Inflammation', 'Procalcitonin', '< 0.5', 'ng/mL', ''],
  ['ABG', 'pH', '7.35 – 7.45', '', ''],
  ['ABG', 'pCO2', '35 – 45', 'mmHg', ''],
  ['ABG', 'pO2', '80 – 100', 'mmHg', ''],
  ['ABG', 'HCO3', '22 – 26', 'mmol/L', ''],
  ['ABG', 'Base excess', '−2 – +2', 'mmol/L', ''],
  ['ABG', 'SaO2', '95 – 100', '%', ''],
  ['ABG', 'P/F ratio (PaO2/FiO2)', '400 – 500', 'mmHg', 'ARDS: 200–300 mild · 100–200 moderate · ≤ 100 severe'],
  ['ABG', 'Lactate', '0.5 – 2.2', 'mmol/L', ''],
  ['Thyroid', 'TSH', '0.27 – 4.2', 'mIU/L', ''],
  ['Thyroid', 'FT4', '12 – 22', 'pmol/L', ''],
  ['Thyroid', 'FT3', '3.1 – 6.8', 'pmol/L', ''],
  ['CSF', 'Opening pressure', '10 – 20', 'cmH2O', ''],
  ['CSF', 'WBC', '0 – 5', '/µL', ''],
  ['CSF', 'Protein', '0.15 – 0.45', 'g/L', ''],
  ['CSF', 'Glucose', '2.5 – 4.4', 'mmol/L', '≥ 0.6 of serum glucose'],
  ['Vitamins', 'Vitamin B12', '145 – 569', 'pmol/L', ''],
  ['Vitamins', 'Folate', '> 10', 'nmol/L', ''],
];

// Tests added to the defaults later: [defaults version, test]. A table you already saved gets
// them once (after the last test of their group), unless it has a test of that name.
const DEFAULTS_VERSION = 2;
const ADDED = [[2, 'P/F ratio (PaO2/FiO2)']];

const toRow = ([group, test, range, unit, note]) => ({ id: uid(), group, test, range, unit, note });
const defaultRows = () => DEFAULTS.map(toRow);

/** Add the tests that came after this table was saved. Returns true if any were added. */
function addNewDefaults(list, version) {
  let added = false;
  ADDED.filter(([v]) => v > version).forEach(([, test]) => {
    const def = DEFAULTS.find((d) => d[1] === test);
    if (!def || list.some((r) => fold(r.test) === fold(test))) return;
    const last = list.map((r) => r.group).lastIndexOf(def[0]);
    list.splice(last < 0 ? list.length : last + 1, 0, toRow(def));
    added = true;
  });
  return added;
}

let rows = null; // null until loaded
let saved = false; // false: showing the defaults, nothing saved yet
let redrawOpen = null; // redraws the pop-up while it's open

async function load() {
  const rec = await db.get('settings', RECORD_ID);
  saved = Array.isArray(rec?.rows);
  rows = saved ? rec.rows : defaultRows();
  if (saved && (rec.defaults ?? 1) < DEFAULTS_VERSION) {
    addNewDefaults(rows, rec.defaults ?? 1);
    await save();
  }
}

let saveTimer = null;
const save = () => {
  clearTimeout(saveTimer);
  saveTimer = null;
  saved = true;
  return saveRecord('settings', { id: RECORD_ID, rows, defaults: DEFAULTS_VERSION, updatedAt: nowISO() });
};
const saveSoon = () => {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 600);
};
const flush = () => (saveTimer ? save() : null);

export async function initLabNormals() {
  on('data', async ({ reason }) => {
    if (reason !== 'sync' && reason !== 'restore' && reason !== 'reset') return;
    if (saveTimer) return; // you're typing: your change goes first
    await load();
    redrawOpen?.();
  });
  await load();
}

const fold = (s) => String(s ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
const groupsOf = (list) => [...new Set(list.map((r) => r.group || 'Other'))];

/* ---------- The pop-up ---------- */

function readView(list, query) {
  const q = fold(query).trim();
  const shown = q ? list.filter((r) => fold(`${r.group} ${r.test} ${r.note}`).includes(q)) : list;
  if (!shown.length) return html`<p class="lnv__empty">${q ? `No test matches “${query}”.` : 'No tests yet. Press Edit to add some.'}</p>`;
  return html`${groupsOf(shown).map((g) => html`<section class="lnv__group">
    <h3 class="lnv__group-title">${g}</h3>
    <table class="lnv__table">
      <tbody>${shown.filter((r) => (r.group || 'Other') === g).map((r) => html`<tr>
        <th scope="row">${r.test}${r.note ? html`<span class="lnv__note">${r.note}</span>` : ''}</th>
        <td class="lnv__range num">${r.range || '—'}</td>
        <td class="lnv__unit">${r.unit}</td>
      </tr>`)}</tbody>
    </table>
  </section>`)}`;
}

function editView(list) {
  const box = (r, field, label, cls = '') => html`<input class="input lnv__in${cls}" data-id="${r.id}" data-field="${field}" value="${r[field] ?? ''}" maxlength="${MAX[field]}" placeholder="${label}" aria-label="${label} — ${r.test || 'new test'}" autocomplete="off">`;
  return html`${groupsOf(list).map((g) => html`<section class="lnv__group" data-group="${g}">
    <div class="lnv__group-head">
      <input class="input lnv__group-in" data-group-name="${g}" value="${g}" maxlength="${MAX.group}" aria-label="Group name" autocomplete="off">
    </div>
    <div class="lnv__edit-rows">
      ${list.filter((r) => (r.group || 'Other') === g).map((r) => html`<div class="lnv__edit-row">
        ${box(r, 'test', 'Test', ' lnv__in--test')}
        ${box(r, 'range', 'Normal', ' lnv__in--range')}
        ${box(r, 'unit', 'Unit', ' lnv__in--unit')}
        ${box(r, 'note', 'Note (optional)', ' lnv__in--note')}
        <button type="button" class="icon-btn lnv__del" data-lnv="delete" data-id="${r.id}" aria-label="Delete ${r.test || 'this test'}">${icon('trash')}</button>
      </div>`)}
    </div>
    <button type="button" class="btn btn--ghost btn--sm lnv__add" data-lnv="add" data-group="${g}">${icon('plus')}Add a test to ${g}</button>
  </section>`)}
  <div class="lnv__edit-foot">
    <button type="button" class="btn btn--sm" data-lnv="add-group">${icon('plusCircle')}New group</button>
    <button type="button" class="btn btn--ghost btn--sm" data-lnv="reset">${icon('refresh')}Back to the defaults</button>
  </div>`;
}

function body(state) {
  return html`<div class="lnv">
    <div class="lnv__head">
      <h2 class="dlg__title lnv__title" id="lnv-title">${icon('ruler')}Lab normal values</h2>
      <div class="lnv__head-actions">
        <button type="button" class="btn btn--sm${state.editing ? ' btn--accent' : ''}" data-lnv="edit" aria-pressed="${state.editing ? 'true' : 'false'}">${icon(state.editing ? 'check' : 'edit')}${state.editing ? 'Done' : 'Edit'}</button>
        <button type="button" class="btn btn--sm btn--ghost" data-lnv="close">${icon('x')}Close</button>
      </div>
    </div>
    ${state.editing
      ? html`<p class="lnv__hint">Changes save as you type, and reach your other devices when they sync.</p>`
      : html`<label class="gl-search lnv__search">${icon('search')}<input class="gl-search__input" type="search" data-lnv-search value="${state.query}" placeholder="Search tests — Na, CSF, troponin…" aria-label="Search tests" autocomplete="off"></label>
        ${saved ? '' : html`<p class="lnv__hint">Common adult ranges in SI units. Press Edit to match your hospital’s laboratory.</p>`}`}
    <div class="lnv__list">${state.editing ? editView(rows) : readView(rows, state.query)}</div>
  </div>`;
}

export async function openLabNormals() {
  if (document.querySelector('dialog.lab-normals')) return;
  if (!rows) await load();
  const state = { editing: false, query: '' };
  let dialog = null;
  const redraw = ({ focus } = {}) => {
    const slot = dialog?.querySelector('.dlg__body');
    if (!slot) return;
    const scroller = dialog.querySelector('.dlg__panel');
    const top = scroller?.scrollTop ?? 0;
    setHTML(slot, body(state));
    if (scroller) scroller.scrollTop = top;
    if (focus) slot.querySelector(focus)?.focus({ preventScroll: false });
  };
  await openDialog({
    variant: 'sheet',
    className: 'lab-normals accent-neuro',
    body: body(state),
    onOpen(dlg, close) {
      dialog = dlg;
      dlg.setAttribute('aria-labelledby', 'lnv-title');
      redrawOpen = () => { if (!state.editing) redraw(); };
      dlg.addEventListener('input', (event) => {
        const el = event.target;
        if (el.matches('[data-lnv-search]')) {
          state.query = el.value;
          const list = dlg.querySelector('.lnv__list');
          if (list) setHTML(list, readView(rows, state.query));
          return;
        }
        if (el.dataset.field) {
          const row = rows.find((r) => r.id === el.dataset.id);
          if (!row) return;
          row[el.dataset.field] = el.value.slice(0, MAX[el.dataset.field]);
          saveSoon();
          return;
        }
        if (el.dataset.groupName !== undefined) {
          const from = el.dataset.groupName;
          const to = el.value.replace(/\s+/g, ' ').slice(0, MAX.group);
          rows.forEach((r) => { if ((r.group || 'Other') === from) r.group = to; });
          el.dataset.groupName = to;
          el.closest('[data-group]')?.querySelectorAll('[data-lnv="add"]').forEach((b) => { b.dataset.group = to; });
          saveSoon();
        }
      });
      // A group renamed to nothing goes back to its name, so its tests stay together
      dlg.addEventListener('focusout', (event) => {
        if (event.target.dataset?.groupName === '') {
          rows.forEach((r) => { if (!r.group) r.group = 'Other'; });
          saveSoon();
          redraw();
        }
      });
      dlg.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-lnv]');
        if (!button) return;
        const act = button.dataset.lnv;
        if (act === 'close') {
          close();
        } else if (act === 'edit') {
          state.editing = !state.editing;
          if (!state.editing) {
            rows = rows.filter((r) => r.test.trim() || r.range.trim() || r.unit.trim() || r.note.trim());
            flush();
          }
          redraw({ focus: state.editing ? null : '[data-lnv-search]' });
        } else if (act === 'add' || act === 'add-group') {
          const group = act === 'add' ? button.dataset.group : `New group ${groupsOf(rows).length + 1}`;
          const row = { id: uid(), group, test: '', range: '', unit: '', note: '' };
          const last = rows.map((r) => r.group).lastIndexOf(group);
          rows.splice(last < 0 ? rows.length : last + 1, 0, row);
          saveSoon();
          redraw({ focus: `[data-id="${row.id}"][data-field="test"]` });
        } else if (act === 'delete') {
          const row = rows.find((r) => r.id === button.dataset.id);
          if (!row) return;
          const at = rows.indexOf(row);
          rows.splice(at, 1);
          await save();
          redraw();
          toast(`Deleted ${row.test || 'the test'}.`, {
            icon: 'trash',
            action: { label: 'Undo', onClick: async () => { rows.splice(Math.min(at, rows.length), 0, row); await save(); redraw(); } },
          });
        } else if (act === 'reset') {
          const ok = await confirmDialog({ title: 'Back to the defaults?', message: 'Your changes to the normal values are replaced by the common adult ranges, on all your devices.', confirmLabel: 'Reset' });
          if (!ok) return;
          rows = defaultRows();
          await save();
          redraw();
          toast('Normal values reset.', { icon: 'refresh' });
        }
      });
    },
  });
  redrawOpen = null;
  if (rows) rows = rows.filter((r) => r.test.trim() || r.range.trim() || r.unit.trim() || r.note.trim());
  await flush();
}

registerAction('labnormals:open', () => openLabNormals());
