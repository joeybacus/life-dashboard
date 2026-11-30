/* Neurosurgery Essentials for the Neurology Resident: the shared parts (ranks, study plan) and the five level slots.
   Each level lives in its own file (nsx-l1.js … nsx-l5.js) and fills its slot with NSXDATA.level(n, {...}).
   A slot still marked `soon` shows its planned topics only.

   Level shape: {title, sub, mins, goals[], blocks[], pearls[], pitfalls[], trials[{t,q,r,i}], cases[], quiz[], verify[],
   refs[], cheat[{h, tbl|ul}]}
   Blocks: {mod} (module heading, listed in the jump chips), {h}, {sub}, {p}, {ul}, {ol}, {tbl:{head, rows, cap}},
   {fig:"key in nsx-figs.js"}, {ph:"image placeholder text"}, and boxes {pearl} {trap} {key} {now} {when} {wait} {setting}
   (a box is a string, or {t?, p?, ul?, after?}).
   Cases: {id, title, stem, steps:[{h, p?, ul?, tbl?, blocks?, q?:{q, o[], why}}], teach[]}.
   Quiz and step questions list the correct answer FIRST; the page shuffles them.
   Write [VERIFY] (or [VERIFY: note]) beside any figure not yet checked against its source, and list it in `verify`.
   Teaching summaries are in our own words. */
(function () {
"use strict";

const RANKS = [
  {min:0, name:"On call", line:"Every neurosurgical consult starts with a neurologist who noticed something."},
  {min:1, name:"Recognizer", line:"You can read the skull, the pressure and the scan."},
  {min:2, name:"Stabilizer", line:"You know who needs neurosurgery now and how to keep them alive until they arrive."},
  {min:3, name:"Vascular co-manager", line:"Bleeds, aneurysms and malignant infarcts: you know the timing and the trials."},
  {min:4, name:"Ward partner", line:"Tumours, shunts, spines and functional surgery hold no surprises."},
  {min:5, name:"Neurosurgery-literate neurologist", line:"All five levels cleared. You run the consult, not the other way round."}
];

const PLAN = [
  {when:"Week 1", what:"Level 1", how:"Foundations. Read five CT heads a day with the five-step routine and say the GCS of every patient you see as E, V and M."},
  {when:"Week 2", what:"Level 2", how:"Emergencies. On each on-call night, name the red flag that would make you call neurosurgery now, and what you would do while waiting."},
  {when:"Week 3", what:"Level 3", how:"Vascular. Grade every SAH and ICH you admit (Hunt–Hess, WFNS, modified Fisher, ICH score) and check the surgical indications."},
  {when:"Week 4", what:"Level 4", how:"Tumours, CSF, spine and functional. Follow one patient through the neurosurgery ward and ask why that operation, and why then."},
  {when:"Week 5", what:"Level 5", how:"Perioperative care and the integrated cases. Look after an EVD with the nurses and read its waveform each shift."}
];

const LEVELS = [
  {n:1, title:"Foundations", sub:"Anatomy, pressure, herniation, coma scales and the CT head", mins:60, soon:true, plan:[]},
  {n:2, title:"Neurosurgical emergencies", sub:"Trauma, raised ICP, hydrocephalus and the compressed cord", mins:75, soon:true,
   plan:["Traumatic brain injury: epidural and subdural hematoma, contusions, diffuse axonal injury","Tiered management of raised ICP","Acute hydrocephalus","Spinal cord compression and cauda equina syndrome","Spinal trauma and clearing the cervical spine","Call neurosurgery NOW red-flag boxes"]},
  {n:3, title:"Cerebrovascular neurosurgery", sub:"Aneurysmal SAH, ICH, malignant infarction and vascular malformations", mins:80, soon:true,
   plan:["Aneurysmal SAH: Hunt–Hess, WFNS, modified Fisher, delayed cerebral ischemia, nimodipine, clipping versus coiling","Surgical indications in ICH, including cerebellar hemorrhage","Decompressive hemicraniectomy for malignant MCA infarction","AVMs (Spetzler–Martin), cavernomas and moyamoya"]},
  {n:4, title:"Tumours, CSF, spine and functional", sub:"What the operation is for, and when it is offered", mins:85, soon:true,
   plan:["Tumour surgery: extent of resection, awake craniotomy, biopsy versus resection","Pituitary apoplexy","Hydrocephalus and NPH, shunts and shunt failure, ETV","Degenerative cervical myelopathy and radiculopathy; Chiari malformation","Epilepsy surgery (resection, LITT, VNS, RNS) and DBS","Trigeminal neuralgia procedures; peripheral nerve injury (Seddon and Sunderland)"]},
  {n:5, title:"Perioperative and consult mastery", sub:"Drains, complications, anticoagulation, brain death and integrated cases", mins:90, soon:true,
   plan:["EVD and ICP monitor management, including waveforms","Post-operative complications: CSF leak, seizures, SIADH versus cerebral salt wasting versus DI","Anticoagulation reversal and when to restart; VTE prophylaxis timing","Brain death","Integrated case simulations combining all five levels"]}
];
LEVELS.forEach(l => { l.id = "L" + l.n; });

function level(n, def) {
  const slot = LEVELS[n - 1];
  LEVELS[n - 1] = Object.assign({id:slot.id, n}, def);
}

window.NSXDATA = {RANKS, PLAN, LEVELS, level};
})();
