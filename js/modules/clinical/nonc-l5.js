/* Neuro-Oncology Study Guide, Level 5: Complications, neurologic toxicities and advanced cases.
   Six lessons and eight integrated case conferences; the quiz is in nonc-q5.js.
   Doses are not for prescribing. Teaching summaries are in our own words. */
(function () {
"use strict";
const GRAUS = "Graus F, Vogrig A, Muñiz-Castrillo S, et al. Updated diagnostic criteria for paraneoplastic neurologic syndromes. Neurol Neuroimmunol Neuroinflamm 2021;8:e1014.";
const LMD = "Le Rhun E, Weller M, Brandsma D, et al. EANO–ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up of patients with leptomeningeal metastasis from solid tumours. Ann Oncol 2017;28(suppl 4):iv84–iv99.";
const ROTH = "Roth P, et al. Neurological and vascular complications of primary and secondary brain tumours: EANO–ESMO Clinical Practice Guidelines. Ann Oncol 2021;32:171–182.";
const ICANS = "Lee DW, Santomasso BD, Locke FL, et al. ASTCT consensus grading for cytokine release syndrome and neurologic toxicity associated with immune effector cells. Biol Blood Marrow Transplant 2019;25:625–638.";
const IRAE = "Schneider BJ, et al. Management of immune-related adverse events in patients treated with immune checkpoint inhibitor therapy: ASCO guideline update. J Clin Oncol 2021;39:4073–4126.";
const PACE = "Pace A, Dirven L, Koekkoek JAF, et al. European Association for Neuro-Oncology (EANO) guidelines for palliative care in adults with glioma. Lancet Oncol 2017;18:e330–e340.";
const L = [];

L.push({id:"5-1", title:"Neuro-oncologic emergencies", mins:30,
goals:["Recognise and start treating herniation, malignant spinal cord compression, status epilepticus, tumour hemorrhage, acute hydrocephalus and pituitary apoplexy"],
blocks:[
 {tbl:{wide:true, head:["Emergency", "Clues", "First actions"], rows:[
  ["Herniation / raised ICP", "Falling GCS, new dilated pupil, posturing, Cushing triad", "Head up, airway, hyperosmolar therapy, dexamethasone for tumour edema, CT, neurosurgery (Level 1)"],
  ["Malignant spinal cord compression", "Known cancer + new back pain (often worse lying down), then weakness, sensory level, sphincter loss", "Dexamethasone at once (commonly 16 mg/day; very high bolus doses add toxicity without clear benefit), MRI of the WHOLE spine within 24 h, spine surgery + RT or RT alone"],
  ["Status epilepticus", "Continuous or repeated seizures; non-convulsive in drowsy patients", "Benzodiazepine, then levetiracetam (or valproate/lacosamide); EEG; look for progression or hemorrhage"],
  ["Tumour hemorrhage", "Sudden headache or deficit; melanoma, renal, thyroid, choriocarcinoma, GBM", "CT, reverse anticoagulation, BP control, neurosurgery"],
  ["Acute hydrocephalus", "Headache, vomiting, drowsiness, upgaze palsy; posterior fossa, pineal, intraventricular tumours", "CT; external ventricular drain or ETV; dexamethasone if edema"],
  ["Pituitary apoplexy", "Thunderclap headache, ophthalmoplegia, visual loss, hypotension", "Hydrocortisone first, electrolytes, MRI, neurosurgery for vision"]]}},
 {h:"Malignant spinal cord compression"},
 {ul:["Back pain precedes weakness in most patients: act on pain in a cancer patient","Ambulatory status at diagnosis predicts ambulatory outcome","Surgery + radiotherapy beat radiotherapy alone for selected patients with a single level (Patchell 2005)","Radiosensitive tumours (lymphoma, myeloma, small cell, germ cell) may get RT first","Image the whole spine: multiple levels are common"]},
 {now:"Cancer + new back pain + any leg weakness or bladder change: dexamethasone and MRI of the whole spine today."},
 {pearl:"A sensory level can sit several segments below the compression; image above it."},
 {trap:"A plain spine X-ray or a normal neurological exam does not exclude epidural metastasis in a cancer patient with back pain."}
],
check:[
 {q:"Breast cancer, 3 weeks of thoracic back pain worse lying down, new leg stiffness. First step?", o:["Dexamethasone and urgent whole-spine MRI","Outpatient physiotherapy","NSAIDs and review in a month","Lumbar puncture"], why:"Suspected cord compression.", x:["Delay.","Delay.","Not first, possibly dangerous."]},
 {q:"Which factor best predicts walking after treatment of cord compression?", o:["Walking ability at diagnosis","Tumour size on MRI","Age","Steroid dose"], why:"Pre-treatment ambulation predicts outcome.", x:["Less predictive.","Less predictive.","Not predictive."]},
 {q:"A patient with a pituitary macroadenoma has sudden headache, diplopia and BP 85/50. First drug?", o:["Hydrocortisone","Cabergoline","Mannitol","Levetiracetam"], why:"Adrenal crisis in apoplexy.", x:["Not urgent.","Not first.","Not indicated."]}
],
refs:[ROTH, "Patchell RA, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer. Lancet 2005;366:643–648."]});

L.push({id:"5-2", title:"Leptomeningeal metastases", mins:25,
goals:["Recognise leptomeningeal disease","Diagnose it with MRI and CSF","Know the treatment options and outlook"],
blocks:[
 {p:"Cancer spreads to the leptomeninges and CSF. Commonest from <b>breast, lung and melanoma</b> among solid tumours, and from leukemia and lymphoma. Symptoms are <b>multifocal</b>: several levels of the neuraxis at once."},
 {ul:["Brain: headache, confusion, hydrocephalus, seizures","Cranial nerves: diplopia, facial weakness or numbness, hearing loss, dysphagia","Spine: radicular pain, lower motor neuron weakness, cauda equina, bladder dysfunction"]},
 {h:"Diagnosis"},
 {tbl:{head:["Test", "Finding"], rows:[
  ["MRI brain and whole spine with contrast (before LP)", "Linear or nodular enhancement of sulci, cerebellar folia, cranial nerves, cauda equina (“sugar-coating”); hydrocephalus"],
  ["CSF", "Raised opening pressure, high protein, low glucose, pleocytosis; malignant cells on cytology (repeat if negative); flow cytometry for hematologic cancers"],
  ["Newer CSF tests", "Tumour cell capture and cell-free tumour DNA"]]}},
 {key:{t:"EANO–ESMO classification", p:"Type I: malignant cells in CSF; type II: clinical and imaging findings only. Then by MRI: A linear, B nodular, C both, D no leptomeningeal MRI findings (hydrocephalus may be present)."}},
 {h:"Treatment"},
 {ul:["Systemic therapy that reaches the CSF (osimertinib, high-dose methotrexate, targeted and immune therapy)","Radiotherapy to symptomatic or bulky sites; proton craniospinal irradiation in selected patients (Yang 2022)","Intrathecal chemotherapy (methotrexate, cytarabine, thiotepa; trastuzumab for HER2) via Ommaya reservoir","Shunt or drain for hydrocephalus","Early palliative care: median survival is often weeks to a few months"]},
 {trap:"A single negative CSF cytology does not exclude leptomeningeal disease; typical MRI in a known cancer may be enough."}
],
check:[
 {q:"Which combination suggests leptomeningeal metastasis?", o:["Diplopia, facial numbness and leg radicular pain in a patient with breast cancer","Isolated tension-type headache","Unilateral hearing loss alone in a healthy adult","Bitemporal hemianopia"], why:"Multifocal neuraxis signs in a cancer patient.", x:["Non-specific.","Vestibular schwannoma.","Chiasm."]},
 {q:"What should come before the lumbar puncture?", o:["MRI of the brain and whole spine with contrast","Intrathecal chemotherapy","EEG","PET scan"], why:"LP can create meningeal enhancement and needs safety imaging.", x:["Needs a diagnosis.","Not first.","Not first."]},
 {q:"CSF profile typical of leptomeningeal metastasis?", o:["High protein, low glucose, raised opening pressure","Normal everything","High glucose","Oligoclonal bands only"], why:"Classic.", x:["Would argue against.","No.","MS pattern."]}
],
refs:[LMD, "Yang JT, Wijetunga NA, Pentsova E, et al. Randomized phase II trial of proton craniospinal irradiation versus photon involved-field radiotherapy for patients with solid tumor leptomeningeal metastasis. J Clin Oncol 2022;40:3858–3867."]});

L.push({id:"5-3", title:"Paraneoplastic neurologic syndromes", mins:35,
goals:["Use the 2021 updated diagnostic criteria (PNS-Care)","Sort antibodies by cancer risk and by target (intracellular vs cell surface)","Choose the cancer screen and treatment"],
blocks:[
 {p:"Paraneoplastic syndromes are immune attacks on the nervous system triggered by a cancer that expresses neural antigens. The neurological syndrome often appears <b>before</b> the cancer is found."},
 {h:"Phenotypes"},
 {tbl:{head:["High-risk phenotypes (formerly “classical”)", "Intermediate-risk phenotypes"], rows:[
  ["Encephalomyelitis; limbic encephalitis; rapidly progressive cerebellar syndrome; opsoclonus–myoclonus; sensory neuronopathy; gastrointestinal pseudo-obstruction; Lambert–Eaton syndrome", "Any other syndrome with a suggestive course, such as brainstem encephalitis, stiff-person spectrum, isolated myelopathy, polyradiculoneuropathy, Morvan syndrome"]]}},
 {h:"Antibodies by cancer risk"},
 {tbl:{wide:true, head:["Risk", "Antibody", "Usual cancer", "Typical syndrome"], rows:[
  ["High (> 70%)", "Hu (ANNA-1)", "Small cell lung cancer", "Encephalomyelitis, sensory neuronopathy"],
  ["High", "CV2/CRMP5", "SCLC, thymoma", "Encephalomyelitis, chorea, optic neuritis, neuropathy"],
  ["High", "SOX1", "SCLC", "Lambert–Eaton, cerebellar"],
  ["High", "Ri (ANNA-2)", "Breast, SCLC", "Brainstem, opsoclonus–myoclonus, jaw dystonia"],
  ["High", "Yo (PCA-1)", "Ovary, breast", "Cerebellar degeneration"],
  ["High", "Ma2", "Testicular germ cell (young men), lung", "Limbic, diencephalic, brainstem encephalitis"],
  ["High", "Amphiphysin", "SCLC, breast", "Stiff-person spectrum, neuropathy"],
  ["High", "Tr (DNER)", "Hodgkin lymphoma", "Cerebellar degeneration"],
  ["High", "KLHL11", "Testicular germ cell", "Brainstem/cerebellar"],
  ["Intermediate (30–70%)", "AMPAR, GABA-B R", "SCLC, thymoma", "Limbic encephalitis"],
  ["Intermediate", "mGluR5", "Hodgkin lymphoma", "Encephalitis (Ophelia)"],
  ["Intermediate", "P/Q VGCC", "SCLC", "Lambert–Eaton, cerebellar"],
  ["Intermediate", "NMDAR", "Ovarian teratoma (young women)", "Psychiatric, seizures, dyskinesia, autonomic"],
  ["Lower (< 30%)", "LGI1, CASPR2, GABA-A R, mGluR1, GlyR, DPPX", "Thymoma for CASPR2", "Various"]],
  cap:"From the 2021 updated criteria (Graus et al.)"}},
 {key:{t:"Intracellular versus cell-surface", p:"Antibodies to intracellular antigens (Hu, Yo, Ri, CV2, Ma2) mark a cytotoxic T-cell attack: neuronal loss, poor response to immunotherapy, strong cancer link. Antibodies to cell-surface antigens (NMDAR, AMPAR, GABA-B, LGI1) are themselves pathogenic: better response to immunotherapy."}},
 {h:"PNS-Care score"},
 {p:"Points for the clinical phenotype, the antibody (high, intermediate or none) and cancer (found and consistent, or not). The total gives <b>definite</b>, <b>probable</b> or <b>possible</b> paraneoplastic syndrome: 8 or more definite, 6–7 probable, 4–5 possible, 3 or less non-paraneoplastic."},
 {h:"Workup and treatment"},
 {ul:["Serum and CSF antibody panels (cell-based assays for surface antigens)","CSF: pleocytosis, protein, oligoclonal bands; MRI; EEG","Cancer screen guided by the antibody: CT chest-abdomen-pelvis, FDG-PET/CT, mammography or breast MRI, testicular ultrasound, pelvic ultrasound or MRI","If negative, repeat screening periodically (often every 4–6 months for 2 years)","Treat the cancer first; immunotherapy (steroids, IVIG, plasma exchange, rituximab, cyclophosphamide)","Checkpoint inhibitors can trigger or worsen paraneoplastic syndromes"]},
 {pearl:"A subacute pancerebellar syndrome in a woman over 50 is anti-Yo until proven otherwise: look for ovarian and breast cancer."},
 {trap:"A positive low-risk antibody in serum only, with a non-fitting phenotype, is often a false positive; test CSF and look at the whole picture."}
],
check:[
 {q:"A 62-year-old smoker has asymmetric painful sensory loss with sensory ataxia and areflexia over weeks. Most likely antibody?", o:["Hu","LGI1","NMDAR","AQP4"], why:"Sensory neuronopathy + SCLC.", x:["Limbic encephalitis, faciobrachial dystonic seizures.","Young women, teratoma.","NMOSD."]},
 {q:"Which antibody target most predicts a good response to immunotherapy?", o:["NMDA receptor (cell surface)","Hu","Yo","Ri"], why:"Cell-surface antibodies are pathogenic and treatable.", x:["Intracellular; poor response.","Intracellular.","Intracellular."]},
 {q:"Anti-Yo cerebellar degeneration: screen for which cancers?", o:["Ovarian and breast","Prostate and bladder","Thyroid","Testicular"], why:"Classic association.", x:["No.","No.","Ma2/KLHL11."]}
],
refs:[GRAUS, "Dalmau J, Graus F. Antibody-mediated encephalitis. N Engl J Med 2018;378:840–851."]});

L.push({id:"5-4", title:"Neurotoxicity of cancer treatment", mins:40,
goals:["Time and recognise radiation injury, including SMART syndrome","Recognise chemotherapy neuropathy and encephalopathy, including methotrexate leukoencephalopathy","Grade and treat checkpoint-inhibitor neurologic adverse events","Recognise and treat ICANS after CAR-T"],
blocks:[
 {h:"Radiation"},
 {tbl:{wide:true, head:["Phase", "When", "What", "Notes"], rows:[
  ["Acute", "Days to weeks", "Fatigue, headache, worsening edema, nausea", "Steroids help"],
  ["Early-delayed", "Weeks to about 6 months", "Somnolence syndrome (children), pseudoprogression, transient demyelination", "Usually reversible"],
  ["Late", "Months to years", "Radiation necrosis, leukoencephalopathy and cognitive decline, vasculopathy (stroke, moyamoya), cavernomas, endocrine failure, secondary tumours (meningioma), plexopathy", "Often irreversible"],
  ["SMART syndrome", "Years after brain RT", "Stroke-like migraine attacks: migraine-like headache, focal deficits, seizures; gyral enhancement of irradiated cortex", "Most improve over weeks, but deficits and imaging changes can persist (Black 2013); exclude recurrence and stroke; treat seizures"]]}},
 {h:"Chemotherapy"},
 {tbl:{wide:true, head:["Drug", "Neurotoxicity"], rows:[
  ["Platinums", "Oxaliplatin: acute cold-induced dysesthesias, then chronic sensory neuropathy; cisplatin: sensory neuronopathy with “coasting” (worsens after stopping), ototoxicity"],
  ["Taxanes", "Length-dependent sensory neuropathy; myalgias"],
  ["Vinca alkaloids (vincristine)", "Sensorimotor neuropathy, constipation and ileus, cranial neuropathies; worse with azoles (CYP3A4)"],
  ["Bortezomib, thalidomide", "Painful small-fibre neuropathy"],
  ["High-dose or intrathecal methotrexate", "Acute stroke-like leukoencephalopathy (days after; restricted diffusion; reversible); chronic leukoencephalopathy, worse with radiotherapy"],
  ["Ifosfamide", "Encephalopathy (methylene blue is used; evidence limited)"],
  ["Cytarabine (high dose)", "Cerebellar syndrome"],
  ["5-FU, capecitabine", "Hyperammonemic encephalopathy; severe, sometimes fatal toxicity with DPD deficiency"],
  ["Bevacizumab, cisplatin, others", "PRES"]]}},
 {p:"For painful chemotherapy-induced neuropathy, duloxetine has the best evidence (ASCO 2020); dose reduction or stopping the drug is often needed."},
 {h:"Immune checkpoint inhibitors"},
 {ul:["Myasthenia gravis, often with myositis and myocarditis (“triple M”): check CK and troponin; can be rapidly fatal","Myositis, Guillain–Barré-like and other neuropathies, aseptic meningitis, encephalitis, myelitis","Grade the toxicity; hold the drug; high-dose corticosteroids; IVIG or plasma exchange for severe cases; usually do not rechallenge after severe neurologic events"]},
 {h:"CAR-T cells: CRS and ICANS"},
 {ul:["Cytokine release syndrome (fever, hypotension, hypoxia) usually comes first; ICANS often follows within days","ICANS: encephalopathy, expressive aphasia, handwriting change, tremor, seizures, rarely fatal cerebral edema","Graded with the ICE score (orientation, naming, commands, writing, attention) plus consciousness, seizures, motor signs and edema (ASTCT)","Treat with corticosteroids (dexamethasone); tocilizumab treats CRS but not ICANS alone; levetiracetam often used as prophylaxis","Delayed movement disorders (parkinsonism) reported with BCMA-directed CAR-T (ciltacabtagene autoleucel)"]},
 {pearl:"A handwriting sample each day after CAR-T is a cheap, sensitive early marker of ICANS."},
 {trap:"Ptosis and dyspnea on a checkpoint inhibitor: check troponin; myocarditis kills."}
],
check:[
 {q:"Years after brain RT, a patient has migraine-like headache, aphasia and seizures with gyral enhancement in the irradiated cortex that resolves over weeks. Diagnosis?", o:["SMART syndrome","Radiation necrosis","Herpes encephalitis","Tumour recurrence"], why:"Stroke-like migraine attacks after radiation therapy.", x:["Mass-like, persistent.","Fever, CSF, temporal.","Doesn't resolve."]},
 {q:"Which drug's neuropathy may keep worsening after it is stopped (coasting)?", o:["Cisplatin","Bortezomib","Vincristine","Paclitaxel"], why:"Classic coasting.", x:["Not typical.","Less typical.","Less typical."]},
 {q:"Day 5 after CAR-T: confusion and word-finding difficulty, no fever. First treatment?", o:["Dexamethasone","Tocilizumab alone","Acyclovir alone","Observation"], why:"ICANS responds to steroids; tocilizumab does not treat it alone.", x:["For CRS.","Only if infection suspected.","May progress."]}
],
refs:[ICANS, IRAE, "Loprinzi CL, et al. Prevention and management of chemotherapy-induced peripheral neuropathy: ASCO guideline update. J Clin Oncol 2020;38:3325–3348.", "Black DF, Morris JM, Lindell EP, et al. Stroke-like migraine attacks after radiation therapy (SMART) syndrome is not always completely reversible: a case series. AJNR Am J Neuroradiol 2013;34:2298–2303."]});

L.push({id:"5-5", title:"Neurocognition, rehabilitation, palliative and end-of-life care", mins:25,
goals:["Recognise the causes of cognitive decline in brain tumour patients","Plan rehabilitation and symptom control","Lead advance care planning and end-of-life care"],
blocks:[
 {tbl:{head:["Cause of cognitive decline", "What to do"], rows:[
  ["Tumour and its progression", "Re-image"],
  ["Radiotherapy", "Hippocampal avoidance, memantine (prevention)"],
  ["Drugs: ASMs, opioids, steroids, anticholinergics", "Review the list"],
  ["Mood: depression, anxiety", "Screen and treat"],
  ["Fatigue, sleep, endocrine (hypothyroid, hypopituitary)", "Check TSH, cortisol, sex hormones"],
  ["Hydrocephalus (including late communicating)", "Image; shunt"]]}},
 {p:"In irradiated brain tumour survivors, donepezil did not improve the overall cognitive composite score but modestly improved some memory and motor-speed measures (Rapp 2015). Rehabilitation (physiotherapy, occupational and speech therapy, cognitive rehabilitation) improves function after surgery and radiotherapy."},
 {h:"Palliative and end-of-life care"},
 {ul:["Start advance care planning early, while the patient can still decide: cognitive decline often comes before the end","Common last-weeks symptoms in glioma: drowsiness, dysphagia, seizures, headache, delirium, agitation (EANO 2017)","When swallowing fails: non-oral routes for seizure control (buccal or intranasal midazolam, subcutaneous options)","Steroids: continue for headache at the lowest dose, stop when no longer helpful","Support the caregivers; discuss driving, work, finances, hospice"]},
 {pearl:"Palliative care alongside treatment improves symptom control and does not mean giving up."}
],
check:[
 {q:"A glioma patient in the last days cannot swallow and has had two seizures. Practical plan?", o:["Non-oral benzodiazepine (buccal/intranasal midazolam) and a subcutaneous option per palliative protocol","Restart oral levetiracetam","Emergency MRI","Intubate"], why:"Comfort and seizure control without the oral route.", x:["Cannot swallow.","Doesn't change care.","Against goals."]},
 {q:"A survivor of whole-brain RT has slowly worsening memory and gait with incontinence; scan shows enlarged ventricles. Consider:", o:["Communicating hydrocephalus","Normal ageing","Steroid myopathy","Depression only"], why:"Treatable cause.", x:["Not with this triad.","Doesn't explain it.","Doesn't explain imaging."]}
],
refs:[PACE, "Rapp SR, et al. Donepezil for irradiated brain tumor survivors. J Clin Oncol 2015;33:1653–1659."]});

L.push({id:"5-6", title:"Integrated case conferences", mins:60,
goals:["Work a patient from presentation to imaging, pathology, management and complication, as at a case conference"],
blocks:[
 {p:"Eight cases, each revealed step by step. Commit to an answer at each step before revealing the next. They draw on all five levels."},
 {links:{t:"Open a case", to:["case:c1","case:c2","case:c3","case:c4","case:c5","case:c6","case:c7","case:c8"]}}
],
check:[],
refs:[ROTH, LMD, GRAUS, ICANS, IRAE, PACE]});

/* ================= the eight integrated cases ================= */
const CASES = [
{id:"c1", title:"Memory loss and a smoker's cough",
 stem:"A 64-year-old man who smokes has 6 weeks of short-term memory loss, episodes of déjà vu and confusion, and low sodium. Exam: disoriented, poor recall.",
 steps:[
  {h:"Imaging", p:"MRI: bilateral mesial temporal T2/FLAIR hyperintensity without enhancement. EEG: right temporal seizures.", blocks:[{ph:"Coronal FLAIR: bilateral mesial temporal hyperintensity"}],
   q:{q:"Leading diagnosis?", o:["Limbic encephalitis, possibly paraneoplastic","Bilateral low-grade glioma","Herpes encephalitis only","Alzheimer disease"], why:"Subacute amnesia, seizures, mesial temporal FLAIR.", x:["Bilateral symmetric glioma is unlikely.","Possible: must exclude with CSF PCR, but the tempo and context suggest autoimmune.","Too fast."]}},
  {h:"Antibodies and cancer", p:"CSF: mild pleocytosis; HSV PCR negative. Serum and CSF: GABA-B receptor antibodies. CT chest: hilar mass.",
   q:{q:"Most likely cancer?", o:["Small cell lung cancer","Thymoma","Ovarian teratoma","Hodgkin lymphoma"], why:"GABA-B R is intermediate-risk, mostly SCLC.", x:["CASPR2, AMPAR.","NMDAR.","mGluR5."]}},
  {h:"Treatment", q:{q:"Best approach?", o:["Treat the SCLC and give immunotherapy (steroids/IVIG/PLEX)","Immunotherapy only","Antiseizure drug only","Palliation only"], why:"Treat the tumour plus immunotherapy.", x:["Tumour drives it.","Insufficient.","Premature."]}},
  {h:"A complication", p:"Three months into chemotherapy plus atezolizumab, he develops ptosis, neck weakness and dyspnea; CK and troponin are raised.",
   q:{q:"Diagnosis?", o:["Checkpoint-inhibitor myasthenia with myositis and myocarditis","Lambert–Eaton syndrome","Brain metastasis","Steroid myopathy"], why:"“Triple M” overlap.", x:["Possible with SCLC, but troponin and CK point to irAE overlap.","Doesn't explain CK/troponin.","No ptosis or high CK."]}}
 ],
 teach:["Limbic encephalitis + smoker: think SCLC; GABA-B R is intermediate-risk.","Treat the cancer and the immunity.","Checkpoint inhibitors can cause or worsen neurologic autoimmunity; check troponin."]},
{id:"c2", title:"Back pain in breast cancer",
 stem:"A 55-year-old woman with metastatic breast cancer has 4 weeks of mid-thoracic back pain, worse lying down, and since yesterday her legs feel heavy.",
 steps:[
  {h:"Exam", p:"Mild bilateral leg weakness, brisk reflexes, sensory level at T10, urinary hesitancy.", q:{q:"Next steps?", o:["Dexamethasone and MRI of the whole spine now","Thoracic X-ray","Outpatient MRI next week","Lumbar MRI only"], why:"Malignant cord compression is an emergency.", x:["Insensitive.","Too slow.","May miss the level."]}},
  {h:"MRI", p:"T7 vertebral body metastasis with epidural tumour compressing the cord; two other levels without compression.", blocks:[{ph:"Sagittal T2 whole spine: T7 epidural compression"}],
   q:{q:"Best definitive treatment if she is fit with a single compressive level?", o:["Decompressive surgery followed by radiotherapy","Radiotherapy alone always","Chemotherapy alone","Steroids alone"], why:"Patchell 2005.", x:["Less effective in selected patients.","Too slow.","Not definitive."]}},
  {h:"Later", p:"Six months later: diplopia, right facial numbness and left leg radicular pain. Brain MRI: sulcal and cauda equina enhancement.",
   q:{q:"Diagnosis?", o:["Leptomeningeal metastasis","New spinal cord compression","Brain parenchymal metastasis","Chemotherapy neuropathy"], why:"Multifocal neuraxis + enhancement.", x:["Doesn't explain cranial nerves.","Doesn't explain the pattern.","Not cranial nerves."]}}
 ],
 teach:["Back pain in cancer is cord compression until proven otherwise.","Whole-spine MRI; surgery + RT for selected patients.","Multifocal signs later = leptomeningeal disease."]},
{id:"c3", title:"The lesion that melted",
 stem:"A 70-year-old woman has 5 weeks of apathy and slowness. CT: a hyperdense left periventricular mass. The emergency team gives dexamethasone.",
 steps:[
  {h:"MRI", p:"Homogeneously enhancing periventricular mass touching the ependyma, restricted diffusion, T2-dark, mild rCBV with overshoot.", blocks:[{ph:"Axial T1 + contrast and ADC"}],
   q:{q:"Leading diagnosis?", o:["Primary CNS lymphoma","Glioblastoma","Metastasis","Meningioma"], why:"Classic PCNSL.", x:["Necrosis, high rCBV.","Grey–white junction.","Extra-axial."]}},
  {h:"Biopsy", p:"Stereotactic biopsy 10 days later: reactive gliosis and macrophages, no lymphoma. Follow-up MRI: lesion much smaller.",
   q:{q:"Why?", o:["Steroids killed lymphoma cells before the biopsy","It was never a tumour","It was a metastasis","Wrong target"], why:"Steroid effect on lymphoma.", x:["Premature: the lesion will likely return.","Not the pattern.","Possible but the steroid effect is the classic reason."]}},
  {h:"Return", p:"Off steroids, the lesion returns; repeat biopsy shows diffuse large B-cell lymphoma. Staging: vitreous involvement on slit lamp.",
   q:{q:"Treatment backbone?", o:["High-dose methotrexate–based chemotherapy","Gross total resection","Temozolomide with RT","Bevacizumab"], why:"HD-MTX.", x:["No benefit.","GBM.","No role."]}},
  {h:"Complication", p:"Day 3 after methotrexate: creatinine doubled, methotrexate level high. She is on omeprazole and TMP-SMX.",
   q:{q:"Management?", o:["Stop interacting drugs, hydrate, alkalinize, high-dose leucovorin, consider glucarpidase","Continue and recheck in a week","Give NSAIDs for pain","Give more methotrexate"], why:"Delayed clearance.", x:["Dangerous.","Worsens kidney injury.","Toxic."]}}
 ],
 teach:["Steroids before biopsy can hide lymphoma (“ghost tumour”).","Stage the eyes.","HD-MTX needs careful drug and kidney management."]},
{id:"c4", title:"Ten years after oligodendroglioma",
 stem:"A 52-year-old had a frontal oligodendroglioma, IDH-mutant and 1p/19q-codeleted, treated 10 years ago with resection, RT and PCV. He now has a severe headache with right arm weakness and aphasia lasting days.",
 steps:[
  {h:"Imaging", p:"MRI: gyral cortical enhancement and swelling in the left irradiated cortex; no new mass; DWI normal. EEG: left periodic discharges.", blocks:[{ph:"Axial T1 + contrast: gyral enhancement in the irradiated cortex"}],
   q:{q:"Most likely?", o:["SMART syndrome","Tumour recurrence","Acute stroke","Herpes encephalitis"], why:"Late after RT, migraine-like, gyral enhancement, seizure activity.", x:["Would show a mass, raised rCBV.","DWI would restrict in a territory.","Fever, temporal, CSF."]}},
  {h:"Course", q:{q:"Management?", o:["Treat seizures, supportive care, repeat MRI; it usually resolves","Re-irradiate","Immediate resection","Start TMZ"], why:"Reversible.", x:["Harmful.","Not a tumour.","Not indicated."]}},
  {h:"Long-term", p:"Recovered, but his wife reports slower thinking and gait unsteadiness over years; MRI shows confluent white matter change and volume loss.",
   q:{q:"Cause?", o:["Late radiation leukoencephalopathy","Pseudoprogression","Steroid psychosis","Paraneoplastic encephalitis"], why:"Late RT effect.", x:["Early effect.","No steroids.","No."]}}
 ],
 teach:["SMART is a late, reversible radiation effect: don't mistake it for recurrence.","Long-term survivors face leukoencephalopathy and cognitive decline."]},
{id:"c5", title:"Ptosis on immunotherapy",
 stem:"A 68-year-old with metastatic melanoma on ipilimumab + nivolumab (second dose 3 weeks ago) has drooping eyelids, double vision and neck weakness worsening over days. Brain MRI showed two small treated metastases.",
 steps:[
  {h:"First tests", q:{q:"Which test is most urgent?", o:["Troponin and ECG (plus CK)","Brain MRI only","Lumbar puncture","EMG only"], why:"Myocarditis overlap can be fatal.", x:["Needed but not most urgent.","Not first.","Later."]}},
  {h:"Results", p:"Troponin and CK raised; AChR antibodies positive; FVC falling.",
   q:{q:"Treatment?", o:["Stop ICI, high-dose steroids, IVIG or plasma exchange, ICU monitoring","Continue ICI with pyridostigmine","Thymectomy","Observe"], why:"Severe grade irAE.", x:["Dangerous.","Not for ICI myasthenia.","Unsafe."]}},
  {h:"Later", p:"Two months later, a new hemorrhagic lesion appears: T1-bright with SWI blooming, at the grey–white junction.", blocks:[{ph:"T1 pre-contrast bright lesion; SWI blooming"}],
   q:{q:"Interpretation?", o:["Hemorrhagic melanoma metastasis","Radiation necrosis","Cavernoma","Lymphoma"], why:"Melanin and blood.", x:["Not this pattern.","Popcorn with rim.","Rarely bleeds."]}}
 ],
 teach:["ICI myasthenia: check troponin; triple M.","Melanoma metastases are T1-bright and bleed."]},
{id:"c6", title:"Confusion after CAR-T",
 stem:"A 59-year-old receives CD19 CAR-T for relapsed diffuse large B-cell lymphoma. Day 2: fever, hypotension, treated with tocilizumab. Day 5: she can't name objects and her handwriting has deteriorated.",
 steps:[
  {h:"Score", p:"ICE score 6/10; awake; no seizures; no edema on CT.", q:{q:"What is happening?", o:["ICANS","Cytokine release syndrome only","Stroke","Meningitis"], why:"Encephalopathy after CRS.", x:["CRS is fever/hypotension.","Not the pattern; check imaging though.","Fever and CSF."]}},
  {h:"Treatment", q:{q:"Next step?", o:["Dexamethasone, EEG, seizure precautions","More tocilizumab alone","Stop all drugs and observe","Intrathecal chemotherapy"], why:"Steroids treat ICANS.", x:["Doesn't treat ICANS alone.","May progress.","No role."]}},
  {h:"Worsening", p:"Day 6: she becomes unresponsive; EEG shows non-convulsive status epilepticus.", q:{q:"Management?", o:["Benzodiazepine and levetiracetam, escalate steroids, ICU","Wait","Lumbar puncture first","Haloperidol"], why:"Grade 4 ICANS with NCSE.", x:["Dangerous.","Not first.","Lowers seizure threshold."]}}
 ],
 teach:["CRS first, ICANS later.","Handwriting and ICE score detect ICANS early.","Steroids for ICANS; tocilizumab for CRS."]},
{id:"c7", title:"Cranial nerves in EGFR lung cancer",
 stem:"A 51-year-old never-smoker with EGFR-mutant lung adenocarcinoma has headache, vomiting, left facial weakness and hearing loss.",
 steps:[
  {h:"Imaging", p:"MRI: enhancement of cranial nerves VII/VIII, cerebellar folia and the cauda equina; ventriculomegaly.", blocks:[{ph:"Axial T1 + contrast: folial and cranial nerve enhancement"}],
   q:{q:"Diagnosis?", o:["Leptomeningeal metastasis with hydrocephalus","Vestibular schwannoma","Bell's palsy","Brain abscess"], why:"Multifocal leptomeningeal enhancement.", x:["Doesn't explain the pattern.","Doesn't explain others.","No."]}},
  {h:"Urgent problem", q:{q:"Most urgent intervention for vomiting and drowsiness?", o:["CSF diversion for hydrocephalus","Intrathecal chemotherapy now","Whole-brain RT tomorrow","Biopsy of the meninges"], why:"Treat hydrocephalus.", x:["Can't circulate with obstruction; not first.","Not first.","Not needed."]}},
  {h:"Systemic therapy", q:{q:"Which drug has good CNS and CSF penetration here?", o:["Osimertinib","Erlotinib at standard dose","Cisplatin","Pemetrexed"], why:"Third-generation EGFR TKI.", x:["Lower penetration.","Poor penetration.","Limited."]}}
 ],
 teach:["Leptomeningeal disease is multifocal.","Treat hydrocephalus first.","Use CNS-penetrant targeted therapy."]},
{id:"c8", title:"Ring lesions in advanced HIV",
 stem:"A 38-year-old with untreated HIV (CD4 40) has 2 weeks of headache and right hemiparesis. MRI: two ring-enhancing lesions in the left basal ganglia and right frontal lobe.",
 steps:[
  {h:"Differential", q:{q:"Main differential?", o:["Toxoplasmosis vs EBV-related primary CNS lymphoma","Glioblastoma vs meningioma","MS vs ADEM","Metastasis vs abscess only"], why:"Commonest causes in advanced HIV.", x:["Unlikely.","Not ring lesions in this context.","Possible but less likely."]}},
  {h:"Tests", p:"Toxoplasma IgG negative. FDG-PET: lesions hypermetabolic. CSF EBV PCR positive.", q:{q:"Interpretation?", o:["Favours lymphoma","Favours toxoplasmosis","Favours PML","Excludes lymphoma"], why:"Negative toxo serology, hot on PET and EBV in CSF.", x:["Toxo is usually cold and seropositive.","Non-enhancing.","No."]}},
  {h:"Management", q:{q:"Next step?", o:["Biopsy if feasible, start antiretrovirals, plan methotrexate-based therapy","Empirical toxoplasmosis treatment alone for months","Whole-brain RT without tissue","Steroids and observe"], why:"Tissue, immune recovery and lymphoma therapy.", x:["Delays diagnosis when toxo is unlikely.","Avoid without diagnosis.","Hides lymphoma."]}},
  {h:"Complication", p:"Four weeks after antiretrovirals start, enhancement and edema increase although CD4 rises.", q:{q:"Consider:", o:["Immune reconstitution inflammatory syndrome","Drug allergy","Stroke","Treatment failure only"], why:"IRIS.", x:["No.","No.","Possible, but IRIS fits timing."]}}
 ],
 teach:["Toxo vs lymphoma in HIV: serology, PET/thallium, CSF EBV, response to trial.","Restore immunity.","IRIS after antiretrovirals."]}
];

NONCDATA.level(5, {
 title:"Complications, toxicities and advanced cases", sub:"Emergencies, leptomeningeal and paraneoplastic disease, treatment neurotoxicity, integrated cases", mins:215,
 goals:["Recognise and start treatment for neuro-oncologic emergencies","Diagnose leptomeningeal and paraneoplastic disease","Recognise the neurotoxicity of radiation, chemotherapy, checkpoint inhibitors and CAR-T","Lead cognitive, palliative and end-of-life care","Work integrated cases from start to finish"],
 lessons:L,
 pearls:[
  "Back pain in a cancer patient: think cord compression; image the whole spine.",
  "Leptomeningeal disease is multifocal; repeat CSF if negative.",
  "Intracellular antibodies (Hu, Yo, Ri): strong cancer link, poor immunotherapy response; cell-surface: treatable.",
  "Anti-Yo: ovary and breast; anti-Hu: SCLC and sensory neuronopathy.",
  "SMART syndrome: late, usually reversible, gyral enhancement after RT.",
  "Cisplatin neuropathy coasts; oxaliplatin causes cold dysesthesias.",
  "ICI myasthenia: troponin; triple M.",
  "ICANS: steroids; tocilizumab for CRS.",
  "Start advance care planning early."
 ],
 pitfalls:[
  "Waiting for weakness before imaging a cancer patient's back pain.",
  "One negative CSF cytology taken as proof.",
  "Treating a paraneoplastic syndrome without searching for (and re-searching for) the cancer.",
  "Calling SMART syndrome recurrence.",
  "Giving tocilizumab alone for ICANS.",
  "Missing myocarditis with ICI myasthenia."
 ],
 cases:CASES
});
})();
