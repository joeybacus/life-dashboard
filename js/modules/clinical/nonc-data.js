/* Neuro-Oncology Study Guide: the shared parts (ranks, study plan) and the five level slots.
   Each level lives in its own file (nonc-l1.js … nonc-l5.js) and fills its slot with NONCDATA.level(n, {...});
   its end-of-level quiz lives in nonc-q1.js … nonc-q5.js and is added with NONCDATA.quiz(n, [...]).
   A slot still marked `soon` shows its planned topics only.

   Level shape: {title, sub, mins, goals[], lessons[], pearls[], pitfalls[], cases[], cheat[{h, tbl|ul}]}
   Lesson shape: {id:"1-2", title, mins, goals[], blocks[], check[questions], refs[]}
   Blocks: {h}, {sub}, {p}, {ul}, {ol}, {tbl:{head, rows, cap, wide?}}, {fig:"key in nonc-figs.js"},
   {ph:"image placeholder text"} or {ph:{t, src}} (src = your own de-identified image, shown in place of the box),
   and boxes {pearl} {trap} {key} {now} (a box is a string, or {t?, p?, ul?, after?}).
   Question shape: {q, o:[correct, distractor…], why, x:[why distractor 1 is wrong, …], img?}
     The correct answer is ALWAYS written first; the page shuffles the options (same order every visit).
     `x` lines up with o[1], o[2], …; `img` is a placeholder string (or {t, src}) shown above the options.
   Cases: {id, title, stem, steps:[{h, p?, ul?, tbl?, blocks?, q?}], teach[]}.
   Write [VERIFY] or [VERIFY: note] beside any statement or number still to be checked against its source.
   In draft mode the page shows each one as a gold tag, and the Verify tab lists them all.
   Teaching summaries are in our own words; no figures are copied from books or the web. */
(function () {
"use strict";

const RANKS = [
  {min:0, name:"Consult resident", line:"Every brain tumour starts with someone noticing a seizure, a headache that changed, or a hand that stopped working."},
  {min:1, name:"Localizer", line:"You know where it is, how it presents and how it is classified."},
  {min:2, name:"Reader", line:"You can read the scan sequence by sequence and know which marker to ask the pathologist for."},
  {min:3, name:"Differential master", line:"Twenty tumours, their signs and their mimics: you can tell them apart."},
  {min:4, name:"Tumour board member", line:"Surgery, radiation, drugs and supportive care: you know what is offered and why."},
  {min:5, name:"Neuro-oncologist in training", line:"All five levels cleared. Emergencies, toxicities and the hard conversations hold no surprises."}
];

const PLAN = [
  {when:"Week 1", what:"Level 1", how:"Foundations. For every patient with a brain mass you see, say the compartment, the likely cell of origin, and the WHO family before you look at the report."},
  {when:"Weeks 2–3", what:"Level 2", how:"Imaging and molecular diagnosis. Read each tumour MRI sequence by sequence (T1, T2/FLAIR, T1+C, DWI/ADC, SWI, perfusion) before reading the radiologist's impression."},
  {when:"Weeks 4–5", what:"Level 3", how:"Tumours by type. One profile a day, then the comparison table: name the single clue that separates it from its main mimic."},
  {when:"Week 6", what:"Level 4", how:"Management. Go to tumour board and predict the plan for each patient before it is said."},
  {when:"Week 7", what:"Level 5", how:"Complications, toxicities and the integrated cases. Look after one patient through a steroid taper, a seizure plan and a goals-of-care talk."}
];

const LEVELS = [
  {n:1, title:"Foundations", sub:"Epidemiology, cells of origin, WHO classification, presentation and the first approach", mins:120, soon:true, plan:[]},
  {n:2, title:"Imaging, pathology and molecular diagnosis", sub:"MRI sequence by sequence, how to tell lesions apart, tissue and markers", mins:180, soon:true,
   plan:["MRI sequences explained, with a sequence cheat sheet (T1, T1+C, T2/FLAIR, DWI/ADC, SWI, perfusion, MRS, CT)","How to tell them apart: ring-enhancing lesions, intra- versus extra-axial, by location, low- versus high-grade glioma, lymphoma versus GBM versus metastasis, treatment-related change, tumour mimics","Tissue diagnosis: stereotactic biopsy versus resection, CSF cytology","Molecular markers: IDH1/2, 1p/19q, ATRX, TP53, MGMT, TERT, EGFR, +7/−10, CDKN2A/B, H3 K27M and G34, BRAF V600E and fusions, medulloblastoma groups","Diagnostic flowchart for adult-type diffuse gliomas","Imaging-description quiz"]},
  {n:3, title:"Tumours by type", sub:"One profile per tumour, sequence by sequence, with mimics and pearls", mins:240, soon:true,
   plan:["Adult-type diffuse gliomas: astrocytoma IDH-mutant, oligodendroglioma, glioblastoma IDH-wildtype","Circumscribed gliomas: pilocytic astrocytoma, PXA, SEGA","Meningioma and Simpson grade","Primary CNS lymphoma; brain metastases","Pediatric: medulloblastoma, ependymoma, diffuse midline glioma, ATRT, craniopharyngioma","Sellar, skull base and nerve sheath: PitNET, vestibular schwannoma, NF-related tumours","Spinal cord tumours","Hereditary tumour syndromes","Side-by-side comparison table and the symptom + location + age filter"]},
  {n:4, title:"Management", sub:"Surgery, radiation, systemic therapy, supportive care and response assessment", mins:180, soon:true,
   plan:["Neurosurgery: extent of resection, awake craniotomy and mapping","Radiotherapy: fractionated RT, SRS, whole-brain RT with hippocampal avoidance","Systemic therapy: temozolomide (Stupp), PCV, lomustine, bevacizumab, TTFields, vorasidenib, high-dose methotrexate, BRAF/MEK inhibitors","Supportive care: steroids, antiseizure medication, VTE, PJP prophylaxis","Response assessment: RANO and RANO 2.0; pseudoprogression versus progression versus radiation necrosis","Tumour board decision making"]},
  {n:5, title:"Complications, toxicities and advanced cases", sub:"Emergencies, leptomeningeal and paraneoplastic disease, treatment neurotoxicity, integrated cases", mins:200, soon:true,
   plan:["Neuro-oncologic emergencies: herniation, malignant cord compression, status epilepticus, tumour hemorrhage","Leptomeningeal metastases","Paraneoplastic neurologic syndromes and the updated diagnostic criteria","Neurotoxicity: radiation (including SMART), CIPN, methotrexate leukoencephalopathy, checkpoint-inhibitor irAEs, CAR-T ICANS","Neurocognition, rehabilitation, palliative and end-of-life care","At least eight integrated case conferences"]}
];
LEVELS.forEach(l => { l.id = "L" + l.n; });

function level(n, def) {
  const slot = LEVELS[n - 1];
  LEVELS[n - 1] = Object.assign({id:slot.id, n, quiz:slot.quiz || []}, def);
}
function quiz(n, qs) { LEVELS[n - 1].quiz = qs; }

/* Comparison pages ("How to tell them apart") arrive with Level 2; this is the planned list shown until then. */
const COMPARE_PLAN = [
  "Ring-enhancing lesions: GBM, metastasis, abscess, lymphoma, tumefactive demyelination, subacute infarct or hematoma, radiation necrosis",
  "Intra-axial versus extra-axial",
  "By location: adult and pediatric posterior fossa, CPA, sellar and suprasellar, pineal, intraventricular, corpus callosum, cortical epilepsy-associated, spinal cord",
  "Low-grade versus high-grade glioma",
  "Lymphoma versus glioblastoma versus metastasis",
  "Treatment-related change: pseudoprogression, true progression, radiation necrosis",
  "Tumour mimics: abscess, tumefactive MS, subacute stroke, encephalitis, neurosarcoidosis, cavernoma, giant aneurysm"
];

window.NONCDATA = {RANKS, PLAN, LEVELS, level, quiz, COMPARE_PLAN};
})();
