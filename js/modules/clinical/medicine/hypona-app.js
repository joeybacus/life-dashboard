/* Hyponatremia guide — the interactive parts: "Manage a patient" (inputs → tonicity, urgency, limits, cause,
   SIADH/CSW/DI check and a written plan), the quick sorter, calculators, the sodium tracker, cases and routing.
   Saved on this device only (localStorage "hypona-guide-v1"): numbers and ticks, never names. */
(function () {
"use strict";
const C = window.HNC;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = v => { if (v === "" || v == null || v === false || v === true) return null; const n = Number(String(v).replace(",", ".")); return Number.isFinite(n) ? n : null; };
const r0 = n => Math.round(n), r1 = n => Math.round(n * 10) / 10, r10 = n => Math.round(n / 10) * 10;
const fmt = n => (Math.round(n * 10) / 10).toString();

/* ---------- saved state (this device only) ---------- */
const KEY = "hypona-guide-v1";
let ST = { units: "si", f: { onset: "chronic", diur: "none" }, tr: { entries: [], highRisk: false, acute: false }, cv: {} };
try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); ST = Object.assign(ST, s); ST.f = ST.f || {}; ST.tr = Object.assign({ entries: [], highRisk: false, acute: false }, ST.tr || {}); ST.cv = ST.cv || {}; } catch (e) {}
let saveT = 0;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }, 150); };

/* ---------- shared physiology ---------- */
const TBWF = (sex, old) => sex === "f" ? (old ? 0.45 : 0.5) : sex === "m" ? (old ? 0.5 : 0.6) : 0.5;
const adrogue = (inNaK, sNa, tbw) => (inNaK - sNa) / (tbw + 1); // change in serum Na per 1 L of infusate
const UNIT = { si: { glu: "mmol/L", urea: "mmol/L", uric: "µmol/L", ureaName: "Urea" }, conv: { glu: "mg/dL", urea: "mg/dL", uric: "mg/dL", ureaName: "BUN" } };

/* =================================================================================== MANAGE: FORM */
const F = () => ST.f;
const U = () => UNIT[ST.units];
function numF(id, label, unit, hint = "", extra = "") {
  const v = F()[id] ?? "";
  return `<label class="fld"><span>${label}</span><div class="inu"><input type="number" inputmode="decimal" step="any" data-f="${id}" value="${esc(v)}" ${extra}>${unit ? `<em>${unit}</em>` : ""}</div>${hint ? `<small>${hint}</small>` : ""}</label>`;
}
function seg(id, opts, cls = "") {
  const v = F()[id] ?? "";
  return `<div class="seg ${cls}" role="radiogroup">${opts.map(([val, lab, sub]) => `<label><input type="radio" name="f-${id}" data-f="${id}" value="${val}"${v === val ? " checked" : ""}><span>${lab}${sub ? `<small>${sub}</small>` : ""}</span></label>`).join("")}</div>`;
}
function chks(items, cls = "") {
  return `<div class="seg chk ${cls}">${items.map(([id, lab]) => `<label><input type="checkbox" data-f="${id}"${F()[id] ? " checked" : ""}><span>${lab}</span></label>`).join("")}</div>`;
}
const VOL_LOW = [["v_hx", "Losses in the history"], ["v_ortho", "Postural drop / tachycardia"], ["v_dry", "Dry mucosa or axillae"], ["v_neg", "Negative balance / weight down"], ["v_bun", "Rising urea, Hct or albumin"], ["v_ivc", "Collapsing IVC"], ["v_poly", "Polyuria with salty urine"]];
const VOL_HIGH = [["v_edema", "Edema / ascites"], ["v_jvp", "Raised JVP"], ["v_crack", "Crackles / pulmonary edema"]];

function formHTML() {
  const u = U();
  return `
<section class="panel stepp"><h3><span class="sn">1</span>Is it real, and is it hypotonic?</h3><p class="sh">Repeat an unexpected value (not from the drip arm). Measured osmolality and glucose settle the question.</p>
<div class="fgrid">
${numF("na", "Serum sodium", "mmol/L", "", 'min="90" max="180"')}
${numF("glu", "Glucose", u.glu)}
${numF("sosm", "Serum osmolality (measured)", "mOsm/kg")}
${numF("urea", u.ureaName, u.urea)}
${numF("k", "Serum potassium", "mmol/L")}
</div>
<p class="qlab">Anything that fakes or shifts sodium?</p>
${chks([["f_lipid", "Very high triglycerides / lipemic"], ["f_protein", "Paraprotein or recent IVIG"], ["f_osmolar", "Mannitol, glycine/sorbitol irrigation, contrast"]])}
</section>

<section class="panel stepp"><h3><span class="sn">2</span>How sick, and since when?</h3><p class="sh">Symptoms decide the speed — not the number. Consider other causes of symptoms if Na is only mildly low.</p>
<p class="qlab">Symptoms now</p>
${seg("sym", [["none", "None or mild", "unsteady, inattentive"], ["moderate", "Moderately severe", "nausea, confusion, headache"], ["severe", "Severe", "vomiting, seizure, GCS ≤ 8, somnolent"]], "red")}
<p class="qlab">Onset</p>
${seg("onset", [["chronic", "Chronic or unknown", "≥ 48 h, or can't tell"], ["acute", "Documented acute", "< 48 h, e.g. post-op, marathon"]])}
</section>

<section class="panel stepp"><h3><span class="sn">3</span>The patient</h3><p class="sh">Weight turns the plan into mL; the risk factors set the ceiling.</p>
<div class="fgrid">
${numF("wt", "Weight", "kg")}
</div>
<p class="qlab">Sex · age</p>
${seg("sex", [["m", "Male"], ["f", "Female"]])}
${seg("old", [["n", "Under 65"], ["y", "65 or older"]])}
<p class="qlab">Osmotic demyelination risk factors <span class="note">(Na ≤ 105 and K &lt; 3.5 are read from your numbers)</span></p>
${chks([["r_alc", "Alcohol use disorder"], ["r_mal", "Malnutrition"], ["r_liver", "Advanced liver disease"], ["r_hypok", "Low K (if not typed above)"]])}
</section>

<section class="panel stepp"><h3><span class="sn">4</span>Urine and volume</h3><p class="sh">Spot urine taken before saline or diuretics. Urine output: the average over the last few hours.</p>
<div class="fgrid">
${numF("uosm", "Urine osmolality", "mOsm/kg")}
${numF("una", "Urine sodium", "mmol/L")}
${numF("uk", "Urine potassium", "mmol/L")}
${numF("uop", "Urine output", "mL/h")}
</div>
<p class="qlab">Volume status (your judgment)</p>
${seg("vol", [["hypo", "Low"], ["eu", "Normal"], ["hyper", "High (edema)"], ["unsure", "Not sure"]])}
<details style="margin-top:8px"><summary class="note" style="cursor:pointer">Help me judge volume</summary>
<p class="qlab">Points to low volume</p>${chks(VOL_LOW)}
<p class="qlab">Points to high volume</p>${chks(VOL_HIGH)}
<p class="qhelp" id="volHint"></p></details>
<p class="qlab">Diuretics in the last 2 weeks</p>
${seg("diur", [["none", "None"], ["thiazide", "Thiazide / indapamide"], ["loop", "Loop"], ["other", "Other (spironolactone…)"]])}
<p class="qlab">Kidneys</p>
${chks([["ckd", "eGFR < 30, AKI or dialysis"]])}
</section>

<section class="panel stepp"><h3><span class="sn">5</span>Exclusions and extras</h3><p class="sh">SIADH can't be called until thyroid and cortisol are known.</p>
<p class="qlab">TSH</p>${seg("tsh", [["nc", "Not yet"], ["normal", "Normal"], ["high", "Severe hypothyroidism"]])}
<p class="qlab">Cortisol</p>${seg("cort", [["nc", "Not yet"], ["ok", "Adequate"], ["low", "Low / suspected deficiency"]])}
<div class="fgrid">
${numF("uric", "Serum uric acid", u.uric)}
${numF("feur", "FE urate (Calculators)", "%")}
</div>
</section>

<section class="panel stepp"><h3><span class="sn">6</span>Context and drugs</h3><p class="sh">Tick everything that applies.</p>
<p class="qlab">Neurological</p>
${chks([["c_sah", "Subarachnoid hemorrhage"], ["c_tbi", "Traumatic brain injury"], ["c_cnsinf", "Meningitis / encephalitis"], ["c_tumor", "Brain tumor / craniotomy"], ["c_stroke", "Stroke / ICH"], ["c_pit", "Pituitary surgery or lesion"], ["c_gbs", "Guillain–Barré / IVIG"], ["c_ddavp", "Desmopressin given"], ["c_steroid", "Steroids tapered or stopped"]])}
<div class="fgrid" id="pitRow"${F().c_pit ? "" : " hidden"}>${numF("pitday", "Days since pituitary surgery", "days")}</div>
<p class="qlab">Medical</p>
${chks([["c_vomit", "Vomiting"], ["c_diarr", "Diarrhea"], ["c_hf", "Heart failure"], ["c_cirr", "Cirrhosis"], ["c_nephrotic", "Nephrotic syndrome"], ["c_lowsolute", "Beer potomania / tea and toast"], ["c_polydip", "Primary polydipsia"], ["c_exercise", "Endurance exercise / MDMA"], ["c_postop", "Post-op or hypotonic IV fluids"], ["c_pulm", "Pneumonia / lung disease"], ["c_cancer", "Cancer (e.g. small-cell lung)"], ["c_pain", "Pain, nausea"]])}
<p class="qlab">Drugs that cause SIADH</p>
${chks([["d_ssri", "SSRI / SNRI"], ["d_cbz", "Carbamazepine / oxcarbazepine"], ["d_aed", "Valproate / other AED"], ["d_psy", "Antipsychotic / tricyclic"], ["d_opioid", "Opioid"], ["d_chemo", "Cyclophosphamide / vincristine / cisplatin"], ["d_nsaid", "NSAID"], ["d_ppi", "PPI"]])}
</section>`;
}

/* =================================================================================== MANAGE: ENGINE */
const DRUGS = { d_ssri: "SSRI/SNRI", d_cbz: "carbamazepine/oxcarbazepine", d_aed: "valproate/other antiepileptic", d_psy: "antipsychotic/tricyclic", d_opioid: "opioid", d_chemo: "chemotherapy", d_nsaid: "NSAID", d_ppi: "PPI" };

function compute(f) {
  const si = ST.units === "si";
  const R = { need: [], notes: [] };
  const na = num(f.na);
  R.na = na;
  if (na == null || na < 90 || na > 180) { R.empty = true; return R; }
  const gluRaw = num(f.glu), gluMg = gluRaw == null ? null : (si ? gluRaw * 18.016 : gluRaw);
  const ureaRaw = num(f.urea), ureaMM = ureaRaw == null ? null : (si ? ureaRaw : ureaRaw / 2.801);
  const sosm = num(f.sosm), k = num(f.k), wt = num(f.wt);
  const uosm = num(f.uosm), una = num(f.una), uk = num(f.uk), uop = num(f.uop);
  const uricRaw = num(f.uric), uricMg = uricRaw == null ? null : (si ? uricRaw / 59.48 : uricRaw);
  const feur = num(f.feur);
  Object.assign(R, { gluMg, ureaMM, sosm, k, wt, uosm, una, uk, uop, uricMg, feur });

  R.corr = gluMg != null && gluMg > 140 ? na + 2.4 * (gluMg - 100) / 100 : null;
  const naEff = R.corr != null ? R.corr : na;
  R.naEff = naEff;
  R.notLow = na >= 135;
  if (R.notLow) return R;

  /* tonicity */
  const eff = sosm != null && ureaMM != null ? sosm - ureaMM : sosm;
  let ton;
  if (sosm != null) {
    if (sosm < 275) ton = "hypo";
    else if (eff != null && eff < 275) { ton = "hypo"; R.ureaNote = true; }
    else if (R.corr != null) ton = "glucose";
    else if (f.f_osmolar) ton = "solute";
    else if (f.f_lipid || f.f_protein) ton = "pseudo";
    else ton = "nothypo";
  } else if (R.corr != null && naEff >= 135) ton = "glucose";
  else if (f.f_osmolar) ton = "maybe-solute";
  else if (f.f_lipid || f.f_protein) ton = "maybe-pseudo";
  else ton = "probable";
  R.ton = ton;
  R.hypo = ["hypo", "probable", "maybe-solute", "maybe-pseudo"].includes(ton);
  R.grade = naEff < 125 ? "profound" : naEff < 130 ? "moderate" : "mild";

  /* risk and limits */
  const hypoK = k != null ? k < 3.5 : !!f.r_hypok;
  R.risks = [];
  if (na <= 105) R.risks.push("Na ≤ 105");
  if (hypoK) R.risks.push("low potassium");
  if (f.r_alc) R.risks.push("alcohol use disorder");
  if (f.r_mal) R.risks.push("malnutrition");
  if (f.r_liver || f.c_cirr) R.risks.push("advanced liver disease");
  R.highRisk = R.risks.length > 0;
  R.lim24 = R.highRisk ? 8 : 10;
  R.lim48 = R.highRisk ? 16 : 18;
  R.hypoK = hypoK;

  /* context */
  R.cswCtx = !!(f.c_sah || f.c_tbi || f.c_cnsinf || f.c_tumor || f.c_stroke);
  R.brain = R.cswCtx;
  R.pitDay = num(f.pitday);
  R.acute = f.onset === "acute";
  R.sym = f.sym || "";
  R.vol = f.vol || "unsure";
  R.diur = f.diur || "none";
  R.drugs = Object.keys(DRUGS).filter(d => f[d]).map(d => DRUGS[d]);
  R.ratio = una != null && uk != null ? (una + uk) / na : null;
  R.tbw = wt ? wt * TBWF(f.sex, f.old === "y") : null;

  /* urgency */
  if (!R.hypo) R.urg = "none";
  else if (R.sym === "severe") R.urg = "emergency";
  else if (R.sym === "moderate") R.urg = "urgent";
  else if (R.acute) R.urg = "acute";
  else if (!R.sym) R.urg = "unknown";
  else if (R.brain) R.urg = "neuro";
  else if (naEff < 125) R.urg = "close";
  else R.urg = "routine";

  R.dx = diagnose(R, f);
  return R;
}

function dxItem(tag, title, why = [], alt = []) { return { tag, title, why: why.filter(Boolean), alt }; }

function diagnose(R, f) {
  const { uosm: Uo, una: N, uk, k, uop, feur } = R;
  const hasU = Uo != null, hasN = N != null;
  const vol = R.vol, diur = R.diur;
  const edem = f.c_hf || f.c_cirr || f.c_nephrotic;
  if (!R.hypo) {
    if (R.ton === "glucose") return dxItem("glucose", "Hyperglycemia — water shifted out of cells", [`corrected Na ${fmt(R.corr)} mmol/L`, R.naEff < 135 ? "a true water excess remains once glucose is normal" : "the sodium will normalize as glucose falls"]);
    if (R.ton === "solute") return dxItem("solute", "Extra osmoles (mannitol, glycine, sorbitol, contrast)", [`measured osmolality ${R.sosm} is not low`]);
    if (R.ton === "pseudo") return dxItem("pseudo", "Pseudohyponatremia", [`measured osmolality ${R.sosm} is not low`, "lipids or protein interfere with the lab's indirect electrode"]);
    return dxItem("nothypo", "Not hypotonic — the sodium may be an artefact", [`measured osmolality ${R.sosm} is ≥ 275`, "recheck Na on a blood gas analyser, calculate the osmolar gap"]);
  }
  const why0 = [];
  if (hasU) why0.push(`urine osm ${Uo}`);
  if (hasN) why0.push(`urine Na ${N}`);

  if (f.c_ddavp && (!hasU || Uo > 100)) {
    const alt = [];
    if (f.c_pit) alt.push(dxItem("siad", "Delayed SIADH after pituitary surgery", ["days 5–10 after surgery"]));
    return dxItem("ddavp", "Desmopressin-induced water retention", ["desmopressin given", ...why0, "the kidney can't excrete water while it acts"], alt);
  }
  if (hasU && Uo <= 100) {
    if (f.c_polydip) return dxItem("polydipsia", "Primary polydipsia", [`urine osm ${Uo} (maximally dilute)`, "drinking beyond what the kidney can excrete"]);
    if (f.c_lowsolute) return dxItem("lowsolute", "Low solute intake (beer potomania / tea and toast)", [`urine osm ${Uo} (maximally dilute)`, "too little solute to carry water out"]);
    return dxItem("dilute", "Water intake beyond solute excretion", [`urine osm ${Uo} — ADH is switched off`, "primary polydipsia or low solute intake — or a water diuresis that has already begun"]);
  }
  if (!hasN) {
    let d;
    if (vol === "hyper" || edem) d = dxItem("hypervol", "Edematous state (heart failure, cirrhosis, nephrotic)", ["volume high", "send urine Na to confirm"]);
    else if (diur === "thiazide") d = dxItem("thiazide", "Thiazide-induced (provisional)", ["thiazide in the last 2 weeks", "send urine Na to confirm"]);
    else if (vol === "hypo" && R.cswCtx) d = dxItem("csw", "Cerebral salt wasting (provisional)", ["low volume + brain disease", "send urine Na (expected > 30)"]);
    else if (vol === "hypo") d = dxItem("gi", "Volume depletion (provisional)", ["low volume", "send urine Na"]);
    else if (vol === "eu") d = dxItem("siad", "SIADH (provisional)", ["euvolemic", hasU ? `urine osm ${Uo}` : "", "send urine Na and exclude cortisol/thyroid"]);
    else d = dxItem("unknown", "Cause not yet clear", ["send urine osmolality, Na and K, and judge volume"]);
    d.provisional = true;
    return d;
  }
  if (N <= 30) {
    const remote = diur !== "none" ? "diuretics stopped some days ago can leave a low urine Na" : "";
    if (vol === "hyper" || edem) return dxItem("hypervol", "Low effective arterial volume — edematous state", [...why0, "the kidney is holding sodium", edem ? "known heart/liver/kidney disease" : "edema"]);
    if (vol === "hypo" || f.c_vomit || f.c_diarr) return dxItem("gi", "Extrarenal losses (GI, third space)", [...why0, "the kidney is holding sodium", f.c_diarr ? "diarrhea" : f.c_vomit ? "vomiting" : "low volume", remote]);
    if (vol === "eu") return dxItem("gi", "Probably hidden volume depletion", [...why0, "low urine Na despite a normal-looking exam", remote], [dxItem("siad", "SIADH on a very low salt intake", ["urine Na can fall below 30 when intake is tiny"])]);
    return dxItem("gi", "Low effective volume (losses or edematous state)", [...why0, "the kidney is holding sodium", remote], [dxItem("hypervol", "Edematous state", ["look for edema, ascites, raised JVP"])]);
  }
  /* urine Na > 30 */
  const feurTxt = feur != null ? (feur > 12 ? `FE urate ${feur}% (> 12%) favours SIADH` : `FE urate ${feur}% (≤ 12%) favours volume depletion`) : "FE urate > 12% would favour SIADH";
  if (diur === "thiazide") return dxItem("thiazide", "Thiazide-induced hyponatremia", [...why0, "thiazides impair urine dilution and waste salt"], [dxItem("siad", "SIADH as well", [feurTxt])]);
  if (diur === "loop" || diur === "other") {
    if (vol === "hyper" || edem) return dxItem("hypervol", "Edematous state on diuretics", [...why0, "urine Na can't be read on a diuretic"]);
    return dxItem("diuretic", "Diuretic-related salt loss", [...why0, "urine Na is high because of the diuretic"], [dxItem("siad", "SIADH", [feurTxt])]);
  }
  if (f.ckd) return dxItem("kidney", "Kidney disease", [...why0, "the failing kidney can't dilute or hold sodium"], [dxItem("siad", "SIADH", [])]);
  if (vol === "hyper") return dxItem("kidney", "Edema with a high urine Na — kidney disease or recent diuretic", [...why0], [dxItem("hypervol", "Edematous state", [])]);
  if (vol === "hypo") {
    const alt = [];
    if (R.cswCtx) {
      alt.push(dxItem("ai", "Adrenal insufficiency", ["also wastes salt — check cortisol"]));
      return dxItem("csw", "Cerebral salt wasting", [...why0, "low volume + brain disease", uop != null && uop >= 125 ? `urine output ${uop} mL/h` : ""], alt);
    }
    if (f.c_vomit) return dxItem("vomit", "Vomiting with bicarbonaturia", [...why0, "bicarbonate drags Na into urine — urine chloride will be < 20"], [dxItem("ai", "Adrenal insufficiency", [])]);
    if (k != null && k > 5) return dxItem("ai", "Primary adrenal insufficiency", [...why0, "low volume, high K"]);
    return dxItem("renalloss", "Renal salt loss", [...why0, "low volume with salty urine: adrenal insufficiency, occult diuretics, salt-losing nephropathy (cisplatin)"], [dxItem("ai", "Adrenal insufficiency", ["check cortisol"])]);
  }
  if (vol === "eu") {
    if (f.cort === "low" || (f.c_steroid && f.cort !== "ok")) return dxItem("ai2", "Glucocorticoid deficiency (secondary adrenal insufficiency)", [...why0, f.cort === "low" ? "low cortisol" : "steroids recently stopped", "looks exactly like SIADH"], [dxItem("siad", "SIADH", ["once cortisol is shown adequate"])]);
    if (f.tsh === "high") return dxItem("hypothyroid", "Severe hypothyroidism", [...why0, "only myxedema-level hypothyroidism lowers Na"], [dxItem("siad", "SIADH", [])]);
    const alt = [];
    if (R.cswCtx) alt.push(dxItem("csw", "Cerebral salt wasting", ["if weight falls, balance turns negative or urine output climbs"]));
    const pit = f.c_pit && R.pitDay != null && R.pitDay >= 3 && R.pitDay <= 14;
    return dxItem("siad", pit ? "Delayed SIADH after pituitary surgery (triphasic, phase 2)" : "SIADH", [...why0, "euvolemic", pit ? `day ${R.pitDay} after surgery` : "", f.cort !== "ok" ? "confirm cortisol is adequate" : "", f.tsh !== "normal" ? "confirm TSH" : "", R.uricMg != null && R.uricMg < 4 ? "low uric acid supports it" : "", feur != null && feur > 12 ? `FE urate ${feur}% supports it` : ""], alt);
  }
  if (R.cswCtx) return dxItem("siadcsw", "SIADH or cerebral salt wasting — volume decides", [...why0, "brain disease", "volume not yet clear"], [dxItem("siad", "SIADH", ["euvolemic, weight stable"]), dxItem("csw", "Cerebral salt wasting", ["negative balance, polyuria, rising urea/Hct"])]);
  return dxItem("siadhypo", "SIADH or volume depletion — volume decides", [...why0, "volume not yet clear"], [dxItem("siad", "SIADH", [feurTxt]), dxItem("renalloss", "Renal salt loss / diuretics / adrenal insufficiency", [])]);
}

/* ---------- SIADH / CSW / DI check ---------- */
function board(R, f) {
  const yn = (cond, unknown) => unknown ? "u" : cond ? "y" : "n";
  const hasU = R.uosm != null, hasN = R.una != null, hasUop = R.uop != null;
  const tonU = R.ton === "probable" || R.ton.startsWith("maybe");
  const crit = (st, text) => ({ st, text });
  const verdict = (list, essN) => {
    const ess = list.slice(0, essN);
    if (ess.some(c => c.st === "n")) return "no";
    if (ess.every(c => c.st === "y")) return "fits";
    return "poss";
  };
  // SIADH
  const sCr = [
    crit(yn(R.ton === "hypo", tonU), "Hypotonic (osmolality < 275)"),
    crit(yn(R.uosm > 100, !hasU), "Urine osm > 100"),
    crit(yn(R.una > 30, !hasN), "Urine Na > 30"),
    crit(yn(R.vol === "eu", R.vol === "unsure"), "Clinically euvolemic"),
    crit(yn(R.diur === "none", false), "No diuretics"),
    crit(f.tsh === "high" || f.cort === "low" ? "n" : (f.tsh || "nc") === "nc" || (f.cort || "nc") === "nc" ? "u" : "y", "Thyroid and cortisol normal"),
    crit(yn(!f.ckd, false), "Kidney function adequate"),
  ];
  const sSup = [];
  if (R.uricMg != null) sSup.push(crit(R.uricMg < 4 ? "y" : "n", "Uric acid < 4 mg/dL (238 µmol/L)"));
  if (R.feur != null) sSup.push(crit(R.feur > 12 ? "y" : "n", "FE urate > 12%"));
  if (R.ureaMM != null) sSup.push(crit(R.ureaMM < 3.6 ? "y" : "n", "Urea < 3.6 mmol/L (BUN < 10)"));
  let sV = verdict(sCr, 7);
  if (sV === "no" && sCr.filter(c => c.st === "n").length === 1 && sCr[4].st === "n") sV = "poss"; // only the diuretic confounds
  // CSW
  const cCr = [
    crit(yn(R.cswCtx, false), "Brain disease (SAH, TBI, meningitis, tumor/surgery, stroke)"),
    crit(yn(R.ton === "hypo", tonU), "Hypotonic hyponatremia"),
    crit(yn(R.una > 30, !hasN), "Urine Na > 30 (often > 100)"),
    crit(yn(R.vol === "hypo", R.vol === "unsure"), "Volume depleted (balance, weight, urea/Hct)"),
    crit(yn(R.uop >= 125, !hasUop), "High urine output (> 3 L/day)"),
    crit(yn(R.diur === "none" && f.cort !== "low", false), "No diuretic; cortisol not low"),
  ];
  if (R.feur != null) cCr.push(crit(R.feur > 11 ? "y" : "n", "FE urate stays > 11% after correction"));
  const cV = verdict(cCr, 4);
  // DI
  const dCr = [
    crit(yn(R.uop >= 125, !hasUop), "Polyuria (> 3 L/day; > 250 mL/h ×2 h post-op)"),
    crit(yn(R.uosm < 300, !hasU), "Dilute urine (osm < 300)"),
    crit(yn(R.na > 145, false), "High or rising Na (> 145)"),
    crit(yn(!!(f.c_pit || f.c_tbi), false), "Pituitary/hypothalamic disease, surgery or TBI"),
  ];
  const dNotes = [];
  if (f.c_ddavp) dNotes.push("On desmopressin: DI plus water gives <b>desmopressin-induced</b> hyponatremia — hold the next dose until polyuria returns.");
  if (hasUop && R.uop >= 100 && hasU && R.uosm < 150) dNotes.push("Polyuria with dilute urine and a LOW Na is a <b>water diuresis</b> (polydipsia, recovery, drug wearing off) — the Na will rise fast. Check it now.");
  if (f.c_pit) dNotes.push(R.pitDay != null && R.pitDay <= 2 ? "Days 0–2 after pituitary surgery: DI phase — then delayed SIADH around days 5–10 (triphasic)." : "Pituitary: DI (days 1–2) → SIADH (days 5–10) → possible permanent DI. Dose desmopressin to need.");
  if (f.c_steroid || f.c_pit) dNotes.push("Cortisol deficiency can mask DI; hydrocortisone may unmask polyuria.");
  return {
    siad: { v: sV, crit: sCr, sup: sSup },
    csw: { v: cV, crit: cCr },
    di: { v: "no", crit: dCr, notes: dNotes },
  };
}
function boardHTML(B) {
  const vchip = (v, which) => which === "di" ? `<span class="chip">Raises Na — not the cause</span>` : v === "fits" ? `<span class="chip ok">Fits</span>` : v === "poss" ? `<span class="chip gold">Possible — complete</span>` : `<span class="chip bad">Doesn't fit</span>`;
  const li = c => `<li class="${c.st}"><i>${c.st === "y" ? "✓" : c.st === "n" ? "✗" : "?"}</i><span>${c.text}</span></li>`;
  const col = (name, which, o) => `<div class="bcol ${o.v === "fits" ? "fits" : o.v === "poss" ? "poss" : ""}"><h5><span>${name}</span>${vchip(o.v, which)}</h5><ul class="crit">${o.crit.map(li).join("")}${o.sup && o.sup.length ? `<li class="s"><i></i><span>Supportive:</span></li>${o.sup.map(li).join("")}` : ""}</ul>${o.notes ? o.notes.map(n => `<p class="bnote">${n}</p>`).join("") : ""}</div>`;
  return `<div class="board">${col("SIADH", "siad", B.siad)}${col("Cerebral salt wasting", "csw", B.csw)}${col("Diabetes insipidus", "di", B.di)}</div>`;
}

/* ---------- the plan ---------- */
function plan(R, f) {
  const wt = R.wt;
  const mlh = (lo, hi) => wt ? (hi ? `${r0(lo * wt)}–${r0(hi * wt)} mL/h` : `${r0(lo * wt)} mL/h`) : (hi ? `${lo}–${hi} mL/kg/h` : `${lo} mL/kg/h`);
  const bolus = wt ? Math.min(150, Math.max(50, r10(2 * wt))) : 150;
  const bolusTxt = `<b>3% NaCl ${bolus} mL IV over 20 min</b>${wt ? ` (2 mL/kg, max 150 mL)` : " (or 2 mL/kg in a small patient)"}`;
  const perBolus = R.tbw ? adrogue(513, R.na, R.tbw) * bolus / 1000 : null;
  const S = []; // sections: {t, items, cls, html}
  const add = (t, items, cls = "", html = "") => { const it = items.filter(Boolean); if (it.length || html) S.push({ t, items: it, cls, html }); };
  const tag = R.dx.tag;
  const naB = R.na;

  /* urgent */
  if (R.urg === "emergency") add("Now — severe symptoms", [
    "Call for help; monitored bed (HDU/ICU). Airway; treat a seizure with a benzodiazepine.",
    `${bolusTxt}. Peripheral line is fine.${perBolus ? ` Expected rise ≈ ${fmt(perBolus)} mmol/L per bolus.` : ""}`,
    `Na at 20 min while giving a second bolus. Up to 3 boluses until Na ≥ <b>${naB + 5}</b> (+5) or symptoms improve.`,
    "Then stop 3%, keep the line open with minimal 0.9% NaCl, start the cause-specific plan below.",
    `Still symptomatic after +5: 3% NaCl ${mlh(1)} (≈ +1 mmol/L/h), Na every 2 h; stop at +${R.lim24} (Na ${naB + R.lim24}), Na 130, or when symptoms improve.`,
    "Send the urine tests if it takes a minute — but don't delay the bolus.",
  ], "red");
  else if (R.urg === "urgent") add("Now — moderately severe symptoms", [
    `${bolusTxt}, <b>once</b>.${perBolus ? ` Expected rise ≈ ${fmt(perBolus)} mmol/L.` : ""}`,
    "Send urine osmolality, Na and K first if you can.",
    `Aim for +5 in 24 h (Na ≈ ${naB + 5}); Na at 1, 6 and 12 h.`,
  ], "red");
  else if (R.urg === "acute") add("Now — documented acute hyponatremia", [
    "Stop all hypotonic fluids.",
    `If Na fell by more than 10 mmol/L: ${bolusTxt}, once. Na after 4 h.`,
    "Acute hyponatremia carries little ODS risk — the danger is brain edema. Only treat as acute if you are sure.",
  ], "red");
  else if (R.urg === "neuro") add("Now — brain-injured patient", [
    f.c_sah ? "<b>No fluid restriction</b> (SAH: risk of delayed cerebral ischemia)." : "No strict fluid restriction while the brain is at risk; avoid all hypotonic fluids and free water.",
    "Keep euvolemic with 0.9% NaCl; add NaCl tablets 1–2 g three times daily.",
    `If Na keeps falling or the neuro exam changes: 3% NaCl ${mlh(0.5, 1)} (or a ${bolus} mL bolus for any new symptom). Follow your unit's Na target (commonly ≥ 135).`,
  ], "red");
  else if (R.urg === "close") add("Now — profound but without major symptoms", [
    "No hypertonic saline. Monitored bed; find the cause.",
    "Na every 4 h for 24–48 h; hourly urine output.",
  ]);
  else if (R.urg === "unknown") add("First", ["Pick the <b>symptoms</b> in step 2 — they decide how fast to treat."]);

  /* targets */
  if (R.hypo) {
    const acuteNote = R.acute ? `<p class="note">Documented acute: the ceilings matter less — but keep them if you're unsure it's acute.</p>` : "";
    add("Targets for the next 48 hours", [], "", `<div class="nums">
      <div class="numb"><b>${naB}</b><span>Now${R.corr != null ? ` (corrected ${fmt(R.corr)})` : ""}</span></div>
      <div class="numb goal"><b>${naB + 4}–${naB + 6}</b><span>Goal at 24 h (+4 to +6)</span></div>
      <div class="numb lim"><b>≤ ${naB + R.lim24}</b><span>Ceiling at 24 h (+${R.lim24})</span></div>
      <div class="numb lim"><b>≤ ${naB + R.lim48}</b><span>Ceiling at 48 h (+${R.lim48})</span></div>
    </div>
    <p>${R.highRisk ? `<span class="chip bad">High ODS risk</span> ${R.risks.join(", ")}` : `<span class="chip ok">Standard ODS risk</span> no risk factors ticked`} · then ≤ +8 every 24 h until Na ≥ 130. Don't under-treat: a rise &lt; 4–6 a day is too slow.</p>${acuteNote}`);
  }

  /* diagnosis */
  const d = R.dx;
  const dHTML = `<ul class="dxl"><li class="top"><b>${d.title}</b>${d.provisional ? ` <span class="chip gold">provisional</span>` : ""}<p>${d.why.join(" · ")}</p></li>${(d.alt || []).map(a => `<li><b>Consider: ${a.title}</b>${a.why.length ? `<p>${a.why.join(" · ")}</p>` : ""}</li>`).join("")}</ul>
    ${R.drugs.length && ["siad", "siadcsw", "siadhypo", "thiazide"].includes(tag) ? `<p>Culprit drugs ticked: <b>${R.drugs.join(", ")}</b>.</p>` : ""}`;
  add("Most likely cause", [], "", dHTML);
  if (R.hypo) add("SIADH · cerebral salt wasting · diabetes insipidus", [], "", boardHTML(board(R, f)));

  /* tests */
  if (R.hypo || R.ton === "nothypo") {
    const t = [];
    if (R.sosm == null) t.push("Serum osmolality (measured)");
    if (R.gluMg == null) t.push("Glucose");
    if (R.ureaMM == null) t.push("Urea/BUN and creatinine");
    if (R.k == null) t.push("Potassium (and magnesium, phosphate)");
    if (R.uosm == null || R.una == null || R.uk == null) t.push("Spot urine: " + [R.uosm == null ? "osmolality" : "", R.una == null ? "sodium" : "", R.uk == null ? "potassium" : "", "creatinine"].filter(Boolean).join(", ") + " — before fluids or diuretics");
    if ((f.tsh || "nc") === "nc") t.push("TSH");
    if ((f.cort || "nc") === "nc") t.push("Cortisol (morning if stable; random now if unwell) — before calling it SIADH");
    if (R.diur !== "none" || R.cswCtx) t.push("Serum and urine uric acid + creatinine → FE urate (Calculators)");
    if (f.c_vomit) t.push("Urine chloride (< 20 = vomiting/volume loss)");
    if (f.f_lipid || f.f_protein || f.c_gbs || R.ton === "nothypo") t.push("Blood gas sodium (direct electrode); triglycerides, total protein");
    if (["siad", "siadhypo", "siadcsw"].includes(tag)) t.push("Look for the cause: drug chart, chest X-ray; brain imaging if not already done");
    if (f.c_cnsinf) t.push("If encephalitis with seizures/memory loss: LGI1 antibodies");
    add("Send now", t);
  }

  /* orders */
  add("Treatment plan", orders(R, f, mlh, bolus));

  /* monitoring */
  if (R.hypo) {
    const fast = ["gi", "vomit", "thiazide", "ai", "ai2", "lowsolute", "dilute", "polydipsia", "ddavp", "renalloss"].includes(tag) || R.highRisk;
    const m = [];
    if (R.urg === "emergency") m.push("Na 20 min after each bolus; every 2 h on any 3% infusion; at 6 and 12 h after the bolus phase; then daily.");
    else if (R.urg === "urgent") m.push("Na at 1, 6 and 12 h after the bolus, then daily.");
    else if (R.urg === "acute") m.push("Na 4 h after any bolus, then every 6 h until stable.");
    else if (R.naEff < 125 || fast) m.push("Na every 4 h (2–4 h if rising quickly) for the first 24–48 h.");
    else m.push("Na every 12–24 h until stable, then daily.");
    if (fast && (R.urg === "emergency" || R.urg === "urgent")) m.push("Fast-rise situation: keep Na checks every 4 h for 24–48 h after the bolus phase.");
    m.push("Hourly urine output while correcting. <b>Urine output > 100 mL/h or pale urine → check Na now.</b>");
    m.push("Daily weight and input/output; K daily (replace it — K raises Na like Na does).");
    m.push(`Log every Na in the <a href="#tracker">Na tracker</a>: it checks the rise against ${naB + R.lim24} at 24 h.`);
    add("Monitoring", m);

    add("If the sodium rises too fast", [
      `Rise near or above +${R.lim24} in 24 h (Na ${naB + R.lim24}): stop 3%/0.9% NaCl, salt, urea, vaptans.`,
      "Desmopressin 2 µg IV/SC (repeat no sooner than 6–8 h).",
      `D5W ${mlh(3)} (≈ −1 mmol/L per hour); Na every 1–2 h; check glucose.`,
      "Call IM/nephrology/ICU.",
    ]);

    const esc2 = ["Severe symptoms, any 3% NaCl, or Na < 120: monitored bed and senior review."];
    if (f.c_hf || f.c_cirr || f.ckd) esc2.push("Heart failure, cirrhosis or kidney failure: involve IM/nephrology early.");
    esc2.push("Na falling despite treatment, not rising after 24–48 h, or overcorrection.");
    if (f.cort === "low" || tag === "ai" || tag === "ai2") esc2.push("Adrenal insufficiency: endocrinology.");
    add("Call for help if", esc2);
  }
  return S;
}

function orders(R, f, mlh, bolus) {
  const o = [], tag = R.dx.tag, na = R.na;
  const stopDrugs = R.drugs.length ? `Stop or swap: <b>${R.drugs.join(", ")}</b> (discuss with the prescriber).` : "";
  const kTxt = R.hypoK ? "Replace potassium (KCl) — it raises Na as much as NaCl does: count it in the rise." : "";
  const nsBad = R.una != null && R.uk != null && R.una + R.uk > 154 ? `Urine Na + K = ${r0(R.una + R.uk)} (> 154): <b>0.9% saline will lower this Na</b>. Use 3% NaCl if you need to raise it.` : "";
  const furst = () => {
    if (R.ratio == null) return "Fluid restriction about 1 L/day (all fluids, IV drugs included) — send urine Na and K to size it.";
    const r = R.ratio.toFixed(2);
    if (R.ratio < 0.5) return `Fluid restriction <b>≤ 1 L/day</b> (urine-to-serum electrolyte ratio ${r}).`;
    if (R.ratio <= 1) return `Fluid restriction <b>≤ 500 mL/day</b> (ratio ${r}) — hard to keep; add solute early.`;
    return `Ratio ${r} > 1: <b>fluid restriction alone will fail</b> — start solute now.`;
  };
  const solute = "Add solute: <b>urea 15 g once daily</b> (up to 30 g/day) in juice, or <b>NaCl tablets 1–2 g three times daily + furosemide 20–40 mg daily</b>.";
  const later = "Still low after 48–72 h: empagliflozin 25 mg daily (off-label) or tolvaptan 7.5–15 mg in hospital with IM/endocrinology (no restriction for the first 24–48 h, ≤ 30 days, not in liver disease).";
  const restrict = R.brain ? "Stop free water and hypotonic fluids, but keep isotonic fluids — no strict fluid restriction with the brain at risk" : "Restrict fluid";
  const aquaWarn = "As the cause goes, ADH switches off and the kidney pours out water: urine output > 100 mL/h → Na now; desmopressin 2 µg if near the ceiling.";
  switch (tag) {
    case "glucose": o.push("Treat the hyperglycemia (DKA/HHS protocol); choose fluids by the corrected Na.", "The sodium will rise as glucose falls — that rise is expected, not overcorrection.", R.naEff < 135 ? "A water excess remains once glucose is normal: work it up then." : ""); break;
    case "solute": o.push("Don't treat the sodium. Calculate the osmolar gap (Calculators).", "Stop mannitol/glycine; dialysis if the kidneys can't clear it."); break;
    case "pseudo": o.push("No treatment for the sodium. Confirm on a blood gas analyser (direct electrode).", "Check triglycerides, total protein, protein electrophoresis."); break;
    case "nothypo": o.push("Don't give hypertonic saline. Recheck Na on a blood gas analyser; calculate the osmolar gap; check lipids/protein; ask about mannitol, glycine, IVIG."); break;
    case "siad": case "ddavp": {
      if (tag === "ddavp") o.push("Hold desmopressin until polyuria returns; then dose to need (never on a fixed schedule early after surgery).", `${restrict}.`, "When it wears off, urine output rises fast — Na every 2–4 h; a small re-dose (1 µg) may be needed to slow the rise.");
      if (tag === "siad" && f.c_sah) o.push(stopDrugs, "<b>SAH: no fluid restriction.</b> Keep euvolemic with 0.9% NaCl; NaCl tablets 1–2 g three times daily.", `3% NaCl ${mlh(0.5, 1)} if Na keeps falling; fludrocortisone 0.1–0.2 mg twice daily is reasonable.`, nsBad);
      else if (tag === "siad" && R.brain) {
        o.push(stopDrugs, "Treat the cause; stop hypotonic IV fluids.", `<b>Brain at risk: don't rely on fluid restriction.</b> ${restrict}.`, `Raise Na with solute: NaCl tablets 1–2 g three times daily, or urea 15–30 g/day; 3% NaCl ${mlh(0.5, 1)} if Na keeps falling or the neuro exam changes.`, "If weight falls, balance turns negative or urine output climbs, switch to the salt-wasting plan.", nsBad);
        if (f.cort !== "ok") o.push("Confirm cortisol is adequate before committing to SIADH.");
      }
      else if (tag === "siad") {
        o.push(stopDrugs, "Treat the cause: pain, nausea, pneumonia; stop hypotonic IV fluids.", furst());
        o.push(R.ratio != null && R.ratio > 1 || (R.uosm != null && R.uosm > 500) ? solute : `If Na rises < 2 mmol/L in 24–48 h: ${solute.replace("Add solute: ", "add ")}`);
        o.push(later, nsBad);
        if (f.c_pit) o.push("Pituitary: no desmopressin; check cortisol; watch for DI (polyuria + rising Na) after this phase.");
        if (f.cort !== "ok") o.push("Confirm cortisol is adequate before committing to SIADH.");
      }
      o.push(kTxt);
      break; }
    case "siadcsw":
      o.push("Decide volume within hours: weight, 48-h fluid balance, urea/Hct trend, urine output, IVC.", "Until clear: <b>don't restrict fluid</b> — keep euvolemic with 0.9% NaCl and give NaCl tablets 1–2 g three times daily.", `3% NaCl ${mlh(0.5, 1)} if Na keeps falling.`, "Euvolemic and stable → SIADH plan (still no restriction in SAH). Negative balance or polyuria → salt-wasting plan.", nsBad, kTxt);
      break;
    case "siadhypo":
      o.push(R.una != null && R.uk != null && R.una + R.uk > 154 ? "Urine Na + K > 154: skip the saline challenge — saline would lower Na if this is SIADH. Look harder at volume (orthostatics, urea, weight) and check FE urate." : `Saline challenge if no heart failure: 0.9% NaCl ${mlh(0.5, 1)} for 6–12 h, Na at 6 h. Rises → volume depletion (continue). Falls or flat with urine Na rising → SIADH (stop saline, restrict).`, stopDrugs, kTxt);
      break;
    case "csw":
      o.push("<b>Do not restrict fluid.</b>", `0.9% NaCl to restore volume (${mlh(1, 2)} to start), then replace urine output every 4–6 h with 0.9% NaCl.`, "NaCl tablets 1–2 g three or four times daily.", `${R.una != null && R.una > 154 ? `Urine Na ${R.una} > 154 — saline alone won't keep up: ` : "If Na keeps falling: "}3% NaCl ${mlh(0.5, 1)}.`, "Fludrocortisone 0.1–0.2 mg once or twice daily (watch K, BP, glucose, lungs).", "Strict input/output, daily weight, daily urine Na. Check cortisol.", kTxt);
      break;
    case "gi": case "vomit":
      o.push(`0.9% NaCl or balanced crystalloid ${mlh(0.5, 1)}; boluses if shocked.`, f.c_vomit ? "Antiemetic; replace NaCl and KCl; urine chloride < 20 confirms." : "Treat the losses.", kTxt, aquaWarn);
      break;
    case "renalloss": case "ai":
      o.push("Draw cortisol and ACTH (renin if primary is suspected).", "Unwell or hypotensive: <b>hydrocortisone 100 mg IV now</b>, then 50 mg every 6 h; don't wait for the result.", `0.9% NaCl ${mlh(0.5, 1)} for volume.`, "Review drugs: diuretics (occult), cisplatin, trimethoprim.", kTxt, "Hydrocortisone switches ADH off within hours → water diuresis: Na every 2–4 h.");
      break;
    case "ai2":
      o.push("Draw cortisol (and ACTH) now.", "Unwell, hypotensive or Na < 125: <b>hydrocortisone 100 mg IV</b>, then 50 mg every 6 h. Stable: morning cortisol ± ACTH stimulation test, then replacement.", `${restrict} meanwhile; no hypotonic fluids.`, "<b>Expect a water diuresis</b> within hours of hydrocortisone: Na every 2–4 h, hourly urine output, desmopressin 2 µg if near the ceiling.", kTxt);
      break;
    case "hypothyroid":
      o.push("Only myxedema lowers Na: thyroid replacement with endocrinology — give hydrocortisone first if cortisol is unknown.", "Treat as SIADH meanwhile (fluid restriction).", kTxt);
      break;
    case "thiazide":
      o.push("<b>Stop the thiazide permanently</b>; record it as an adverse reaction.", R.vol === "hypo" ? `Volume-depleted: 0.9% NaCl ${mlh(0.5, 1)}.` : "Euvolemic: fluid restriction about 1 L/day.", stopDrugs, "Replace K and Mg.", "The drug wears off over 1–3 days → water diuresis: hourly urine output; Na every 4 h.");
      break;
    case "diuretic":
      o.push("Hold the diuretic if you can.", R.vol === "hypo" ? `0.9% NaCl ${mlh(0.5, 1)}.` : "", kTxt, aquaWarn);
      break;
    case "hypervol":
      if (f.c_hf) o.push("Heart failure: fluid restriction 1–1.5 L/day; IV loop diuretic; stop thiazides; optimize heart failure drugs; no 0.9% saline.");
      if (f.c_cirr) o.push("Cirrhosis: stop diuretics (Na < 125); restrict fluid 1–1.5 L/day; albumin via hepatology; <b>no tolvaptan</b>; limit 8/24 h.");
      if (f.c_nephrotic) o.push("Nephrotic: fluid restriction and loop diuretic; nephrology.");
      if (!f.c_hf && !f.c_cirr && !f.c_nephrotic) o.push("Fluid restriction 1–1.5 L/day; loop diuretic if overloaded; no 0.9% saline. Find the edematous state (echo, LFTs, urine protein).");
      o.push("3% NaCl only for severe symptoms (with a loop diuretic).", kTxt);
      break;
    case "kidney":
      o.push("Fluid restriction; loop diuretic if overloaded; nephrology.", na < 125 ? "If dialysis is needed: ask for a low-sodium bath or CRRT with a set Na — standard dialysis corrects too fast." : "", kTxt);
      break;
    case "lowsolute": case "dilute": case "polydipsia":
      o.push(tag === "polydipsia" ? "Restrict water (about 1 L/day); treat the psychiatric illness; review drugs causing dry mouth." : "Stop the water source (beer); restrict fluid to about 1 L/day.", tag !== "polydipsia" ? "Thiamine 100 mg before any glucose; replace K, Mg, phosphate; feed gradually (refeeding risk)." : "", "No saline unless volume-depleted or symptomatic.", "<b>Very high overcorrection risk:</b> hourly urine output, Na every 2–4 h; desmopressin 2 µg as soon as urine output > 100 mL/h or Na rises faster than planned. Discuss a planned (proactive) desmopressin strategy with IM/nephrology.", kTxt);
      break;
    default:
      o.push("Send the urine tests and judge volume — the plan follows the cause.", stopDrugs, kTxt);
  }
  if (R.hypo && R.brain && !["csw", "siadcsw", "siad"].includes(tag)) o.push("Brain at risk: avoid hypotonic fluids and don't let the Na drift down; follow the neuro-ICU target.");
  if (R.hypo && f.c_postop) o.push("Use isotonic maintenance fluids (0.9% NaCl or balanced) — no hypotonic fluids.");
  return o.filter(Boolean);
}

/* =================================================================================== MANAGE: RENDER */
const URG = {
  emergency: ["red", "Emergency"], urgent: ["red", "Urgent"], acute: ["red", "Urgent — acute"], neuro: ["amber", "Neuro — treat actively"],
  close: ["amber", "Close monitoring"], routine: ["green", "Not urgent"], unknown: ["grey", "Pick symptoms"], none: ["grey", "Treat the cause"],
};
const SYM = { none: "no or mild symptoms", moderate: "moderately severe symptoms", severe: "severe symptoms", "": "symptoms not chosen" };

function renderManage() {
  const v = $("#vManage");
  v.innerHTML = `<div class="strip panel" id="strip"></div>
  <div class="unitsw"><span class="lab">Units</span>
    <div class="seg"><label><input type="radio" name="units" value="si"${ST.units === "si" ? " checked" : ""}><span>SI (mmol/L, µmol/L)</span></label><label><input type="radio" name="units" value="conv"${ST.units === "conv" ? " checked" : ""}><span>Conventional (mg/dL)</span></label></div>
    <button type="button" class="tbtn" data-clear>Clear patient</button></div>
  <div class="mg"><div id="mform">${formHTML()}</div><div class="panel plan" id="plan" aria-live="polite"></div></div>`;
  updatePlan();
}

function volHint() {
  const f = F(), el = $("#volHint");
  if (!el) return;
  const lo = VOL_LOW.filter(([id]) => f[id]).length, hi = VOL_HIGH.filter(([id]) => f[id]).length;
  el.textContent = !lo && !hi ? "Tick what you find." : hi ? `Clues point to HIGH volume (${hi} sign${hi > 1 ? "s" : ""}).` : lo >= 2 ? `Clues point to LOW volume (${lo} signs).` : "One sign of low volume — not enough on its own; trend weight and balance.";
}

function updatePlan() {
  const R = compute(F());
  const p = $("#plan"), strip = $("#strip");
  volHint();
  const pr = $("#pitRow"); if (pr) pr.hidden = !F().c_pit;
  if (R.empty) {
    strip.innerHTML = `<span class="sl">Type the serum sodium to start.</span>`;
    p.innerHTML = `<div class="empty"><b>Your plan appears here</b>Start with the sodium in step 1, then work down. Every box you fill sharpens the diagnosis and the orders.</div>`;
    return;
  }
  if (R.notLow) {
    strip.innerHTML = `<span class="sl">Na ${R.na}: not hyponatremia.</span>`;
    p.innerHTML = `<div class="empty"><b>Sodium ${R.na} is not low</b>${R.na > 145 ? `High sodium with polyuria and dilute urine? See <a href="#triad">SIADH · CSW · DI</a> for diabetes insipidus.` : "This tool is for Na below 135."}</div>`;
    return;
  }
  const [uc, ul] = URG[R.urg];
  strip.innerHTML = `<span class="urg ${uc}">${ul}</span>
    <span class="sl">Na</span><span class="sv">${R.na}</span>${R.corr != null ? `<span class="sl">corrected ${fmt(R.corr)}</span>` : ""}
    <span class="chip">${R.hypo ? R.grade : "not hypotonic"}</span>
    ${R.hypo ? `<span class="sl">ceiling at 24 h</span><span class="sv" style="color:var(--lesion)">${R.na + R.lim24}</span>` : ""}
    <a class="tbtn" href="#plan" data-jump="plan" style="margin-left:auto">See plan ↓</a>`;
  const S = plan(R, F());
  const summary = R.hypo
    ? `Na ${R.na} (${R.grade}${R.corr != null ? `, corrected ${fmt(R.corr)}` : ""}) · ${R.acute ? "acute" : "chronic/unknown"} · ${SYM[R.sym]} · ${R.highRisk ? "high" : "standard"} ODS risk.`
    : `Na ${R.na}, but not hypotonic.`;
  p.innerHTML = `<div class="pl-head"><span class="urg ${uc}">${ul}</span><h3>${R.dx.title}</h3><p>${summary}</p></div>
    ${S.map(s => `<div class="pl-sec ${s.cls}"><h4>${s.t}</h4>${s.html || ""}${s.items.length ? `<ul class="order">${s.items.map(i => `<li${/^<b>Very high|^Urine Na \+ K|overcorrection/i.test(i) ? ' class="warn"' : ""}>${i}</li>`).join("")}</ul>` : ""}</div>`).join("")}
    <div class="pl-actions"><button type="button" class="tbtn primary" data-copyplan>Copy plan</button><button type="button" class="tbtn" data-tostart>Start Na tracker at ${R.na}</button><button type="button" class="tbtn" onclick="window.print()">Print</button></div>`;
}

function planText() {
  const p = $("#plan");
  if (!p) return "";
  const out = [];
  out.push($(".pl-head h3", p)?.textContent || "", $(".pl-head p", p)?.textContent || "", "");
  $$(".pl-sec", p).forEach(sec => {
    out.push(($("h4", sec)?.textContent || "").toUpperCase());
    $$(".numb", sec).forEach(n => out.push(`  ${$("span", n).textContent}: ${$("b", n).textContent}`));
    $$(".dxl li", sec).forEach(li => out.push(`  - ${li.innerText.replace(/\s*\n\s*/g, " — ")}`));
    $$(".bcol", sec).forEach(c => out.push(`  ${$("h5", c).innerText.replace(/\s*\n\s*/g, ": ")}`));
    $$(".order li", sec).forEach(li => out.push(`  - ${li.textContent}`));
    $$(":scope > p", sec).forEach(pp => out.push(`  ${pp.textContent}`));
    out.push("");
  });
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

async function copyText(text, btn) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove();
  }
  if (btn) { const t = btn.textContent; btn.textContent = ok ? "Copied" : "Couldn't copy"; setTimeout(() => { btn.textContent = t; }, 1600); }
}

/* =================================================================================== SORTER (triad page) */
const SORT = { na: "low", uop: "", uosm: "", una: "", vol: "", ddavp: "no", brain: "" };
function sorterHTML() {
  const g = (id, opts, lab) => `<p class="qlab">${lab}</p><div class="seg">${opts.map(([v, t]) => `<label><input type="radio" name="s-${id}" data-s="${id}" value="${v}"${SORT[id] === v ? " checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
  return `${g("na", [["low", "Low (< 135)"], ["normal", "Normal"], ["high", "High (> 145)"]], "Serum sodium")}
  ${g("uop", [["norm", "Normal or low"], ["high", "High (> 3 L/day)"]], "Urine output")}
  ${g("uosm", [["lt100", "< 100"], ["mid", "100–300"], ["gt300", "> 300"]], "Urine osmolality (mOsm/kg)")}
  ${g("una", [["lo", "≤ 30"], ["hi", "> 30"]], "Urine sodium (mmol/L)")}
  ${g("vol", [["low", "Low"], ["normal", "Normal"], ["high", "High"], ["unsure", "Not sure"]], "Volume")}
  ${g("ddavp", [["no", "No"], ["yes", "Yes"]], "Desmopressin given?")}
  ${g("brain", [["no", "No"], ["yes", "Yes"]], "Brain disease (SAH, TBI, meningitis, surgery)?")}
  <div class="out" id="sortOut" style="margin-top:14px"></div>`;
}
function sorterResult() {
  const s = SORT;
  let cls = "", h = "", p = "";
  if (s.na === "high") {
    if (s.uop === "high" && (s.uosm === "lt100" || s.uosm === "mid")) { h = "Diabetes insipidus (AVP deficiency) likely"; p = "Polyuria, dilute urine, high Na. Confirm: urine osm below serum osm; a dose of desmopressin raises urine osm by > 50%. Treat with desmopressin and water; replace losses."; }
    else if (s.uop === "high" && s.uosm === "gt300") { h = "Osmotic diuresis"; p = "Concentrated polyuria with high Na: mannitol, glucose, urea (high-protein feeds, recovering AKI). Replace free water; stop the osmole."; }
    else if (!s.uop || !s.uosm) { h = "Pick urine output and urine osmolality"; }
    else { h = "Water deficit or salt gain"; p = "Not drinking, insensible losses, hypertonic saline or bicarbonate. Replace free water (the free water deficit is in the app's Score calculators)."; }
    cls = "warn";
  } else if (s.na === "normal") {
    h = "Not hyponatremia"; p = s.uop === "high" && s.uosm && s.uosm !== "gt300" ? "Polyuria with dilute urine and a normal Na: early DI or primary polydipsia — trend the Na every 4–6 h." : "Trend the sodium if the situation is evolving.";
  } else {
    if (s.ddavp === "yes") { h = "Desmopressin-induced hyponatremia"; p = "Antidiuresis plus water. Hold the next dose until polyuria returns; restrict fluid; expect a fast rise when it wears off."; cls = "warn"; }
    else if (s.uosm === "lt100") { h = "Water excess being excreted"; p = `Primary polydipsia, low solute intake, or a water diuresis that has begun (recovery, cause removed). ${s.uop === "high" ? "<b>Urine output high: Na will rise fast — overcorrection risk; check Na now.</b>" : "Restrict water; watch the urine output."}`; cls = "warn"; }
    else if (!s.una) { h = "Pick the urine sodium"; p = "Urine Na separates sodium-holding states (≤ 30) from SIADH and salt wasting (> 30)."; }
    else if (s.una === "lo") { h = "Not SIADH or salt wasting"; p = "The kidney is holding sodium: low effective volume — GI or third-space losses, or heart failure, cirrhosis, nephrotic syndrome. (Or SIADH on a tiny salt intake.)"; }
    else if (s.vol === "low" || (s.uop === "high" && s.vol !== "high" && s.vol !== "normal")) {
      if (s.brain === "yes") { h = "Cerebral salt wasting"; p = "Salty urine with low volume after brain injury. Exclude diuretics and adrenal insufficiency. Replace salt and water (0.9%/3% NaCl, salt tablets, fludrocortisone). <b>Never restrict fluid.</b>"; cls = "warn"; }
      else { h = "Renal salt loss"; p = "Diuretics (including occult), primary adrenal insufficiency, salt-losing nephropathy, vomiting with bicarbonaturia. Check cortisol, K, urine chloride."; }
    }
    else if (s.vol === "normal") { h = "SIADH"; p = `After excluding cortisol deficiency, severe hypothyroidism, desmopressin and diuretics. Fluid restriction${s.brain === "yes" ? " — <b>but not in SAH</b>; use salt instead" : ""}, then solute. ${s.uop === "high" ? "High urine output is unusual for SIADH — recheck volume (salt wasting?)." : ""}`; }
    else if (s.vol === "high") { h = "Edematous state or kidney failure"; p = "Urine Na > 30 with edema: kidney disease or diuretics. Fluid restriction, loop diuretic."; }
    else { h = s.brain === "yes" ? "SIADH or salt wasting — volume decides" : "SIADH or volume depletion — volume decides"; p = s.brain === "yes" ? "Weigh daily, total the 48-h balance, trend urea and hematocrit. Until clear, <b>treat as salt wasting</b>: no restriction, salt and isotonic fluid." : "Saline challenge (0.5–1 mL/kg/h 0.9% NaCl, Na at 6 h) unless urine Na + K > 154."; }
  }
  const o = $("#sortOut");
  if (o) { o.className = `out ${cls}`; o.innerHTML = `<b class="big">${h}</b>${p ? `<p>${p}</p>` : ""}`; }
}

/* =================================================================================== CALCULATORS */
const CF = (id, def) => ST.cv[id] ?? def;
const cnum = (id, label, unit, def = "", hint = "") => `<label class="fld"><span>${label}</span><div class="inu"><input type="number" inputmode="decimal" step="any" data-c="${id}" value="${esc(CF(id, def))}">${unit ? `<em>${unit}</em>` : ""}</div>${hint ? `<small>${hint}</small>` : ""}</label>`;
const csel = (id, label, opts, def) => `<label class="fld"><span>${label}</span><select data-c="${id}">${opts.map(([v, t]) => `<option value="${v}"${String(CF(id, def)) === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
const cv = id => { const el = document.querySelector(`[data-c="${id}"]`); return num(el ? el.value : CF(id, "")); };
const FLUIDS = { "513": "3% NaCl (Na 513)", "154": "0.9% NaCl (Na 154)", "134": "Lactated Ringer's (Na 130 + K 4)", "145": "Plasma-Lyte 148 (Na 140 + K 5)", "77": "0.45% NaCl (Na 77)", "0": "Dextrose 5% / water (0)", "custom": "Custom (type Na + K below)" };
const CONC = { "4": "23.4% NaCl (4 mmol/mL)", "3.42": "20% NaCl (3.42 mmol/mL)", "2.5": "14.6% NaCl (2.5 mmol/mL)", "2": "11.7% NaCl (2 mmol/mL)" };

const CALCS = [
  { id: "cna", t: "Sodium corrected for glucose", d: "Hyperglycemia pulls water out of cells and dilutes the sodium.",
    f: () => `<div class="fgrid">${cnum("cna_na", "Serum Na", "mmol/L")}${cnum("cna_g", "Glucose", "")}${csel("cna_u", "Glucose unit", [["mmol", "mmol/L"], ["mg", "mg/dL"]], "mmol")}</div>`,
    c: () => { const na = cv("cna_na"), g0 = cv("cna_g"); if (na == null || g0 == null) return null; const g = CF("cna_u", "mmol") === "mmol" ? g0 * 18.016 : g0;
      if (g <= 100) return { big: `${fmt(na)} mmol/L`, p: ["Glucose is not raised — no correction."] };
      const h = na + 2.4 * (g - 100) / 100, k = na + 1.6 * (g - 100) / 100;
      return { big: `${fmt(h)} mmol/L`, cls: h >= 135 ? "ok" : "", p: [`Hillier (2.4 per 100 mg/dL above 100): ${fmt(h)}. Older Katz factor (1.6): ${fmt(k)}.`, h >= 135 ? "The low sodium is explained by the glucose." : "A true water excess remains after allowing for glucose."] }; },
    fm: "Corrected Na = Na + 2.4 × (glucose mg/dL − 100) ÷ 100" },
  { id: "osm", t: "Serum osmolality and gaps", d: "Is the patient really hypotonic? Is there an unmeasured osmole?",
    f: () => `<div class="fgrid">${csel("osm_u", "Units", [["si", "SI (mmol/L)"], ["conv", "mg/dL"]], "si")}${cnum("osm_na", "Na", "mmol/L")}${cnum("osm_g", "Glucose", "")}${cnum("osm_ur", "Urea / BUN", "")}${cnum("osm_m", "Measured osmolality", "mOsm/kg")}</div>`,
    c: () => { const si = CF("osm_u", "si") === "si", na = cv("osm_na"), g = cv("osm_g"), ur = cv("osm_ur"), m = cv("osm_m"); if (na == null || g == null || ur == null) return null;
      const gm = si ? g : g / 18.016, um = si ? ur : ur / 2.801; const calc = 2 * na + gm + um, effC = 2 * na + gm;
      const p = [`Calculated ${fmt(calc)} · effective (tonicity, without urea) ${fmt(effC)} mOsm/kg.`];
      let cls = "";
      if (m != null) { const gap = m - calc; p.push(`Osmolar gap ${fmt(gap)} (normal < 10). Effective measured osmolality ${fmt(m - um)}.`); if (gap >= 10) { cls = "warn"; p.push("Gap ≥ 10: unmeasured osmoles — mannitol, glycine, sorbitol, ethanol, methanol, ethylene glycol, IVIG sugars."); } if (m - um < 275) p.push("Effective osmolality < 275: hypotonic."); else p.push("Not hypotonic — pseudohyponatremia or extra osmoles."); }
      return { big: `${fmt(m ?? calc)} mOsm/kg`, cls, p }; },
    fm: "2 × Na + glucose + urea (mmol/L) · mg/dL: 2 × Na + glucose/18 + BUN/2.8" },
  { id: "adro", t: "What will a litre of this fluid do?", d: "Adrogué–Madias: change in serum Na from 1 L of infusate (ignores urine losses — real rises are often bigger).",
    f: () => `<div class="fgrid">${cnum("ad_wt", "Weight", "kg")}${csel("ad_sex", "Sex", [["m", "Male"], ["f", "Female"]], "m")}${csel("ad_old", "Age", [["n", "Under 65"], ["y", "65 or older"]], "n")}${cnum("ad_na", "Serum Na", "mmol/L")}${csel("ad_fl", "Fluid", Object.entries(FLUIDS), "513")}${cnum("ad_cus", "Custom Na + K", "mmol/L")}${cnum("ad_k", "KCl added", "mmol/L", "0")}${cnum("ad_goal", "Rise wanted", "mmol/L", "6")}</div>`,
    c: () => { const wt = cv("ad_wt"), na = cv("ad_na"); if (!wt || na == null) return null; const fl = CF("ad_fl", "513"); const base = fl === "custom" ? cv("ad_cus") : Number(fl); if (base == null) return null;
      const inf = base + (cv("ad_k") || 0), tbw = wt * TBWF(CF("ad_sex", "m"), CF("ad_old", "n") === "y"), d = adrogue(inf, na, tbw), goal = cv("ad_goal");
      const p = [`Total body water ${fmt(tbw)} L. Infusate Na + K ${fmt(inf)} mmol/L.`];
      if (goal && d > 0) { const L = goal / d; p.push(`For +${goal}: about ${r0(L * 1000)} mL (${r0(L * 1000 / 24)} mL/h over 24 h).`); }
      if (d < 0) p.push("This fluid will LOWER the sodium.");
      if (fl === "154") p.push("In SIADH, if urine Na + K > 154 the kidney excretes this salt in less water — Na can fall instead.");
      p.push("Recheck Na after 2–4 h: aquaresis makes the real rise larger.");
      return { big: `${d >= 0 ? "+" : ""}${fmt(d)} mmol/L per litre`, cls: d < 0 ? "warn" : "", p }; },
    fm: "ΔNa = (infusate Na + K − serum Na) ÷ (TBW + 1); TBW = weight × 0.6 men, 0.5 women; 0.5 and 0.45 if ≥ 65" },
  { id: "bolus", t: "3% NaCl bolus and infusion", d: "Doses from the European guideline and the SALSA trial.",
    f: () => `<div class="fgrid">${cnum("bo_wt", "Weight", "kg")}${cnum("bo_na", "Serum Na", "mmol/L")}${csel("bo_sex", "Sex", [["m", "Male"], ["f", "Female"]], "m")}${csel("bo_old", "Age", [["n", "Under 65"], ["y", "65 or older"]], "n")}</div>`,
    c: () => { const wt = cv("bo_wt"); if (!wt) return null; const na = cv("bo_na"); const b = Math.min(150, Math.max(50, r10(2 * wt)));
      const p = [`Bolus: 3% NaCl <b>${b} mL over 20 min</b> (2 mL/kg, max 150). Repeat up to 3 times for severe symptoms until Na +5.`, `Infusion: ${r0(0.5 * wt)}–${r0(wt)} mL/h (0.5–1 mL/kg/h) ≈ +0.5 to +1 mmol/L per hour.`];
      if (na != null) { const tbw = wt * TBWF(CF("bo_sex", "m"), CF("bo_old", "n") === "y"); p.push(`Expected rise per bolus ≈ ${fmt(adrogue(513, na, tbw) * b / 1000)} mmol/L (before urine losses).`); }
      p.push("Rule of thumb: 1 mL/kg of 3% raises Na about 1 mmol/L.");
      return { big: `${b} mL`, p }; },
    fm: "3% NaCl = 513 mmol/L Na" },
  { id: "furst", t: "Will fluid restriction work?", d: "Urine-to-serum electrolyte ratio (Furst) for SIADH.",
    f: () => `<div class="fgrid">${cnum("fu_una", "Urine Na", "mmol/L")}${cnum("fu_uk", "Urine K", "mmol/L")}${cnum("fu_sna", "Serum Na", "mmol/L")}</div>`,
    c: () => { const a = cv("fu_una"), b = cv("fu_uk"), s = cv("fu_sna"); if (a == null || b == null || !s) return null; const r = (a + b) / s;
      const p = r < 0.5 ? ["Restrict to about 1 L/day. Expected to work."] : r <= 1 ? ["Restrict to about 500 mL/day — hard to keep. Add solute (urea, or salt + loop) early."] : ["Restriction alone will fail. Start urea or salt tablets + furosemide now."];
      if (a + b > 154) p.push(`Urine Na + K = ${fmt(a + b)} > 154: 0.9% saline would lower this patient's Na.`);
      return { big: r.toFixed(2), cls: r > 1 ? "warn" : r < 0.5 ? "ok" : "", p }; },
    fm: "(urine Na + urine K) ÷ serum Na · < 0.5 → ≤ 1 L/day · 0.5–1 → ≤ 500 mL/day · > 1 → won't work" },
  { id: "efwc", t: "Electrolyte-free water clearance", d: "Is the kidney losing or keeping free water right now?",
    f: () => `<div class="fgrid">${cnum("ef_v", "Urine output", "mL/h")}${cnum("ef_una", "Urine Na", "mmol/L")}${cnum("ef_uk", "Urine K", "mmol/L")}${cnum("ef_sna", "Serum Na", "mmol/L")}</div>`,
    c: () => { const v = cv("ef_v"), a = cv("ef_una"), b = cv("ef_uk"), s = cv("ef_sna"); if (v == null || a == null || b == null || !s) return null; const e = v * (1 - (a + b) / s);
      return { big: `${e >= 0 ? "+" : ""}${r0(e)} mL/h`, cls: e > 100 ? "warn" : "", p: [e > 0 ? `The kidney is excreting ${r0(e)} mL/h of free water — Na will rise by itself${e > 100 ? "; <b>watch for overcorrection</b>" : ""}.` : `The kidney is retaining ${r0(-e)} mL/h of free water — Na will fall with any free water intake.`, `≈ ${fmt(e * 24 / 1000)} L/day.`] }; },
    fm: "EFWC = V × (1 − (urine Na + urine K) ÷ serum Na)" },
  { id: "fe", t: "Fractional excretions", d: "Fill the pairs you have; serum and urine of each pair in the same unit.",
    f: () => `<div class="fgrid">${cnum("fe_scr", "Serum creatinine", "")}${cnum("fe_ucr", "Urine creatinine", "")}${cnum("fe_sna", "Serum Na", "mmol/L")}${cnum("fe_una", "Urine Na", "mmol/L")}${cnum("fe_sur", "Serum urea/BUN", "")}${cnum("fe_uur", "Urine urea", "")}${cnum("fe_sua", "Serum uric acid", "")}${cnum("fe_uua", "Urine uric acid", "")}</div>`,
    c: () => { const sc = cv("fe_scr"), uc = cv("fe_ucr"); if (!sc || !uc) return null; const fe = (u, s) => (u != null && s) ? 100 * (u * sc) / (s * uc) : null;
      const na = fe(cv("fe_una"), cv("fe_sna")), ur = fe(cv("fe_uur"), cv("fe_sur")), ua = fe(cv("fe_uua"), cv("fe_sua")); const p = [];
      if (na != null) p.push(`FE Na ${fmt(na)}% — ${na < 0.5 ? "< 0.5%: sodium-holding (low effective volume)" : "> 0.5%: consistent with SIADH or renal salt loss"} (unreliable on diuretics).`);
      if (ur != null) p.push(`FE urea ${fmt(ur)}% — ${ur > 55 ? "> 55%: favours SIADH" : ur < 35 ? "< 35%: favours volume depletion (useful on diuretics)" : "35–55%: indeterminate"}.`);
      if (ua != null) p.push(`FE urate ${fmt(ua)}% — ${ua > 12 ? "> 12%: favours SIADH (or salt wasting; recheck after correction — stays high in CSW)" : ua < 8 ? "< 8%: favours volume depletion" : "8–12%: indeterminate"}.`);
      if (!p.length) return null;
      return { big: [na != null ? `Na ${fmt(na)}%` : "", ur != null ? `urea ${fmt(ur)}%` : "", ua != null ? `urate ${fmt(ua)}%` : ""].filter(Boolean).join(" · "), p }; },
    fm: "FE X = (urine X × serum creatinine) ÷ (serum X × urine creatinine) × 100" },
  { id: "sol", t: "Solute and urine volume", d: "Why low-solute patients can't excrete water — and how urea helps.",
    f: () => `<div class="fgrid">${cnum("so_wt", "Weight", "kg")}${cnum("so_load", "Daily solute", "mOsm/day", "", "Blank = 10 mOsm/kg (normal diet); beer and toast ≈ 250")}${cnum("so_uo", "Urine osmolality", "mOsm/kg")}${cnum("so_urea", "Urea to add", "g/day", "15")}</div>`,
    c: () => { const uo = cv("so_uo"); const wt = cv("so_wt"); const load = cv("so_load") ?? (wt ? wt * 10 : null); if (!uo || !load) return null; const v = load / uo, add = (cv("so_urea") || 0) * 1000 / 60;
      return { big: `${fmt(v)} L/day`, p: [`Maximum urine volume = ${r0(load)} ÷ ${uo}. Fluid intake above this (plus ~0.5 L insensible losses) lowers the Na.`, add ? `With urea ${cv("so_urea")} g (+${r0(add)} mOsm): ${fmt((load + add) / uo)} L/day.` : ""].filter(Boolean) }; },
    fm: "Urine volume = solute excreted ÷ urine osmolality · 1 g urea = 16.7 mOsm" },
  { id: "mix", t: "Making ~3% NaCl on the ward", d: "Only if commercial 3% is unavailable. Concentrated NaCl is a high-alert drug: pharmacy or a second person checks the calculation and the label.",
    f: () => `<div class="fgrid">${cnum("mx_v", "0.9% NaCl bag", "mL", "500")}${csel("mx_c", "Concentrated NaCl", Object.entries(CONC), "4")}</div>`,
    c: () => { const V = cv("mx_v"), c = Number(CF("mx_c", "4")); if (!V) return null; const x = V * (0.513 - 0.154) / (c - 0.513), fin = (0.154 * V + c * x) / (V + x);
      return { big: `Add ${r1(x)} mL`, cls: "warn", p: [`To ${V} mL of 0.9% NaCl add ${r1(x)} mL of ${CONC[String(c)] || c + " mmol/mL"} → ${r0(V + x)} mL at ${r0(fin * 1000)} mmol/L (≈ 3%).`, "Check the bag can hold the extra volume. Label it clearly and have a second person check."] }; },
    fm: "added mL = V × (0.513 − 0.154) ÷ (concentrate mmol/mL − 0.513)" },
];

function renderCalc() {
  $("#vCalc").innerHTML = `<div class="vhead"><h2>Calculators</h2><p>Bedside arithmetic for hyponatremia. Every formula is an estimate — the sodium you measure wins. (Free water deficit and sodium deficit also live in the app's Score calculators.)</p></div>
  <div class="calcs">${CALCS.map(c => `<section class="panel calc" data-calc="${c.id}"><h3>${c.t}</h3><p>${c.d}</p>${c.f()}<div class="out" data-out="${c.id}"></div><div class="formula">${c.fm}</div></section>`).join("")}</div>`;
  CALCS.forEach(runCalc);
}
function runCalc(c) {
  const o = $(`[data-out="${c.id}"]`);
  if (!o) return;
  let r = null;
  try { r = c.c(); } catch (e) { r = null; }
  if (!r) { o.className = "out"; o.innerHTML = `<span class="note">Fill in the boxes.</span>`; return; }
  o.className = `out ${r.cls || ""}`;
  o.innerHTML = `<b class="big">${r.big}</b>${(r.p || []).map(x => `<p>${x}</p>`).join("")}`;
}

/* =================================================================================== NA TRACKER */
const pad = n => String(n).padStart(2, "0");
const localDT = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const showDT = t => { const d = new Date(t); return `${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const sorted = () => [...ST.tr.entries].sort((a, b) => a.t - b.t);
function naAt(E, t) { // linear interpolation between logged values
  if (t <= E[0].t) return E[0].na;
  for (let i = 1; i < E.length; i++) if (E[i].t >= t) { const a = E[i - 1], b = E[i]; return a.na + (b.na - a.na) * (t - a.t) / (b.t - a.t); }
  return E[E.length - 1].na;
}
function trackerStatus() {
  const E = sorted(), T = ST.tr;
  if (!E.length) return { cls: "info", h: "No values yet", p: "Add the first sodium (the baseline), or start from Manage a patient." };
  const lim24 = T.highRisk ? 8 : 10, lim48 = T.highRisk ? 16 : 18;
  const b = E[0], L = E[E.length - 1];
  const end24 = b.t + 24 * 3.6e6;
  if (E.length === 1) return { cls: "info", h: `Baseline ${b.na}`, p: `Ceiling ${b.na + lim24} until ${showDT(end24)}; ${b.na + lim48} by ${showDT(b.t + 48 * 3.6e6)}. Goal ${b.na + 4}–${b.na + 6} at 24 h.` };
  const hrs = (L.t - b.t) / 3.6e6, rise = L.na - b.na;
  let allowed, label, windowRise = rise;
  if (hrs <= 24) { allowed = lim24; label = "first 24 h"; }
  else if (hrs <= 48) { allowed = lim48; label = "first 48 h"; }
  else { allowed = 8; label = "last 24 h"; windowRise = L.na - naAt(E, L.t - 24 * 3.6e6); }
  const room = allowed - windowRise;
  // projected rise at 24 h: what's done so far plus the most recent rate (so a planned bolus-phase jump doesn't over-alarm)
  const P = E[E.length - 2], gap = (L.t - P.t) / 3.6e6;
  const recent = gap >= 1 ? (L.na - P.na) / gap : rise / hrs;
  const pace = hrs >= 2 && hrs < 24 ? rise + Math.max(0, recent) * (24 - hrs) : null;
  const wt = num(F().wt);
  const resc = `Stop sodium-raising fluids; desmopressin 2 µg IV/SC; D5W ${wt ? r0(3 * wt) + " mL/h" : "3 mL/kg/h"}; Na every 1–2 h; call IM/nephrology/ICU.`;
  const acute = T.acute ? " (Documented acute: the ceiling matters less.)" : "";
  if (L.na >= 130 && rise <= allowed && hrs <= 48) return { cls: "ok", h: `Na ${L.na}: reached 130`, p: `Rise +${fmt(rise)} in ${fmt(hrs)} h, inside the ${label} ceiling (+${allowed}). Keep any further rise gentle; switch to the maintenance plan.` };
  if (windowRise > allowed) return { cls: "bad", h: `Over the ceiling by ${fmt(windowRise - allowed)}`, p: `+${fmt(windowRise)} in the ${label} (limit +${allowed}).${acute} ${resc}` };
  if (room <= 2 && hrs < 24) return { cls: "warn", h: `Near the ceiling — ${fmt(room)} mmol/L of room left`, p: `+${fmt(rise)} in ${fmt(hrs)} h; ceiling ${b.na + allowed} until ${showDT(end24)}. Stop active sodium-raising treatment, check urine output; desmopressin 2 µg if it is high.${acute}` };
  if (pace != null && pace > allowed) return { cls: "warn", h: `On pace for +${fmt(pace)} at 24 h`, p: `Faster than the ceiling (+${allowed}). Slow down: stop or reduce hypertonic/isotonic saline; check urine output.${acute}` };
  if (rise < 0) return { cls: "warn", h: `Falling: ${fmt(rise)} since baseline`, p: "Reassess the cause and the fluids (hypotonic fluids? saline in SIADH with urine Na + K > 154?)." };
  if (hrs >= 12 && hrs <= 24 && pace != null && pace < 4) return { cls: "warn", h: `Slow: on pace for +${fmt(pace)} at 24 h`, p: "Below the 4–6 goal. Review the plan — under-correction is linked to worse outcomes." };
  return { cls: "ok", h: `On track: +${fmt(windowRise)} in the ${label}`, p: `Ceiling ${hrs <= 24 ? b.na + lim24 : hrs <= 48 ? b.na + lim48 : fmt(naAt(E, L.t - 24 * 3.6e6) + 8)}${hrs <= 24 ? ` until ${showDT(end24)}` : ""}. ${pace != null ? `Pace ≈ +${fmt(pace)} per 24 h.` : ""}` };
}
function chartSVG() {
  const E = sorted(), T = ST.tr;
  if (!E.length) return "";
  const lim24 = T.highRisk ? 8 : 10, lim48 = T.highRisk ? 16 : 18;
  const b = E[0], hrsMax = Math.max(24, ...E.map(e => (e.t - b.t) / 3.6e6));
  const X = Math.min(72, Math.ceil(hrsMax / 12) * 12);
  const nas = E.map(e => e.na);
  const yLo = Math.floor(Math.min(...nas, b.na) - 2), yHi = Math.ceil(Math.max(...nas, b.na + (X > 24 ? lim48 : lim24)) + 2);
  const W = 560, H = 260, L = 40, R = 14, Tp = 14, B = 30;
  const x = h => L + (W - L - R) * h / X, y = v => Tp + (H - Tp - B) * (yHi - v) / (yHi - yLo);
  let g = "";
  for (let v = Math.ceil(yLo / 2) * 2; v <= yHi; v += 2) g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  for (let h = 0; h <= X; h += 6) g += `<text x="${x(h)}" y="${H - 10}" text-anchor="middle">${h}h</text>`;
  const goal = `<polygon class="goal" points="${x(0)},${y(b.na)} ${x(24)},${y(b.na + 4)} ${x(24)},${y(b.na + 6)}"/>`;
  let ceil = `M${x(0)},${y(b.na + lim24)} H${x(Math.min(24, X))}`;
  if (X > 24) ceil += ` V${y(b.na + lim48)} H${x(Math.min(48, X))}`;
  const pts = E.map(e => [x((e.t - b.t) / 3.6e6), y(e.na), e]);
  const over = e => { const h = (e.t - b.t) / 3.6e6; return h <= 24 ? e.na - b.na > lim24 : h <= 48 ? e.na - b.na > lim48 : false; };
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sodium over time against the correction ceiling">${g}
    <line class="ax" x1="${L}" x2="${L}" y1="${Tp}" y2="${H - B}"/><line class="ax" x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}"/>
    ${goal}<path class="ceil" d="${ceil}"/>
    <text class="cl" x="${x(Math.min(24, X)) - 4}" y="${y(b.na + lim24) - 6}" text-anchor="end">ceiling +${lim24}</text>
    <text class="gl" x="${x(24) + 4}" y="${y(b.na + 5) + 4}">goal</text>
    ${pts.length > 1 ? `<polyline class="line" points="${pts.map(p => `${p[0]},${p[1]}`).join(" ")}"/>` : ""}
    ${pts.map(p => `<circle class="pt${over(p[2]) ? " over" : ""}" cx="${p[0]}" cy="${p[1]}" r="5"><title>${p[2].na} at ${showDT(p[2].t)}</title></circle>`).join("")}
  </svg>`;
}
function renderTracker() {
  const T = ST.tr, E = sorted(), st = trackerStatus();
  const b = E[0];
  $("#vTracker").innerHTML = `<div class="vhead"><h2>Sodium tracker</h2><p>Log each sodium with its time. The tracker counts the rise from the first value in rolling windows and warns before you pass the ceiling. Saved on this device only.</p></div>
  <div class="trk">
    <div>
      <div class="status ${st.cls}"><b>${st.h}</b><p>${st.p}</p></div>
      <div class="panel">
        <div class="trow">
          <label class="fld"><span>Time</span><input type="datetime-local" id="trT" value="${localDT(Date.now())}"></label>
          <label class="fld"><span>Sodium</span><div class="inu"><input type="number" inputmode="decimal" step="any" id="trNa"><em>mmol/L</em></div></label>
          <label class="fld" style="flex-basis:180px"><span>Note (optional)</span><input type="text" id="trN" maxlength="60" placeholder="after bolus 2 · UOP 150 mL/h"></label>
          <button type="button" class="tbtn primary" data-tradd>Add</button>
        </div>
        <div class="seg chk" style="margin-top:12px">
          <label><input type="checkbox" data-trset="highRisk"${T.highRisk ? " checked" : ""}><span>High ODS risk (limit 8)</span></label>
          <label><input type="checkbox" data-trset="acute"${T.acute ? " checked" : ""}><span>Documented acute (&lt; 48 h)</span></label>
        </div>
      </div>
      ${E.length ? `<div class="tblw"><table class="fit"><thead><tr><th>Time</th><th>Na</th><th>Since first</th><th>Hours</th><th>Note</th><th></th></tr></thead><tbody>
        ${E.map((e, i) => { const h = (e.t - b.t) / 3.6e6, d = e.na - b.na; return `<tr><td>${showDT(e.t)}</td><td>${e.na}</td><td>${i ? (d >= 0 ? "+" : "") + fmt(d) : "baseline"}</td><td>${i ? fmt(h) : "0"}</td><td>${esc(e.note || "")}</td><td class="del"><button type="button" class="xbtn" data-trdel="${e.id}" aria-label="Delete">✕</button></td></tr>`; }).join("")}
      </tbody></table></div>
      <button type="button" class="tbtn danger" data-trclear>Clear all values</button>` : ""}
    </div>
    <div class="panel chart">${E.length ? chartSVG() : `<p class="note">The chart appears after the first value: the dashed red line is the ceiling, the green wedge the goal path to +4–6 at 24 h.</p>`}
      ${E.length ? `<p class="note">Dashed red: ceiling (+${T.highRisk ? 8 : 10} by 24 h, +${T.highRisk ? 16 : 18} by 48 h). Green wedge: goal path. Red dots: over the ceiling.</p>` : ""}</div>
  </div>`;
}

/* =================================================================================== CASES */
const CBY = {}; C.CASES.forEach(c => { CBY[c.id] = c; });
const shown = {};
function renderCases() {
  $("#vCases").innerHTML = `<div class="vhead"><h2>Cases</h2><p>Work through each step before revealing the answer. Several are neurological, because that is where sodium goes wrong in a neuro ward.</p></div>
  <div class="cgrid">${C.CASES.map(c => `<a class="ccard" href="#case-${c.id}"><span class="chip go">${c.tag}</span><span class="ct">${c.title}</span><span class="cs">${c.stem.slice(0, 150)}…</span></a>`).join("")}</div>`;
}
function renderCase(id) {
  const c = CBY[id], n = shown[id] || 0;
  $("#vCases").innerHTML = `<p><a href="#cases">← All cases</a></p>
  <div class="vhead"><span class="chip go">${c.tag}</span><h2 style="margin-top:8px">${c.title}</h2></div>
  <div class="panel stem">${c.stem}</div>
  <div class="csteps">${c.steps.map((s, i) => i > n ? "" : `<div class="panel cstep"><span class="lab">Step ${i + 1}</span><h4>${s.h}</h4>${i < n ? `<div class="ans">${s.a}</div>` : `<button type="button" class="tbtn primary" data-reveal="${id}">Show answer</button>`}</div>`).join("")}</div>
  ${n >= c.steps.length ? `<div class="panel teach"><span class="lab">Take-home</span><ul>${c.teach.map(t => `<li>${t}</li>`).join("")}</ul></div>` : ""}
  <div class="stepnav"><button type="button" class="tbtn" data-restart="${id}">Start again</button><a class="tbtn" href="#cases">All cases</a></div>`;
}

/* =================================================================================== EVENTS */
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.f && t.type !== "radio" && t.type !== "checkbox") { ST.f[t.dataset.f] = t.value; save(); updatePlan(); return; }
  if (t.dataset.c) { ST.cv[t.dataset.c] = t.value; save(); const sec = t.closest("[data-calc]"); const c = CALCS.find(x => x.id === sec?.dataset.calc); if (c) runCalc(c); return; }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.f && (t.type === "radio" || t.type === "checkbox")) { ST.f[t.dataset.f] = t.type === "checkbox" ? t.checked : t.value; save(); updatePlan(); return; }
  if (t.name === "units") {
    const from = ST.units, to = t.value; if (from === to) return;
    const conv = (id, k) => { const v = num(ST.f[id]); if (v != null) ST.f[id] = String(r1(to === "si" ? v / k : v * k)); };
    conv("glu", 18.016); conv("urea", 2.801); const uv = num(ST.f.uric); if (uv != null) ST.f.uric = String(to === "si" ? r0(uv * 59.48) : r1(uv / 59.48));
    ST.units = to; save(); renderManage(); return;
  }
  if (t.dataset.c) { ST.cv[t.dataset.c] = t.value; save(); const sec = t.closest("[data-calc]"); const c = CALCS.find(x => x.id === sec?.dataset.calc); if (c) runCalc(c); return; }
  if (t.dataset.s) { SORT[t.dataset.s] = t.value; sorterResult(); return; }
  if (t.dataset.trset) { ST.tr[t.dataset.trset] = t.checked; save(); renderTracker(); return; }
});
let arm = { clear: 0, tr: 0, start: 0 };
const armed = (k, btn, msg) => { if (Date.now() - arm[k] < 4000) return true; arm[k] = Date.now(); const t = btn.textContent; btn.textContent = msg; setTimeout(() => { if (btn.isConnected) btn.textContent = t; }, 4000); return false; };
document.addEventListener("click", e => {
  const t = e.target;
  const j = t.closest("[data-jump]"); if (j) { e.preventDefault(); const el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
  if (t.closest("[data-copyplan]")) { copyText(planText(), t.closest("[data-copyplan]")); return; }
  const cl = t.closest("[data-clear]"); if (cl) { if (!armed("clear", cl, "Tap again to clear")) return; ST.f = { onset: "chronic", diur: "none" }; save(); renderManage(); return; }
  const ts = t.closest("[data-tostart]");
  if (ts) {
    const R = compute(F()); if (R.empty) return;
    if (ST.tr.entries.length && !armed("start", ts, "Tap again — replaces the tracker's values")) return;
    ST.tr = { entries: [{ id: Date.now().toString(36), t: Date.now(), na: R.na, note: "baseline" }], highRisk: !!R.highRisk, acute: !!R.acute };
    save(); setHash("tracker"); return;
  }
  if (t.closest("[data-tradd]")) {
    const na = num($("#trNa").value), tv = $("#trT").value, when = tv ? new Date(tv).getTime() : Date.now();
    if (na == null || na < 90 || na > 180 || !Number.isFinite(when)) { $("#trNa").focus(); return; }
    ST.tr.entries.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: when, na, note: ($("#trN").value || "").slice(0, 60) });
    save(); renderTracker(); return;
  }
  const dl = t.closest("[data-trdel]"); if (dl) { ST.tr.entries = ST.tr.entries.filter(x => x.id !== dl.dataset.trdel); save(); renderTracker(); return; }
  const tc = t.closest("[data-trclear]"); if (tc) { if (!armed("tr", tc, "Tap again to erase all values")) return; ST.tr.entries = []; save(); renderTracker(); return; }
  const rv = t.closest("[data-reveal]"); if (rv) { const id = rv.dataset.reveal; shown[id] = (shown[id] || 0) + 1; renderCase(id); return; }
  const rs = t.closest("[data-restart]"); if (rs) { shown[rs.dataset.restart] = 0; renderCase(rs.dataset.restart); return; }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && (e.target.id === "trNa" || e.target.id === "trN")) { e.preventDefault(); $("[data-tradd]")?.click(); } });

/* =================================================================================== ROUTING */
const EMBED = document.documentElement.classList.contains("embed");
const STATIC = { algorithm: ["#vAlgorithm", C.algorithm], triad: ["#vTriad", C.triad], treat: ["#vTreat", C.treat], safety: ["#vSafety", C.safety], causes: ["#vCauses", C.causes], evidence: ["#vEvidence", C.evidence] };
const done = {};
let first = true;
function setHash(h) { if (EMBED) { history.replaceState(null, "", "#" + h); route(); } else location.hash = h; }
document.addEventListener("click", e => {
  if (!EMBED || e.defaultPrevented) return;
  const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute("data-jump")) return;
  e.preventDefault(); setHash(a.getAttribute("href").slice(1));
});
function showTab(tab) {
  $$(".view").forEach(v => { v.hidden = v.dataset.view !== tab; });
  $$("nav.tabs a").forEach(a => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (STATIC[h]) {
    showTab(h);
    if (!done[h]) { $(STATIC[h][0]).innerHTML = STATIC[h][1](); done[h] = true; if (h === "triad") { $("#sorter").innerHTML = sorterHTML(); sorterResult(); } }
  } else if (h === "calc") { showTab("calc"); if (!done.calc) { renderCalc(); done.calc = true; } }
  else if (h === "tracker") { showTab("tracker"); renderTracker(); }
  else if (h === "cases") { showTab("cases"); renderCases(); }
  else if (h.startsWith("case-") && CBY[h.slice(5)]) { showTab("cases"); renderCase(h.slice(5)); }
  else { showTab("manage"); if (!done.manage) { renderManage(); done.manage = true; } else updatePlan(); }
  if (!first) { try { $("header.top").scrollIntoView({ block: "start" }); } catch (e) {} }
  first = false;
}
addEventListener("hashchange", route);
route();
})();
