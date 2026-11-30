/* Neuro-Oncology Study Guide, Level 4: Management. Six lessons and two cases; the quiz is in nonc-q4.js.
   No dose here is meant for prescribing: doses are given as reported in the cited trials and must be checked
   against current protocols. Teaching summaries are in our own words. */
(function () {
"use strict";
const NCCN = "National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Central Nervous System Cancers (current version).";
const EANO_G = "Weller M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021;18:170–186.";
const EANO_M = "Le Rhun E, et al. EANO–ESMO Clinical Practice Guidelines for brain metastasis. Ann Oncol 2021;32:1332–1347.";
const STUPP = "Stupp R, et al. Radiotherapy plus concomitant and adjuvant temozolomide for glioblastoma. N Engl J Med 2005;352:987–996.";
const RANO2 = "Wen PY, et al. RANO 2.0: update to the Response Assessment in Neuro-Oncology criteria for high- and low-grade gliomas in adults. J Clin Oncol 2023;41:5187–5199.";
const L = [];

L.push({id:"4-1", title:"Neurosurgery: extent of resection and mapping", mins:25,
goals:["Explain why extent of resection matters in glioma","Know the tools that make resection safer (mapping, awake surgery, fluorescence, intraoperative MRI)","Know when surgery is offered for metastases"],
blocks:[
 {p:"The principle is <b>maximal safe resection</b>: remove as much tumour as possible without causing a new deficit, because a new deficit shortens survival and ruins quality of life, while more complete resection lengthens survival in glioma."},
 {tbl:{head:["Evidence", "Finding"], rows:[
  ["Retrospective series in glioblastoma", "Survival improves with the extent of resection of the enhancing tumour; thresholds quoted range from about 78% to 98% (Lacroix 2001: 98% or more; Sanai 2011: 78% or more)"],
  ["5-ALA fluorescence trial", "Fluorescence-guided surgery doubled complete resection of enhancing tumour and improved 6-month progression-free survival (Stummer 2006) (complete resection 65% vs 36%; 6-month PFS 41% vs 21%)"],
  ["RANO resect classification (2023)", "Class 1 supramaximal (complete enhancing resection plus ≤ 5 cm³ residual non-enhancing tumour), class 2 maximal, class 3 submaximal, class 4 biopsy; each class predicts survival"],
  ["Lower-grade gliomas", "Greater resection of the FLAIR abnormality is associated with longer survival and better seizure control"]]}},
 {h:"Making it safe"},
 {ul:["<b>Awake craniotomy</b> with direct cortical and subcortical stimulation to map language and motor function; resection stops at functional sites","<b>Asleep motor mapping</b> and motor evoked potentials for tumours near the corticospinal tract","<b>Functional MRI and tractography</b> for planning (not a substitute for stimulation)","<b>5-ALA</b> (aminolevulinic acid) makes high-grade glioma fluoresce","<b>Intraoperative MRI or ultrasound</b> to find residual tumour","<b>Laser interstitial thermal therapy (LITT)</b> for deep or recurrent tumours and radiation necrosis"]},
 {h:"Metastases"},
 {ul:["Surgery for a large (often > 3 cm), symptomatic or posterior fossa metastasis with mass effect or hydrocephalus, or when the diagnosis is unknown","Surgery + whole-brain RT beat WBRT alone for single metastases (Patchell 1990)","After resection, stereotactic RT to the cavity lowers local recurrence"]},
 {pearl:"Postoperative MRI within 48–72 hours (before enhancement from surgery confuses it) measures residual tumour."},
 {trap:"Resection is not the goal in lymphoma or germinoma: they are treated with drugs and radiation after biopsy."}
],
check:[
 {q:"Why is awake craniotomy used for a left frontal opercular glioma?", o:["To map language and stop before damaging it","To shorten the operation","Because anaesthesia is contraindicated in tumours","To allow 5-ALA to work"], why:"Direct stimulation in an awake patient shows language sites.", x:["Not shorter.","No such contraindication.","5-ALA works asleep."]},
 {q:"Which tumour is NOT usually treated with maximal resection?", o:["Primary CNS lymphoma","Glioblastoma","Meningioma","Pilocytic astrocytoma"], why:"Biopsy then chemotherapy.", x:["Resection helps.","Resection is curative often.","Resection is often curative."]},
 {q:"5-ALA in glioma surgery does what?", o:["Makes high-grade tumour fluoresce to guide resection","Shrinks edema","Prevents seizures","Measures MGMT"], why:"Fluorescence guidance.", x:["No.","No.","No."]}
],
refs:[EANO_G, "Stummer W, et al. Fluorescence-guided surgery with 5-aminolevulinic acid for resection of malignant glioma. Lancet Oncol 2006;7:392–401.", "Patchell RA, et al. A randomized trial of surgery in the treatment of single metastases to the brain. N Engl J Med 1990;322:494–500.", "Karschnia P, Young JS, Dono A, et al. Prognostic validation of a new classification system for extent of resection in glioblastoma: a report of the RANO resect group. Neuro-Oncology 2023;25:940–954.", "Lacroix M, Abi-Said D, Fourney DR, et al. A multivariate analysis of 416 patients with glioblastoma multiforme. J Neurosurg 2001;95:190–198.", "Sanai N, Polley MY, McDermott MW, et al. An extent of resection threshold for newly diagnosed glioblastomas. J Neurosurg 2011;115:3–8."]});

L.push({id:"4-2", title:"Radiotherapy: fractionated, radiosurgery and whole-brain", mins:30,
goals:["Know the standard radiotherapy regimens by tumour","Choose SRS or whole-brain RT for metastases","Explain hippocampal avoidance and memantine"],
blocks:[
 {tbl:{wide:true, head:["Setting", "Usual approach", "Note"], rows:[
  ["Glioblastoma, fit", "60 Gy in 30 fractions with temozolomide", "Stupp"],
  ["Glioblastoma, older or frail", "40 Gy in 15 fractions ± temozolomide; 25 Gy in 5 fractions in some (Roa 2015)", "Perry 2017: adding TMZ to 40 Gy/15 improved survival in age ≥ 65 (median 9.3 vs 7.6 months)"],
  ["Lower-grade glioma", "About 50.4–54 Gy, followed by chemotherapy", "RTOG 9802: RT + PCV improved survival in high-risk grade 2"],
  ["Medulloblastoma", "Craniospinal irradiation with a posterior fossa/tumour boost", "Dose by risk group; avoided in infants"],
  ["Germinoma", "Reduced-dose RT with chemotherapy", "Very radiosensitive"],
  ["Meningioma", "SRS or fractionated RT for residual, recurrent, grade 2–3", "—"],
  ["Brain metastases, limited number", "Stereotactic radiosurgery (SRS)", "Less cognitive toxicity than WBRT (Chang 2009; Brown 2016)"],
  ["Brain metastases, many or leptomeningeal", "Whole-brain RT with hippocampal avoidance + memantine", "NRG CC001: less cognitive decline"],
  ["Resected metastasis", "SRS to the cavity", "Mahajan 2017; Brown 2017 (N107C)"]]}},
 {h:"Why the hippocampus matters"},
 {p:"Neural stem cells in the hippocampal dentate gyrus are sensitive to radiation, and their loss is linked to memory decline after whole-brain RT. Sparing the hippocampus and giving <b>memantine</b> (an NMDA antagonist) during and after WBRT reduce cognitive decline."},
 {pearl:"SRS can treat more than 4 metastases: a prospective study (JLGK0901) showed similar survival for 5–10 versus 2–4 lesions. Total volume matters more than count."},
 {trap:"Radiation necrosis after SRS can look like progression months later; perfusion and time course help (comparison page)."},
 {links:{t:"Related", to:["cmp:treat"]}}
],
check:[
 {q:"A 70-year-old with glioblastoma and good performance status. Which trial supports short-course RT with temozolomide?", o:["Perry et al. 2017","EF-14","RTOG 9802","INDIGO"], why:"Elderly GBM trial.", x:["TTFields.","Low-grade glioma PCV.","Vorasidenib."]},
 {q:"Why add memantine to whole-brain RT?", o:["To reduce cognitive decline","To prevent seizures","To reduce edema","To increase tumour kill"], why:"NMDA antagonism protects cognition.", x:["No.","No.","No."]},
 {q:"Three asymptomatic 1 cm metastases from lung cancer. Preferred radiation?", o:["Stereotactic radiosurgery","Whole-brain RT alone","Craniospinal RT","No radiation ever"], why:"SRS preserves cognition.", x:["More cognitive toxicity.","For CSF-spreading tumours.","Treatment is indicated unless systemic therapy alone is planned."]}
],
refs:[STUPP, "Roa W, Kepka L, Kumar N, et al. International Atomic Energy Agency randomized phase III study of radiation therapy in elderly and/or frail patients with newly diagnosed glioblastoma multiforme. J Clin Oncol 2015;33:4145–4150.", "Perry JR, et al. Short-course radiation plus temozolomide in elderly patients with glioblastoma. N Engl J Med 2017;376:1027–1037.", "Brown PD, et al. Hippocampal avoidance during WBRT plus memantine (NRG CC001). J Clin Oncol 2020;38:1019–1029.", "Brown PD, et al. Effect of radiosurgery alone vs radiosurgery with WBRT on cognitive function. JAMA 2016;316:401–409.", "Yamamoto M, et al. Stereotactic radiosurgery for patients with multiple brain metastases (JLGK0901). Lancet Oncol 2014;15:387–395.", EANO_M]});

L.push({id:"4-3", title:"Systemic therapy", mins:35,
goals:["Know the regimen for each common tumour and its landmark trial","Know the key toxicities and interactions of each drug"],
blocks:[
 {tbl:{wide:true, head:["Drug or regimen", "Used for", "Evidence", "Watch for"], rows:[
  ["Temozolomide (oral alkylator)", "GBM (with RT, then adjuvant), IDH-mutant gliomas", "Stupp 2005: median OS 14.6 vs 12.1 months; benefit mostly with MGMT methylation", "Thrombocytopenia, lymphopenia (PJP), nausea, constipation"],
  ["Stupp regimen", "Glioblastoma", "Concurrent TMZ daily during RT, then adjuvant TMZ days 1–5 every 28 days for 6 cycles (75 mg/m² daily with RT; then 150–200 mg/m² on days 1–5 of each 28-day cycle)", "PJP prophylaxis during concurrent phase"],
  ["PCV (procarbazine, lomustine, vincristine)", "Oligodendroglioma; grade 2–3 gliomas", "RTOG 9402, EORTC 26951, RTOG 9802", "Myelosuppression; procarbazine: MAOI-like (tyramine, serotonergic drugs); vincristine neuropathy"],
  ["Lomustine (CCNU)", "Recurrent GBM", "Control arm of EORTC 26101", "Delayed myelosuppression; pulmonary toxicity"],
  ["Bevacizumab (anti-VEGF)", "Recurrent GBM; radiation necrosis; NF2 schwannomas", "Longer PFS, no OS gain (AVAglio, RTOG 0825, EORTC 26101)", "Hypertension, proteinuria, bleeding, poor wound healing, thrombosis; pseudoresponse"],
  ["Tumour treating fields", "Newly diagnosed GBM (with adjuvant TMZ)", "EF-14: median OS 20.9 vs 16.0 months", "Scalp irritation; daily wear burden"],
  ["Vorasidenib (IDH1/2 inhibitor)", "Grade 2 IDH-mutant glioma after surgery, residual or recurrent", "INDIGO: longer PFS and time to next intervention (median PFS 27.7 vs 11.1 months)", "Raised liver enzymes"],
  ["High-dose methotrexate", "PCNSL induction (with rituximab ± others)", "Backbone of PCNSL treatment; ≥ 3 g/m²", "Renal failure: hydration, urine alkalinization, leucovorin rescue, glucarpidase; avoid PPIs, NSAIDs, TMP-SMX, penicillins; leukoencephalopathy"],
  ["Dabrafenib + trametinib", "BRAF V600E gliomas (pediatric LGG first-line; adult BRAF V600E tumours)", "Bouffet 2023 (pediatric LGG)", "Fever, rash, cardiac and eye toxicity"],
  ["MEK inhibitors (selumetinib, trametinib)", "NF1 plexiform neurofibroma, pediatric LGG", "SPRINT (selumetinib)", "Rash, CK rise, LV dysfunction"],
  ["Everolimus", "SEGA (TSC)", "EXIST-1", "Mouth ulcers, infection"],
  ["Belzutifan", "VHL-associated hemangioblastoma and renal tumours", "LITESPARK-004", "Anemia, hypoxia"],
  ["Dordaviprone (ONC201)", "H3 K27M-mutant diffuse midline glioma", "FDA accelerated approval, August 2025: progressive H3 K27M-mutant DMG, age ≥ 1 (response rate 22%)", "—"],
  ["CNS-penetrant targeted drugs", "Metastases: osimertinib (EGFR), alectinib/lorlatinib (ALK), tucatinib (HER2), ipilimumab + nivolumab (melanoma)", "High intracranial response rates", "Drug-specific"]]}},
 {pearl:"Enzyme-inducing antiseizure drugs lower levels of many chemotherapies and dexamethasone: use levetiracetam or lacosamide."},
 {trap:"Bevacizumab lowers enhancement by tightening vessels (pseudoresponse); look at FLAIR for non-enhancing progression."}
],
check:[
 {q:"Which test predicts benefit from temozolomide?", o:["MGMT promoter methylation","IDH mutation","1p/19q","EGFR"], why:"MGMT.", x:["Prognostic; not specific to TMZ.","Predicts PCV benefit.","Diagnostic."]},
 {q:"Which drug requires leucovorin rescue and avoidance of proton pump inhibitors?", o:["High-dose methotrexate","Temozolomide","Bevacizumab","Lomustine"], why:"PPIs delay methotrexate clearance.", x:["No.","No.","No."]},
 {q:"Which drug's approval rests on progression-free survival in grade 2 IDH-mutant glioma after surgery?", o:["Vorasidenib","Bevacizumab","Dabrafenib","Everolimus"], why:"INDIGO.", x:["Recurrent GBM.","BRAF V600E.","SEGA."]}
],
refs:[STUPP, "Stupp R, et al. EF-14. JAMA 2017;318:2306–2316.", "Mellinghoff IK, et al. INDIGO. N Engl J Med 2023;389:589–601.", "Bouffet E, Hansford JR, Garrè ML, et al. Dabrafenib plus trametinib in pediatric glioma with BRAF V600 mutations. N Engl J Med 2023;389:1108–1120.", "Gross AM, Wolters PL, Dombi E, et al. Selumetinib in children with inoperable plexiform neurofibromas (SPRINT). N Engl J Med 2020;382:1430–1442.", "Jonasch E, Donskov F, Iliopoulos O, et al. Belzutifan for renal cell carcinoma in von Hippel–Lindau disease (LITESPARK-004). N Engl J Med 2021;385:2036–2046.", "Buckner JC, et al. Radiation plus PCV in low-grade glioma (RTOG 9802). N Engl J Med 2016;374:1344–1355.", "Wick W, et al. Lomustine and bevacizumab in progressive glioblastoma (EORTC 26101). N Engl J Med 2017;377:1954–1963.", NCCN]});

L.push({id:"4-4", title:"Supportive care: steroids, seizures, clots and infection", mins:30,
goals:["Prescribe and taper dexamethasone safely","Choose antiseizure drugs and know the prophylaxis evidence","Treat and prevent VTE","Know when to give PJP prophylaxis"],
blocks:[
 {h:"Corticosteroids"},
 {ul:["<b>Indication</b>: symptomatic vasogenic edema; not for asymptomatic edema; not before biopsy if lymphoma is possible","<b>Drug</b>: dexamethasone (no mineralocorticoid effect, long-acting); common range 4–16 mg/day, higher in emergencies (per protocol)","<b>Use the lowest dose for the shortest time</b>; taper as soon as the cause is treated","<b>Side effects</b>: hyperglycemia, proximal myopathy (hip flexors), insomnia, mood change and psychosis, infection (PJP, thrush), GI bleeding (worse with NSAIDs), osteoporosis, weight gain, Cushingoid features, adrenal suppression","<b>Taper</b> slowly after weeks of use; watch for steroid withdrawal and adrenal insufficiency"]},
 {h:"Antiseizure medication"},
 {tbl:{head:["Question", "Answer"], rows:[
  ["Patient has had a seizure", "Treat: levetiracetam first-line; lacosamide or valproate alternatives"],
  ["Never had a seizure", "No routine prophylaxis (SNO–EANO 2021)"],
  ["Around surgery, seizure-naive", "Evidence insufficient; if used, stop after the first 1–2 postoperative weeks (SNO–EANO 2021)"],
  ["Avoid", "Enzyme inducers (phenytoin, carbamazepine, phenobarbital) — lower chemotherapy and dexamethasone levels"],
  ["Valproate", "Inhibits enzymes; adds to TMZ thrombocytopenia"],
  ["Levetiracetam", "Irritability, mood change; adjust for renal function"]]}},
 {h:"Venous thromboembolism"},
 {ul:["Glioma patients have among the highest VTE risk of any cancer","Perioperative mechanical prophylaxis, then pharmacological prophylaxis when neurosurgery agrees","Treatment of VTE: LMWH or a DOAC; brain tumour alone is not a contraindication; DOACs had lower intracranial hemorrhage than LMWH in some retrospective glioma series (Carney 2019)","Platelet count matters (temozolomide)"]},
 {h:"PJP and other infections"},
 {ul:["TMP-SMX (or alternatives) during concurrent TMZ-RT (lymphopenia) (required in the Stupp protocol)","With prolonged steroids (for example prednisone equivalent ≥ 20 mg/day for ≥ 4 weeks)","Stop TMP-SMX around high-dose methotrexate (interaction)"]},
 {pearl:"Proximal leg weakness in a patient on dexamethasone is steroid myopathy until proven otherwise; check hip flexor strength at every visit."},
 {trap:"Steroids hide PJP symptoms; dyspnea and hypoxia during a taper deserve a chest CT."}
],
check:[
 {q:"Which ASM is preferred in a glioma patient starting temozolomide?", o:["Levetiracetam","Phenytoin","Carbamazepine","Phenobarbital"], why:"No enzyme induction.", x:["Enzyme inducer.","Enzyme inducer.","Enzyme inducer."]},
 {q:"A patient on dexamethasone for 8 weeks can't climb stairs; arm strength is normal. Most likely?", o:["Steroid myopathy","Tumour progression","Myasthenia gravis","Guillain–Barré syndrome"], why:"Proximal leg weakness on steroids.", x:["Would be focal and lateralized.","Fatigable, ocular.","Areflexic, ascending."]},
 {q:"A glioblastoma patient develops a pulmonary embolism. Treatment?", o:["Therapeutic anticoagulation (LMWH or DOAC)","No anticoagulation because of the tumour","IVC filter for all","Aspirin"], why:"Brain tumour alone is not a contraindication.", x:["Untreated PE is dangerous.","Only if anticoagulation is contraindicated.","Inadequate."]}
],
refs:["Carney BJ, Uhlmann EJ, Puligandla M, et al. Intracranial hemorrhage with direct oral anticoagulants in patients with brain tumors. J Thromb Haemost 2019;17:72–76.", "Walbert T, et al. SNO and EANO guideline: anticonvulsant prophylaxis. Neuro-Oncology 2021;23:1835–1844.", "Roth P, et al. Neurological and vascular complications of primary and secondary brain tumours: EANO–ESMO guidelines. Ann Oncol 2021;32:171–182.", NCCN]});

L.push({id:"4-5", title:"Response assessment: RANO, RANO 2.0 and treatment effects", mins:30,
goals:["Apply RANO categories","Know what changed in RANO 2.0","Handle pseudoprogression, pseudoresponse and radiation necrosis"],
blocks:[
 {tbl:{wide:true, head:["Category", "Imaging", "Clinical / steroids"], rows:[
  ["Complete response", "No enhancing disease, sustained ≥ 4 weeks", "Off steroids (physiological only), stable or better"],
  ["Partial response", "≥ 50% decrease in the sum of products of perpendicular diameters, sustained ≥ 4 weeks", "Stable or lower steroids"],
  ["Stable disease", "Neither response nor progression", "Stable"],
  ["Progression", "≥ 25% increase, or new lesion, or clear clinical decline", "Not explained by other causes"]],
  cap:"RANO categories for high-grade glioma (simplified)"}},
 {h:"What RANO 2.0 changed (2023)"},
 {ul:["One framework for high- and low-grade gliomas","Baseline for newly diagnosed high-grade glioma is the post-radiotherapy scan, not the postoperative one","Within 12 weeks after radiotherapy, apparent progression needs a confirmation scan (or tissue) because of pseudoprogression","Non-enhancing disease is assessed mainly for IDH-mutant/low-grade tumours; FLAIR increase alone no longer defines progression in enhancing GBM","Volumetric measurement allowed"]},
 {h:"Treatment effects"},
 {tbl:{head:["Effect", "When", "What helps"], rows:[
  ["Pseudoprogression", "Within about 3 months of chemoradiation; commoner with MGMT methylation", "Continue treatment; confirmation scan; perfusion"],
  ["Pseudoresponse", "After bevacizumab", "Look at FLAIR and clinical status"],
  ["Radiation necrosis", "Months to years after RT or SRS", "Perfusion, amino-acid PET, tissue; treat with steroids, bevacizumab, LITT or surgery"]]}},
 {links:{t:"Comparison", to:["cmp:treat"]}},
 {pearl:"iRANO (immunotherapy) and RANO-BM (metastases) adapt the rules for their settings."}
],
check:[
 {q:"New enhancement 6 weeks after finishing chemoradiation for MGMT-methylated GBM, in the field. Best step?", o:["Continue temozolomide and repeat MRI to confirm","Stop temozolomide and start bevacizumab","Declare progression and enrol in a trial","Whole-brain RT"], why:"Probable pseudoprogression; RANO requires confirmation.", x:["Premature.","Premature.","Not indicated."]},
 {q:"In RANO 2.0, the baseline scan for newly diagnosed GBM is:", o:["The post-radiotherapy MRI","The preoperative MRI","The immediate postoperative MRI","The first MRI after 6 cycles"], why:"Avoids counting treatment effects.", x:["Not baseline.","Changed in 2.0.","Too late."]},
 {q:"After bevacizumab, enhancement falls but FLAIR signal and symptoms worsen. Interpretation?", o:["Non-enhancing progression (pseudoresponse)","Complete response","Radiation necrosis","Steroid effect"], why:"Bevacizumab hides enhancement.", x:["Clinical decline argues against.","Different setting.","Not this."]}
],
refs:[RANO2, "Wen PY, et al. Updated response assessment criteria for high-grade gliomas (RANO). J Clin Oncol 2010;28:1963–1972."]});

L.push({id:"4-6", title:"Tumour board: putting it together", mins:20,
goals:["Build a plan from the integrated diagnosis, age, performance status and molecular markers"],
blocks:[
 {tbl:{wide:true, head:["Patient", "Plan", "Why"], rows:[
  ["55, KPS 90, GBM, MGMT methylated, gross total resection", "60 Gy RT + TMZ, then adjuvant TMZ ± TTFields", "Stupp; EF-14"],
  ["78, KPS 60, GBM, MGMT methylated", "TMZ alone, or short-course RT ± TMZ; consider supportive care", "Nordic, NOA-08, Perry"],
  ["78, KPS 60, GBM, MGMT unmethylated", "Short-course RT alone, or best supportive care", "TMZ benefit small without methylation"],
  ["35, oligodendroglioma grade 2, small residual, few symptoms", "Watch, or vorasidenib; RT + PCV if higher risk or progressing", "INDIGO; RTOG 9802"],
  ["45, astrocytoma IDH-mutant grade 3", "RT then adjuvant temozolomide", "CATNON"],
  ["68, PCNSL, fit", "HD-MTX–based induction, then consolidation (ASCT or RT)", "EANO PCNSL"],
  ["60, 3 NSCLC metastases, EGFR-mutant, asymptomatic", "Osimertinib, with close MRI; SRS if needed", "CNS response to osimertinib"],
  ["50, 1 large symptomatic metastasis", "Resection + cavity SRS", "Patchell; Mahajan"]]}},
 {key:"At every tumour board: integrated diagnosis, age, KPS, extent of resection, MGMT/IDH/1p19q, symptoms and steroid dose, patient goals."}
],
check:[
 {q:"An 80-year-old with GBM, KPS 70, MGMT methylated, who wants the least treatment burden. Reasonable plan?", o:["Temozolomide alone or short-course RT with TMZ","Six weeks of 60 Gy RT with TMZ and TTFields","Bevacizumab first-line","No treatment possible"], why:"Methylated elderly patients benefit from TMZ.", x:["Heavy burden; not mandated.","No first-line OS benefit.","Options exist."]}
],
refs:[EANO_G, "Malmström A, et al. TMZ vs standard RT vs hypofractionated RT in elderly GBM (Nordic). Lancet Oncol 2012;13:916–926.", "Wick W, et al. TMZ vs RT in elderly malignant astrocytoma (NOA-08). Lancet Oncol 2012;13:707–715."]});

const CASES = [
{id:"l4-elderly", title:"Glioblastoma at 76",
 stem:"A 76-year-old woman, KPS 70, has a resected right temporal glioblastoma, IDH-wildtype. She lives alone and values time at home.",
 steps:[
  {h:"The marker", q:{q:"Which result most shapes her treatment?", o:["MGMT promoter methylation","EGFR amplification","TERT mutation","Ki-67"], why:"Predicts benefit from TMZ in the elderly.", x:["Diagnostic.","Diagnostic.","Not decisive."]}},
  {h:"Methylated", p:"MGMT is methylated.", q:{q:"Reasonable options?", o:["Short-course RT with TMZ, or TMZ alone","60 Gy over 6 weeks mandatory","Bevacizumab alone","Observation only"], why:"Perry; Nordic; NOA-08.", x:["Not mandatory.","No OS benefit.","Not usually first."]}},
  {h:"During treatment", p:"Day 20 of TMZ: platelets 45,000; CD4 low.", q:{q:"What should be done?", o:["Hold TMZ per protocol and ensure PJP prophylaxis","Continue full-dose TMZ","Add valproate","Start bevacizumab"], why:"Myelosuppression and lymphopenia.", x:["Unsafe.","Worsens platelets.","Not indicated."]}}
 ],
 teach:["Elderly GBM: decide with MGMT and goals.","Watch platelets and lymphocytes on TMZ; PJP prophylaxis."]},
{id:"l4-pseudo", title:"Worse after chemoradiation",
 stem:"A 52-year-old man with MGMT-methylated GBM finished chemoradiation 5 weeks ago. MRI shows increased enhancement around the cavity within the radiation field. He is clinically stable.",
 steps:[
  {h:"What is it?", blocks:[{ph:"Post-RT MRI: increased enhancement around the cavity · rCBV map: low"}], q:{q:"Most likely?", o:["Pseudoprogression","True progression","Radiation necrosis","Abscess"], why:"Early, in field, MGMT methylated, low rCBV.", x:["Less likely early, in field, low rCBV.","Later.","No restriction or fever."]}},
  {h:"Plan", q:{q:"Next step?", o:["Continue adjuvant TMZ and repeat MRI in 4–8 weeks","Stop TMZ and switch to lomustine","Re-irradiate","Hospice"], why:"RANO 2.0 needs confirmation.", x:["Premature.","Premature.","Premature."]}}
 ],
 teach:["Pseudoprogression is commonest within 12 weeks of chemoradiation and with MGMT methylation.","Don't abandon effective therapy without confirmation."]}
];

NONCDATA.level(4, {
 title:"Management", sub:"Surgery, radiation, systemic therapy, supportive care and response assessment", mins:170,
 goals:["Explain maximal safe resection and how it is achieved","Choose radiotherapy by tumour and setting","Know the systemic agents, their trials and toxicities","Manage steroids, seizures, VTE and infection","Apply RANO 2.0 and recognise treatment effects"],
 lessons:L,
 pearls:[
  "Maximal SAFE resection: a new deficit costs more than residual tumour.",
  "Stupp: RT + concurrent TMZ, then 6 cycles adjuvant TMZ.",
  "MGMT methylation predicts TMZ benefit and pseudoprogression.",
  "SRS for limited metastases; WBRT with hippocampal avoidance + memantine when needed.",
  "Bevacizumab: PFS, not OS; pseudoresponse; good for radiation necrosis.",
  "Vorasidenib for grade 2 IDH-mutant glioma after surgery.",
  "HD-MTX: hydration, alkalinization, leucovorin; avoid PPIs, NSAIDs, TMP-SMX.",
  "No seizure prophylaxis in seizure-naive patients; levetiracetam if seizures.",
  "RANO 2.0: post-RT baseline; confirm early progression."
 ],
 pitfalls:[
  "Enzyme-inducing ASMs with chemotherapy.",
  "Long high-dose dexamethasone without a taper plan, PJP cover or glucose checks.",
  "Calling pseudoprogression true progression and stopping effective therapy.",
  "Withholding anticoagulation for VTE only because of a brain tumour.",
  "Missing procarbazine's food and drug interactions."
 ],
 cases:CASES
});
})();
