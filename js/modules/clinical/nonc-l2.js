/* Neuro-Oncology Study Guide, Level 2: Imaging, pathology and molecular diagnosis.
   Six lessons and two cases. The "How to tell them apart" pages live in nonc-compare.js; the level quiz is in nonc-q2.js.
   Shapes are described at the top of nonc-data.js. Teaching summaries are in our own words. */
(function () {
"use strict";

const OSBORN = "Osborn AG, Linscott LL, Salzman KL. Osborn's Brain: Imaging, Pathology, and Anatomy, 3rd ed. Elsevier; 2024.";
const WHO = "Louis DN, Perry A, Wesseling P, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology 2021;23(8):1231–1251.";
const EANO_GLIOMA = "Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021;18:170–186.";
const PERF = "Law M, Yang S, Wang H, et al. Glioma grading: sensitivity, specificity, and predictive values of perfusion MR imaging and proton MR spectroscopic imaging compared with conventional MR imaging. AJNR Am J Neuroradiol 2003;24:1989–1998.";
const MISMATCH = "Patel SH, Poisson LM, Brat DJ, et al. T2–FLAIR mismatch, an imaging biomarker for IDH and 1p/19q status in lower-grade gliomas: a TCGA/TCIA project. Clin Cancer Res 2017;23:6078–6085.";
const NCCN = "National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers (current version).";

const L = [];

/* ================= 2.1 ================= */
L.push({id:"2-1", title:"MRI sequences explained, with the cheat sheet", mins:40,
goals:["Say what is bright and dark on each sequence and why","Name the enhancement patterns and the tumours that produce them","Tell vasogenic edema from infiltrating tumour on T2/FLAIR","Confirm true restricted diffusion with the ADC map","Use SWI, perfusion and spectroscopy to narrow a differential","Know what CT still adds"],
blocks:[
 {p:"Read every tumour scan the same way, one sequence at a time, and say what each one shows before you name a diagnosis. Each sequence answers one question: T1 shows anatomy and things that are bright before contrast; T1 + contrast shows where the blood–brain barrier is broken; T2/FLAIR shows water; DWI/ADC shows how tightly packed the cells are; SWI shows blood and calcium; perfusion shows blood volume; spectroscopy shows chemistry."},
 {h:"T1 before contrast"},
 {p:"Most tumours, edema and CSF are <b>dark</b>. Learn the short list of things that are <b>bright on T1 before gadolinium</b>, because each points to a diagnosis:"},
 {tbl:{head:["T1-bright substance", "Tumour examples"], rows:[
  ["Fat", "Dermoid, lipoma (fat suppression makes it dark)"],
  ["Methemoglobin (subacute blood)", "Hemorrhagic metastasis (melanoma, renal, thyroid, choriocarcinoma), hemorrhagic GBM, pituitary apoplexy"],
  ["Melanin", "Melanoma metastases, primary melanocytic tumours"],
  ["Protein-rich fluid", "Colloid cyst, craniopharyngioma cyst (“machinery oil”), Rathke cleft cyst"],
  ["Some calcification", "Oligodendroglioma, craniopharyngioma (calcium can be bright or dark)"],
  ["Posterior pituitary (normal)", "The “bright spot”; lost in diabetes insipidus"]]}},
 {pearl:"Always look at T1 before the contrast images. A lesion that is already bright before gadolinium is not enhancing; a subtraction image or the pre-contrast T1 settles it."},
 {h:"T1 after gadolinium"},
 {p:"Gadolinium stays in the vessels where the blood–brain barrier is intact. It leaks, and the tissue enhances, where the barrier is broken (high-grade tumour, inflammation, infection, infarction) or absent (extra-axial tumours, pituitary, choroid plexus). Enhancement shows leaky vessels, not grade."},
 {tbl:{cap:"Enhancement patterns", head:["Pattern", "Think of"], rows:[
  ["None", "Diffuse IDH-mutant astrocytoma and oligodendroglioma (many), DNET, epidermoid, arachnoid cyst"],
  ["Patchy, faint", "Higher-grade IDH-mutant glioma, oligodendroglioma, early GBM"],
  ["Solid, homogeneous", "Lymphoma, meningioma, schwannoma, germinoma, pituitary adenoma, medulloblastoma (variable)"],
  ["Ring: thick and irregular", "Glioblastoma, metastasis"],
  ["Ring: thin and smooth", "Abscess, resolving hematoma, some metastases"],
  ["Incomplete (“open”) ring", "Tumefactive demyelination: open toward the cortex"],
  ["Cyst with an enhancing mural nodule", "Pilocytic astrocytoma, hemangioblastoma, PXA, ganglioglioma"],
  ["Dural, with a dural tail", "Meningioma; also dural metastasis, lymphoma, granulomatous disease"],
  ["Leptomeningeal (sulcal, cranial nerve, “sugar-coating”)", "Leptomeningeal metastasis, infectious or granulomatous meningitis, drop metastases"],
  ["Ependymal (lining the ventricles)", "Lymphoma, GBM spreading along the ependyma, germinoma, CMV ventriculitis"]]}},
 {h:"T2 and FLAIR"},
 {p:"Water is bright. FLAIR suppresses free water (CSF goes dark) so lesions next to the ventricles and cortex stand out. Fluid that is rich in protein or blood stays bright on FLAIR."},
 {tbl:{head:["", "Vasogenic edema", "Infiltrating (non-enhancing) tumour"], rows:[
  ["Where", "White matter, in finger-like projections between gyri", "White matter and cortex"],
  ["Cortex", "Spared", "Involved and expanded"],
  ["Mass effect", "Proportional to the edema", "Expands the gyri; often more than expected"],
  ["After steroids", "Shrinks", "Little change"],
  ["Perfusion and MRS around it", "Low rCBV, normal choline", "Raised rCBV and choline"]]}},
 {pearl:"<b>T2–FLAIR mismatch sign</b>: a homogeneously T2-bright lesion whose centre is relatively dark on FLAIR, with a bright FLAIR rim. In a non-enhancing glioma it is highly specific for astrocytoma, IDH-mutant (1p/19q intact). It is not sensitive: many IDH-mutant astrocytomas lack it (positive predictive value 100% in the TCGA/TCIA series; later series report rare false positives, for example DNET and some pediatric tumours)."},
 {h:"DWI and ADC"},
 {p:"DWI is bright where water cannot move freely. But DWI also shows T2 signal (“T2 shine-through”), so <b>always check the ADC map</b>: true restriction is bright on DWI <b>and dark on ADC</b>. Restricted diffusion means tightly packed cells or thick fluid:"},
 {ul:["<b>High cellularity</b>: lymphoma, medulloblastoma, ATRT and other embryonal tumours, germinoma, some metastases (small cell lung cancer), cellular meningioma","<b>Pus</b>: the centre of an abscess","<b>Acute infarction</b> (cytotoxic edema), including after surgery around the cavity","<b>Epidermoid</b>: very bright on DWI (keratin), ADC similar to brain; an arachnoid cyst follows CSF on every sequence"]},
 {trap:"A necrotic GBM centre does not restrict; an abscess centre does. Ring + restricted centre = abscess until proven otherwise."},
 {h:"SWI and GRE"},
 {p:"Blood products (deoxyhemoglobin, hemosiderin) and calcium both make the signal drop out (dark “blooming”). On the <b>phase</b> image they shift in opposite directions, which separates blood from calcium; which one is bright depends on the scanner's convention, so check a known calcification (the pineal or choroid plexus) on the same scan."},
 {ul:["Intratumoral susceptibility (microbleeds, abnormal vessels): glioblastoma, metastases (melanoma, renal)","Calcium: oligodendroglioma, craniopharyngioma, meningioma, ependymoma, central neurocytoma","Lymphoma rarely bleeds before treatment: susceptibility argues against it","Cavernoma: “popcorn” with a complete hemosiderin rim"]},
 {h:"Perfusion"},
 {p:"<b>DSC perfusion</b> gives the <b>relative cerebral blood volume (rCBV)</b> compared with normal white matter: tumours that make new vessels have high rCBV. <b>DCE perfusion</b> gives <b>Ktrans</b>, a measure of leakiness. An rCBV ratio above about 1.75 favoured high-grade glioma in a classic series (Law 2003); thresholds vary by technique and centre."},
 {tbl:{head:["High rCBV", "Low rCBV"], rows:[
  ["Glioblastoma (rim and the infiltrated tissue around it)", "Low-grade astrocytoma"],
  ["Metastasis (in the enhancing part only)", "Lymphoma: low to moderate, with the curve overshooting above baseline because of leak"],
  ["Oligodendroglioma, even grade 2", "Tumefactive demyelination"],
  ["Meningioma (very high; the curve does not return to baseline)", "Abscess rim"],
  ["Hemangioblastoma, choroid plexus papilloma", "Radiation necrosis"]]}},
 {h:"MR spectroscopy"},
 {tbl:{head:["Peak (ppm)", "Means", "Pattern"], rows:[
  ["Choline, 3.2", "Membrane turnover", "Up in tumour; the higher the Cho/NAA, the more cellular"],
  ["NAA, 2.0", "Healthy neurons", "Down in tumours and anything that destroys neurons"],
  ["Creatine, 3.0", "Energy metabolism", "Fairly stable; used as the reference"],
  ["Lactate, 1.3 (doublet; inverts at intermediate TE)", "Anaerobic metabolism", "High-grade tumour, necrosis, abscess, infarct"],
  ["Lipid, 0.9–1.3", "Necrosis", "GBM, metastasis, lymphoma (large lipid peaks)"],
  ["Myo-inositol, 3.5–3.6", "Glial marker", "Raised in low-grade astrocytoma"],
  ["Alanine, 1.5 (doublet)", "", "Classically meningioma"],
  ["2-hydroxyglutarate, about 2.25", "The oncometabolite of IDH-mutant tumours", "Needs special editing sequences; non-invasive IDH marker"],
  ["Amino acids, acetate, succinate", "Bacterial metabolism", "Pyogenic abscess"]]}},
 {h:"CT still matters"},
 {ul:["<b>Calcification</b>: oligodendroglioma (cortical, clumped), craniopharyngioma (adamantinomatous), meningioma, ependymoma, central neurocytoma, pineal tumours","<b>Hyperdensity from high cellularity</b>: lymphoma, medulloblastoma, germinoma, meningioma (and blood)","<b>Bone</b>: hyperostosis under a meningioma; widened internal auditory canal with a schwannoma; an enlarged, eroded sella; destructive lesions with metastasis or chordoma"]},
 {h:"The cheat sheet"},
 {tbl:{cap:"Sequence by sequence", wide:true, head:["Sequence", "Bright means", "Dark means", "Key tumour examples"], rows:[
  ["CT (no contrast)", "Calcium, acute blood, dense cellular tumour", "Edema, fat, CSF, cyst", "Calcified oligodendroglioma; hyperdense lymphoma and medulloblastoma; hyperostosis with meningioma"],
  ["T1", "Fat, subacute blood, melanin, protein, some calcium, gadolinium", "Most tumours, edema, CSF", "Melanoma metastasis, colloid cyst, craniopharyngioma cyst, dermoid"],
  ["T1 + gadolinium", "Broken or absent blood–brain barrier", "Intact barrier", "Ring: GBM, metastasis, abscess; solid: lymphoma, meningioma; none: many IDH-mutant gliomas"],
  ["T2", "Water: edema, tumour, cysts, CSF", "Blood products, calcium, very cellular tumour, flow voids", "Hyperintense diffuse glioma; T2-dark abscess rim; T2-dark cellular lymphoma"],
  ["FLAIR", "Edema, tumour, protein-rich fluid", "Free water (CSF, simple cysts)", "T2–FLAIR mismatch in IDH-mutant astrocytoma; arachnoid cyst dark"],
  ["DWI with ADC", "DWI bright + ADC dark = restricted (cells, pus, infarct)", "ADC bright = free water, necrosis, edema", "Lymphoma, medulloblastoma, abscess, epidermoid"],
  ["SWI / GRE", "—", "Blood or calcium (phase separates them)", "GBM microbleeds, oligodendroglioma calcium, hemorrhagic metastasis, cavernoma"],
  ["Perfusion (rCBV)", "Many new vessels", "Few vessels", "High: GBM, oligodendroglioma, meningioma; low: lymphoma, demyelination, radiation necrosis"],
  ["MRS", "Choline up, lactate and lipid present", "NAA down", "High Cho/NAA in tumour; 2-HG in IDH-mutant glioma; amino acids in abscess"]]}},
 {ph:"One patient, five sequences side by side: T1, T1 + contrast, FLAIR, DWI/ADC and rCBV of a glioblastoma"}
],
check:[
 {q:"A lesion is bright on DWI and bright on ADC. What does that mean?", o:["T2 shine-through, not restricted diffusion","True restricted diffusion","Hemorrhage","Calcification"],
  why:"Restriction needs a dark ADC; bright on both is T2 effect.", x:["Needs a dark ADC.","Blood is assessed on SWI and T1.","Calcium shows on CT and SWI."]},
 {q:"Which is NOT bright on T1 before contrast?", o:["Vasogenic edema","Melanin","Methemoglobin","Protein-rich cyst fluid"],
  why:"Edema is water: dark on T1, bright on T2.", x:["T1-bright (melanoma).","T1-bright (subacute blood).","T1-bright (colloid cyst, craniopharyngioma)."]},
 {q:"Which sequence best separates calcification from hemorrhage?", o:["SWI phase image (or CT)","FLAIR","DWI","T1 after contrast"],
  why:"Blood and calcium shift phase in opposite directions; CT shows calcium directly.", x:["Both can be variable on FLAIR.","Does not separate them.","Neither enhances specifically."]},
 {q:"Which tumour classically has HIGH rCBV even when it is grade 2?", o:["Oligodendroglioma","IDH-mutant astrocytoma","Primary CNS lymphoma","Tumefactive demyelination"],
  why:"Oligodendrogliomas have dense delicate capillaries (“chicken-wire”) and raised rCBV regardless of grade.", x:["Usually low rCBV.","Low to moderate.","Low."]}
],
refs:[OSBORN, PERF, MISMATCH, "Smits M. MRI biomarkers in neuro-oncology. Nat Rev Neurol 2021;17:486–500."]
});

/* ================= 2.2 ================= */
L.push({id:"2-2", title:"Reading the pattern: compartment, number, enhancement and the comparison pages", mins:35,
goals:["Prove whether a mass is intra- or extra-axial","Use a fixed reading order on every tumour scan","Know which comparison page to open for each common question"],
blocks:[
 {h:"Intra-axial or extra-axial?"},
 {tbl:{head:["Sign", "Extra-axial (outside the brain)", "Intra-axial (inside the brain)"], rows:[
  ["CSF cleft", "A thin rim of CSF (or vessels) between mass and brain", "Absent"],
  ["Grey matter", "Pushed in and buckled; white matter fronds displaced inward (“white matter buckling”)", "Expanded from inside; cortex stretched over it"],
  ["Dura", "Broad dural base, obtuse angles with the dura; often a dural tail", "Narrow contact, acute angles"],
  ["Vessels", "Pial vessels and cortical veins displaced inward, lying between mass and brain", "Vessels displaced outward"],
  ["Bone", "Hyperostosis, erosion, widened foramina", "Usually none"],
  ["Blood supply", "External carotid (meningeal) branches", "Pial (internal carotid, vertebral) branches"]]}},
 {pearl:"The CSF cleft and buckled grey matter are the two most reliable signs. A big extra-axial mass can look intra-axial on one slice: check all three planes."},
 {h:"A reading order for every tumour scan"},
 {ol:["<b>Where</b>: compartment, lobe, deep or cortical, midline crossing","<b>How many</b>: one or several (several = metastases, lymphoma, abscesses, multifocal glioma, demyelination)","<b>T1 before contrast</b>: anything bright?","<b>Enhancement</b>: none, patchy, solid, ring (thick or thin, complete or open), nodule, dural, leptomeningeal, ependymal","<b>T2/FLAIR</b>: edema or infiltration; how much for its size","<b>DWI/ADC</b>: restricted? where (centre or rim)?","<b>SWI</b>: blood or calcium","<b>Perfusion and MRS</b>, if done","<b>Patient</b>: age, tempo, immune status, known cancer","<b>Impression</b>: the likely diagnosis, the main alternative and the single test or clue that separates them"]},
 {h:"How to tell them apart"},
 {p:"The comparison pages each answer one recurring question with a sequence-by-sequence table, a decision flowchart, the single best clue and pearls. Work through them in this order."},
 {links:{t:"Comparison pages", to:["cmp:ring","cmp:axial","cmp:big3","cmp:grade","cmp:treat","cmp:mimics"]}},
 {links:{t:"By location", to:["cmp:pf","cmp:cpa","cmp:sellar","cmp:pineal","cmp:ventricle","cmp:callosum","cmp:cortical","cmp:spine"]}},
 {trap:"Never call a ring-enhancing lesion “tumour” before checking DWI. Abscess, demyelination and a resolving infarct or hematoma all ring-enhance."},
 {ph:"Extra-axial meningioma on coronal T1 + contrast: CSF cleft, buckled cortex, broad dural base and dural tail"}
],
check:[
 {q:"Which sign best shows that a mass is extra-axial?", o:["A CSF cleft between the mass and the cortex","Ring enhancement","Restricted diffusion","Surrounding vasogenic edema"],
  why:"A CSF cleft (with buckled grey matter) puts the mass outside the brain.", x:["Seen in both compartments.","Seen in both.","Meningiomas can have edema too; not a compartment sign."]},
 {q:"Several enhancing lesions in one scan: which diagnosis is LEAST likely?", o:["Pilocytic astrocytoma","Metastases","Lymphoma","Multiple abscesses"],
  why:"Pilocytic astrocytoma is a single circumscribed tumour (except in NF1 optic pathway disease).", x:["The commonest cause of several enhancing lesions in adults.","Often multifocal, especially when immunocompromised.","Hematogenous spread causes several."]},
 {q:"What is the next thing to check after seeing a ring-enhancing lesion?", o:["DWI and ADC of the centre","The pre-contrast T1 only","Spectroscopy before anything else","The patient's MGMT status"],
  why:"A restricted centre means abscess and changes management at once.", x:["Useful but secondary.","Optional, and slower.","A tissue marker, not an imaging step."]}
],
refs:[OSBORN, "Smirniotopoulos JG, Murphy FM, Rushing EJ, et al. Patterns of contrast enhancement in the brain and meninges. RadioGraphics 2007;27:525–551."]
});

/* ================= 2.3 ================= */
L.push({id:"2-3", title:"Tissue diagnosis: biopsy, resection and CSF", mins:25,
goals:["Choose between stereotactic biopsy and resection","Know the limits of a biopsy (sampling error)","Get the most out of a CSF sample","Know when tissue can be skipped or found elsewhere"],
blocks:[
 {tbl:{head:["", "Stereotactic biopsy", "Open resection"], rows:[
  ["Best for", "Deep or eloquent lesions (thalamus, basal ganglia, brainstem, corpus callosum), several lesions, suspected lymphoma, patients unfit for craniotomy", "Accessible lesions where removing tumour helps: suspected glioma, meningioma, a single symptomatic metastasis, mass effect"],
  ["Gives", "A diagnosis from small cores", "Diagnosis plus cytoreduction, relief of mass effect, much more tissue for molecular testing"],
  ["Main risk", "Sampling error (under-grading a heterogeneous glioma); hemorrhage (symptomatic in a few percent of large series)", "Neurological deficit; this is why mapping and maximal <i>safe</i> resection matter (Level 4)"],
  ["Target", "The enhancing part, the area of highest rCBV, or a hot spot on amino-acid PET", "As much as is safe"]]}},
 {pearl:"A biopsy can under-grade. If the imaging says glioblastoma (necrosis, high rCBV) but the biopsy says grade 2, ask the pathologist for molecular testing (TERT, EGFR, +7/−10) and ask whether the sample was representative."},
 {h:"Intraoperative pathology"},
 {p:"A frozen section or smear during surgery confirms the target is diagnostic tissue and can change the plan (for example, stopping at biopsy when lymphoma is seen). It is a preliminary answer; the integrated diagnosis needs fixed tissue and molecular tests."},
 {h:"CSF"},
 {ul:["Only after imaging shows LP is safe","<b>Cytology</b>: send a large volume (often quoted as at least 10 mL) and process it quickly; repeat if negative, because a single sample misses many cases (about half of eventually positive patients are positive on the first sample and about 90% after three; Wasserstrom 1982)","<b>Flow cytometry</b> and immunoglobulin heavy-chain rearrangement for lymphoma","<b>Protein, glucose, cells</b>: high protein and low glucose suggest leptomeningeal disease","<b>β-hCG and AFP</b> (with serum) for germ cell tumours","Cell-free tumour DNA in CSF is promising but not yet routine"]},
 {h:"Tissue from elsewhere, or no tissue"},
 {ul:["Suspected metastases: biopsy the easiest site (lymph node, lung, liver)","Vitreoretinal lymphoma: vitrectomy can give the diagnosis of PCNSL","Germ cell tumours: markedly raised serum or CSF AFP or β-hCG can establish a non-germinomatous germ cell tumour without biopsy in pediatric protocols (thresholds differ between COG and SIOP protocols)","Diffuse intrinsic pontine glioma in a child with typical imaging is often treated without biopsy, though biopsy for molecular study is increasingly done","Vestibular schwannoma and typical meningioma are often diagnosed on imaging alone"]},
 {h:"Molecular testing on the tissue"},
 {p:"Immunohistochemistry (IDH1 R132H, ATRX, p53, H3 K27M, BRAF V600E, INI1), sequencing panels, copy-number analysis (1p/19q, CDKN2A/B, +7/−10, EGFR), MGMT promoter methylation, and <b>DNA methylation profiling</b>, which sorts tumours into classes and helps with rare or ambiguous cases."},
 {trap:"Steroids before a biopsy for suspected lymphoma can make the tissue non-diagnostic (Level 1). Tell the surgeon and pathologist if any were given."}
],
check:[
 {q:"A 67-year-old has a single enhancing lesion in the thalamus. Which procedure is usually best for diagnosis?", o:["Stereotactic needle biopsy","Open gross total resection","Lumbar puncture alone","Empirical whole-brain radiotherapy"],
  why:"Deep, eloquent location: biopsy gives the diagnosis with less risk.", x:["Too risky in the thalamus.","Low yield unless there is CSF spread; and LP must be safe.","No treatment without tissue."]},
 {q:"A stereotactic biopsy shows grade 2 astrocytoma, IDH-wildtype, but MRI showed necrosis and high rCBV. What next?", o:["Ask for TERT, EGFR and +7/−10 testing and review sampling","Treat as a grade 2 glioma","Repeat MRI in a year","Diagnose as NEC"],
  why:"Under-grading by sampling; molecular markers can make the diagnosis of glioblastoma.", x:["Ignores imaging and the molecular criteria.","Dangerous delay.","NEC needs complete testing that fits no type."]},
 {q:"Which CSF practice improves cytology yield?", o:["A large volume processed quickly, repeated if negative","A small volume sent the next day","Only one sample, ever","Spinning the sample in the ward fridge overnight"],
  why:"Volume, speed and repetition increase sensitivity.", x:["Lowers yield.","Misses many cases.","Delay degrades cells."]}
],
refs:[NCCN, EANO_GLIOMA, "Wasserstrom WR, Glass JP, Posner JB. Diagnosis and treatment of leptomeningeal metastases from solid tumors: experience with 90 patients. Cancer 1982;49:759–772.", "Capper D, Jones DTW, Sill M, et al. DNA methylation-based classification of central nervous system tumours. Nature 2018;555:469–474.", "Glantz MJ, Cole BF, Glantz LK, et al. Cerebrospinal fluid cytology in patients with cancer: minimizing false-negative results. Cancer 1998;82:733–739."]
});

/* ================= 2.4 ================= */
L.push({id:"2-4", title:"Molecular markers and what they mean clinically", mins:35,
goals:["Say what each key marker defines, predicts or targets","Pair markers that go together and markers that exclude each other","Know the medulloblastoma groups"],
blocks:[
 {p:"Markers do one or more of three jobs: they <b>define</b> a diagnosis, they <b>predict or prognosticate</b>, and some are <b>targets</b> for drugs. Learn each with its job."},
 {tbl:{wide:true, head:["Marker", "Found in", "Job", "Clinical meaning"], rows:[
  ["IDH1/2 mutation", "Astrocytoma IDH-mutant, oligodendroglioma", "Defines; prognostic; target", "Better prognosis than IDH-wildtype. IDH1 R132H is the commonest variant and has an antibody. Makes 2-HG. Target of vorasidenib"],
  ["1p/19q codeletion (whole arm)", "Oligodendroglioma", "Defines; predictive", "With IDH mutation = oligodendroglioma. Better survival and chemosensitivity (PCV)"],
  ["ATRX loss", "Astrocytoma IDH-mutant", "Supports", "Points to astrocytoma; practically excludes 1p/19q codeletion"],
  ["TP53 mutation", "Astrocytoma IDH-mutant; Li-Fraumeni (germline); SHH medulloblastoma", "Supports; prognostic", "TP53-mutant SHH medulloblastoma does badly; a germline mutation means Li-Fraumeni"],
  ["MGMT promoter methylation", "Part of GBM and other gliomas", "Predictive; prognostic", "Predicts benefit from temozolomide and other alkylators; guides treatment in older patients. Not diagnostic"],
  ["TERT promoter mutation", "GBM IDH-wildtype, oligodendroglioma, aggressive meningioma", "Defines (GBM; meningioma grade 3)", "In an adult IDH-wildtype diffuse astrocytic glioma = GBM"],
  ["EGFR amplification (± EGFRvIII)", "GBM IDH-wildtype", "Defines", "= GBM in that setting"],
  ["+7/−10", "GBM IDH-wildtype", "Defines", "= GBM in that setting"],
  ["CDKN2A/B homozygous deletion", "Astrocytoma IDH-mutant; meningioma; PXA; GBM", "Grades", "Grade 4 in IDH-mutant astrocytoma; grade 3 in meningioma"],
  ["H3 K27M (H3 K27-altered)", "Diffuse midline glioma; loss of H3K27me3 also in PFA ependymoma and some meningiomas", "Defines", "Diffuse midline glioma, grade 4. Dordaviprone (ONC201) received FDA accelerated approval in August 2025 for progressive H3 K27M-mutant diffuse midline glioma"],
  ["H3 G34R/V", "Diffuse hemispheric glioma", "Defines", "Adolescents and young adults; grade 4"],
  ["BRAF V600E", "PXA, ganglioglioma, some pediatric low-grade glioma, epithelioid GBM, papillary craniopharyngioma, melanoma metastases", "Target", "BRAF plus MEK inhibitors (dabrafenib + trametinib)"],
  ["KIAA1549–BRAF fusion", "Pilocytic astrocytoma (cerebellar most)", "Supports", "MAPK activation; MEK inhibitors in pediatric low-grade glioma"],
  ["CTNNB1 (β-catenin)", "WNT medulloblastoma; adamantinomatous craniopharyngioma", "Defines", "WNT medulloblastoma has the best prognosis"],
  ["SMARCB1 (INI1) or SMARCA4 loss", "ATRT", "Defines", "Loss of INI1 staining; check for a germline rhabdoid predisposition"],
  ["NF2 loss / chromosome 22", "Meningioma, schwannoma", "Supports", "Germline = NF2-related schwannomatosis"],
  ["ZFTA fusion; YAP1 fusion", "Supratentorial ependymoma", "Defines group", "ZFTA (formerly C11orf95–RELA) fusion ependymoma"],
  ["MYCN amplification", "Spinal ependymoma (a rare aggressive type)", "Defines group", "Poor prognosis"]]}},
 {key:{t:"Pairs that go together, pairs that exclude", ul:["IDH-mutant + ATRX lost + TP53 mutant = astrocytoma","IDH-mutant + 1p/19q codeleted + TERT mutant = oligodendroglioma","IDH-wildtype + TERT / EGFR / +7−10 = glioblastoma","ATRX loss and 1p/19q codeletion almost never occur together"]}},
 {h:"Medulloblastoma groups"},
 {tbl:{head:["Group", "Who", "Features", "Prognosis"], rows:[
  ["WNT-activated", "Older children, teenagers", "CTNNB1 mutation, monosomy 6; may arise near the cerebellar peduncle and CPA (Gibson 2010)", "Best"],
  ["SHH-activated", "Infants and adults; Gorlin (PTCH1, SUFU), Li-Fraumeni", "Often cerebellar hemisphere; desmoplastic/nodular histology", "Intermediate; TP53-mutant does poorly"],
  ["Non-WNT/non-SHH (groups 3 and 4)", "Children", "Midline (vermis, fourth ventricle). Group 3: MYC amplification, often metastatic. Group 4: commonest overall", "Group 3 worst; group 4 intermediate"]]}},
 {pearl:"BRAF V600E and IDH are both drug targets now: always know the BRAF status of a PXA, ganglioglioma or pediatric low-grade glioma, and the IDH status of every diffuse glioma."},
 {trap:"MGMT methylation is a prediction for treatment, not a diagnosis. A report that gives MGMT status but no IDH status is incomplete."}
],
check:[
 {q:"Which marker pair is essentially mutually exclusive?", o:["ATRX loss and 1p/19q codeletion","IDH mutation and 1p/19q codeletion","TERT mutation and 1p/19q codeletion","IDH mutation and TP53 mutation"],
  why:"ATRX loss marks astrocytoma; codeletion marks oligodendroglioma.", x:["Together define oligodendroglioma.","Both occur in oligodendroglioma.","Together in astrocytoma."]},
 {q:"Which finding predicts benefit from temozolomide in glioblastoma?", o:["MGMT promoter methylation","EGFR amplification","TERT promoter mutation","BRAF V600E"],
  why:"A methylated (silenced) MGMT promoter means less DNA repair of alkylator damage.", x:["Diagnostic, not predictive of TMZ benefit.","Diagnostic.","Predicts response to BRAF/MEK inhibitors."]},
 {q:"Which medulloblastoma group has the best prognosis?", o:["WNT-activated","SHH-activated, TP53-mutant","Group 3","Group 4"],
  why:"WNT tumours do best.", x:["Among the worst.","Worst; MYC amplified.","Intermediate."]}
],
refs:[WHO, EANO_GLIOMA, "Hegi ME, Diserens AC, Gorlia T, et al. MGMT gene silencing and benefit from temozolomide in glioblastoma. N Engl J Med 2005;352:997–1003.", "Gibson P, Tong Y, Robinson G, et al. Subtypes of medulloblastoma have distinct developmental origins. Nature 2010;468:1095–1099.", "FDA grants accelerated approval to dordaviprone for diffuse midline glioma. US Food and Drug Administration; 6 August 2025.", "Taylor MD, Northcott PA, Korshunov A, et al. Molecular subgroups of medulloblastoma: the current consensus. Acta Neuropathol 2012;123:465–472."]
});

/* ================= 2.5 ================= */
L.push({id:"2-5", title:"The adult-type diffuse glioma flowchart", mins:20,
goals:["Classify an adult diffuse glioma from IDH, 1p/19q, CDKN2A/B and the GBM markers","Assign the grade","Predict the molecular group from imaging clues"],
blocks:[
 {fig:"glioma-flow"},
 {p:"Read the flowchart from the top. Two questions settle most adult diffuse gliomas: <b>is IDH mutant?</b> and, if it is, <b>is 1p/19q codeleted?</b> Grade comes last, from histology plus the molecular grade-setters."},
 {tbl:{head:["Diagnosis", "Grades", "What sets the grade"], rows:[
  ["Astrocytoma, IDH-mutant", "2, 3, 4", "Mitoses (3); necrosis, microvascular proliferation or CDKN2A/B homozygous deletion (4)"],
  ["Oligodendroglioma, IDH-mutant and 1p/19q-codeleted", "2, 3", "Mitoses, microvascular proliferation, necrosis (3); CDKN2A/B homozygous deletion marks grade 3"],
  ["Glioblastoma, IDH-wildtype", "4 only", "Necrosis or microvascular proliferation, or TERT / EGFR / +7−10"]]}},
 {h:"Imaging clues to the molecular group"},
 {tbl:{head:["Clue", "Points to"], rows:[
  ["T2–FLAIR mismatch, non-enhancing, frontal or temporal", "Astrocytoma, IDH-mutant (1p/19q intact)"],
  ["Cortical, calcified, heterogeneous, frontal, raised rCBV despite low grade", "Oligodendroglioma"],
  ["Thick ring, necrosis, high rCBV in and around it, older patient", "Glioblastoma, IDH-wildtype"],
  ["Non-enhancing, infiltrative, older patient (over about 55) with no mismatch", "Still consider molecular GBM: get the markers"],
  ["Expansile pons or thalamus in a child or young adult", "Diffuse midline glioma, H3 K27-altered"]]}},
 {trap:"An older adult's non-enhancing “low-grade” glioma is often molecular glioblastoma. Do not wait-and-scan without the markers."},
 {links:{t:"Profiles", to:["t:astro","t:oligo","t:gbm","t:dmg"]}}
],
check:[
 {q:"IDH-mutant, 1p/19q intact, ATRX lost, no necrosis, CDKN2A/B homozygously deleted. Diagnosis?", o:["Astrocytoma, IDH-mutant, CNS WHO grade 4","Astrocytoma, IDH-mutant, grade 2","Glioblastoma, IDH-wildtype","Oligodendroglioma, grade 3"],
  why:"CDKN2A/B homozygous deletion makes an IDH-mutant astrocytoma grade 4.", x:["The deletion overrides histology.","It is IDH-mutant.","Needs 1p/19q codeletion."]},
 {q:"IDH-mutant and 1p/19q codeleted. Which grade is possible?", o:["2 or 3","1","4","Grade cannot be assigned"],
  why:"Oligodendroglioma is grade 2 or 3 in CNS5.", x:["Not for oligodendroglioma.","Not used for oligodendroglioma.","It is graded."]},
 {q:"A non-enhancing glioma shows the T2–FLAIR mismatch sign. Most likely molecular profile?", o:["IDH-mutant, 1p/19q intact","IDH-mutant, 1p/19q codeleted","IDH-wildtype, EGFR amplified","H3 K27M mutant"],
  why:"The mismatch sign is highly specific for IDH-mutant astrocytoma.", x:["Oligodendrogliomas rarely show it.","GBM usually enhances and lacks it.","Midline tumours; not this sign."]}
],
refs:[WHO, EANO_GLIOMA, MISMATCH]
});

/* ================= 2.6 ================= */
L.push({id:"2-6", title:"Imaging practice: from the report to the diagnosis", mins:30,
goals:["Turn a radiology report into a diagnosis by reading each sequence","Choose the single sequence that would separate two diagnoses"],
blocks:[
 {p:"Each question below is written like a radiology report. Walk through it sequence by sequence before choosing. Each one has an image slot for your own de-identified scan. More imaging questions are in the Level 2 and Level 3 quizzes and in the Level 5 cases."},
 {key:"Method: location → number → T1 → enhancement → T2/FLAIR → DWI/ADC → SWI → perfusion/MRS → patient."}
],
check:[
 {q:"60-year-old. Right frontal mass: T1 hypointense; FLAIR hyperintense with surrounding signal; thick, irregular ring enhancement around central necrosis; centre not restricted on ADC; SWI foci within; rCBV high in the rim and in the surrounding FLAIR signal. Diagnosis?", img:"Axial T1 + contrast and rCBV map",
  o:["Glioblastoma, IDH-wildtype","Metastasis","Pyogenic abscess","Primary CNS lymphoma"],
  why:"Thick irregular ring, necrosis that does not restrict, microbleeds, and high rCBV in the peritumoral FLAIR (infiltration).", x:["Peritumoral rCBV would be low (pure edema).","The centre would restrict, with a smooth T2-dark rim.","Homogeneous enhancement, restricted diffusion, no necrosis, low-moderate rCBV."]},
 {q:"70-year-old, immunocompetent. Periventricular mass crossing the splenium: T2 iso- to hypointense; homogeneous solid enhancement; restricted diffusion; no SWI foci; rCBV mildly raised with a curve that overshoots baseline. Diagnosis?", img:"Axial T1 + contrast, ADC map",
  o:["Primary CNS lymphoma","Glioblastoma","Tumefactive demyelination","Metastasis"],
  why:"Deep, homogeneous, restricting, T2-dark (cellular), low-moderate rCBV with leaky curve, no blood.", x:["Necrosis, heterogeneous ring, high rCBV, often microbleeds.","Open ring, low rCBV, usually younger.","Usually grey–white junction, often several."]},
 {q:"45-year-old woman. Left parasagittal extra-axial mass: CSF cleft; broad dural base with a dural tail; homogeneous enhancement; hyperostosis of the overlying bone on CT; very high rCBV; alanine peak on MRS. Diagnosis?", img:"Coronal T1 + contrast",
  o:["Meningioma","Dural metastasis","Hemangiopericytoma (solitary fibrous tumour)","Glioblastoma"],
  why:"Classic extra-axial dural mass with tail and hyperostosis.", x:["Possible, but hyperostosis favours meningioma; bone destruction favours metastasis.","Lobulated, no hyperostosis, often bone erosion and flow voids.","Intra-axial."]},
 {q:"8-year-old with vomiting and ataxia. Midline vermian mass filling the fourth ventricle: hyperdense on CT; marked restricted diffusion; heterogeneous enhancement. Diagnosis?", img:"Sagittal T1 + contrast, axial DWI",
  o:["Medulloblastoma","Pilocytic astrocytoma","Ependymoma","Choroid plexus papilloma"],
  why:"Hyperdense, strongly restricting midline vermian mass in a child = medulloblastoma.", x:["Cystic with a nodule, does not restrict.","Squeezes through foramina, calcifies, restricts less.","Lobulated, very bright enhancement, lateral ventricle in children."]},
 {q:"12-year-old. Cerebellar hemisphere cyst with an avidly enhancing mural nodule; the cyst wall does not enhance; no restriction. Diagnosis?", img:"Axial T1 + contrast",
  o:["Pilocytic astrocytoma","Hemangioblastoma","Medulloblastoma","Metastasis"],
  why:"Cyst with nodule in a child is pilocytic astrocytoma; hemangioblastoma is the adult version.", x:["Adults (and VHL); prominent flow voids, very high rCBV.","Solid and restricting.","Rare in children."]},
 {q:"52-year-old with fever. Ring-enhancing lesion: smooth thin rim that is dark on T2 and thinner on its ventricular side; centre strongly restricted on DWI with dark ADC; low rCBV in the rim; MRS shows amino acid peaks. Diagnosis?", img:"Axial DWI and ADC",
  o:["Pyogenic abscess","Glioblastoma","Cystic metastasis","Radiation necrosis"],
  why:"Restricted centre, smooth T2-dark rim thinner medially, amino acids and acetate on MRS.", x:["Centre does not restrict; thick irregular rim.","Centre usually does not restrict.","Treated patient; low rCBV, no restricted centre."]},
 {q:"29-year-old woman with hemiparesis. Large white-matter lesion with an incomplete ring of enhancement open toward the cortex; little mass effect for its size; low rCBV; other small periventricular FLAIR lesions. Diagnosis?", img:"Axial T1 + contrast",
  o:["Tumefactive demyelination","Glioblastoma","Lymphoma","Abscess"],
  why:"Open ring, little mass effect, low rCBV and other demyelinating lesions.", x:["Closed thick ring, high rCBV, mass effect.","Solid homogeneous enhancement and restriction.","Closed ring and restricted centre."]},
 {q:"55-year-old. CPA mass extending into a widened internal auditory canal, forming an “ice cream cone”; heterogeneous enhancement with small cysts; no dural tail. Diagnosis?", img:"Axial T1 + contrast through the IAC",
  o:["Vestibular schwannoma","Meningioma","Epidermoid","Arachnoid cyst"],
  why:"Canal widening and the cone shape mean schwannoma.", x:["Broad dural base, tail, rarely enters the canal, may calcify.","Restricts on DWI, does not enhance.","Follows CSF on all sequences."]},
 {q:"Which single sequence best separates an epidermoid from an arachnoid cyst at the CPA?", o:["DWI","T1 after contrast","T2","CT"],
  why:"Epidermoid is bright on DWI; an arachnoid cyst follows CSF and is dark.", x:["Neither enhances.","Both are bright.","Both are low density."]},
 {q:"Which single sequence best separates a pyogenic abscess from a necrotic glioblastoma?", o:["DWI with ADC","T1 before contrast","FLAIR","SWI"],
  why:"The abscess centre restricts; necrosis does not.", x:["Both dark centrally.","Both have surrounding signal.","May help (dual-rim sign) but less decisive."]},
 {q:"Which test best separates a metastasis from glioblastoma when both are single ring-enhancing lesions?", o:["Perfusion (rCBV) of the FLAIR region around the enhancement","T1 before contrast","Enhancement thickness alone","DWI of the necrotic centre"],
  why:"Raised peritumoral rCBV means infiltrating glioma; a metastasis has pure edema around it.", x:["Not discriminating.","Overlaps.","Neither centre restricts usually."]},
 {q:"Which finding most favours oligodendroglioma over IDH-mutant astrocytoma on CT?", o:["Cortical calcification","Hypodensity","No enhancement","Frontal location"],
  why:"Calcification is common in oligodendroglioma.", x:["Both are hypodense.","Both often do not enhance.","Both favour the frontal lobe."]}
],
refs:[OSBORN, MISMATCH]
});

/* ================= cases ================= */
const CASES = [
{id:"l2-ring", title:"Ring lesion, fever and a dental abscess",
 stem:"A 47-year-old man has a week of headache and two days of left arm weakness. He had a dental abscess drained a month ago. Temperature 38.1 °C. MRI shows a single 2.5 cm right frontal ring-enhancing lesion with surrounding edema.",
 steps:[
  {h:"The key sequence", q:{q:"Which sequence should you look at next?", o:["DWI with ADC","SWI","MR spectroscopy","T1 before contrast"], why:"A restricted centre makes this an abscess.", x:["Less decisive.","Helpful but slower and optional.","Does not answer the question."]}},
  {h:"The answer", p:"The centre is bright on DWI and dark on ADC. The rim is smooth, thin, dark on T2 and thinner on the side toward the ventricle.",
   blocks:[{ph:"Axial DWI and ADC: restricted centre"}],
   q:{q:"What next?", o:["Urgent neurosurgery for aspiration and drainage, blood cultures, empirical IV antibiotics","Stereotactic biopsy for a tumour diagnosis, then steroids","Start temozolomide","Repeat MRI in 6 weeks"], why:"Abscess: drain, culture and treat.", x:["It is an abscess, not a tumour.","Not a tumour.","Dangerous delay."]}},
  {h:"Why the medial wall matters", q:{q:"Why is the thin medial wall dangerous?", o:["It can rupture into the ventricle (ventriculitis)","It predicts malignancy","It causes hydrocephalus by calcifying","It means the lesion is a metastasis"], why:"The wall is thinner on the ventricular side, where blood supply is poorer; rupture causes ventriculitis with high mortality.", x:["Not a tumour sign.","Not the mechanism.","Not a metastatic sign."]}}
 ],
 teach:["Ring + restricted centre = abscess until proven otherwise.","Smooth T2-dark rim, thinner medially; amino acid peaks on MRS.","Drain, culture, antibiotics; watch for ventricular rupture."]},
{id:"l2-flair", title:"The slow frontal glioma",
 stem:"A 31-year-old woman has a first focal seizure. MRI shows a left frontal non-enhancing mass. On T2 it is homogeneously bright; on FLAIR its centre is darker with a bright rim. No restricted diffusion; rCBV is low.",
 steps:[
  {h:"Read the sign", blocks:[{ph:"Axial T2 and FLAIR: the T2–FLAIR mismatch sign"}],
   q:{q:"Which molecular profile is most likely?", o:["IDH-mutant, 1p/19q intact (astrocytoma)","IDH-mutant, 1p/19q codeleted (oligodendroglioma)","IDH-wildtype (glioblastoma)","H3 K27M mutant"], why:"T2–FLAIR mismatch is highly specific for IDH-mutant astrocytoma.", x:["Rarely shows mismatch; often calcified and cortical.","Usually enhancing and necrotic.","Midline tumours."]}},
  {h:"Surgery and pathology", p:"Maximal safe resection. Pathology: diffuse astrocytic glioma with occasional mitoses; IDH1 R132H positive; ATRX lost; 1p/19q intact; CDKN2A/B retained.",
   q:{q:"Integrated diagnosis?", o:["Astrocytoma, IDH-mutant, CNS WHO grade 2 (or 3 if mitoses are clearly raised)","Oligodendroglioma, grade 2","Glioblastoma, IDH-wildtype","Diffuse midline glioma"], why:"IDH-mutant, ATRX lost, 1p/19q intact = astrocytoma; grade from mitoses and CDKN2A/B.", x:["Needs codeletion.","IDH-mutant.","Not midline, no H3 alteration."]}}
 ],
 teach:["T2–FLAIR mismatch = IDH-mutant astrocytoma (specific, not sensitive).","Low rCBV and no enhancement fit a lower-grade astrocytoma, but tissue and markers decide."]}
];

NONCDATA.level(2, {
 title:"Imaging, pathology and molecular diagnosis", sub:"MRI sequence by sequence, how to tell lesions apart, tissue and markers", mins:185,
 goals:["Read a tumour MRI sequence by sequence and name what each one shows","Prove the compartment and use the comparison pages for each recurring question","Choose biopsy, resection or CSF, and know their limits","Interpret the key molecular markers and classify an adult diffuse glioma"],
 lessons:L,
 pearls:[
  "True restricted diffusion is bright on DWI AND dark on ADC.",
  "Ring + restricted centre = abscess; ring + unrestricted necrosis = GBM or metastasis.",
  "High rCBV around the enhancement = infiltrating glioma; low = metastasis (pure edema).",
  "Lymphoma: homogeneous, restricting, T2-dark, low-moderate rCBV with overshoot, rarely bleeds before treatment.",
  "T2–FLAIR mismatch = IDH-mutant, 1p/19q-intact astrocytoma.",
  "Oligodendroglioma: cortical, calcified, high rCBV even at grade 2.",
  "Extra-axial: CSF cleft, buckled grey matter, broad dural base, displaced pial vessels.",
  "Epidermoid restricts; arachnoid cyst follows CSF everywhere.",
  "ATRX loss and 1p/19q codeletion exclude each other.",
  "MGMT methylation predicts alkylator benefit; it is not a diagnosis."
 ],
 pitfalls:[
  "Calling DWI brightness restriction without looking at ADC.",
  "Calling a T1-bright lesion “enhancing” without the pre-contrast T1.",
  "Equating enhancement with grade.",
  "Trusting a biopsy grade that does not match the imaging.",
  "A single negative CSF cytology taken as proof of no leptomeningeal disease.",
  "Waiting and scanning an older adult's non-enhancing glioma without molecular markers."
 ],
 cases:CASES
});
})();
