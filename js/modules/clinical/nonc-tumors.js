/* Neuro-Oncology Study Guide: tumour profiles, one record per tumour. The profile pages, the side-by-side table,
   the pearls page (and, from Level 3, the symptom + location + age filter) are all built from this one list,
   so they always agree.

   To add a tumour: copy a record, give it a new id, fill the fields. Any field can be left out and its row is skipped.
   Field values are HTML strings or arrays of strings; `mimics` is [{m:"mimic", clue:"the single best clue"}].
   `brief` holds short versions for the side-by-side table (falls back to the full field or its first item).
   `images` are placeholders ({t, src?}); give `src` (path relative to the guide page) to show your own image.
   `tags` drive the filter: age (child, adult, older), loc (supratentorial, infratentorial, intra-axial, extra-axial,
   intraventricular, sellar, pineal, cpa, spinal, corpus-callosum, cortical), sx (seizure, headache, focal, cognitive,
   icp, endocrine, visual, hearing, cranial-nerve, myelopathy).
   Write [VERIFY] or [VERIFY: note] beside anything still to be checked. */
(function () {
"use strict";

const FIELDS = [
  {k:"patient", label:"Typical patient", short:"Patient"},
  {k:"location", label:"Location", short:"Where"},
  {k:"symptoms", label:"Symptoms"},
  {k:"ct", label:"CT", seq:true},
  {k:"t1", label:"T1", seq:true},
  {k:"t2", label:"T2 / FLAIR", seq:true},
  {k:"t1c", label:"T1 + contrast", short:"Enhancement", seq:true},
  {k:"dwi", label:"DWI / ADC", short:"DWI", seq:true},
  {k:"swi", label:"SWI", seq:true},
  {k:"perf", label:"Perfusion", short:"rCBV", seq:true},
  {k:"mrs", label:"MR spectroscopy", short:"MRS", seq:true},
  {k:"signs", label:"Signature signs", short:"Signature"},
  {k:"mimics", label:"Mimics and the clue"},
  {k:"pearls", label:"Pearls"}
];
/* columns of the side-by-side table */
const SIDE = ["patient", "location", "t1c", "dwi", "perf", "signs"];

const GROUPS = [
  {id:"adult-glioma", name:"Adult-type diffuse gliomas"},
  {id:"circ-glioma", name:"Circumscribed gliomas and glioneuronal tumours"},
  {id:"meningeal", name:"Meningioma"},
  {id:"lymphoma", name:"Lymphoma and metastases"},
  {id:"peds", name:"Pediatric tumours"},
  {id:"sellar", name:"Sellar, skull base and nerve sheath"},
  {id:"other", name:"Other tumours"},
  {id:"spinal", name:"Spinal cord tumours"}
];

const LIST = [];

/* Sample profile, written early so the template can be reviewed before Level 3. */
LIST.push({
  id:"gbm", name:"Glioblastoma, IDH-wildtype", short:"Glioblastoma", group:"adult-glioma", grade:"CNS WHO grade 4",
  oneLine:"The commonest malignant primary brain tumour of adults: a thick, irregular enhancing rim around necrosis, with tumour infiltrating far beyond it.",
  tags:{age:["adult","older"], loc:["supratentorial","intra-axial","corpus-callosum"], sx:["focal","headache","icp","cognitive","seizure"]},
  images:[
    {t:"Axial T1 + contrast: thick, irregular ring enhancement around central necrosis"},
    {t:"Axial FLAIR: hyperintensity extending beyond the enhancing margin"},
    {t:"rCBV map: high perfusion in the rim and in the surrounding FLAIR signal"}
  ],
  patient:"Older adults; incidence rises with age, median age at diagnosis in the 60s [VERIFY: CBTRUS median age]. Slight male predominance. Almost always sporadic; rarely Li-Fraumeni, Lynch syndrome or constitutional mismatch-repair deficiency, NF1, or prior cranial irradiation.",
  location:"Intra-axial, supratentorial cerebral white matter, frontal and temporal lobes most often. Spreads along white-matter tracts and across the corpus callosum; can be multifocal or spread along the ependyma.",
  symptoms:"Short history of weeks to a few months: progressive focal deficit, headache and other signs of raised ICP, cognitive or personality change. Seizures are less common than in low-grade glioma [VERIFY: proportion with seizures at presentation].",
  ct:"Iso- to hypodense mass with a hypodense necrotic centre, surrounding vasogenic edema and mass effect. Calcification is unusual (think oligodendroglioma). Hemorrhage is possible.",
  t1:"Hypo- to isointense; bright foci where there is subacute blood.",
  t2:"Heterogeneous and hyperintense. The surrounding FLAIR signal is a mix of vasogenic edema and non-enhancing infiltrating tumour.",
  t1c:"Thick, irregular, nodular ring (“garland”) enhancement around central necrosis. Ependymal enhancement when it reaches the ventricles.",
  dwi:"The necrotic centre does not restrict (high ADC), unlike an abscess. Solid, cellular parts of the rim can be relatively low on ADC.",
  swi:"Intratumoral susceptibility from microhemorrhage and abnormal vessels is common.",
  perf:"High rCBV in the enhancing rim and also in the peritumoral FLAIR region, because tumour has infiltrated it.",
  mrs:"High choline, low NAA (high Cho/NAA), lactate and lipid from necrosis. Raised choline in the peritumoral region as well.",
  signs:["Thick irregular ring enhancement with central necrosis","“Butterfly” spread across the corpus callosum (with lymphoma the main alternative)","High rCBV and choline in the tissue around the enhancement (infiltration), not just in it"],
  mimics:[
    {m:"Metastasis", clue:"The FLAIR around a metastasis is pure edema: peritumoral rCBV and choline are low. Metastases are often multiple and sit at the grey–white junction."},
    {m:"Abscess", clue:"The centre restricts diffusion (dark ADC) and the rim is thin, smooth and T2-dark. The necrotic centre of GBM does not restrict."},
    {m:"Primary CNS lymphoma", clue:"Homogeneous enhancement, restricted diffusion and only moderately raised rCBV, without necrosis in immunocompetent patients; it can shrink after steroids."},
    {m:"Tumefactive demyelination", clue:"Incomplete (“open”) ring, open toward the cortex; little mass effect for its size; low rCBV; often a younger patient."},
    {m:"Radiation necrosis", clue:"A treated patient; low rCBV and a different time course (months to years after radiotherapy)."}
  ],
  pearls:[
    "Enhancement is not the edge of the tumour: GBM cells infiltrate into the FLAIR abnormality and beyond, so it recurs at or near the resection margin.",
    "In an adult, an IDH-wildtype diffuse astrocytic glioma with a TERT promoter mutation, EGFR amplification or +7/−10 is glioblastoma, grade 4, even without necrosis or microvascular proliferation (“molecular GBM”).",
    "MGMT promoter methylation predicts benefit from temozolomide; it is not a diagnostic criterion.",
    "“Glioblastoma, IDH-mutant” no longer exists: an IDH-mutant grade 4 tumour is astrocytoma, IDH-mutant, CNS WHO grade 4.",
    "High peritumoral rCBV points to an infiltrating glioma rather than a metastasis."
  ],
  path:"Diffuse astrocytic glioma, IDH-wildtype and H3-wildtype, with microvascular proliferation or necrosis (often pseudopalisading), or with at least one of: TERT promoter mutation, EGFR amplification, or gain of chromosome 7 with loss of chromosome 10 (+7/−10). MGMT promoter methylation status is reported because it predicts response to alkylating chemotherapy.",
  prog:"Poor. Median overall survival was 14.6 months with temozolomide chemoradiotherapy in the 2005 EORTC–NCIC trial [VERIFY] and longer with tumour treating fields added in EF-14 [VERIFY: EF-14 median OS]. Younger age, good performance status, more extensive resection and MGMT methylation are favourable.",
  tx:"Maximal safe resection, then fractionated radiotherapy with concurrent and adjuvant temozolomide (Stupp protocol), with or without tumour treating fields. Shorter (hypofractionated) radiotherapy, with or without temozolomide, for older or frail patients, guided by MGMT status. Limited options at recurrence: re-resection, re-irradiation, lomustine, bevacizumab, trials.",
  refs:[
    "Louis DN, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro-Oncology 2021;23(8):1231–1251.",
    "Stupp R, et al. Radiotherapy plus concomitant and adjuvant temozolomide for glioblastoma. N Engl J Med 2005;352:987–996.",
    "Stupp R, et al. Effect of tumor-treating fields plus maintenance temozolomide vs maintenance temozolomide alone on survival in patients with glioblastoma (EF-14). JAMA 2017;318:2306–2316.",
    "Weller M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol 2021;18:170–186."
  ]
});

/* Labels for the age + location + symptom filter */
const TAGS = {
  age:{child:"Child", adult:"Adult", older:"Older adult"},
  loc:{supratentorial:"Supratentorial", infratentorial:"Posterior fossa", "intra-axial":"Intra-axial", "extra-axial":"Extra-axial", intraventricular:"Intraventricular", sellar:"Sellar / suprasellar", pineal:"Pineal region", cpa:"Cerebellopontine angle", spinal:"Spinal", "corpus-callosum":"Corpus callosum", cortical:"Cortical", midline:"Midline (thalamus, brainstem)"},
  sx:{seizure:"Seizures", headache:"Headache", icp:"Raised ICP / hydrocephalus", focal:"Focal deficit", cognitive:"Cognitive or behavioural change", endocrine:"Endocrine", visual:"Visual loss", hearing:"Hearing loss", "cranial-nerve":"Cranial neuropathies", ataxia:"Ataxia", myelopathy:"Myelopathy or radicular pain"}
};

window.NONCTUMORS = {FIELDS, SIDE, GROUPS, LIST, TAGS};
})();
