/* Neuro-Oncology Study Guide, Level 3: Tumours by type. Each lesson summarises a family and links to the full
   tumour profiles (nonc-tumors.js and nonc-profiles.js), which hold the sequence-by-sequence details.
   The level quiz is in nonc-q3.js. Teaching summaries are in our own words. */
(function () {
"use strict";
const WHO = "Louis DN, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology 2021;23(8):1231–1251.";
const OSBORN = "Osborn AG, Linscott LL, Salzman KL. Osborn's Brain: Imaging, Pathology, and Anatomy, 3rd ed. Elsevier; 2024.";
const EANO_G = "Weller M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021;18:170–186.";
const L = [];

L.push({id:"3-1", title:"Adult-type diffuse gliomas", mins:35,
goals:["Compare astrocytoma IDH-mutant, oligodendroglioma and glioblastoma by patient, imaging, markers and outlook","Predict the type from the scan and confirm it with markers"],
blocks:[
 {tbl:{wide:true, head:["", "Astrocytoma, IDH-mutant", "Oligodendroglioma", "Glioblastoma, IDH-wildtype"], rows:[
  ["Age", "30s–40s", "40s", "60s"],
  ["Presentation", "Seizures", "Seizures, often for years", "Weeks of deficit, raised ICP, cognitive change"],
  ["Imaging", "Non-enhancing, expansile; T2–FLAIR mismatch", "Cortical, calcified, high rCBV", "Thick ring, necrosis, high rCBV around it"],
  ["Markers", "IDH, ATRX loss, TP53; 1p/19q intact", "IDH, 1p/19q codeletion, TERT", "IDH-wildtype; TERT, EGFR, +7/−10"],
  ["Grades", "2, 3, 4", "2, 3", "4"],
  ["Outlook", "Years to decades", "Longest", "Median survival 14.6 months in the Stupp trial"]]}},
 {links:{t:"Profiles", to:["t:astro","t:oligo","t:gbm"]}},
 {pearl:"Two-step classification: IDH, then 1p/19q. Then grade. The Level 2 flowchart shows the whole tree."},
 {trap:"Glioblastoma, IDH-mutant no longer exists; an older patient's non-enhancing glioma may be molecular glioblastoma."},
 {ph:"Three tumours, three scans: mismatch sign, calcified cortical oligodendroglioma, necrotic GBM"}
],
check:[
 {q:"Which adult diffuse glioma has the best prognosis?", o:["Oligodendroglioma, IDH-mutant, 1p/19q-codeleted","Astrocytoma, IDH-mutant, grade 4","Glioblastoma, IDH-wildtype","Diffuse midline glioma"], why:"Codeleted oligodendroglioma does best.", x:["Worst of the IDH-mutant group.","Worst adult type.","Grade 4, poor."]},
 {q:"Which glioma typically presents with weeks of progressive deficit in a 65-year-old?", o:["Glioblastoma","Oligodendroglioma","DNET","Pilocytic astrocytoma"], why:"Fast tempo, older age.", x:["Seizures for years.","Children, epilepsy.","Children, cerebellum."]},
 {q:"Calcification on CT most favours which glioma?", o:["Oligodendroglioma","Glioblastoma","Astrocytoma, IDH-mutant","Diffuse midline glioma"], why:"Calcification is classic for oligodendroglioma.", x:["Uncommon.","Uncommon.","Uncommon."]}
],
refs:[WHO, EANO_G]});

L.push({id:"3-2", title:"Circumscribed gliomas and glioneuronal tumours", mins:25,
goals:["Recognise pilocytic astrocytoma, PXA, SEGA and DNET","Know their molecular targets and when surgery cures"],
blocks:[
 {tbl:{wide:true, head:["Tumour", "Who and where", "Imaging", "Molecular / syndrome"], rows:[
  ["Pilocytic astrocytoma", "Child; cerebellum, optic pathway", "Cyst + enhancing nodule; no restriction", "KIAA1549–BRAF fusion; NF1 (optic)"],
  ["PXA", "Young; superficial temporal", "Cyst + nodule touching meninges", "BRAF V600E, CDKN2A/B deletion"],
  ["SEGA", "TSC; foramen of Monro", "Growing enhancing calcified nodule", "TSC1/2 → mTOR (everolimus)"],
  ["DNET", "Young; temporal cortex", "Bubbly, wedge, non-enhancing", "FGFR1"],
  ["Ganglioglioma", "Young; temporal", "Cyst + nodule, calcified", "BRAF V600E often"]]}},
 {links:{t:"Profiles", to:["t:pilo","t:pxa","t:sega","t:dnet","cmp:cortical"]}},
 {pearl:"These tumours push rather than infiltrate: complete resection can cure, and seizure freedom is the goal for the cortical ones."},
 {trap:"A pilocytic astrocytoma enhances and can look “aggressive” on MRS; it is still grade 1."}
],
check:[
 {q:"A 10-year-old with a cerebellar cyst and an enhancing nodule. Which alteration is most likely?", o:["KIAA1549–BRAF fusion","IDH1 R132H","H3 K27M","1p/19q codeletion"], why:"Cerebellar pilocytic astrocytoma.", x:["Adult diffuse gliomas.","Diffuse midline glioma.","Oligodendroglioma."]},
 {q:"Which drug class shrinks SEGA?", o:["mTOR inhibitors (everolimus)","BRAF inhibitors","Alkylating agents","Somatostatin analogues"], why:"TSC loss activates mTOR.", x:["For BRAF V600E tumours.","Not standard.","Pituitary."]},
 {q:"A superficial temporal cyst with a nodule touching the meninges in a 20-year-old with seizures. Testing for which mutation matters most for treatment?", o:["BRAF V600E","EGFR amplification","IDH2","MYCN"], why:"PXA: BRAF V600E is common and targetable.", x:["GBM marker.","Rare here.","Spinal ependymoma."]}
],
refs:[WHO, OSBORN]});

L.push({id:"3-3", title:"Meningioma and the Simpson grade", mins:25,
goals:["Recognise meningioma and its locations","Grade it with CNS5 criteria","Use the Simpson grade to predict recurrence","Know when to watch, operate or irradiate"],
blocks:[
 {links:{t:"Profile", to:["t:mening","cmp:axial","cmp:cpa"]}},
 {h:"Grading (CNS5)"},
 {tbl:{head:["Grade", "Criteria"], rows:[
  ["1", "No atypical or anaplastic features"],
  ["2 (atypical)", "4–19 mitoses per 10 high-power fields (2.5 to under 12.5 per mm²), brain invasion, or chordoid or clear-cell subtype, or 3 of 5 atypical features"],
  ["3 (anaplastic)", "20 or more mitoses per 10 high-power fields (12.5 or more per mm²), frank anaplasia, TERT promoter mutation or CDKN2A/B homozygous deletion"]]}},
 {h:"Simpson grade of resection"},
 {tbl:{head:["Simpson grade", "What was removed", "Recurrence in the original series"], rows:[
  ["I", "Tumour, its dural attachment and any abnormal bone", "9%"],
  ["II", "Tumour; dural attachment coagulated", "19%"],
  ["III", "Tumour; dura not removed or coagulated", "29%"],
  ["IV", "Partial removal", "44%"],
  ["V", "Decompression ± biopsy", "Highest"]]}},
 {p:"Modern imaging and radiotherapy have weakened the differences between grades I–III, but the principle stands: the more completely the dura and bone are removed, the less it comes back."},
 {h:"Management"},
 {ul:["Small, asymptomatic, no edema: watch with serial MRI","Symptomatic or growing: resection","Skull base or residual: radiosurgery or fractionated radiotherapy","Grade 2 after gross total resection: radiotherapy debated; addressed by the randomized ROAM/EORTC-1308 and NRG BN003 trials","Grade 3: resection plus radiotherapy"]},
 {pearl:"Olfactory groove meningioma: anosmia, personality change and Foster Kennedy syndrome, often large at diagnosis."},
 {trap:"Hyperostosis is not the same as bone destruction; destruction suggests metastasis or an aggressive tumour."}
],
check:[
 {q:"A Simpson grade II resection means:", o:["Complete removal with coagulation of the dural attachment","Complete removal including dura and bone","Partial removal","Biopsy only"], why:"Grade II: dura coagulated, not excised.", x:["Grade I.","Grade IV.","Grade V."]},
 {q:"Which finding makes a meningioma CNS WHO grade 3 regardless of histology?", o:["TERT promoter mutation","Brain invasion","Calcification","Dural tail"], why:"TERT promoter mutation or CDKN2A/B deletion = grade 3.", x:["Grade 2.","Not a grading criterion.","Not a grading criterion."]},
 {q:"A 2 cm incidental convexity meningioma in an asymptomatic 70-year-old. Usual plan?", o:["Serial MRI surveillance","Immediate resection","Whole-brain radiotherapy","Temozolomide"], why:"Small asymptomatic meningiomas are watched.", x:["Not needed now.","Never.","No role."]}
],
refs:[WHO, "Goldbrunner R, et al. EANO guideline on meningiomas. Neuro-Oncology 2021;23:1821–1834.", "Simpson D. J Neurol Neurosurg Psychiatry 1957;20:22–39."]});

L.push({id:"3-4", title:"Primary CNS lymphoma and brain metastases", mins:30,
goals:["Recognise PCNSL and stage it","Recognise metastases and the primaries that matter","Avoid the steroid trap"],
blocks:[
 {links:{t:"Profiles and comparisons", to:["t:pcnsl","t:mets","cmp:big3","cmp:ring"]}},
 {h:"Primary CNS lymphoma"},
 {ul:["Deep periventricular, homogeneous, restricting, T2-dark, low-moderate rCBV","Immunocompetent older adults, or EBV-driven in the immunocompromised (ring-enhancing, may mimic toxoplasmosis)","Eye involvement: vitreoretinal lymphoma; slit-lamp exam","Stereotactic biopsy, not resection; hold steroids if stable","Staging: HIV, eye, CSF, body CT/PET, ± marrow, testicular US in older men"]},
 {h:"Metastases"},
 {tbl:{head:["Primary", "Points"], rows:[
  ["Lung (NSCLC, SCLC)", "Most cases; EGFR/ALK-mutant NSCLC responds to CNS-penetrant drugs (osimertinib, alectinib, lorlatinib)"],
  ["Breast", "HER2-positive and triple-negative most often; tucatinib, T-DXd for HER2 (HER2CLIMB, DESTINY-Breast12)"],
  ["Melanoma", "Highest propensity; hemorrhagic, T1-bright; ipilimumab + nivolumab has intracranial activity"],
  ["Renal cell", "Hemorrhagic, very vascular"],
  ["Colorectal", "Posterior fossa, often late"],
  ["Choriocarcinoma, thyroid", "Hemorrhagic"]]}},
 {pearl:"In a sizeable minority of patients (often quoted as 10–30%), the brain metastasis is the first sign of the cancer. Stage the body before biopsying the brain."},
 {trap:"Steroids before biopsy can make lymphoma vanish; steroids do not change the diagnosis of a metastasis."}
],
check:[
 {q:"Which metastasis is MOST likely to be T1-bright before contrast?", o:["Melanoma","Lung adenocarcinoma","Colorectal","Prostate"], why:"Melanin and hemorrhage.", x:["Usually not.","Usually not.","Rare in brain."]},
 {q:"Where should you look first for tissue when several brain lesions and a lung mass are found?", o:["The lung or mediastinal nodes","The largest brain lesion","The smallest brain lesion","CSF"], why:"Easiest safest site.", x:["Higher risk.","Higher risk.","Low yield without leptomeningeal disease."]},
 {q:"Which test is part of PCNSL staging?", o:["Slit-lamp and dilated fundus examination","Bone scan","Mammography in all patients","PSA"], why:"Vitreoretinal involvement changes treatment.", x:["Not part of it.","Not routine.","Not relevant."]}
],
refs:["Le Rhun E, et al. EANO–ESMO guidelines for brain metastasis. Ann Oncol 2021;32:1332–1347.", "Sperduto PW, Mesko S, Li J, et al. Survival in patients with brain metastases: summary report on the updated diagnosis-specific graded prognostic assessment. J Clin Oncol 2020;38:3773–3784.", "Hoang-Xuan K, et al. EANO guidelines for PCNSL. Neuro-Oncology 2023;25:37–53."]});

L.push({id:"3-5", title:"Pediatric tumours", mins:35,
goals:["Tell medulloblastoma, ependymoma, pilocytic astrocytoma, diffuse midline glioma and ATRT apart","Recognise craniopharyngioma and germinoma","Know which need spine imaging"],
blocks:[
 {links:{t:"Profiles", to:["t:medullo","t:epend","t:dmg","t:atrt","t:cranio","t:germinoma","t:pilo","cmp:pf","cmp:sellar","cmp:pineal"]}},
 {tbl:{wide:true, head:["Tumour", "Where", "The clue", "Spine MRI"], rows:[
  ["Medulloblastoma", "Vermis/roof of 4th ventricle", "Hyperdense, strongly restricts", "Yes"],
  ["Ependymoma", "Floor of 4th ventricle", "Through the foramina; calcified", "Yes"],
  ["Pilocytic astrocytoma", "Cerebellar hemisphere", "Cyst + nodule", "Rarely"],
  ["Diffuse midline glioma", "Pons, thalamus", "Expanded pons engulfing basilar; short history", "If symptoms"],
  ["ATRT", "Anywhere, under 3", "Large, heterogeneous, restricts; INI1 loss", "Yes"],
  ["Craniopharyngioma", "Suprasellar", "Calcified, cystic, T1-bright cyst", "No"],
  ["Germinoma", "Pineal, suprasellar", "Bifocal, restricts, markers", "Yes"]]}},
 {pearl:"Children with posterior fossa tumours vomit in the morning and look ataxic; a sixth-nerve palsy is usually pressure."},
 {trap:"Postoperative blood in the spinal canal mimics drop metastases: image the spine before surgery or wait at least 2 weeks after, as pediatric protocols require."}
],
check:[
 {q:"A 6-year-old with 3 weeks of diplopia, facial weakness and ataxia has an expanded pons. Diagnosis?", o:["Diffuse midline glioma, H3 K27-altered","Medulloblastoma","Pilocytic astrocytoma","Ependymoma"], why:"The triad with a short history and pontine expansion.", x:["Vermian roof mass.","Cerebellar cyst + nodule.","Fourth-ventricle floor."]},
 {q:"A calcified cystic suprasellar mass in a 9-year-old with short stature. Diagnosis?", o:["Adamantinomatous craniopharyngioma","Germinoma","Pituitary adenoma","Rathke cleft cyst"], why:"Calcified, cystic, child.", x:["Solid, restricting, DI.","Rare in children, not calcified.","Small, no calcium."]},
 {q:"Which pediatric tumour is defined by loss of INI1?", o:["ATRT","Medulloblastoma","Ependymoma","Pilocytic astrocytoma"], why:"SMARCB1 loss.", x:["Retained.","Retained.","Retained."]}
],
refs:[WHO, OSBORN]});

L.push({id:"3-6", title:"Sellar region, skull base and nerve sheath tumours", mins:25,
goals:["Recognise pituitary adenoma and its emergencies","Recognise vestibular schwannoma and the NF-related tumours"],
blocks:[
 {links:{t:"Profiles", to:["t:pitnet","t:vs","t:hemangio","t:cranio","cmp:sellar","cmp:cpa"]}},
 {h:"Pituitary adenoma"},
 {ul:["Microadenoma (< 1 cm) vs macroadenoma (≥ 1 cm)","Prolactinoma: cabergoline first, even with visual loss in many cases","Apoplexy: sudden headache, ophthalmoplegia, visual loss, hypotension: give hydrocortisone, then neurosurgery","Stalk-effect hyperprolactinemia is usually modest (often under about 100 ng/mL); a macroprolactinoma usually gives levels well above 200 ng/mL (check your laboratory's units)"]},
 {h:"Nerve sheath tumours"},
 {tbl:{head:["Tumour", "Points"], rows:[
  ["Schwannoma", "Encapsulated, eccentric to the nerve; vestibular most; spinal dumbbell"],
  ["Neurofibroma", "Infiltrates the nerve; plexiform = NF1"],
  ["MPNST", "Malignant; NF1; painful, growing neurofibroma; FDG-PET helps"]]}},
 {pearl:"Bilateral vestibular schwannomas = NF2-related schwannomatosis; schwannomas sparing the vestibular nerves with pain suggest SMARCB1/LZTR1 schwannomatosis."},
 {trap:"Never operate on a suprasellar “adenoma” without excluding an aneurysm."}
],
check:[
 {q:"Sudden headache, ophthalmoplegia and hypotension in a patient with a known macroadenoma. First step?", o:["IV hydrocortisone","Lumbar puncture","Cabergoline only","Observation"], why:"Apoplexy causes adrenal crisis.", x:["Not first.","Not first.","Dangerous."]},
 {q:"First-line treatment for a macroprolactinoma with a mild field defect?", o:["Cabergoline","Transsphenoidal surgery","Radiosurgery","Temozolomide"], why:"Dopamine agonists shrink most prolactinomas.", x:["Second-line.","Third-line.","Aggressive tumours only."]},
 {q:"A painful, enlarging plexiform neurofibroma in NF1 raises concern for:", o:["Malignant peripheral nerve sheath tumour","Meningioma","Schwannomatosis","Ependymoma"], why:"MPNST risk in NF1.", x:["Unrelated.","Different syndrome.","Not this."]}
],
refs:[OSBORN, "Plotkin SR, et al. Updated diagnostic criteria for NF2 and schwannomatosis. Genet Med 2022;24:1967–1977."]});

L.push({id:"3-7", title:"Spinal cord tumours", mins:20,
goals:["Place a spinal tumour in its compartment","Tell ependymoma, astrocytoma and hemangioblastoma apart"],
blocks:[
 {links:{t:"Profiles and comparison", to:["t:spinal-ep","t:hemangio","cmp:spine"]}},
 {tbl:{head:["Compartment", "Commonest", "Clue"], rows:[
  ["Extradural", "Metastasis, lymphoma, abscess", "Bone involvement; emergency if cord compressed"],
  ["Intradural extramedullary", "Schwannoma, meningioma, drop metastasis", "CSF meniscus; dumbbell (schwannoma); thoracic woman (meningioma)"],
  ["Intramedullary", "Ependymoma (adult), astrocytoma (child), hemangioblastoma", "Cord expanded; cap sign; eccentric; flow voids"]]}},
 {pearl:"Intramedullary tumours cause pain and slowly progressive myelopathy; extradural metastases cause pain then rapid weakness."},
 {trap:"Transverse myelitis, NMOSD and dural AV fistula can expand and enhance the cord: check AQP4, MOG and flow voids before biopsy."}
],
check:[
 {q:"An intradural extramedullary thoracic mass in a 60-year-old woman, calcified with a dural base. Diagnosis?", o:["Meningioma","Ependymoma","Astrocytoma","Metastasis"], why:"Classic spinal meningioma.", x:["Intramedullary.","Intramedullary.","Usually extradural."]},
 {q:"Which sign favours spinal ependymoma?", o:["Hemosiderin cap","Eccentric infiltration","Dumbbell shape","Vertebral body destruction"], why:"Cap sign.", x:["Astrocytoma.","Schwannoma.","Metastasis."]},
 {q:"Long-segment cord swelling with patchy enhancement in a young woman with optic neuritis. Before biopsy, check:", o:["AQP4 and MOG antibodies","EGFR status","β-hCG","IDH"], why:"NMOSD mimics a tumour.", x:["Not relevant.","Germ cell.","Tumour marker only after tissue."]}
],
refs:[OSBORN]});

L.push({id:"3-8", title:"Hereditary tumour syndromes", mins:25,
goals:["Match each syndrome with its gene, tumours and skin or systemic clues","Know when to refer for genetics"],
blocks:[
 {tbl:{wide:true, head:["Syndrome", "Gene", "CNS tumours", "Clues"], rows:[
  ["NF1", "NF1 (neurofibromin) — autosomal dominant, half de novo", "Optic pathway glioma, pilocytic astrocytoma, neurofibromas, plexiform neurofibroma, MPNST; higher-grade glioma in adults", "Café-au-lait macules, axillary/inguinal freckling, Lisch nodules, bone dysplasia; revised criteria 2021 (Legius)"],
  ["NF2-related schwannomatosis", "NF2 (merlin)", "Bilateral vestibular schwannomas, meningiomas, spinal ependymomas", "Juvenile cataracts, skin schwannomas"],
  ["SMARCB1/LZTR1 schwannomatosis", "SMARCB1, LZTR1", "Multiple painful schwannomas (non-vestibular)", "Pain"],
  ["Tuberous sclerosis complex", "TSC1, TSC2", "SEGA, cortical tubers, subependymal nodules", "Facial angiofibromas, ash-leaf macules, shagreen patch, cardiac rhabdomyoma, renal angiomyolipoma, epilepsy, infantile spasms"],
  ["von Hippel–Lindau", "VHL", "Hemangioblastomas (cerebellum, cord, retina)", "Renal cell carcinoma, pheochromocytoma, pancreatic cysts and NETs, endolymphatic sac tumour"],
  ["Li-Fraumeni", "TP53 (germline)", "Astrocytoma, SHH medulloblastoma, choroid plexus carcinoma", "Sarcoma, early breast cancer, adrenocortical carcinoma; avoid radiation where possible"],
  ["Lynch / constitutional MMR deficiency (Turcot)", "MLH1, MSH2, MSH6, PMS2 (biallelic in CMMRD)", "Glioblastoma and other gliomas", "Colorectal and endometrial cancer; café-au-lait in CMMRD; hypermutated tumours may respond to checkpoint inhibitors (Bouffet 2016)"],
  ["Familial adenomatous polyposis (Turcot)", "APC", "Medulloblastoma (WNT)", "Colonic polyposis"],
  ["Gorlin (nevoid basal cell carcinoma)", "PTCH1, SUFU", "SHH medulloblastoma (infants), meningioma", "Basal cell carcinomas, jaw keratocysts, falx calcification, palmar pits; avoid radiation"],
  ["Rhabdoid tumour predisposition", "SMARCB1, SMARCA4", "ATRT", "Renal rhabdoid tumours"]]}},
 {pearl:"Radiation-sensitive syndromes (Li-Fraumeni, Gorlin, NF1): radiotherapy causes second tumours; weigh it carefully."},
 {trap:"NF2 is now called NF2-related schwannomatosis; schwannomatosis without NF2 is a different disorder."}
],
check:[
 {q:"Retinal hemangioblastoma, renal cancer and a cerebellar cyst with a nodule: which gene?", o:["VHL","NF1","TSC2","PTCH1"], why:"von Hippel–Lindau.", x:["NF1.","TSC.","Gorlin."]},
 {q:"Which syndrome predisposes to SHH medulloblastoma and makes radiotherapy hazardous?", o:["Gorlin syndrome","NF2-related schwannomatosis","VHL","TSC"], why:"PTCH1/SUFU; basal cell carcinomas in the radiation field.", x:["Schwannomas.","Hemangioblastoma.","SEGA."]},
 {q:"Facial angiofibromas, epilepsy and a growing mass at the foramen of Monro:", o:["Tuberous sclerosis, SEGA","NF1, pilocytic astrocytoma","VHL, hemangioblastoma","Li-Fraumeni, astrocytoma"], why:"TSC.", x:["Optic pathway.","Cerebellum.","Hemispheric astrocytoma."]}
],
refs:["Bouffet E, Larouche V, Campbell BB, et al. Immune checkpoint inhibition for hypermutant glioblastoma multiforme resulting from germline biallelic mismatch repair deficiency. J Clin Oncol 2016;34:2206–2211.", "Legius E, et al. Revised diagnostic criteria for NF1 and Legius syndrome. Genet Med 2021;23:1506–1513.", "Plotkin SR, et al. Updated diagnostic criteria for NF2 and schwannomatosis. Genet Med 2022;24:1967–1977.", "Northrup H, et al. Updated international tuberous sclerosis complex diagnostic criteria. Pediatr Neurol 2021;123:50–66."]});

L.push({id:"3-9", title:"All tumours side by side, and the filter", mins:15,
goals:["Compare every tumour on the same fields","Narrow by age, location and symptom"],
blocks:[
 {p:"The filter below and the Tumours tab use the same profile data, so they always agree. The Tumours tab also has a side-by-side table of every profile."},
 {filter:true},
 {links:{t:"Open", to:["#tumors|All profiles and the side-by-side table","#pearls|High-yield pearls page"]}}
],
check:[],
refs:[WHO, OSBORN]});

const CASES = [
{id:"l3-cpa", title:"Hearing loss in one ear",
 stem:"A 42-year-old woman has 2 years of left hearing loss and tinnitus, and now imbalance. Her mother had “brain tumours” and went deaf young.",
 steps:[
  {h:"The scan", p:"MRI: bilateral enhancing IAC/CPA masses widening both canals, larger on the left; two small convexity dural-based masses; a cervical intramedullary enhancing lesion.", blocks:[{ph:"Axial T1 + contrast: bilateral ice cream cones"}],
   q:{q:"Diagnosis?", o:["NF2-related schwannomatosis","NF1","VHL","Metastases"], why:"Bilateral vestibular schwannomas, meningiomas and spinal ependymoma.", x:["Optic gliomas, neurofibromas.","Hemangioblastomas.","No primary; bilateral VS."]}},
  {h:"Treatment choice", q:{q:"Which drug can shrink NF2-related vestibular schwannomas and improve hearing in some?", o:["Bevacizumab","Temozolomide","Everolimus","Dabrafenib"], why:"VEGF blockade.", x:["No role.","Studied with limited effect.","For BRAF V600E."]}}
 ],
 teach:["Bilateral vestibular schwannomas = NF2-related schwannomatosis.","Genetic counselling and family screening.","Bevacizumab, radiosurgery and surgery are balanced against hearing."]}
];

NONCDATA.level(3, {
 title:"Tumours by type", sub:"One profile per tumour, sequence by sequence, with mimics and pearls", mins:230,
 goals:["Recognise each major CNS tumour on the scan and in the patient","Name each one's signature sign, main mimic and the clue that separates them","Know the molecular target or syndrome behind each"],
 lessons:L,
 pearls:[
  "Cyst + nodule: child cerebellum = pilocytic; adult cerebellum = hemangioblastoma; superficial temporal = PXA.",
  "Medulloblastoma restricts; ependymoma squeezes through the foramina.",
  "Pons expanded, basilar engulfed, short history = diffuse midline glioma.",
  "Calcified cystic suprasellar mass in a child = craniopharyngioma; bifocal pineal + suprasellar = germinoma.",
  "Ice cream cone = vestibular schwannoma; bilateral = NF2-related schwannomatosis.",
  "Meningioma: dural tail, CSF cleft, hyperostosis; Simpson grade predicts recurrence.",
  "DNET: bubbly, wedge-shaped, non-enhancing; ganglioglioma: cyst + nodule + calcium.",
  "Hemosiderin cap = spinal ependymoma."
 ],
 pitfalls:[
  "Calling an enhancing pilocytic astrocytoma high grade.",
  "Operating on a sellar mass without excluding an aneurysm or checking cortisol.",
  "Missing VHL in a patient with a hemangioblastoma.",
  "Irradiating children with Gorlin or Li-Fraumeni without weighing second tumours.",
  "Biopsying a cord lesion before checking AQP4/MOG."
 ],
 cases:CASES
});
})();
