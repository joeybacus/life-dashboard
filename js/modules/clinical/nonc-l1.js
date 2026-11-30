/* Neuro-Oncology Study Guide, Level 1: Foundations. Five lessons, two cases. The level quiz is in nonc-q1.js.
   Shapes are described at the top of nonc-data.js. Teaching summaries are in our own words. */
(function () {
"use strict";

const WHO = "Louis DN, Perry A, Wesseling P, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology 2021;23(8):1231–1251.";
const WHOBOOK = "WHO Classification of Tumours Editorial Board. Central Nervous System Tumours. WHO Classification of Tumours, 5th ed., vol. 6. Lyon: IARC; 2021.";
const CBTRUS = "CBTRUS Statistical Report: Primary Brain and Other Central Nervous System Tumors Diagnosed in the United States in 2018–2022. Neuro-Oncology 2025 (28th annual report); doi:10.1093/neuonc/noaf194.";
const AV = "Ropper AH, Samuels MA, Klein JP, Prasad S. Adams and Victor's Principles of Neurology, 12th ed. McGraw Hill; 2023, chapter on intracranial neoplasms.";
const MERRITT = "Louis ED, Mayer SA, Noble JM, eds. Merritt's Neurology, 14th ed. Wolters Kluwer; 2021, section on tumors.";
const EANO_GLIOMA = "Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021;18:170–186.";
const NCCN = "National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers (current version).";
const EANO_MET = "Le Rhun E, Guckenberger M, Smits M, et al. EANO–ESMO Clinical Practice Guidelines for diagnosis, treatment and follow-up of patients with brain metastasis from solid tumours. Ann Oncol 2021;32:1332–1347.";

const LESSONS = [];

/* ================= 1.1 ================= */
LESSONS.push({id:"1-1", title:"Why neuro-oncology matters: the epidemiology", mins:20,
goals:["Explain why so much of brain tumour care is neurology","Rank the commonest CNS tumours in adults and in children","Contrast primary and metastatic tumours by frequency and site","Separate established risk factors from popular myths"],
blocks:[
 {p:"Neurologists usually meet a brain tumour first: the first seizure, the hemiparesis that crept in over three weeks, the “depression” that turns out to be a frontal mass. And they manage much of what follows: seizures, edema and steroids, venous thromboembolism, cognitive decline, the neurotoxicity of treatment, paraneoplastic syndromes and the end of life. Neuro-oncology is neurology with a tumour in it."},
 {h:"Primary versus metastatic"},
 {ul:[
  "<b>Metastases are the commonest intracranial tumours in adults</b>, outnumbering primary brain tumours several-fold (estimates vary widely, up to about tenfold, because many metastases are never registered). They are becoming more common as systemic therapy lengthens survival and MRI surveillance increases.",
  "Among primary CNS tumours (registries count benign and malignant together), <b>meningioma is the commonest overall</b> and <b>glioblastoma the commonest malignant</b> one (about half of malignant primaries, 52% in CBTRUS 2018–2022; meningioma is about 40% of all primary tumours).",
  "The commonest sources of brain metastases are <b>lung, breast and melanoma</b>, then renal and colorectal cancer. Lung gives the most cases by number; melanoma has the highest tendency to reach the brain per patient."
 ]},
 {tbl:{cap:"Adults and children are different populations", head:["", "Adults", "Children"], rows:[
  ["Commonest intracranial tumour", "Metastasis", "Primary tumours (metastases are rare)"],
  ["Commonest primary", "Meningioma (non-malignant); glioblastoma (malignant)", "Gliomas, pilocytic astrocytoma above all; medulloblastoma is the commonest embryonal (malignant) tumour"],
  ["Usual compartment", "Supratentorial", "Posterior fossa far more often than in adults; roughly half of childhood brain tumours are infratentorial, fewer in infants and adolescents"],
  ["Typical behaviour", "Infiltrating gliomas in older adults; metastases at the grey–white junction", "Embryonal and other posterior fossa tumours can seed the CSF: image the whole neuraxis"]]}},
 {key:"CNS tumours are the commonest solid tumours of childhood and in US registry data the leading cause of cancer death in children aged 0–14 (CBTRUS). Leukemia remains the commonest childhood cancer overall."},
 {h:"Where metastases land"},
 {p:"Metastases arrive in arterial blood and lodge where vessels narrow: the <b>grey–white junction</b> and the <b>arterial border zones</b>. Their spread roughly follows blood flow, so most are in the cerebral hemispheres, fewer in the cerebellum and fewest in the brainstem (about 80%, 15% and 3–5%; Delattre 1988). Pelvic and gastrointestinal primaries are classically over-represented in the posterior fossa (Delattre 1988)."},
 {pearl:"Metastases that bleed most readily: melanoma, renal cell carcinoma, thyroid carcinoma and choriocarcinoma. Lung and breast cancer are so much commoner that they still cause many hemorrhagic metastases."},
 {h:"Risk factors"},
 {tbl:{head:["Risk factor", "Status"], rows:[
  ["Ionizing radiation to the head (including childhood cranial radiotherapy)", "Established. Meningioma most of all, also glioma and sarcoma, often decades later"],
  ["Inherited tumour syndromes: NF1, NF2-related schwannomatosis, tuberous sclerosis, von Hippel–Lindau, Li-Fraumeni, Lynch and constitutional mismatch-repair deficiency, Gorlin", "Established, but they explain only a small minority (about 5% or fewer) of brain tumours. Covered in Level 3"],
  ["Immunosuppression (HIV, transplant drugs)", "Established for primary CNS lymphoma, which is then usually EBV-driven"],
  ["Mobile phones, head injury, diet, power lines", "No established causal link"],
  ["Allergy and atopy", "Repeatedly associated with a lower glioma risk (Linos 2007 meta-analysis); the mechanism is unknown"]]}},
 {trap:"“No family history” does not exclude a syndrome: new (de novo) NF1 and TP53 variants are common. Look at the skin and ask about other cancers in the patient and the family."},
 {ph:"Your own chart or registry slide: incidence of primary CNS tumours by histology and age (add from your institution's teaching material)"}
],
check:[
 {q:"Which is the commonest intracranial tumour in adults?", o:["Brain metastasis","Glioblastoma","Meningioma","Primary CNS lymphoma"],
  why:"Metastases outnumber all primary brain tumours together in adults.", x:["The commonest malignant primary, not the commonest intracranial tumour.","The commonest primary CNS tumour when benign tumours are counted, but still outnumbered by metastases.","Uncommon; rising mainly in older adults."]},
 {q:"Which primary tumour gives the most brain metastases by number?", o:["Lung cancer","Melanoma","Renal cell carcinoma","Prostate cancer"],
  why:"Lung cancer is common and spreads to the brain often, so it contributes the most cases.", x:["Highest propensity per patient, but far fewer patients than lung cancer.","Hemorrhagic metastases, but fewer by number.","Rarely spreads to the brain parenchyma; skull and dural metastases are commoner."]},
 {q:"Which is an established environmental risk factor for meningioma and glioma?", o:["Prior cranial irradiation","Mobile phone use","Minor head injury","A history of atopy"],
  why:"Ionizing radiation is the one environmental risk factor that is firmly established.", x:["No causal link has been established.","No established causal link.","Associated with a lower, not higher, glioma risk."]}
],
refs:[CBTRUS, "Delattre JY, Krol G, Thaler HT, Posner JB. Distribution of brain metastases. Arch Neurol 1988;45:741–744.", "Linos E, Raine T, Alonso A, Michaud D. Atopy and risk of brain tumors: a meta-analysis. J Natl Cancer Inst 2007;99:1544–1550.", EANO_MET, AV]
});

/* ================= 1.2 ================= */
LESSONS.push({id:"1-2", title:"Neuroanatomy and the cell of origin", mins:25,
goals:["Match each CNS cell type and covering to the tumours named after it","Place a mass in its compartment and explain why that drives the differential","Explain why diffuse gliomas cannot be cured by resection alone","Name the tumours that spread through the CSF"],
blocks:[
 {h:"Cells and their tumours"},
 {p:"WHO names most tumours by the cell they <b>resemble</b>, not necessarily the cell they came from. A diffuse “astrocytoma” probably arises from a neural stem or glial progenitor cell that differentiates along astrocytic lines. The names still tell you a lot about where the tumour sits and how it behaves."},
 {tbl:{cap:"Cell or tissue → tumours", head:["Cell or tissue", "Normal role", "Tumours"], rows:[
  ["Astrocytes", "Support, blood–brain barrier, ion and glutamate buffering", "Astrocytoma (IDH-mutant), glioblastoma (IDH-wildtype), pilocytic astrocytoma, PXA, SEGA"],
  ["Oligodendrocytes", "CNS myelin", "Oligodendroglioma (IDH-mutant, 1p/19q-codeleted)"],
  ["Ependymal cells", "Line the ventricles and central canal", "Ependymoma, subependymoma"],
  ["Choroid plexus epithelium", "Makes CSF", "Choroid plexus papilloma and carcinoma"],
  ["Neurons and glioneuronal precursors", "Signalling", "Ganglioglioma, DNET, central neurocytoma"],
  ["Embryonal (primitive) cells", "Development", "Medulloblastoma, ATRT, embryonal tumour with multilayered rosettes"],
  ["Pinealocytes", "Melatonin", "Pineocytoma, pineoblastoma"],
  ["Germ cells left in the midline", "None (misplaced)", "Germinoma, teratoma and other germ cell tumours (pineal and suprasellar)"],
  ["Arachnoid cap (meningothelial) cells", "Arachnoid granulations", "Meningioma"],
  ["Schwann cells", "Peripheral myelin", "Schwannoma (vestibular and others), part of neurofibroma"],
  ["Adenohypophysis", "Anterior pituitary hormones", "Pituitary adenoma (PitNET)"],
  ["Remnants of Rathke's pouch", "None (embryonic)", "Craniopharyngioma, Rathke cleft cyst"],
  ["B lymphocytes", "Not resident in normal brain", "Primary CNS lymphoma (diffuse large B-cell)"],
  ["Stromal and vascular cells", "Vessel support", "Hemangioblastoma (VHL), solitary fibrous tumour"],
  ["Notochord remnants", "None (embryonic)", "Chordoma (clivus, sacrum)"]]}},
 {h:"Compartments"},
 {p:"The first question on every scan is <b>where</b> the mass is, because each compartment has its own short list. Level 2 teaches the imaging signs that separate them."},
 {tbl:{head:["Compartment", "What lives there", "Typical tumours"], rows:[
  ["Intra-axial", "Brain or cord tissue itself", "Gliomas, metastases, lymphoma"],
  ["Extra-axial", "Skull, dura, subarachnoid space, cranial nerves", "Meningioma, schwannoma, dural metastasis, epidermoid"],
  ["Intraventricular", "Ventricular walls, septum pellucidum, choroid plexus", "Central neurocytoma, choroid plexus tumours, ependymoma, subependymoma, SEGA, colloid cyst, meningioma"],
  ["Sellar and suprasellar", "Pituitary, stalk, hypothalamus, chiasm", "PitNET, craniopharyngioma, Rathke cleft cyst, germinoma, meningioma"],
  ["Pineal region", "Pineal gland, tectum, back of the third ventricle", "Germinoma, pineal parenchymal tumours, pineal cyst"],
  ["Spinal", "Extradural; intradural extramedullary; intramedullary", "Metastasis (extradural); schwannoma, meningioma (intradural extramedullary); ependymoma, astrocytoma (intramedullary)"]]}},
 {p:"The tentorium matters too. In children, many tumours are in the posterior fossa. In an adult, a solitary intra-axial posterior fossa mass is a <b>metastasis until proven otherwise</b>, and hemangioblastoma is the main primary intra-axial tumour there."},
 {h:"How tumours grow and spread"},
 {ul:[
  "<b>Diffuse gliomas infiltrate</b> along white-matter tracts and the corpus callosum, as single cells far beyond the visible edge. Resection lowers the tumour burden but does not cure, and recurrence is the rule.",
  "<b>Circumscribed tumours</b> (pilocytic astrocytoma, PXA, SEGA, ganglioglioma, meningioma, schwannoma) push rather than infiltrate, so complete resection can cure them.",
  "<b>CSF spread</b> (“drop metastases”): medulloblastoma, ependymoma, germinoma, pineoblastoma, ATRT, choroid plexus carcinoma and lymphoma, and systemic cancers as leptomeningeal metastasis (Level 5). For these, image the whole spine, ideally before surgery, because postoperative blood can mimic or hide spread.",
  "<b>Spread outside the CNS</b> is rare for primary brain tumours.",
  "<b>The blood–brain barrier</b>: gadolinium leaks out of abnormal tumour vessels, and that leak is what enhances. Enhancement means the barrier has broken down; it does not mean high grade."
 ]},
 {pearl:"Enhancement is a property of the vessels, not of malignancy. Pilocytic astrocytoma (grade 1) enhances brightly; an IDH-mutant diffuse astrocytoma (grade 2 or 3) often does not enhance at all."},
 {trap:"A mass crossing the corpus callosum is glioblastoma or lymphoma until proven otherwise, but tumefactive demyelination, and less often metastasis, can cross too. Level 2 compares them."},
 {ph:"Axial FLAIR and T1 + contrast of a diffuse glioma: the FLAIR signal extends well beyond the enhancing part"}
],
check:[
 {q:"A 9-year-old has a mass in the fourth ventricle. Before surgery, which additional study matters most?", o:["MRI of the whole spine with contrast","CT of the chest, abdomen and pelvis","EEG","Bone scan"],
  why:"Medulloblastoma and ependymoma seed the CSF; staging the spine before surgery avoids postoperative blood mimicking drop metastases.", x:["Looks for a systemic primary, which is rare in a child with a posterior fossa tumour.","Does not stage a tumour.","Primary brain tumours rarely spread to bone."]},
 {q:"Why does gross total resection of the enhancing part of a glioblastoma not cure it?", o:["Tumour cells infiltrate along white matter beyond the enhancing margin","Glioblastoma usually spreads outside the CNS","Gadolinium enhancement overestimates tumour size","Resection releases tumour cells into the blood"],
  why:"Diffuse gliomas infiltrate as single cells into and beyond the FLAIR abnormality.", x:["Spread outside the CNS is rare.","Enhancement underestimates, not overestimates, the extent of infiltration.","Not the mechanism of recurrence."]},
 {q:"Which tumour arises from (or resembles) arachnoid cap cells?", o:["Meningioma","Schwannoma","Ependymoma","Hemangioblastoma"],
  why:"Meningothelial (arachnoid cap) cells give meningioma.", x:["Schwann cells.","Ependymal lining cells.","Stromal cells, often in VHL."]}
],
refs:[WHOBOOK, AV, MERRITT]
});

/* ================= 1.3 ================= */
LESSONS.push({id:"1-3", title:"The WHO classification: integrated histo-molecular diagnosis", mins:25,
goals:["Read a layered, integrated diagnosis","Explain why molecular findings can overrule histology","Use CNS WHO grades correctly: within a tumour type, in Arabic numerals","Say what NOS and NEC mean","Name the three adult-type diffuse gliomas"],
blocks:[
 {p:"The 5th edition of the WHO classification (2021, often called <b>CNS5</b>) finished the change that began in 2016: a diagnosis now combines what the tumour looks like with what its genes show. For a neurologist, this means the <b>integrated diagnosis</b> on the pathology report is the line that sets treatment, trial eligibility and prognosis."},
 {fig:"who-layers"},
 {h:"Four principles"},
 {ol:[
  "<b>A layered report.</b> Integrated diagnosis on top, then the histological diagnosis, the CNS WHO grade and the molecular information.",
  "<b>Grading within a tumour type.</b> CNS5 uses “CNS WHO grade” 1 to 4 in Arabic numerals. Grades are assigned within each type, so a grade 3 meningioma and a grade 3 astrocytoma are not comparable. Some molecular findings set the grade by themselves.",
  "<b>Molecular findings can overrule histology</b> (table below).",
  "<b>NOS and NEC.</b> <i>NOS</i> (not otherwise specified): the molecular testing needed was not done or failed. <i>NEC</i> (not elsewhere classified): testing was done but the results do not fit any WHO type."
 ]},
 {tbl:{cap:"When the molecular result overrules the microscope", head:["Finding", "Diagnosis it makes", "Why it matters"], rows:[
  ["Adult, diffuse astrocytic glioma, IDH-wildtype and H3-wildtype, with TERT promoter mutation, EGFR amplification or +7/−10", "Glioblastoma, IDH-wildtype, CNS WHO grade 4, even without necrosis or microvascular proliferation", "A tumour that looks low grade behaves like glioblastoma and is treated as one"],
  ["IDH-mutant astrocytoma with homozygous deletion of CDKN2A/B", "Astrocytoma, IDH-mutant, CNS WHO grade 4, whatever the histology", "The worst-prognosis IDH-mutant group"],
  ["IDH mutation plus whole-arm 1p/19q codeletion", "Oligodendroglioma, IDH-mutant and 1p/19q-codeleted, grade 2 or 3", "Codeletion is required: “oligo-looking” histology without it is not an oligodendroglioma"],
  ["H3 K27 alteration in a diffuse glioma of the midline (thalamus, brainstem, spinal cord)", "Diffuse midline glioma, H3 K27-altered, CNS WHO grade 4", "Grade 4 even if the histology looks low grade"],
  ["Meningioma with TERT promoter mutation or homozygous CDKN2A/B deletion", "Meningioma, CNS WHO grade 3", "Grade 3 even with benign-looking histology"]]}},
 {h:"The families, abridged"},
 {tbl:{head:["Family", "Examples"], rows:[
  ["Adult-type diffuse gliomas", "Astrocytoma, IDH-mutant · Oligodendroglioma, IDH-mutant and 1p/19q-codeleted · Glioblastoma, IDH-wildtype"],
  ["Pediatric-type diffuse low-grade gliomas", "For example MYB- or MYBL1-altered diffuse astrocytoma, angiocentric glioma, polymorphous low-grade neuroepithelial tumour of the young (PLNTY)"],
  ["Pediatric-type diffuse high-grade gliomas", "Diffuse midline glioma, H3 K27-altered · Diffuse hemispheric glioma, H3 G34-mutant · Pediatric-type high-grade glioma, H3- and IDH-wildtype · Infant-type hemispheric glioma"],
  ["Circumscribed astrocytic gliomas", "Pilocytic astrocytoma · Pleomorphic xanthoastrocytoma (PXA) · Subependymal giant cell astrocytoma (SEGA) · others"],
  ["Glioneuronal and neuronal tumours", "Ganglioglioma · DNET · Central neurocytoma · others"],
  ["Ependymal tumours", "Classified by site and molecular group: supratentorial (ZFTA or YAP1 fusion), posterior fossa (groups PFA and PFB), spinal (including MYCN-amplified), myxopapillary ependymoma, subependymoma"],
  ["Embryonal tumours", "Medulloblastoma (WNT-activated, SHH-activated, non-WNT/non-SHH) · ATRT · ETMR · others"],
  ["Other families", "Choroid plexus · pineal · cranial and paraspinal nerve (schwannoma, neurofibroma, MPNST) · meningioma · mesenchymal · melanocytic · hematolymphoid (lymphoma) · germ cell · sellar (adamantinomatous and papillary craniopharyngioma, PitNET) · metastases"]]}},
 {key:{t:"Names that changed", ul:[
  "“Glioblastoma” now means IDH-wildtype only. “Glioblastoma, IDH-mutant” is gone: that tumour is astrocytoma, IDH-mutant, CNS WHO grade 4.",
  "“Anaplastic” is no longer part of glioma names; the grade carries that meaning.",
  "“PNET” (primitive neuroectodermal tumour) is gone.",
  "Pituitary adenoma is also called pituitary neuroendocrine tumour (PitNET), following the WHO endocrine classification (WHO Classification of Endocrine and Neuroendocrine Tumours, 5th ed., 2022)."]}},
 {pearl:"Grade 4 is not one prognosis: an IDH-mutant astrocytoma, grade 4, does better than an IDH-wildtype glioblastoma. Read the whole integrated diagnosis, not just the number."},
 {trap:"Age changes the testing. In an older patient with typical glioblastoma histology, a negative IDH1 R132H stain is usually enough to call it IDH-wildtype; in younger patients, sequencing is needed to catch the less common IDH1 and IDH2 mutations (WHO CNS5: in patients over 55 with classic glioblastoma histology, no prior lower-grade glioma and a non-midline tumour, a negative IDH1 R132H stain suffices)."},
 {key:"WHO CNS5 (2021) was the current edition when this was written. The cIMPACT-NOW consortium issues interim updates between editions, and a later edition may change names and criteria. By late 2026 the WHO 6th-edition series had begun with other organ systems (digestive, breast, soft tissue and bone), but no CNS volume had appeared: check for it before relying on CNS5 names."}
],
check:[
 {q:"A 48-year-old has a diffuse astrocytic glioma: IDH-wildtype, H3-wildtype, EGFR amplified, no necrosis or microvascular proliferation. What is the integrated diagnosis?", o:["Glioblastoma, IDH-wildtype, CNS WHO grade 4","Astrocytoma, IDH-wildtype, CNS WHO grade 2","Diffuse astrocytoma, NOS","Astrocytoma, IDH-mutant, CNS WHO grade 4"],
  why:"In an adult, EGFR amplification (or TERT promoter mutation, or +7/−10) in an IDH-wildtype diffuse astrocytic glioma makes it glioblastoma, whatever the histology.", x:["Not a CNS5 diagnosis: IDH-wildtype adult diffuse astrocytic gliomas with these markers are glioblastoma.","NOS means the testing was not done or failed; here it was done.","The tumour is IDH-wildtype."]},
 {q:"What does the suffix NEC mean on a pathology report?", o:["Testing was done, but the result does not fit a WHO tumour type","Molecular testing was not done or failed","The tumour is necrotic","The tumour is not a CNS primary"],
  why:"NEC: not elsewhere classified, after adequate testing.", x:["That is NOS.","NEC is not about necrosis.","It does not mean metastasis."]},
 {q:"An oligodendroglioma diagnosis in CNS5 requires which pair?", o:["IDH mutation and 1p/19q codeletion","IDH mutation and ATRX loss","1p/19q codeletion and TERT wildtype","Calcification and a fried-egg appearance"],
  why:"Both are required.", x:["ATRX loss and TP53 mutation point to astrocytoma, IDH-mutant.","TERT promoter is usually mutated in oligodendroglioma.","Classic features, but not diagnostic without the molecular pair."]}
],
refs:[WHO, WHOBOOK, EANO_GLIOMA, "WHO Classification of Tumours Editorial Board. Endocrine and Neuroendocrine Tumours, 5th ed. Lyon: IARC; 2022.", "Brat DJ, et al. cIMPACT-NOW update 6: new entity and diagnostic principle recommendations of the cIMPACT-Utrecht meeting on future CNS tumor classification and grading. Brain Pathol 2020;30:844–856."]
});

/* ================= 1.4 ================= */
LESSONS.push({id:"1-4", title:"Clinical presentation: headache, seizures, deficits, pressure and herniation", mins:30,
goals:["Describe the usual brain-tumour headache and its red flags","Predict which tumours cause seizures","Recognize raised ICP and name each herniation syndrome by its signs","Explain the false localizing signs","Map symptoms to location, and clinical clues to a specific tumour"],
blocks:[
 {h:"How tumours cause symptoms"},
 {ul:["<b>Local</b>: infiltration and irritation of cortex and tracts (seizures, focal deficits)","<b>Mass effect</b> from the tumour and its vasogenic edema","<b>Obstruction of CSF</b>, causing hydrocephalus","<b>Hemorrhage</b>, giving a stroke-like onset","<b>Endocrine</b> effects of sellar tumours","<b>Remote</b> effects: paraneoplastic syndromes (Level 5)"]},
 {p:"The <b>time course</b> is the first clue. Tumours usually progress over days to months; stroke is sudden; MS relapses and remits. A tumour can still look sudden after a hemorrhage, after a seizure with postictal (Todd) weakness, or when hydrocephalus decompensates."},
 {h:"Headache"},
 {p:"Headache is present at diagnosis in about half of patients (48% in Forsyth and Posner's series) and is usually non-specific and tension-type-like. Headache as the only symptom, with a normal examination, is uncommon. The classic early-morning headache with vomiting is less common than textbooks suggest."},
 {tbl:{cap:"Headache red flags for a mass", head:["Red flag", "Why"], rows:[
  ["New headache after about age 50", "Secondary causes become likelier"],
  ["Progressive headache, or a change in an old pattern", "A growing mass"],
  ["Worse lying down, on waking, or with cough, straining or bending", "Raised ICP"],
  ["Vomiting, especially in the morning", "Raised ICP; posterior fossa"],
  ["Papilledema, transient visual obscurations", "Raised ICP"],
  ["Focal signs, a seizure, confusion", "A structural lesion"],
  ["Cancer, HIV or immunosuppression", "Metastasis, lymphoma, infection"]]}},
 {h:"Seizures"},
 {p:"Slow-growing tumours in the cortex are the most epileptogenic. Roughly: glioneuronal tumours (DNET, ganglioglioma) > low-grade gliomas, including oligodendroglioma and IDH-mutant astrocytoma > glioblastoma > metastases and lymphoma (reported seizure frequencies: glioneuronal tumours 80–100%, low-grade glioma 60–75%, glioblastoma 30–50%, metastases 20–35%; van Breemen 2007). IDH-mutant gliomas are especially epileptogenic, perhaps because 2-hydroxyglutarate resembles glutamate (it activates NMDA receptors; Chen 2017). Seizures are usually focal, with or without spread to bilateral tonic–clonic, and the semiology localizes the tumour."},
 {pearl:"A first seizure in an adult needs an MRI with contrast. A normal CT does not exclude a low-grade glioma."},
 {h:"Focal deficits and cognitive change"},
 {p:"Deficits build up over weeks and follow the location (table below). Cognitive and personality change is easy to miss: frontal and corpus callosum tumours, and large slow meningiomas such as olfactory groove meningiomas, often present as “depression”, apathy or “dementia”."},
 {h:"Raised intracranial pressure"},
 {p:"The skull holds a fixed volume of brain, blood and CSF (the Monro–Kellie doctrine). A growing mass is first compensated by pushing out CSF and venous blood; once that reserve is used up, small further increases in volume raise the pressure steeply. Signs: headache, nausea and vomiting, papilledema, sixth-nerve palsy, transient visual obscurations, then falling consciousness. The <b>Cushing triad</b> (hypertension, bradycardia, irregular breathing) is late and means herniation is imminent."},
 {h:"Herniation syndromes"},
 {fig:"herniation"},
 {tbl:{head:["Type", "What moves", "Signs"], wide:true, rows:[
  ["1 · Subfalcine (cingulate)", "Cingulate gyrus under the falx", "Often silent. Compressing the anterior cerebral artery can cause contralateral leg weakness and infarction"],
  ["2 · Uncal (lateral transtentorial)", "Medial temporal lobe (uncus) over the tentorial edge", "Ipsilateral third-nerve palsy: the pupil dilates first, then ptosis and ophthalmoplegia; contralateral hemiparesis; falling consciousness. Compression of the posterior cerebral artery gives an occipital infarct. <b>Kernohan notch</b>: the opposite cerebral peduncle is pressed against the tentorium, so the hemiparesis is on the same side as the mass"],
  ["3 · Central (downward transtentorial)", "Diencephalon and midbrain down through the tentorial notch", "Progressive drowsiness, small reactive pupils becoming mid-position and fixed, abnormal breathing, decorticate then decerebrate posturing; Duret hemorrhages in the brainstem; diabetes insipidus from stretching of the stalk"],
  ["4 · Tonsillar", "Cerebellar tonsils through the foramen magnum", "Neck pain and stiffness, head tilt, then sudden respiratory arrest and cardiovascular collapse"],
  ["5 · Upward (ascending transtentorial)", "Cerebellum up through the notch", "Posterior fossa mass, especially after ventricular drainage; vomiting, falling consciousness, upgaze palsy; superior cerebellar artery compression"],
  ["6 · External (transcalvarial)", "Brain through a skull defect", "After craniectomy or trauma"]]}},
 {now:{t:"Signs of herniation", p:"Falling consciousness, a new dilated pupil, posturing or the Cushing triad:", ul:["Head of bed up 30°, protect the airway, treat hypoxia and hypotension","Hyperosmolar therapy (mannitol or hypertonic saline) and dexamethasone for tumour edema, per local protocol","Urgent CT and neurosurgery","No lumbar puncture"]}},
 {h:"False localizing signs"},
 {tbl:{head:["Sign", "Mechanism", "Why it misleads"], wide:true, rows:[
  ["Sixth-nerve palsy (one or both sides)", "The long intracranial course is stretched by raised pressure or downward brainstem shift", "Suggests a pontine or cavernous sinus lesion; often it is just the pressure"],
  ["Kernohan notch phenomenon", "The opposite peduncle is compressed against the tentorium", "Hemiparesis on the same side as the mass"],
  ["Third-nerve palsy in uncal herniation", "Usually on the side of the mass; occasionally on the opposite side", "The pupil is a reliable but not perfect guide to the side"],
  ["Upgaze palsy (Parinaud features)", "Hydrocephalus dilating the suprapineal recess and pressing on the tectum", "Any obstructive hydrocephalus can cause it, not only a pineal tumour"],
  ["Foster Kennedy syndrome", "A frontal mass (classically olfactory groove or sphenoid wing meningioma) compresses one optic nerve (atrophy) while raised ICP swells the other disc; often anosmia", "Looks like two separate problems. Separate it from pseudo-Foster Kennedy: sequential ischemic optic neuropathy"],
  ["Gait apraxia or ataxia from frontal lesions and hydrocephalus", "Frontal–subcortical circuits", "Looks cerebellar"],
  ["Spinal sensory level", "Cord compression can give a sensory level several segments below the lesion", "Image above the level"]]}},
 {h:"Symptoms → location"},
 {tbl:{cap:"Where the tumour is, by what it does", head:["Location", "Typical symptoms and signs"], rows:[
  ["Frontal", "Personality change, apathy and abulia, disinhibition, poor executive function, incontinence; contralateral weakness (motor strip); expressive aphasia (dominant); gaze deviation; anosmia (olfactory groove); hypermotor or versive seizures"],
  ["Temporal", "Focal seizures with impaired awareness and auras (déjà vu, rising epigastric feeling, smells); receptive aphasia (dominant); memory problems; contralateral <b>superior</b> quadrantanopia (Meyer's loop, “pie in the sky”)"],
  ["Parietal", "Contralateral cortical sensory loss (astereognosis, agraphesthesia, extinction); neglect (non-dominant); Gerstmann syndrome (dominant angular gyrus); apraxia; contralateral <b>inferior</b> quadrantanopia (“pie on the floor”)"],
  ["Occipital", "Contralateral homonymous hemianopia; seizures with simple visual phenomena"],
  ["Corpus callosum, bifrontal", "Cognitive and behavioural change, abulia, disconnection signs"],
  ["Thalamus and basal ganglia", "Contralateral sensory loss and weakness, cognitive change, hydrocephalus"],
  ["Cerebellum", "Ipsilateral limb ataxia (hemisphere), truncal and gait ataxia (vermis), nystagmus; headache and vomiting from fourth-ventricle obstruction"],
  ["Brainstem", "Several cranial neuropathies with long-tract signs (crossed signs), ataxia; in diffuse midline glioma a short history of sixth and seventh nerve palsies, ataxia and long-tract signs"],
  ["Sellar and suprasellar", "Bitemporal hemianopia; hormone excess or hypopituitarism; diabetes insipidus (rare with adenoma: think craniopharyngioma, germinoma, metastasis, hypophysitis); headache; apoplexy"],
  ["Pineal region", "Parinaud syndrome (upgaze palsy, light–near dissociation, convergence–retraction nystagmus, lid retraction) and obstructive hydrocephalus"],
  ["Cerebellopontine angle", "Unilateral sensorineural hearing loss, tinnitus and imbalance; facial numbness and a lost corneal reflex when large; facial weakness late"],
  ["Third ventricle at the foramen of Monro", "Intermittent or positional headache, hydrocephalus, drop attacks; rarely sudden death (colloid cyst)"],
  ["Spinal", "Back or radicular pain, often worse lying down or at night; myelopathy with weakness, a sensory level and sphincter problems; Brown-Séquard syndrome"]]}},
 {pearl:"A pituitary adenoma presses on the chiasm from below, so the bitemporal defect usually starts in the superior quadrants; a craniopharyngioma pressing from above more often starts inferiorly."},
 {h:"Clinical clues to a specific tumour"},
 {tbl:{head:["Clue", "Think of"], rows:[
  ["Years of focal seizures in a young adult with a normal examination", "DNET, ganglioglioma, IDH-mutant glioma, oligodendroglioma"],
  ["Weeks of progressive deficit in an older adult", "Glioblastoma, metastasis, lymphoma"],
  ["Known cancer, several lesions", "Metastases"],
  ["HIV or transplant immunosuppression", "Primary CNS lymphoma (EBV), toxoplasmosis, abscess, PML"],
  ["Behavioural change, a deep periventricular lesion, floaters or blurred vision", "Primary CNS lymphoma with vitreoretinal involvement, which can masquerade as uveitis"],
  ["Fever, weight loss and night sweats with a brain mass", "Systemic lymphoma or infection; uncommon in lymphoma confined to the CNS"],
  ["Amenorrhea and galactorrhea, acromegaly, Cushing syndrome", "Functioning PitNET"],
  ["Diabetes insipidus with visual loss and hypopituitarism in a child or young adult", "Suprasellar germinoma; craniopharyngioma"],
  ["Precocious puberty in a boy with a pineal mass", "hCG-secreting germ cell tumour"],
  ["Positional headache, drop attacks", "Colloid cyst"],
  ["Unilateral hearing loss and tinnitus", "Vestibular schwannoma; bilateral means NF2-related schwannomatosis"],
  ["Café-au-lait macules, axillary freckling, neurofibromas", "NF1: optic pathway glioma, pilocytic astrocytoma, MPNST"],
  ["Facial angiofibromas, ash-leaf macules, shagreen patch, epilepsy", "Tuberous sclerosis: SEGA"],
  ["Retinal hemangioblastoma, renal cancer, pheochromocytoma, polycythemia", "von Hippel–Lindau: hemangioblastoma"],
  ["Basal cell carcinomas, jaw cysts, macrocephaly", "Gorlin syndrome: SHH medulloblastoma"],
  ["Early cancers in the patient or family (sarcoma, breast, adrenocortical, brain)", "Li-Fraumeni (TP53)"],
  ["A child with glioma and café-au-lait macules, or a family history of colorectal cancer", "Constitutional mismatch-repair deficiency or Lynch syndrome"]]}},
 {key:"NF2 is now called <b>NF2-related schwannomatosis</b> in the updated diagnostic criteria (Plotkin et al., 2022)."},
 {trap:"A tumour can present like a stroke (hemorrhage, a seizure with Todd paresis, a “tumour TIA”). If the deficit does not fit an arterial territory, or the CT shows edema out of proportion to the time since onset, get an MRI with contrast."}
],
check:[
 {q:"A patient with a large left frontal mass has a right sixth-nerve palsy. What does it most likely mean?", o:["Raised intracranial pressure","A second lesion in the right pons","Right cavernous sinus invasion","Myasthenia gravis"],
  why:"A sixth-nerve palsy is the classic false localizing sign of raised ICP.", x:["Possible, but pressure explains it without a second lesion.","Nothing points to the cavernous sinus.","An unrelated diagnosis."]},
 {q:"A right temporal mass causes a right fixed dilated pupil and a RIGHT hemiparesis. What explains the hemiparesis?", o:["Compression of the left cerebral peduncle against the tentorium (Kernohan notch)","Subfalcine herniation","A right internal capsule infarct","Tonsillar herniation"],
  why:"Kernohan notch: the opposite peduncle is pushed against the tentorial edge, giving weakness on the same side as the mass.", x:["Affects the ACA and the leg on the opposite side.","Would require a separate lesion.","Presents with respiratory arrest, not hemiparesis."]},
 {q:"Which tumour is most likely to present with years of focal seizures and nothing else?", o:["Dysembryoplastic neuroepithelial tumour (DNET)","Glioblastoma","Brain metastasis","Vestibular schwannoma"],
  why:"Cortical, slow-growing glioneuronal tumours are the most epileptogenic.", x:["Short history, and seizures are less frequent.","Seizures are less common and the history is short.","Extra-axial at the CPA: hearing loss, not seizures."]},
 {q:"A pineal mass causes which eye finding?", o:["Upgaze palsy with light–near dissociation","Bitemporal hemianopia","Internuclear ophthalmoplegia","Horner syndrome"],
  why:"Dorsal midbrain (Parinaud) syndrome.", x:["Chiasm (sellar region).","Medial longitudinal fasciculus (pons or midbrain).","Sympathetic pathway."]}
],
refs:[AV, MERRITT, "Forsyth PA, Posner JB. Headaches in patients with brain tumors: a study of 111 patients. Neurology 1993;43:1678–1683.", "van Breemen MS, Wilms EB, Vecht CJ. Epilepsy in patients with brain tumours: epidemiology, mechanisms, and management. Lancet Neurol 2007;6:421–430.", "Chen H, Judkins J, Thomas C, et al. Mutant IDH1 and seizures in patients with glioma. Neurology 2017;88:1805–1813.", "Posner JB, Saper CB, Schiff ND, Claassen J. Plum and Posner's Diagnosis and Treatment of Stupor and Coma, 5th ed. Oxford University Press; 2019.", "Larner AJ. False localising signs. J Neurol Neurosurg Psychiatry 2003;74:415–418.", "Plotkin SR, Messiaen L, Legius E, et al. Updated diagnostic criteria and nomenclature for neurofibromatosis type 2 and schwannomatosis. Genet Med 2022;24:1967–1977."]
});

/* ================= 1.5 ================= */
LESSONS.push({id:"1-5", title:"The first approach to a suspected brain tumour", mins:20,
goals:["Recognize who needs emergency management first","Choose the right first imaging study","Know what to do, and what not to do, with steroids, antiseizure drugs and lumbar puncture before tissue","Order the workup that fits the imaging pattern","Know what goes to neurosurgery and to tumour board"],
blocks:[
 {fig:"approach"},
 {h:"Step 1 · Is this an emergency?"},
 {ul:["Herniation signs or falling consciousness","Obstructive hydrocephalus","Status epilepticus","Tumour hemorrhage","Spinal cord compression"]},
 {now:"Any of these: stabilize, scan with CT now, and call neurosurgery. Level 5 covers each emergency in detail."},
 {h:"Step 2 · History and examination"},
 {ul:[
  "Tempo (days, weeks, months, years); seizures; headache features",
  "Cancer history, smoking, weight loss; HIV risk or immunosuppression; floaters or blurred vision; endocrine symptoms",
  "Family history of cancer; the skin (café-au-lait macules, angiofibromas, neurofibromas, melanoma)",
  "Fundoscopy for papilledema; a full neurological examination and a cognitive screen",
  "Breast, testicular and lymph node examination when metastasis or lymphoma is possible",
  "Performance status (Karnofsky or ECOG): it shapes both prognosis and the treatment offered"
 ]},
 {h:"Step 3 · Imaging"},
 {tbl:{head:["Test", "When", "What it adds"], rows:[
  ["CT head without contrast", "Emergency department, unstable patient, MRI unavailable or contraindicated", "Hemorrhage, hydrocephalus, mass effect, calcification, bone. Misses small and low-grade lesions"],
  ["MRI brain with and without gadolinium", "Every suspected tumour: the study of choice", "Location, compartment, number of lesions, enhancement; add DWI/ADC, SWI and perfusion, with MRS if needed"],
  ["CT chest, abdomen and pelvis, with or without FDG-PET", "Suspected metastases (several lesions, cancer history, smoker)", "Finds the primary and often a safer biopsy site"],
  ["MRI of the whole spine with contrast", "Tumours that seed the CSF (medulloblastoma, ependymoma, germ cell, pineal) or spinal symptoms", "Drop metastases; ideally before surgery, because postoperative blood mimics them"]]}},
 {h:"Step 4 · Before tissue: dos and don'ts"},
 {tbl:{wide:true, head:["Issue", "Do", "Avoid"], rows:[
  ["Steroids", "Dexamethasone for symptomatic edema or mass effect (dose per institutional protocol)", "If lymphoma is possible and the patient is stable, hold steroids until biopsy: they kill lymphoma cells, can shrink the lesion and make the biopsy non-diagnostic. If already given, tell neurosurgery and pathology"],
  ["Seizures", "Treat any seizure. Levetiracetam is a common first choice: no enzyme induction and few drug interactions", "Routine prophylaxis in patients who have never had a seizure is not recommended (SNO–EANO 2021). Avoid enzyme inducers (phenytoin, carbamazepine), which interact with chemotherapy and dexamethasone"],
  ["Lumbar puncture", "CSF cytology and flow cytometry when lymphoma or leptomeningeal disease is suspected and imaging shows it is safe", "Never before imaging when a mass is possible. Contraindicated with significant mass effect or obstructive hydrocephalus, especially in the posterior fossa"],
  ["Venous thromboembolism", "Mechanical prophylaxis around surgery; remember that glioma patients are at high VTE risk", "Pharmacological prophylaxis timing is set with neurosurgery (Level 4)"],
  ["Blood tests", "Blood count, chemistry, coagulation; HIV; serum β-hCG and AFP for pineal or suprasellar masses; pituitary hormones for sellar masses", "Treating a sellar mass before checking cortisol: replace steroids first if adrenal insufficiency is present"]]}},
 {h:"Step 5 · If lymphoma is possible"},
 {p:"Baseline staging follows the International PCNSL Collaborative Group and EANO recommendations: HIV test, slit-lamp and dilated fundus examination, CSF (cytology, flow cytometry, protein) if safe, CT or PET-CT of the body, and further tests such as bone marrow biopsy and testicular ultrasound in older men (EANO 2023; IPCG 2005)."},
 {h:"Step 6 · Tissue and tumour board"},
 {p:"Neurosurgery decides between stereotactic biopsy and maximal safe resection from the location, the number of lesions and the likely diagnosis (Levels 2 and 4). Ask for the molecular tests the WHO diagnosis needs (IDH, 1p/19q, MGMT and others). The tumour board (neurosurgery, neuro-oncology, radiation oncology, neuroradiology, neuropathology, palliative care) turns the integrated diagnosis into a plan."},
 {h:"Step 7 · Talk to the patient"},
 {p:"Be honest early and plan the conversation. Cover driving after a seizure (follow local law), work and safety, and the patient's goals. Involve palliative care early for high-grade tumours; it improves symptom control and does not mean stopping treatment."},
 {pearl:"Do not let steroids hide a lymphoma. In a stable patient with a deep, homogeneously enhancing lesion that restricts diffusion, hold dexamethasone until the biopsy."},
 {trap:"A ring-enhancing lesion whose centre restricts diffusion is an abscess until proven otherwise. It needs neurosurgery to drain it and antibiotics, not a tumour workup. Level 2 teaches the pattern."}
],
check:[
 {q:"A stable 66-year-old has a homogeneously enhancing periventricular mass that restricts diffusion. Which step is most important before biopsy?", o:["Withhold corticosteroids","Start dexamethasone to reduce edema","Do a lumbar puncture before imaging the spine","Start phenytoin prophylaxis"],
  why:"The pattern suggests primary CNS lymphoma; steroids can make the biopsy non-diagnostic.", x:["The classic mistake in suspected lymphoma when the patient is stable.","CSF is useful only once imaging shows LP is safe, and it is not the key step.","Prophylaxis is not recommended without seizures, and phenytoin is an enzyme inducer."]},
 {q:"A patient with a newly found brain mass has never had a seizure. What is recommended for seizure prophylaxis?", o:["No routine antiseizure prophylaxis","Levetiracetam for life","Phenytoin until surgery","Valproate for 6 months"],
  why:"SNO–EANO guidance (2021) does not recommend routine prophylaxis in patients without seizures; short perioperative use is a separate question (Level 4).", x:["Not indicated without seizures.","Not indicated, and an enzyme inducer.","Not indicated."]},
 {q:"Which test should come first in a drowsy patient with a suspected brain mass in the emergency department?", o:["Non-contrast CT head","MRI with perfusion","Lumbar puncture","EEG"],
  why:"CT is fast and shows hemorrhage, hydrocephalus and mass effect in an unstable patient.", x:["The study of choice once the patient is stable.","Dangerous before imaging.","Does not answer the structural question."]}
],
refs:[NCCN, EANO_MET, "Walbert T, Harrison RA, Schiff D, et al. SNO and EANO practice guideline update: anticonvulsant prophylaxis in patients with newly diagnosed brain tumors. Neuro-Oncology 2021;23:1835–1844.", "Abrey LE, Batchelor TT, Ferreri AJ, et al. Report of an international workshop to standardize baseline evaluation and response criteria for primary CNS lymphoma. J Clin Oncol 2005;23:5034–5043.", "Hoang-Xuan K, Deckert M, Ferreri AJM, et al. European Association of Neuro-Oncology (EANO) guidelines for treatment of primary central nervous system lymphoma (PCNSL). Neuro-Oncology 2023;25:37–53."]
});

/* ================= cases ================= */
const CASES = [
{id:"l1-seizure", title:"A first seizure at 34",
 stem:"A 34-year-old software engineer has a sudden feeling of déjà vu and a rising sensation in his stomach, then a bilateral tonic–clonic seizure at work. He has had brief déjà vu spells for a year. Examination afterwards is normal. A CT head in the emergency department is reported as normal.",
 steps:[
  {h:"What next?", p:"He is back to normal and asks whether he can go home.",
   q:{q:"What is the most appropriate next imaging step?", o:["MRI brain with and without gadolinium","No imaging: the CT was normal","Repeat CT in 6 months","CT angiography"],
      why:"A first seizure in an adult needs an MRI; CT misses low-grade gliomas and small cortical lesions.", x:["A normal CT does not exclude a non-enhancing glioma.","Delays diagnosis; MRI is the right test.","Looks for vascular lesions, not the commonest causes of focal epilepsy."]}},
  {h:"The MRI", p:"MRI shows a 3 cm expansile, non-enhancing T2/FLAIR-hyperintense mass in the right mesial and anterior temporal lobe. There is little edema and no restricted diffusion.",
   blocks:[{ph:"Axial FLAIR: right temporal expansile hyperintense mass · Axial T1 + contrast: no enhancement"}],
   q:{q:"What is the most likely diagnosis?", o:["Diffuse low-grade glioma (likely IDH-mutant)","Glioblastoma","Metastasis","Cerebral abscess"],
      why:"A non-enhancing, expansile, cortical-subcortical mass with a long seizure history in a young adult is typical.", x:["Usually enhances (ring), with necrosis and a short history in an older adult.","Usually enhances, sits at the grey–white junction with edema, and he has no cancer.","Ring-enhancing with a restricting centre."]}},
  {h:"Before surgery", p:"He has had a seizure, so he needs an antiseizure medication. There is no edema causing symptoms.",
   q:{q:"Which plan is best?", o:["Start levetiracetam; no steroids are needed","Start phenytoin and dexamethasone","No antiseizure drug until the pathology is known","Start carbamazepine and high-dose dexamethasone"],
      why:"He has had a seizure, so treat it; levetiracetam avoids enzyme induction. Steroids treat symptomatic edema, which he does not have.", x:["Phenytoin is an enzyme inducer, and steroids are not indicated.","He has had a seizure: treat it now.","Carbamazepine is an enzyme inducer; steroids are not indicated."]}},
  {h:"The pathology", p:"Resection: a diffuse astrocytic glioma with low mitotic activity and no necrosis. IDH1 R132H positive, ATRX lost, TP53 mutant, 1p/19q intact, CDKN2A/B retained.",
   q:{q:"What is the integrated diagnosis?", o:["Astrocytoma, IDH-mutant, CNS WHO grade 2","Oligodendroglioma, IDH-mutant and 1p/19q-codeleted","Glioblastoma, IDH-wildtype","Astrocytoma, IDH-mutant, CNS WHO grade 4"],
      why:"IDH-mutant with ATRX loss and intact 1p/19q is astrocytoma; low-grade histology with CDKN2A/B retained gives grade 2.", x:["Requires 1p/19q codeletion; ATRX loss argues against it.","The tumour is IDH-mutant.","Grade 4 needs necrosis, microvascular proliferation or CDKN2A/B homozygous deletion."]}}
 ],
 teach:["A normal CT does not end the workup of a first adult seizure: get an MRI with contrast.","A non-enhancing glioma can be IDH-mutant and still need treatment; enhancement is not grade.","Treat seizures once they occur, preferring non-enzyme-inducing drugs; don't give steroids without symptomatic edema.","IDH-mutant + ATRX loss + 1p/19q intact = astrocytoma; CDKN2A/B homozygous deletion would make it grade 4."]},
{id:"l1-pressure", title:"Headache, double vision and drowsiness",
 stem:"A 62-year-old smoker has three weeks of headache, worse on waking and with coughing, and vomiting for two days. Today he sees double, worse when looking into the distance, and he is drowsy. Exam: bilateral papilledema, a left sixth-nerve palsy and a right pronator drift.",
 steps:[
  {h:"Read the signs", q:{q:"What does the left sixth-nerve palsy most likely mean?", o:["Raised intracranial pressure (a false localizing sign)","A left pontine lesion","Left cavernous sinus thrombosis","Diabetic mononeuropathy"],
     why:"With papilledema and a hemispheric drift, the sixth-nerve palsy is best explained by pressure.", x:["Would usually come with other pontine signs.","No proptosis, chemosis or other cavernous sinus signs.","Does not explain papilledema and drowsiness."]}},
  {h:"He gets worse", p:"CT shows a left frontal mass with edema and 8 mm of midline shift. While in the scanner he becomes harder to rouse and his left pupil is now 6 mm and sluggish.",
   blocks:[{ph:"Non-contrast CT: left frontal mass with surrounding hypodensity and midline shift"}],
   q:{q:"Which herniation is starting?", o:["Left uncal (lateral transtentorial) herniation","Tonsillar herniation","Upward transtentorial herniation","Right subfalcine herniation"],
      why:"A new ipsilateral dilated pupil with falling consciousness is uncal herniation compressing the third nerve.", x:["Would cause respiratory failure and neck signs, from a posterior fossa or diffuse process.","Comes from a posterior fossa mass.","Subfalcine herniation goes away from the mass and does not dilate the pupil."]}},
  {h:"What to do now", q:{q:"Which action is WRONG at this point?", o:["Lumbar puncture to measure the opening pressure","Head of bed up 30° and airway protection","Hyperosmolar therapy","Dexamethasone and an urgent neurosurgery call"],
     why:"A lumbar puncture with a mass and shift can precipitate fatal herniation.", x:["Correct immediate care.","Correct immediate care.","Correct: steroids reduce vasogenic edema; lymphoma is less likely with this picture and herniation takes priority."]}},
  {h:"After stabilization", p:"MRI shows three ring-enhancing lesions at the grey–white junction, each with much more edema than its size would suggest. CT of the chest shows a 4 cm right hilar mass with enlarged mediastinal nodes.",
   q:{q:"What is the best next diagnostic step?", o:["Tissue from the most accessible site (for example, endobronchial ultrasound of the nodes)","Stereotactic brain biopsy of the smallest lesion","Whole-brain radiotherapy without tissue","Repeat MRI in 3 months"],
      why:"With a likely lung primary, sample the safest site; it gives both the diagnosis and the molecular profile that guides treatment.", x:["Riskier than sampling the chest.","Treating without tissue skips molecular testing that can change treatment.","He needs a diagnosis now."]}}
 ],
 teach:["A sixth-nerve palsy with papilledema is pressure until proven otherwise.","A new dilated pupil on the side of the mass with falling consciousness is uncal herniation: treat it as an emergency.","No lumbar puncture with mass effect.","Several grey–white junction lesions with edema out of proportion, in a smoker: metastases. Biopsy the easiest site."]}
];

NONCDATA.level(1, {
 title:"Foundations", sub:"Epidemiology, cells of origin, WHO classification, presentation and the first approach", mins:120,
 goals:["Place a brain tumour in context: primary or metastatic, adult or child, and its compartment","Read a WHO CNS5 integrated diagnosis","Recognize the presentations, from headache to herniation","Start the workup safely, without the classic early mistakes"],
 lessons:LESSONS,
 pearls:[
  "Metastases are the commonest intracranial tumours in adults; meningioma is the commonest primary, glioblastoma the commonest malignant primary.",
  "Enhancement means a leaky blood–brain barrier, not high grade: pilocytic astrocytoma enhances, many IDH-mutant gliomas do not.",
  "Diffuse gliomas infiltrate beyond what any sequence shows; that is why they recur after a complete resection.",
  "The molecular result can overrule the microscope: EGFR amplification, TERT promoter mutation or +7/−10 in an adult IDH-wildtype astrocytic glioma means glioblastoma.",
  "Oligodendroglioma needs both IDH mutation and 1p/19q codeletion.",
  "A sixth-nerve palsy and the Kernohan notch are the classic false localizing signs.",
  "Slow cortical tumours (DNET, ganglioglioma, low-grade glioma) cause the most seizures.",
  "Diabetes insipidus with a sellar mass argues against pituitary adenoma.",
  "A first seizure in an adult needs an MRI with contrast."
 ],
 pitfalls:[
  "Giving dexamethasone before biopsy when lymphoma is possible.",
  "Lumbar puncture before imaging, or with mass effect or obstructive hydrocephalus.",
  "Routine antiseizure prophylaxis in a patient who has never had a seizure, or choosing an enzyme inducer.",
  "Calling a non-enhancing glioma “low grade” from the scan alone.",
  "Reading only the grade number: grade 4 IDH-mutant astrocytoma and IDH-wildtype glioblastoma have different prognoses.",
  "Missing a tumour behind “depression” or “dementia” when the lesion is frontal or callosal.",
  "Forgetting to image the whole spine for tumours that seed the CSF.",
  "Treating a ring lesion whose centre restricts diffusion as a tumour (it is an abscess until proven otherwise)."
 ],
 cases:CASES
});
})();
