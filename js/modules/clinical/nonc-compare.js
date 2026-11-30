/* Neuro-Oncology Study Guide: "How to tell them apart" comparison pages (taught in Level 2).
   Shape: {id, title, short?, sub, clue, cols[], rows[[row label, …one cell per column]], flow[{q, yes, no?} … {end}],
   blocks?[] (shown before the table), after?[] (after the flowchart), images?[], pearls[], refs[]}
   Each page is reachable at #cmp-<id>. Write [VERIFY] beside anything still to be checked. */
(function () {
"use strict";

const OSBORN = "Osborn AG, Linscott LL, Salzman KL. Osborn's Brain: Imaging, Pathology, and Anatomy, 3rd ed. Elsevier; 2024.";
const C = [];

C.push({id:"ring", title:"Ring-enhancing lesions", short:"Ring lesions",
 sub:"Glioblastoma, metastasis, abscess, lymphoma in the immunocompromised, tumefactive demyelination, subacute infarct or hematoma, radiation necrosis.",
 clue:"Look at the centre on DWI/ADC (restricted = abscess), then the rim (open toward cortex = demyelination; thick and irregular = tumour), then the perfusion around it (high = glioma, low = metastasis).",
 blocks:[{key:{t:"Mnemonic: MAGIC DR", p:"<b>M</b>etastasis · <b>A</b>bscess · <b>G</b>lioblastoma · <b>I</b>nfarct (subacute) · <b>C</b>ontusion · <b>D</b>emyelination · <b>R</b>adiation necrosis (and resolving hematoma). Add lymphoma in the immunocompromised."}}],
 cols:["Glioblastoma","Metastasis","Abscess","Lymphoma (immunocompromised)","Tumefactive demyelination","Subacute infarct / hematoma","Radiation necrosis"],
 rows:[
  ["Patient","Older adult","Known cancer, often several lesions","Fever (often absent), source: teeth, sinus, heart, lung","HIV or transplant","Younger, often female","Vascular risk; sudden onset / anticoagulation","Months to years after radiotherapy"],
  ["Ring","Thick, irregular, nodular","Thick or thin; nodular","Thin, smooth, complete; thinner on the ventricular side","Irregular ring (necrotic, EBV-driven)","Incomplete, open toward the cortex","Gyral (infarct) or peripheral (hematoma)","Irregular, “soap-bubble” or “Swiss cheese”"],
  ["T2 rim","Variable","Variable","Dark rim (dual-rim sign on SWI)","Variable","Leading edge may be T2-dark","Hemosiderin dark rim (hematoma)","Variable"],
  ["DWI centre","Not restricted","Not restricted (usually)","Restricted (dark ADC)","Variable; restricted solid parts","Rim may restrict (leading edge)","Infarct restricts early; blood variable","Not restricted"],
  ["rCBV","High in rim AND around it","High in rim, low around it","Low","Low to moderate","Low","Low","Low"],
  ["MRS","Cho ↑, NAA ↓, lactate/lipid","Lipid, Cho ↑ in rim; normal around","Amino acids, acetate, succinate, lactate","Lipid, Cho ↑","Cho ↑ possible, glutamate/glutamine","Lactate","Lipid/lactate; Cho not raised"],
  ["Edema / mass effect","Marked; infiltrative","Marked, out of proportion","Moderate","Moderate","Little for size","Little (infarct) to moderate","Variable"]],
 flow:[
  {q:"Is the centre restricted on DWI with a dark ADC?", yes:"Abscess (drain it); consider restricting tumour only if the solid part restricts"},
  {q:"Is the ring incomplete, open toward the cortex, with little mass effect?", yes:"Tumefactive demyelination"},
  {q:"Prior radiotherapy to this area, low rCBV, no rising choline?", yes:"Radiation necrosis (see treatment-related change)"},
  {q:"Several lesions at the grey–white junction, known cancer?", yes:"Metastases"},
  {q:"High rCBV in the FLAIR tissue around the ring?", yes:"Glioblastoma"},
  {q:"Immunocompromised, deep periventricular?", yes:"Lymphoma vs toxoplasmosis: thallium/FDG-PET or SPECT, toxoplasma serology, CSF EBV PCR"},
  {end:"Still unsure: tissue diagnosis"}],
 images:[{t:"GBM: thick irregular ring"},{t:"Abscess: restricted centre on DWI"},{t:"Tumefactive demyelination: open ring"}],
 pearls:["Ring + restricted centre = abscess until proven otherwise.","Open ring toward the cortex = demyelination.","Peritumoral rCBV separates glioma (high) from metastasis (low).","Toxoplasmosis: “eccentric target sign”; lymphoma in AIDS is EBV-driven and may ring-enhance.","Abscess walls are thinner on the ventricular side and can rupture."],
 refs:[OSBORN, "Smirniotopoulos JG, Murphy FM, Rushing EJ, et al. Patterns of contrast enhancement in the brain and meninges. RadioGraphics 2007;27:525–551."]
});

C.push({id:"axial", title:"Intra-axial versus extra-axial", short:"Intra vs extra-axial",
 sub:"Is the mass inside the brain or outside it, pushing in?",
 clue:"A CSF cleft between the mass and the cortex, with grey matter buckled inward, puts it outside the brain.",
 cols:["Extra-axial","Intra-axial"],
 rows:[
  ["CSF cleft","Present (CSF or vessels between mass and brain)","Absent"],
  ["Grey matter","Buckled inward; white matter displaced","Expanded from within"],
  ["Dura","Broad base, obtuse angles, dural tail","Acute angles, narrow contact"],
  ["Vessels","Pial vessels displaced inward","Displaced outward"],
  ["Bone","Hyperostosis, erosion, widened foramina","None"],
  ["Enhancement","Often homogeneous (no blood–brain barrier)","Depends on barrier breakdown"],
  ["Examples","Meningioma, schwannoma, dural metastasis, epidermoid, arachnoid cyst","Glioma, metastasis, lymphoma, abscess"]],
 flow:[
  {q:"CSF cleft or buckled grey matter?", yes:"Extra-axial"},
  {q:"Broad dural base with dural tail or bone change?", yes:"Extra-axial (meningioma, dural metastasis)"},
  {q:"Cortex expanded and the mass surrounded by brain on all planes?", yes:"Intra-axial"},
  {end:"Look at all three planes; a large mass can mislead on one slice"}],
 pearls:["A dural tail is not specific to meningioma: dural metastasis and lymphoma can have one.","Extra-axial tumours lack a blood–brain barrier, so they enhance vividly.","An intra-axial tumour can reach the dura (PXA, metastasis); look for the cleft."],
 refs:[OSBORN]
});

C.push({id:"big3", title:"Lymphoma vs glioblastoma vs metastasis: the big three", short:"The big three",
 sub:"The three commonest malignant brain masses in adults.",
 clue:"Lymphoma restricts and enhances homogeneously with low-moderate rCBV; GBM has necrosis and high rCBV around it; metastases have low rCBV around them and sit at the grey–white junction.",
 cols:["Primary CNS lymphoma","Glioblastoma","Metastasis"],
 rows:[
  ["Patient","Older adult; or immunocompromised","Older adult","Known or hidden cancer"],
  ["Number / site","One or several; deep, periventricular, corpus callosum, basal ganglia; touches the ependyma","Usually one; white matter; crosses the callosum","Often several; grey–white junction, border zones"],
  ["CT","Hyperdense","Iso/hypodense, necrotic centre","Variable; hemorrhage in some"],
  ["T2","Iso- to hypointense (cellular)","Heterogeneous, bright","Variable; edema bright"],
  ["T1 + C","Solid homogeneous (ring in the immunocompromised)","Thick irregular ring, necrosis","Ring or solid nodule"],
  ["DWI/ADC","Restricted","Rim may be low; necrosis not restricted","Usually not (small cell can restrict)"],
  ["SWI","Rarely blood before treatment","Microbleeds common","Blood in melanoma, renal, thyroid, choriocarcinoma"],
  ["rCBV","Low to moderate; overshoot curve","High in rim and around","High in rim, LOW around"],
  ["MRS","Large lipid, high choline","Cho ↑, lactate/lipid; Cho ↑ around","Lipid; normal around"],
  ["Steroids","Can shrink or vanish","Edema shrinks","Edema shrinks"]],
 flow:[
  {q:"Homogeneous enhancement, restricted diffusion, deep or periventricular, T2-dark?", yes:"Lymphoma: hold steroids, biopsy"},
  {q:"Several lesions at the grey–white junction, or known cancer?", yes:"Metastases: stage the body"},
  {q:"Single necrotic mass with high rCBV in the surrounding FLAIR?", yes:"Glioblastoma"},
  {end:"Single necrotic mass with low surrounding rCBV: metastasis vs GBM, search for a primary"}],
 pearls:["Lymphoma rarely bleeds or calcifies before treatment.","“Ghost tumour”: lymphoma that vanishes after steroids, then returns.","A solitary metastasis is common: a third to a half of patients with brain metastases have a single lesion."],
 refs:[OSBORN, "Hoang-Xuan K, et al. EANO guidelines for treatment of primary CNS lymphoma. Neuro-Oncology 2023;25:37–53."]
});

C.push({id:"grade", title:"Low-grade versus high-grade glioma", short:"Low vs high grade",
 sub:"What the scan can and cannot say about grade.",
 clue:"rCBV and growth over time beat enhancement, but oligodendrogliomas break every rule and molecular markers overrule them all.",
 cols:["Lower grade (2)","Higher grade (3–4)"],
 rows:[
  ["Enhancement","Usually none or faint","Often patchy or ring; necrosis in GBM"],
  ["Edema","Little","More"],
  ["ADC","Higher (less cellular)","Lower (more cellular)"],
  ["rCBV","Low (below about 1.75)","High"],
  ["MRS","Myo-inositol ↑, Cho mildly ↑","Cho/NAA high, lactate, lipid"],
  ["Growth","Slow (a few mm diameter per year) (mean about 4 mm per year; Mandonnet 2003)","Fast; new enhancement"],
  ["Caveat","Oligodendroglioma: can enhance and have high rCBV at grade 2","Up to a third of non-enhancing gliomas are high grade"]],
 flow:[
  {q:"Necrosis with ring enhancement?", yes:"High grade (likely GBM)"},
  {q:"High rCBV and the tumour is not calcified and cortical?", yes:"Likely high grade"},
  {q:"Cortical, calcified, high rCBV?", yes:"Oligodendroglioma (rCBV misleads here)"},
  {end:"Low rCBV, no enhancement: lower grade likely, but get molecular markers, especially over age 55"}],
 pearls:["Enhancement is not grade.","Oligodendrogliomas have high rCBV even at grade 2.","Molecular GBM can look low grade.","New enhancement in a known low-grade glioma suggests transformation."],
 refs:[OSBORN, "Law M, et al. Glioma grading: perfusion and spectroscopy. AJNR 2003;24:1989–1998.", "Mandonnet E, Delattre JY, Tanguy ML, et al. Continuous growth of mean tumor diameter in a subset of grade II gliomas. Ann Neurol 2003;53:524–528.", "Scott JN, Brasher PM, Sevick RJ, et al. How often are nonenhancing supratentorial gliomas malignant? A population study. Neurology 2002;59:947–949."]
});

C.push({id:"treat", title:"Pseudoprogression vs true progression vs radiation necrosis", short:"Treatment-related change",
 sub:"What a new or bigger enhancing lesion means after chemoradiation.",
 clue:"Timing first (within about 12 weeks of chemoradiation favours pseudoprogression), then perfusion (high rCBV = tumour), then a confirmation scan.",
 cols:["Pseudoprogression","True progression","Radiation necrosis"],
 rows:[
  ["Timing","Within about 3 months after chemoradiation (up to 6)","Any time","Months to years later (typically 6 months–3 years)"],
  ["Who","More common with MGMT methylation","Any","Higher dose, SRS, re-irradiation"],
  ["Location","Within the radiation field","Often at the margin; new lesions outside the field favour progression","Within the high-dose field; periventricular white matter"],
  ["Enhancement","Increased, often around the cavity","Nodular, growing","“Soap-bubble”, “Swiss cheese”"],
  ["rCBV","Low","High","Low"],
  ["MRS","Cho not raised; lipid/lactate","Cho ↑","Lipid/lactate; Cho low"],
  ["Amino-acid PET","Low uptake","High uptake","Low uptake"],
  ["Course","Stabilizes or improves without change of therapy","Keeps growing","May progress; steroids, bevacizumab, surgery"]],
 flow:[
  {q:"New enhancement OUTSIDE the radiation field?", yes:"True progression"},
  {q:"Within 12 weeks of chemoradiation, in the field?", yes:"Probable pseudoprogression: continue treatment, confirm with a follow-up scan (RANO)"},
  {q:"High rCBV or high amino-acid PET uptake?", yes:"Progression likely"},
  {end:"Low rCBV, late, in the high-dose field: radiation necrosis; tissue if management depends on it"}],
 pearls:["RANO 2.0: within 12 weeks after radiotherapy, apparent progression in the field needs a confirmation scan or tissue; new enhancement outside the field counts as progression.","Don't stop effective temozolomide for pseudoprogression.","Bevacizumab treats radiation necrosis edema, and also causes pseudoresponse."],
 refs:[OSBORN, "Brandes AA, Franceschi E, Tosoni A, et al. MGMT promoter methylation status can predict the incidence and outcome of pseudoprogression after concomitant radiochemotherapy in newly diagnosed glioblastoma patients. J Clin Oncol 2008;26:2192–2197.", "Wen PY, et al. RANO 2.0: update to the Response Assessment in Neuro-Oncology criteria for high- and low-grade gliomas in adults. J Clin Oncol 2023;41:5187–5199."]
});

C.push({id:"mimics", title:"Tumour mimics", short:"Mimics",
 sub:"Abscess, tumefactive MS, subacute stroke, encephalitis, cerebritis, neurosarcoidosis, cavernoma, giant aneurysm.",
 clue:"Ask whether the lesion fits a vascular territory, restricts in the centre, has an open ring, has flow voids or a hemosiderin rim, or involves the meninges and pituitary stalk. Each points away from tumour.",
 cols:["Clue on imaging","Clue in the patient","Best test"],
 rows:[
  ["Abscess","Restricted centre, smooth T2-dark rim","Fever, source","DWI; aspiration"],
  ["Tumefactive demyelination","Open ring, little mass effect, low rCBV, other lesions","Younger; subacute","Spinal cord and orbit MRI, CSF oligoclonal bands"],
  ["Subacute infarct","Vascular territory, gyral enhancement, DWI evolves over days","Sudden onset","Repeat MRI: it shrinks; CT angiography"],
  ["Encephalitis (HSV, autoimmune)","Mesial temporal, insula, cortex; bilateral asymmetric","Fever, confusion, seizures","CSF PCR, autoimmune antibodies"],
  ["Cerebritis","Ill-defined, before a capsule forms","Fever","Repeat imaging; DWI"],
  ["Neurosarcoidosis","Leptomeningeal and dural enhancement, stalk, hypothalamus, cranial nerves","Lung, skin, eye disease","Chest CT, FDG-PET, biopsy outside the CNS"],
  ["Cavernoma","“Popcorn”, complete hemosiderin rim, no edema unless bled","Seizures, familial","SWI"],
  ["Giant aneurysm","Flow voids, laminated thrombus, pulsation artifact","Suprasellar or CPA","MR or CT angiography: never biopsy"],
  ["Toxoplasmosis","Basal ganglia, eccentric target sign","AIDS","Serology, empirical treatment trial"],
  ["Progressive multifocal leukoencephalopathy","Non-enhancing, subcortical U-fibres, no mass effect","Immunosuppressed","CSF JC virus PCR"]],
 flow:[
  {q:"Fits an arterial territory, sudden onset?", yes:"Infarct: repeat imaging, do not biopsy"},
  {q:"Flow voids or a pulsation artifact near the sella or circle of Willis?", yes:"Aneurysm: angiography first"},
  {q:"Complete hemosiderin rim, popcorn?", yes:"Cavernoma"},
  {q:"Centre restricts?", yes:"Abscess"},
  {q:"Open ring, little mass effect?", yes:"Demyelination"},
  {end:"Meninges, stalk, hypothalamus: sarcoid, lymphoma, histiocytosis; look outside the CNS for tissue"}],
 pearls:["Never biopsy a suprasellar “mass” before excluding an aneurysm.","A subacute infarct can enhance and look like a tumour for weeks.","Steroids before biopsy also blur demyelination and lymphoma."],
 refs:[OSBORN]
});

C.push({id:"pf", title:"Posterior fossa: adult versus child", short:"Posterior fossa",
 sub:"Adults: metastasis, hemangioblastoma. Children: pilocytic astrocytoma, medulloblastoma, ependymoma, diffuse midline glioma, ATRT.",
 clue:"In adults think metastasis first. In children, the mass's position and its DWI decide: vermian and restricting = medulloblastoma; squeezing through the foramina = ependymoma; hemispheric cyst with nodule = pilocytic; expanded pons = DMG.",
 cols:["Pilocytic astrocytoma","Medulloblastoma","Ependymoma (PF)","DMG (pons)","ATRT","Hemangioblastoma (adult)","Metastasis (adult)"],
 rows:[
  ["Age","Child","Child (peak under 10)","Child","Child","Under 3","Adult; VHL","Adult"],
  ["Site","Cerebellar hemisphere","Vermis, fills 4th ventricle (roof)","Floor of 4th ventricle; through Luschka/Magendie","Pons (expansile)","Cerebellum or off-midline","Cerebellar hemisphere","Cerebellum"],
  ["Morphology","Cyst + enhancing nodule","Solid","Plastic, “toothpaste” through foramina","Engulfs basilar artery","Heterogeneous, cysts","Cyst + very vascular nodule, flow voids","Ring or solid, edema"],
  ["CT","Hypodense","Hyperdense","Calcification common","Hypodense","Hyperdense, calcified, hemorrhage","—","Variable"],
  ["DWI","Not restricted","Strongly restricted","Intermediate","Usually not","Restricted","Not","Usually not"],
  ["rCBV","Variable (can be high in nodule)","Raised","Raised","Low/variable","Raised","Very high","Raised in rim"]],
 flow:[
  {q:"Adult?", yes:"Metastasis first; then hemangioblastoma (cyst + nodule, VHL)"},
  {q:"Expanded pons engulfing the basilar artery?", yes:"Diffuse midline glioma"},
  {q:"Cerebellar hemisphere cyst with a nodule?", yes:"Pilocytic astrocytoma"},
  {q:"Vermian, hyperdense, strongly restricting?", yes:"Medulloblastoma (ATRT if under 3)"},
  {end:"Floor of the 4th ventricle, squeezing out the foramina, calcified: ependymoma"}],
 pearls:["Pilocytic astrocytoma vs hemangioblastoma: age, and flow voids/very high rCBV in hemangioblastoma.","Ependymoma squeezes through the foramina of Luschka and Magendie.","Medulloblastoma restricts and is hyperdense; image the whole spine."],
 refs:[OSBORN]
});

C.push({id:"cpa", title:"Cerebellopontine angle", short:"CPA",
 sub:"Schwannoma, meningioma, epidermoid, arachnoid cyst.",
 clue:"Into the internal auditory canal = schwannoma; broad dural base and tail = meningioma; DWI bright = epidermoid; CSF on every sequence = arachnoid cyst.",
 cols:["Vestibular schwannoma","Meningioma","Epidermoid","Arachnoid cyst"],
 rows:[
  ["Shape","“Ice cream cone”: canal + CPA","Broad-based, hemispheric","Insinuates around vessels and nerves","Smooth, displaces"],
  ["IAC","Widened, filled","Rarely enters; may hyperostose","No","No"],
  ["CT","Iso; canal widened","Calcified, hyperostosis","CSF-like","CSF"],
  ["T1+C","Enhances, may have cysts","Homogeneous, dural tail","No (thin rim at most)","No"],
  ["DWI","No","Sometimes","Bright","Dark (CSF)"],
  ["FLAIR","—","—","Incompletely suppressed (“dirty”)","Suppressed"],
  ["Symptoms","Hearing loss, tinnitus, imbalance","Larger before symptoms; facial numbness","Trigeminal neuralgia, hemifacial spasm","Often incidental"]],
 flow:[
  {q:"Bright on DWI?", yes:"Epidermoid"},
  {q:"Follows CSF on every sequence, no enhancement?", yes:"Arachnoid cyst"},
  {q:"Enters and widens the internal auditory canal?", yes:"Vestibular schwannoma"},
  {end:"Broad dural base, dural tail, calcification: meningioma"}],
 pearls:["Bilateral vestibular schwannomas = NF2-related schwannomatosis.","Facial nerve weakness is late in vestibular schwannoma.","Epidermoid is the DWI-bright CPA lesion."],
 refs:[OSBORN]
});

C.push({id:"sellar", title:"Sellar and suprasellar masses", short:"Sellar",
 sub:"Pituitary adenoma, craniopharyngioma, Rathke cleft cyst, meningioma, germinoma, hypothalamic/optic glioma, and the aneurysm you must not miss.",
 clue:"Separate pituitary gland from the mass: a mass you can't separate from the gland is an adenoma; a normal gland under a suprasellar mass points elsewhere. Calcified and cystic in a child = craniopharyngioma. DI early = not an adenoma.",
 cols:["Macroadenoma","Adamantinomatous craniopharyngioma","Rathke cleft cyst","Meningioma","Germinoma","Optic/hypothalamic glioma","Aneurysm"],
 rows:[
  ["Age","Adult","Child (and 2nd peak adult: papillary type)","Adult","Adult woman","Child, young adult","Child (NF1)","Adult"],
  ["Shape","“Snowman” through the diaphragma","Lobulated cystic-solid","Small, midline, non-enhancing cyst","Planum, tuberculum, diaphragma","Stalk thickening, suprasellar ± pineal","Chiasm/optic nerve expansion","Round, flow void"],
  ["CT","Iso","Calcified (most)","No calcium","Calcified, hyperostosis","Hyperdense","—","Rim calcium"],
  ["T1","Iso; bright if hemorrhage","Cyst T1-bright (protein)","Variable; intracystic nodule","Iso","Iso","Iso","Flow void, laminated thrombus"],
  ["T1+C","Enhances less than normal gland","Solid part and rim","Thin rim only","Homogeneous, dural tail","Homogeneous","Variable","Lumen enhances"],
  ["Gland","Can't separate","Separate, below","Between lobes","Separate","May be infiltrated","Separate","Separate"],
  ["Clinical","Endocrine, bitemporal","Growth failure, visual loss, DI","Headache, incidental","Visual loss","DI early, hypopituitarism, visual","Visual loss, NF1","Visual, headache, SAH"]],
 flow:[
  {q:"Flow void or pulsation artifact?", yes:"Aneurysm: angiography, no biopsy"},
  {q:"Can't separate from the gland, sella enlarged?", yes:"Pituitary adenoma"},
  {q:"Calcified cystic-solid mass in a child?", yes:"Adamantinomatous craniopharyngioma"},
  {q:"Thick stalk with early DI in a young patient?", yes:"Germinoma (check β-hCG/AFP), or histiocytosis/hypophysitis"},
  {q:"Small non-enhancing midline cyst, no calcium?", yes:"Rathke cleft cyst"},
  {end:"Dural tail on planum or tuberculum: meningioma"}],
 pearls:["DI at presentation argues against pituitary adenoma.","Craniopharyngioma: cystic, calcified, “machinery oil” fluid.","Papillary craniopharyngioma (adults) is BRAF V600E-mutant.","Always exclude an aneurysm before sellar surgery."],
 refs:[OSBORN]
});

C.push({id:"pineal", title:"Pineal region", short:"Pineal",
 sub:"Germinoma, pineal parenchymal tumours, teratoma, pineal cyst.",
 clue:"Germinoma engulfs the pineal calcification; pineal parenchymal tumours scatter (“explode”) it. Tumour markers in serum and CSF often decide germ cell tumours before biopsy.",
 cols:["Germinoma","Pineocytoma / pineoblastoma","Teratoma","Pineal cyst"],
 rows:[
  ["Patient","Young male","Adults (pineocytoma); children (pineoblastoma)","Young male","Any; incidental"],
  ["CT","Hyperdense; engulfs calcium","Peripheral (“exploded”) calcium","Fat, calcium","Cyst; thin rim calcium"],
  ["T1+C","Homogeneous","Variable; pineoblastoma large, heterogeneous","Heterogeneous","Thin smooth rim"],
  ["DWI","Restricted","Pineoblastoma restricts","Variable","No"],
  ["Markers","Mild β-hCG possible; AFP normal","None","AFP if immature or mixed","None"],
  ["Spread","CSF; synchronous suprasellar lesion","Pineoblastoma: CSF","—","—"]],
 flow:[
  {q:"Thin-walled cyst, smooth rim, no nodule, stable?", yes:"Pineal cyst: no follow-up needed if typical"},
  {q:"Fat inside?", yes:"Teratoma"},
  {q:"Raised AFP or very raised β-hCG?", yes:"Non-germinomatous germ cell tumour"},
  {q:"Young male, hyperdense, restricted, suprasellar lesion too?", yes:"Germinoma"},
  {end:"Otherwise pineal parenchymal tumour: tissue"}],
 pearls:["Parinaud syndrome + hydrocephalus = pineal region mass.","Bifocal (pineal + suprasellar) = germinoma.","Germinoma is very radiosensitive."],
 refs:[OSBORN]
});

C.push({id:"ventricle", title:"Intraventricular masses", short:"Intraventricular",
 sub:"Central neurocytoma, choroid plexus tumours, ependymoma, subependymoma, meningioma, SEGA, colloid cyst: by age and ventricle.",
 clue:"Age plus which ventricle and where in it: lateral ventricle trigone in a child = choroid plexus papilloma; septum pellucidum in a young adult = central neurocytoma; foramen of Monro = colloid cyst or SEGA; trigone in a middle-aged woman = meningioma; 4th ventricle in an older man = subependymoma.",
 cols:["Location","Age","Imaging","Clue"],
 rows:[
  ["Colloid cyst","Foramen of Monro (anterior 3rd ventricle)","Adult","T1 bright, T2 variable, no enhancement","Positional headache, sudden death"],
  ["SEGA","Foramen of Monro","Child, TSC","Enhancing, growing, calcified tubers","Tuberous sclerosis"],
  ["Central neurocytoma","Lateral ventricle, attached to septum","Young adult","“Bubbly”, calcified, moderate enhancement","Septum"],
  ["Choroid plexus papilloma","Lateral (trigone) child; 4th adult","Infant/child","Lobulated, cauliflower, intense enhancement, hydrocephalus (CSF overproduction)","Trigone in a child"],
  ["Meningioma","Trigone of lateral ventricle","Middle-aged woman","Homogeneous, calcified","Trigone, adult"],
  ["Ependymoma","4th ventricle (child); supratentorial often parenchymal","Child","Heterogeneous, calcified","Squeezes through foramina"],
  ["Subependymoma","4th ventricle or lateral","Older man","Non-enhancing or faint, no edema","Incidental"]],
 flow:[
  {q:"Anterior 3rd ventricle at the foramen of Monro, T1-bright, non-enhancing?", yes:"Colloid cyst"},
  {q:"Foramen of Monro in tuberous sclerosis, growing?", yes:"SEGA"},
  {q:"Attached to the septum pellucidum in a young adult, bubbly?", yes:"Central neurocytoma"},
  {q:"Trigone of a child, cauliflower, intense enhancement?", yes:"Choroid plexus papilloma (carcinoma if invading)"},
  {q:"Trigone in an adult, homogeneous?", yes:"Meningioma"},
  {end:"4th ventricle: ependymoma (child) or subependymoma (older adult)"}],
 pearls:["Colloid cyst can cause sudden death from acute hydrocephalus.","SEGA growth is treated with mTOR inhibitors (everolimus) or surgery.","Choroid plexus papilloma can cause hydrocephalus by overproducing CSF."],
 refs:[OSBORN]
});

C.push({id:"callosum", title:"Lesions crossing the corpus callosum", short:"Corpus callosum",
 sub:"Glioblastoma and lymphoma above all; also demyelination, and rarely metastasis.",
 clue:"Butterfly with necrosis and high rCBV = GBM; homogeneous, restricting, low rCBV = lymphoma; open ring, little mass effect = demyelination.",
 cols:["Glioblastoma","Lymphoma","Tumefactive demyelination","Others"],
 rows:[
  ["Enhancement","Thick irregular, necrotic","Homogeneous","Open ring","Metastasis rarely crosses; Marchiafava–Bignami, CLOCC (cytotoxic lesions) are non-enhancing"],
  ["DWI","Necrosis not restricted","Restricted","Leading edge","CLOCC (splenium) restricts transiently"],
  ["rCBV","High","Low-moderate","Low","—"]],
 flow:[
  {q:"Necrotic, thick rim, high rCBV?", yes:"Glioblastoma"},
  {q:"Homogeneous, restricting, low rCBV?", yes:"Lymphoma"},
  {q:"Open ring, young patient, other lesions?", yes:"Demyelination"},
  {end:"Small non-enhancing restricting splenial lesion: cytotoxic lesion of the corpus callosum (drugs, infection, seizures)"}],
 pearls:["Butterfly = GBM or lymphoma.","The splenium's transient restricting lesion (CLOCC) is not a tumour."],
 refs:[OSBORN]
});

C.push({id:"cortical", title:"Cortical, epilepsy-associated tumours", short:"Cortical tumours",
 sub:"DNET, ganglioglioma, PXA, oligodendroglioma.",
 clue:"Bubbly, non-enhancing, wedge-shaped cortical lesion = DNET; cyst with nodule and calcium in the temporal lobe = ganglioglioma; superficial cyst + nodule touching the meninges = PXA; calcified frontal infiltrating = oligodendroglioma.",
 cols:["DNET","Ganglioglioma","PXA","Oligodendroglioma"],
 rows:[
  ["Age","Child, young adult","Child, young adult","Child, young adult","Adult (40s)"],
  ["Site","Temporal cortex, wedge-shaped","Temporal lobe","Superficial temporal; touches meninges","Frontal, cortical-subcortical"],
  ["Morphology","“Bubbly”, multicystic, no mass effect; FLAIR rim","Cyst + nodule; calcified","Cyst + enhancing nodule; dural tail possible","Infiltrating, calcified"],
  ["Enhancement","Usually none","Nodule enhances","Nodule enhances","Variable; may enhance"],
  ["Molecular","FGFR1 alterations","BRAF V600E often","BRAF V600E + CDKN2A/B deletion","IDH + 1p/19q + TERT"],
  ["Grade","1","1","2 or 3","2 or 3"]],
 flow:[
  {q:"Wedge-shaped, bubbly, no mass effect or enhancement?", yes:"DNET"},
  {q:"Superficial, touching the meninges, cyst + enhancing nodule?", yes:"PXA"},
  {q:"Temporal cyst + nodule with calcium in a young patient?", yes:"Ganglioglioma"},
  {end:"Calcified infiltrating frontal mass in an adult: oligodendroglioma"}],
 pearls:["Long-term epilepsy-associated tumours (LEATs): DNET and ganglioglioma lead.","Seizure freedom after resection is the main goal.","BRAF V600E in PXA and ganglioglioma is a drug target."],
 refs:[OSBORN]
});

C.push({id:"spine", title:"Spinal cord tumours", short:"Spine",
 sub:"Intramedullary (ependymoma, astrocytoma, hemangioblastoma) versus intradural extramedullary (schwannoma, meningioma, drop metastases) versus extradural.",
 clue:"First the compartment: cord expanded = intramedullary; cord displaced with a CSF meniscus = intradural extramedullary; dura pushed with epidural fat and bone involved = extradural. Then: central, well-defined, hemorrhagic cap = ependymoma; eccentric, ill-defined = astrocytoma; nodule with huge cyst/syrinx and flow voids = hemangioblastoma.",
 cols:["Ependymoma","Astrocytoma","Hemangioblastoma","Schwannoma","Meningioma","Metastasis (extradural)"],
 rows:[
  ["Compartment","Intramedullary","Intramedullary","Intramedullary (pial)","Intradural extramedullary","Intradural extramedullary","Extradural (vertebral body)"],
  ["Patient","Adult (commonest IM adult); NF2","Child (commonest IM child)","Adult; VHL","Adult; NF2","Middle-aged woman, thoracic","Known cancer"],
  ["Shape","Central, symmetric, well-defined","Eccentric, infiltrative","Small enhancing nodule, big syrinx/edema","“Dumbbell” through foramen","Broad dural base, calcified","Vertebral body + epidural"],
  ["Enhancement","Homogeneous, well defined","Patchy","Avid nodule","Avid, cystic","Homogeneous, dural tail","Variable"],
  ["Key sign","Hemosiderin cap (“cap sign”), syrinx","Long segment","Flow voids","Widened foramen","Calcium, thoracic","Bone destruction, cord compression"]],
 flow:[
  {q:"Is the cord expanded?", yes:"Intramedullary: ependymoma (central, cap sign), astrocytoma (eccentric, child), hemangioblastoma (nodule + flow voids)", no:"no: cord displaced"},
  {q:"CSF meniscus around an intradural mass?", yes:"Intradural extramedullary: schwannoma (dumbbell), meningioma (thoracic, woman), drop metastasis (leptomeningeal nodules)"},
  {end:"Vertebral body and epidural: metastasis (urgent if cord compressed), lymphoma, abscess"}],
 pearls:["Hemosiderin cap = ependymoma.","Myxopapillary ependymoma: filum terminale/conus.","Malignant cord compression is an emergency (Level 5)."],
 refs:[OSBORN]
});

window.NONCCMP = C;
})();
