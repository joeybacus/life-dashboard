/* Neurosurgery Essentials, Level 3: Cerebrovascular neurosurgery.
   Aneurysmal SAH (grading, early care, DCI, nimodipine, clipping versus coiling), ICH surgery (including cerebellar
   ICH), decompressive hemicraniectomy for malignant MCA infarction, AVMs (Spetzler–Martin), cavernomas, moyamoya.
   Sources: AHA/ASA aneurysmal SAH guideline (Hoh et al., 2023); AHA/ASA spontaneous ICH guideline (Greenberg et al.,
   2022); AHA/ASA acute ischemic stroke guideline (2019) and cerebellar/cerebral swelling statement (2014);
   Greenberg (10th ed.); the trial papers in the table. Our own words. See the format notes in nsx-data.js. */
(function () {
"use strict";

window.NSXDATA.level(3, {
title:"Cerebrovascular neurosurgery", sub:"Aneurysmal SAH, ICH, malignant infarction and vascular malformations", mins:85,
goals:[
  "Diagnose aneurysmal SAH and grade it with Hunt–Hess, WFNS and the modified Fisher scale",
  "Run the first 72 hours: secure the aneurysm early, control blood pressure, start nimodipine, treat hydrocephalus",
  "Recognize delayed cerebral ischemia and know which treatments have evidence and which do not",
  "Explain clipping versus coiling with ISAT and BRAT, and know when each is preferred",
  "Know when ICH needs surgery, especially cerebellar ICH, and what STICH, MISTIE III, ENRICH and SWITCH showed",
  "Select patients for hemicraniectomy after malignant MCA infarction, and grade AVMs, cavernomas and moyamoya"
],
blocks:[
 /* ---------------- module 1 ---------------- */
 {mod:"Aneurysmal subarachnoid hemorrhage"},
 {h:"Recognize it"},
 {p:"The classic headache is <b>thunderclap</b>: severe and maximal within about a minute, often \"the worst ever\", sometimes with collapse, vomiting, a seizure or neck stiffness. A smaller warning bleed may come days before. Missing it is the commonest error, because the patient can look well at first."},
 {tbl:{head:["Ottawa SAH Rule: investigate if any are present","Applies to"], rows:[
   ["Age 40 or over","Alert adults (15 or older) with a new severe non-traumatic headache that peaked within an hour"],
   ["Neck pain or stiffness",""],["Witnessed loss of consciousness",""],["Onset during exertion",""],
   ["Thunderclap (instantly peaking) headache",""],["Limited neck flexion on examination",""]]}},
 {ul:[
   "<b>CT within 6 hours</b> of onset, on a modern scanner read by an experienced radiologist, is close to fully sensitive.",
   "<b>After 6 hours</b> or with a negative CT and ongoing suspicion: lumbar puncture for xanthochromia (best at least 12 hours after onset), or CT angiography by local pathway.",
   "<b>CT angiography</b> finds the aneurysm in most cases; catheter angiography (DSA) when CTA is negative or for treatment planning."]},
 {h:"Grade it"},
 {tbl:{head:["Grade","Hunt–Hess (clinical)","WFNS (GCS based)"], rows:[
   ["I","No symptoms, or mild headache and slight neck stiffness","GCS 15, no motor deficit"],
   ["II","Moderate to severe headache, neck stiffness, no deficit except a cranial nerve palsy","GCS 13–14, no motor deficit"],
   ["III","Drowsy or confused, mild focal deficit","GCS 13–14 with a motor deficit"],
   ["IV","Stupor, moderate to severe hemiparesis, early posturing","GCS 7–12, with or without deficit"],
   ["V","Deep coma, decerebrate posturing, moribund","GCS 3–6"]],
   cap:"Grades I–III are \"good grade\", IV–V \"poor grade\". Re-grade after treating hydrocephalus or a seizure: some poor-grade patients improve dramatically."}},
 {tbl:{head:["Modified Fisher","CT","Risk of vasospasm and DCI"], rows:[
   ["0","No SAH, no intraventricular blood","Lowest"],["1","Thin SAH, no IVH","Rises with each grade"],["2","Thin SAH with IVH",""],["3","Thick SAH, no IVH",""],["4","Thick SAH with IVH","Highest"]],
   cap:"Thick means filling a cistern or fissure. The modified Fisher scale (Frontera, 2006) adds intraventricular blood to the original Fisher scale."}},
 {fig:"sahtime"},
 {h:"The first 72 hours"},
 {tbl:{head:["Problem","What to do","Evidence"], rows:[
   ["Rebleeding","Secure the aneurysm as early as possible, ideally within 24 hours [VERIFY: AHA 2023 wording on timing]. Control blood pressure and pain until then; reverse anticoagulants","Rebleeding is most likely in the first hours and has a high mortality"],
   ["Blood pressure before securing","Treat severe hypertension; many centres keep systolic below about 160 mmHg [VERIFY: AHA 2023 does not give a single target; check local protocol]. Avoid hypotension","Balance rebleeding against ischemia"],
   ["Antifibrinolytics","Not routinely","ULTRA (2021): ultra-early tranexamic acid did not improve outcome"],
   ["Nimodipine","60 mg by mouth or tube every 4 hours for 21 days (30 mg every 2 hours if it drops the blood pressure)","Fewer infarcts and poor outcomes (British aneurysm nimodipine trial, 1989); the only drug with this evidence"],
   ["Acute hydrocephalus","External ventricular drain for symptomatic hydrocephalus; after securing, a lumbar drain may help selected patients","EARLYDRAIN (2023): early lumbar drain after aneurysm treatment reduced poor outcome [VERIFY: confirm details]"],
   ["Fluids and sodium","Keep normal volume; avoid fluid restriction even if sodium falls; no prophylactic hypervolemia","Hypovolemia increases ischemia; triple-H therapy has no benefit and adds harm"],
   ["Seizures","Treat seizures; routine long-term prophylaxis is not recommended (a short course is sometimes used)","Phenytoin exposure linked to worse cognition in older series"]]}},
 {now:{ul:["Any confirmed aneurysmal SAH: neurosurgery and neurointervention, same night","Falling GCS, enlarging ventricles or a new deficit (hydrocephalus or rebleed)","Large intracerebral hematoma with an aneurysm (may need clipping and evacuation together)"]}},
 {wait:{ul:["Airway if GCS is falling; avoid coughing and straining; stool softeners","Analgesia and anti-emetics; quiet room; head up 30°","Blood pressure control with a titratable agent (for example labetalol or nicardipine); avoid hypotension","Nimodipine started; normal volume; check sodium daily","Reverse antithrombotics; glucose and temperature normal","ECG and troponin: stress cardiomyopathy and arrhythmias are common"]}},
 {h:"Delayed cerebral ischemia (DCI)"},
 {p:"DCI is a new focal deficit or a fall of 2 or more GCS points lasting at least an hour, not explained by anything else, usually between days 3 and 14. Angiographic vasospasm is common; only some patients develop DCI, and microcirculatory and inflammatory mechanisms matter too."},
 {ol:[
   "<b>Look for other causes first:</b> hydrocephalus, rebleed, seizure (including nonconvulsive), low sodium, hypoxia, infection, sedation.",
   "<b>Monitor:</b> frequent neuro checks; transcranial Doppler where available (rising velocities, and a Lindegaard ratio above 3, suggest vasospasm); CT perfusion or angiography when the exam is unreliable.",
   "<b>Treat:</b> correct hypovolemia; induced hypertension is widely used though trial evidence is weak; endovascular angioplasty or intra-arterial vasodilators for refractory DCI with vasospasm.",
   "<b>Do not rely on:</b> magnesium (MASH-2), statins (STASH), prophylactic hypervolemia. Clazosentan reduced angiographic vasospasm without clearly improving outcome."]},
 {setting:{p:"Without TCD or angiography on site, DCI is a clinical diagnosis: hourly neuro checks by trained nurses, daily sodium, strict fluid balance, and nimodipine on time. Agree with the receiving neurovascular centre in advance what triggers transfer for angiography. Where coiling is unavailable, early clipping by the local neurosurgeon is reasonable rather than a long delay for transfer."}},
 {h:"Clipping or coiling"},
 {tbl:{head:["","Coiling (endovascular)","Clipping (microsurgery)"], rows:[
   ["Best for","Older or poor-grade patients, posterior circulation (for example basilar tip), suitable necks","Middle cerebral artery aneurysms, wide-necked or complex aneurysms, aneurysms with a large hematoma to evacuate"],
   ["Strength","Less invasive; better 1-year independence in ISAT","Durable occlusion; fewer retreatments"],
   ["Weakness","More recurrence and retreatment; needs follow-up imaging","Craniotomy; more early disability in ISAT"]],
   cap:"The choice is made by neurosurgery and neurointervention together, ideally in a high-volume centre."}},
 {key:"ISAT (2002): in ruptured aneurysms suitable for both, coiling gave fewer deaths or dependency at one year than clipping (about 24% versus 31%). Rebleeding was a little more common after coiling but rare in both."},

 /* ---------------- module 2 ---------------- */
 {mod:"Intracerebral hemorrhage: who needs surgery"},
 {tbl:{head:["ICH score item","Points"], rows:[
   ["GCS 3–4 / 5–12 / 13–15","2 / 1 / 0"],["Volume 30 mL or more (ABC/2)","1"],["Intraventricular blood","1"],["Infratentorial origin","1"],["Age 80 or over","1"]],
   cap:"Hemphill et al., 2001 (0–6 points). 30-day mortality in the original cohort rose from 0% at 0 points to 13%, 26%, 72%, 97% and 100%. Use it to communicate risk, not to withdraw care: early do-not-resuscitate orders make the prediction come true."}},
 {h:"Cerebellar hemorrhage: the clearest surgical indication"},
 {p:"The AHA/ASA 2022 guideline recommends immediate surgical removal (with or without a ventricular drain) for cerebellar ICH with neurological deterioration, brainstem compression, hydrocephalus from fourth ventricle obstruction, or volume of 15 mL or more. A ventricular drain alone, without evacuation, is not recommended. Older teaching used a diameter of 3 cm."},
 {now:{ul:["Cerebellar ICH 15 mL or more, or with brainstem compression, hydrocephalus or a falling GCS","Supratentorial ICH with deterioration and a lobar clot near the surface (for a surgical opinion)","ICH with hydrocephalus and reduced consciousness (for a ventricular drain)","ICH from a suspected underlying lesion: aneurysm, AVM, tumour"]}},
 {wait:{ul:["Blood pressure: in mild to moderate ICH with systolic 150–220 mmHg, lower to about 140 mmHg smoothly; avoid going below 130 mmHg","Reverse anticoagulants immediately (Level 5); no platelet transfusion for antiplatelet users unless going to surgery","Head up 30°, glucose and temperature normal, treat seizures, swallow screen","Repeat CT if the patient worsens (hematoma expansion is commonest in the first hours)","Care bundle: INTERACT3 showed that doing all of this together improved outcome"]}},
 {h:"Supratentorial ICH: what the trials showed"},
 {tbl:{head:["Trial","Population","Result"], rows:[
   ["STICH (2005)","Supratentorial ICH, surgeon uncertain","Early craniotomy no better overall than initial medical care"],
   ["STICH II (2013)","Lobar ICH within 1 cm of the surface, no IVH, conscious","No significant benefit; possible small survival advantage"],
   ["MISTIE III (2019)","ICH 30 mL or more: catheter aspiration plus alteplase","No overall functional benefit; better if the residual clot was 15 mL or less"],
   ["ENRICH (2024)","Lobar or anterior basal ganglia ICH 30–80 mL, within 24 hours","Minimally invasive parafascicular surgery improved function at 180 days; the benefit was in lobar ICH"],
   ["SWITCH (2024)","Severe deep ICH","Decompressive craniectomy without clot removal: fewer deaths or severe disability, on the edge of significance [VERIFY: confirm effect size]"],
   ["CLEAR III (2017)","IVH with an EVD","Intraventricular alteplase lowered mortality but did not increase good outcomes"]]}},
 {pearl:"Surgery for supratentorial ICH is moving from \"rarely\" to \"selected patients, early, minimally invasive\". Know whether your centre does minimally invasive evacuation, and refer lobar 30–80 mL clots early if it does."},

 /* ---------------- module 3 ---------------- */
 {mod:"Malignant MCA infarction and hemicraniectomy"},
 {p:"About one in ten MCA infarcts swell enough to herniate, usually between day 2 and day 5. Younger patients swell worse because they have no atrophy to spare. Medical therapy (osmotherapy, hyperventilation) only buys time; removing a large bone flap and opening the dura lets the brain swell outward."},
 {ul:[
   "<b>Who:</b> large MCA infarcts with early signs: NIHSS above 15 (often above 20 in dominant strokes), falling consciousness, infarct of more than half the MCA territory on CT, or a large diffusion volume (over about 145 mL) on early MRI.",
   "<b>When:</b> within 48 hours of onset, before herniation, in the trials. Do not wait for a dilated pupil.",
   "<b>Evidence under 60:</b> pooled DECIMAL, DESTINY and HAMLET (2007): survival rose from about 29% to 78%, and more patients reached a moderate disability or better (mRS 0–3: about 43% versus 21%).",
   "<b>Over 60:</b> DESTINY II (2014): more patients survived without the most severe disability (mRS 0–4: 38% versus 18%), but most survivors needed help with daily life (mRS 4).",
   "<b>Dominant side</b> is not a contraindication: aphasia often improves and many survivors say they would choose surgery again."]},
 {key:"The decision is about what outcome the patient would accept. Have the conversation early, with the trial numbers and the meaning of mRS 3 and mRS 4 in plain words, before the patient deteriorates."},
 {p:"<b>Cerebellar infarction</b> is different: suboccipital decompressive craniectomy is recommended for patients who deteriorate from brainstem compression despite medical treatment, and a ventricular drain treats the hydrocephalus. Outcome in survivors is often good."},
 {now:{ul:["Large MCA infarct in a patient under about 60 with NIHSS above 15 and any drop in consciousness","Any malignant MCA infarct where the family wants surgery discussed, within 48 hours","Cerebellar infarct with drowsiness, fourth ventricle effacement or hydrocephalus"]}},
 {setting:{p:"Where there is no neurosurgeon on site, decide in the first 24 hours whether the patient is a surgical candidate and transfer early: transfer after herniation has started usually comes too late."}},

 /* ---------------- module 4 ---------------- */
 {mod:"AVMs, cavernomas and moyamoya"},
 {h:"Arteriovenous malformations"},
 {p:"A tangle of vessels (nidus) shunting arterial blood straight into veins. Presents with hemorrhage (often lobar or intraventricular in a young person), seizures, headache or a progressive deficit. The yearly bleeding risk of an unruptured AVM is about 2–4% in most series; it is higher after a bleed, with deep venous drainage, deep location or an associated aneurysm."},
 {tbl:{head:["Spetzler–Martin feature","Points"], rows:[
   ["Size: under 3 cm / 3–6 cm / over 6 cm","1 / 2 / 3"],
   ["Eloquent location (sensorimotor, language or visual cortex, thalamus, hypothalamus, internal capsule, brainstem, cerebellar peduncles, deep nuclei)","1"],
   ["Deep venous drainage","1"]],
   cap:"Grade I–V (VI = inoperable). Grades I–II usually surgery, III multimodality, IV–V usually observation unless repeated bleeding or progressive deficit. Treatments: microsurgery, radiosurgery (obliteration over 2–3 years), and embolization mostly as an adjunct."}},
 {key:"ARUBA (2014): in unruptured AVMs, medical management alone led to fewer strokes or deaths over about 33 months than intervention. The trial is criticized (short follow-up, few surgical patients), but it made observation a legitimate choice for unruptured AVMs, especially higher grades."},
 {h:"Cavernous malformations (cavernomas)"},
 {ul:[
   "Low-flow, thin-walled clusters invisible on angiography; on MRI a \"popcorn\" lesion with a dark hemosiderin rim, best seen on susceptibility-weighted imaging.",
   "Often multiple and familial (CCM1/KRIT1, CCM2, CCM3); often next to a developmental venous anomaly, which must be preserved at surgery.",
   "Bleeding risk is higher after a previous bleed and in the brainstem.",
   "Surgery for accessible lesions causing drug-resistant epilepsy or repeated bleeding; brainstem lesions are usually removed only after more than one bleed and when they reach a pial surface.",
   "Antithrombotic drugs, when needed for other reasons, have not been shown to raise the bleeding risk."]},
 {h:"Moyamoya"},
 {ul:[
   "Progressive narrowing of the terminal internal carotid arteries and the start of the anterior and middle cerebral arteries, with a fine collateral network (\"puff of smoke\" on angiography).",
   "Children present mostly with ischemia (often triggered by crying or hyperventilation); adults with ischemia or hemorrhage. Moyamoya syndrome accompanies sickle cell disease, Down syndrome, NF1 and cranial radiotherapy.",
   "Revascularization: direct bypass (superficial temporal to middle cerebral artery) or indirect procedures (laying vascular tissue on the brain). In hemorrhagic adult moyamoya, direct bypass reduced rebleeding (JAM trial, 2014).",
   "Day-to-day care: avoid hypotension, dehydration and hyperventilation (low CO₂ steals blood from the ischemic brain); antiplatelets are common for ischemic disease."]},
 {trap:"Hyperventilating a patient with moyamoya (for example during anaesthesia or for presumed raised ICP) can cause a stroke. Aim for normal CO₂ and normal blood pressure."}
],
pearls:[
  "A thunderclap headache with a normal CT more than 6 hours after onset still needs an LP or CT angiography.",
  "Re-grade SAH after draining hydrocephalus: a WFNS V patient may become a WFNS II.",
  "Nimodipine is the only drug proven to improve outcome after SAH: give it on time for 21 days.",
  "In SAH, low sodium is usually salt wasting: do not fluid-restrict.",
  "Cerebellar ICH of 15 mL or more, or with hydrocephalus or brainstem compression, needs evacuation, not a drain alone.",
  "Hemicraniectomy for malignant MCA infarction works best within 48 hours, before herniation; discuss outcomes in mRS terms with the family early.",
  "Spetzler–Martin: size, eloquence and deep venous drainage."
],
pitfalls:[
  "Sending home a patient with a sudden severe headache because they look well and the CT done at 10 hours is normal.",
  "Letting blood pressure run very high before the aneurysm is secured, or dropping it so far that the brain becomes ischemic.",
  "Assuming every deterioration after SAH is vasospasm: check hydrocephalus, sodium, seizures and rebleeding first.",
  "Transfusing platelets for ICH on aspirin when no surgery is planned (PATCH: worse outcome).",
  "Waiting for a dilated pupil before referring a malignant MCA infarct for decompression.",
  "Hyperventilating a moyamoya patient."
],
trials:[
  {t:"Ottawa SAH Rule (Perry et al., JAMA 2013)", q:"Which alert patients with acute headache need investigation for SAH?", r:"Six clinical criteria were fully sensitive for SAH in the derivation and validation cohorts", i:"A structured way to decide who needs CT"},
  {t:"Perry et al., BMJ 2011", q:"How sensitive is CT for SAH?", r:"CT within 6 hours of headache onset, read by experienced radiologists, picked up essentially all SAH", i:"No LP needed after an early, high-quality negative CT in the right setting"},
  {t:"British aneurysm nimodipine trial (Pickard et al., BMJ 1989)", q:"Does oral nimodipine help after SAH?", r:"Fewer cerebral infarctions and poor outcomes at 3 months", i:"Nimodipine 60 mg every 4 hours for 21 days for all"},
  {t:"ISAT (Molyneux et al., Lancet 2002)", q:"Coiling or clipping for ruptured aneurysms suitable for both?", r:"Death or dependency at 1 year about 24% with coiling versus 31% with clipping", i:"Coiling first when both are possible"},
  {t:"BRAT (McDougall et al., J Neurosurg 2012)", q:"Same question in a US single-centre trial, all comers", r:"Better 1-year outcome with coiling; differences narrowed later except in posterior circulation aneurysms", i:"Supports coiling, especially posterior circulation"},
  {t:"ULTRA (Post et al., Lancet 2021)", q:"Does ultra-early tranexamic acid help aneurysmal SAH?", r:"No improvement in functional outcome", i:"No routine antifibrinolytics"},
  {t:"MASH-2 (2012) and STASH (2014)", q:"Do magnesium or statins prevent DCI?", r:"Neither improved outcome", i:"Not for DCI prevention"},
  {t:"STICH (Mendelow et al., Lancet 2005) and STICH II (2013)", q:"Does early craniotomy help supratentorial ICH?", r:"No overall benefit; possible small benefit in superficial lobar ICH", i:"Craniotomy for selected or deteriorating patients"},
  {t:"MISTIE III (Hanley et al., Lancet 2019)", q:"Does minimally invasive aspiration with alteplase help ICH?", r:"No overall benefit; good outcomes when the residual clot was 15 mL or less", i:"Technique matters: aim for near-complete evacuation"},
  {t:"ENRICH (Pradilla et al., NEJM 2024)", q:"Does early minimally invasive surgery help lobar or anterior basal ganglia ICH of 30–80 mL?", r:"Better functional outcome at 180 days, driven by lobar ICH", i:"Early referral of lobar ICH where available"},
  {t:"SWITCH (Beck et al., Lancet 2024)", q:"Does decompressive craniectomy help severe deep ICH?", r:"Fewer deaths or severe disability at 180 days, but the result was borderline [VERIFY]", i:"An option to discuss for severe deep ICH; not yet standard"},
  {t:"INTERACT2 (2013), ATACH-2 (2016)", q:"How low should systolic pressure go in acute ICH?", r:"Target 140 mmHg was safe; going to 110–139 mmHg did not help and caused more kidney problems", i:"Aim for about 140 mmHg, not below 130"},
  {t:"Pooled DECIMAL, DESTINY, HAMLET (Vahedi et al., Lancet Neurol 2007)", q:"Does hemicraniectomy within 48 hours help malignant MCA infarction (age 18–60)?", r:"Survival about 78% versus 29%; mRS 0–3 about 43% versus 21%", i:"Offer early decompression to suitable younger patients"},
  {t:"DESTINY II (Jüttler et al., NEJM 2014)", q:"Does hemicraniectomy help patients over 60?", r:"Survival without the most severe disability 38% versus 18%; most survivors dependent", i:"A values-based decision with the family"},
  {t:"ARUBA (Mohr et al., Lancet 2014)", q:"Treat unruptured AVMs or watch?", r:"Medical management alone: fewer strokes or deaths at about 33 months", i:"Observation is legitimate for many unruptured AVMs"},
  {t:"JAM trial (Miyamoto et al., Stroke 2014)", q:"Does direct bypass prevent rebleeding in hemorrhagic adult moyamoya?", r:"Fewer rebleeds with bypass", i:"Consider bypass after hemorrhagic moyamoya"}
],
cases:[
 {id:"n3a", title:"The worst headache, then drowsy",
  stem:"A 52-year-old woman with hypertension collapsed at the gym with a sudden severe headache and vomited. On arrival GCS 13 (E3 V4 M6), no motor deficit, neck stiff. BP 196/104.",
  steps:[
   {h:"Grade and image", p:"CT: thick blood in the basal cisterns and both sylvian fissures, blood in both lateral ventricles, temporal horns enlarged. CT angiography: a 7 mm anterior communicating artery aneurysm.",
    q:{q:"WFNS grade and modified Fisher grade?", o:["WFNS II, modified Fisher 4","WFNS III, modified Fisher 3","WFNS IV, modified Fisher 4","WFNS I, modified Fisher 2"], why:"GCS 13–14 without motor deficit is WFNS II. Thick cisternal blood with intraventricular blood is modified Fisher 4 (highest DCI risk)."}},
   {h:"Two hours later", p:"She is now E2 V2 M5 (GCS 9). Pupils equal and reactive. Repeat CT: ventricles larger.",
    q:{q:"What is the most likely cause and the treatment?", o:["Acute hydrocephalus: external ventricular drain","Vasospasm: induced hypertension","Rebleed: tranexamic acid","Seizure: phenytoin load and wait"], why:"Early deterioration with enlarging ventricles is hydrocephalus; an EVD often produces a dramatic improvement. Vasospasm is rare in the first 72 hours."}},
   {h:"Securing the aneurysm", p:"After the EVD she is GCS 14 again. The team discusses coiling versus clipping; the aneurysm is suitable for both.",
    q:{q:"What does the best evidence favour?", o:["Coiling (ISAT: fewer deaths or dependency at 1 year)","Clipping in all cases","Waiting 10 days to operate","No treatment if she is now well"], why:"ISAT found better 1-year outcomes with coiling for aneurysms suitable for both. Early securing prevents rebleeding."}},
   {h:"Day 7", p:"She becomes confused and her right leg is weak. Sodium 128 (was 138), fluid balance negative for three days. EVD draining normally. CT: no new blood, ventricles stable.",
    ul:["Think delayed cerebral ischemia in the anterior cerebral artery territory (an Acom aneurysm, leg weakness)","Correct hypovolemia with isotonic saline; treat the sodium with salt or hypertonic saline, not fluid restriction (salt wasting)","EEG if her alertness fluctuates; CT perfusion or angiography; induced hypertension per protocol; endovascular treatment if refractory"]}
  ],
  teach:["Grade with WFNS and modified Fisher on arrival, and re-grade after treating hydrocephalus.","Early deterioration is usually hydrocephalus or rebleeding; days 3–14 bring DCI.","Low sodium after SAH is usually salt wasting: replace volume and salt, never restrict fluid."]},
 {id:"n3b", title:"Vertigo on warfarin",
  stem:"A 71-year-old man on warfarin for a mechanical mitral valve develops sudden occipital headache, vertigo, vomiting and inability to walk. GCS 15 on arrival. INR 3.1.",
  steps:[
   {h:"CT", p:"Right cerebellar hemorrhage 3.4 cm across (about 18 mL by ABC/2), fourth ventricle compressed, temporal horns slightly enlarged.",
    q:{q:"What does the AHA/ASA 2022 guideline recommend if he deteriorates or already has these features?", o:["Surgical evacuation (with or without an EVD)","EVD alone","Medical management only, because GCS is 15","Repeat CT in 48 hours"], why:"Cerebellar ICH of 15 mL or more, with brainstem compression or hydrocephalus, warrants evacuation; EVD alone is not recommended."}},
   {h:"While you wait", ul:["Reverse warfarin now: four-factor PCC by INR and weight plus IV vitamin K 10 mg (Level 5)","Systolic about 140 mmHg; head up; neuro checks every hour","Neurosurgery at the bedside; theatre informed; airway plan if he deteriorates","Plan the valve: anticoagulation restart timing is a joint decision with cardiology and neurosurgery (Level 5)"]},
   {h:"One hour later", p:"He becomes drowsy (GCS 12) with a new right sixth nerve palsy.",
    q:{q:"What does this mean?", o:["Brainstem compression or hydrocephalus: surgery now","Vasospasm","Expected after reversal","A seizure: give levetiracetam and wait"], why:"Drowsiness and new brainstem signs in cerebellar ICH mean compression of the brainstem or fourth ventricle: emergency decompression."}}
  ],
  teach:["Cerebellar hemorrhage can kill quickly but survivors often do well, so surgery is not a futile choice.","A ventricular drain alone risks upward herniation and does not relieve brainstem compression.","Reverse anticoagulation at once, even with a mechanical valve: the bleed is the immediate threat."]},
 {id:"n3c", title:"The young swollen infarct",
  stem:"A 46-year-old teacher has a right MCA occlusion; thrombectomy failed to reopen it. Twenty hours after onset: NIHSS 19, left hemiplegia, gaze deviation, drowsy (GCS 12). CT: low density over more than two-thirds of the right MCA territory, 3 mm shift.",
  steps:[
   {h:"What is coming?", q:{q:"What is the main threat over the next few days?", o:["Malignant oedema with herniation, usually peaking between days 2 and 5","Hemorrhagic transformation only","Vasospasm","Status epilepticus"], why:"Young patients with large MCA infarcts and falling consciousness are at high risk of malignant oedema."}},
   {h:"Talk with the family", p:"Her husband asks what an operation would do.",
    q:{q:"Which statement is accurate for patients under 60?", o:["Hemicraniectomy within 48 hours greatly increases survival, and more survivors reach moderate disability or better, but many still need help","Surgery restores normal function in most patients","Surgery only helps right-sided strokes","Surgery is only offered after the pupil dilates"], why:"Pooled DECIMAL, DESTINY and HAMLET: survival about 78% versus 29%, mRS 0–3 about 43% versus 21%. Side of the stroke does not exclude surgery; timing before herniation matters."}},
   {h:"Decision", ul:["She had told her family she would accept living with a disability; the family agrees to surgery","Refer to neurosurgery now, within the 48-hour window; transfer early if surgery is elsewhere","Meanwhile: head up 30°, normal temperature, glucose and sodium, osmotherapy if she deteriorates, antiplatelet plan agreed with neurosurgery"]}
  ],
  teach:["Identify likely malignant MCA infarction early: young, NIHSS above 15, falling alertness, more than half the territory.","Decompress within 48 hours, before herniation.","Base the decision on the patient's values, explained with mRS outcomes in plain words."]}
],
quiz:[
 {q:"A patient with SAH has GCS 14 and a hemiparesis. WFNS grade?", o:["III","II","IV","I"], why:"WFNS III is GCS 13–14 with a motor deficit."},
 {q:"Thick cisternal SAH without intraventricular blood is modified Fisher:", o:["3","1","2","4"], why:"Thick SAH without IVH = 3; with IVH = 4."},
 {q:"What is the standard nimodipine regimen after aneurysmal SAH?", o:["60 mg by mouth every 4 hours for 21 days","60 mg IV once daily for 7 days","30 mg by mouth daily for 3 months","Only if vasospasm appears"], why:"The British trial regimen: 60 mg every 4 hours for 21 days (30 mg every 2 hours if blood pressure drops)."},
 {q:"Sodium falls to 127 on day 5 after SAH with negative fluid balance. Best approach?", o:["Replace volume and salt (isotonic or hypertonic saline, consider fludrocortisone)","Restrict fluid to 1 L a day","Give desmopressin","Ignore it"], why:"This is cerebral salt wasting: volume depletion worsens DCI. Never fluid-restrict after SAH."},
 {q:"ISAT showed that, for ruptured aneurysms suitable for both treatments:", o:["Coiling led to fewer deaths or dependency at 1 year","Clipping led to fewer deaths at 1 year","They were identical","Coiling had more rebleeding deaths overall"], why:"About 24% versus 31% dead or dependent at 1 year, favouring coiling."},
 {q:"Which DCI treatment has the strongest evidence for improving outcome?", o:["None of these; prevention with nimodipine is the proven measure","Magnesium infusion","Statins","Prophylactic hypervolemia"], why:"MASH-2 and STASH were negative and hypervolemia harms; nimodipine is the only drug with outcome evidence."},
 {q:"Which cerebellar ICH should be evacuated according to the AHA/ASA 2022 guideline?", o:["15 mL or more, or with brainstem compression, hydrocephalus or deterioration","Only if GCS is below 8","Only if over 50 mL","Never: an EVD alone is preferred"], why:"Immediate evacuation for these features; EVD alone is not recommended."},
 {q:"What did ENRICH (2024) show?", o:["Early minimally invasive surgery improved outcome, mainly in lobar ICH","Craniotomy improved outcome in all ICH","No benefit from any surgery","Benefit only in cerebellar ICH"], why:"Minimally invasive parafascicular surgery within 24 hours for 30–80 mL lobar or anterior basal ganglia ICH; the benefit came from lobar cases."},
 {q:"A patient with ICH on aspirin is not going to surgery. Platelet transfusion?", o:["No: PATCH showed worse outcome","Yes, always","Yes if platelets are under 150","Only after 24 hours"], why:"PATCH (2016) found platelet transfusion harmful in antiplatelet-associated ICH without surgery."},
 {q:"Target systolic pressure in acute ICH with SBP 150–220 mmHg (AHA/ASA 2022)?", o:["About 140 mmHg, avoiding below 130","Below 110","No treatment below 220","Below 180 only"], why:"Lowering to 140 is safe and reasonable; going below 130 may harm (ATACH-2)."},
 {q:"Hemicraniectomy for malignant MCA infarction in patients under 60 is most effective when done:", o:["Within 48 hours, before herniation","Only after a pupil dilates","After 7 days","Only for non-dominant strokes"], why:"The pooled trials operated within 48 hours; dominant strokes were included."},
 {q:"An AVM 4 cm across in motor cortex draining into superficial veins: Spetzler–Martin grade?", o:["III (size 2 + eloquent 1 + superficial 0)","II","IV","I"], why:"3–6 cm scores 2, eloquent cortex 1, superficial drainage 0 = 3."},
 {q:"ARUBA compared intervention with medical management for:", o:["Unruptured AVMs: medical management had fewer strokes or deaths","Ruptured AVMs","Cavernomas","Moyamoya"], why:"ARUBA studied unruptured AVMs and was stopped early for the benefit of medical management."},
 {q:"Which action can cause a stroke in moyamoya?", o:["Hyperventilation","Keeping normal blood pressure","Aspirin","Hydration"], why:"Low CO₂ constricts normal vessels and steals blood from the collateral-dependent brain."}
],
verify:[
  "AHA/ASA 2023 aneurysmal SAH guideline: exact wording on the timing of aneurysm treatment (I wrote 'ideally within 24 hours').",
  "Blood pressure before the aneurysm is secured: the guideline does not give one number; confirm your unit's target (I wrote 'many centres keep systolic below about 160').",
  "EARLYDRAIN (2023): confirm population, effect and citation.",
  "SWITCH (2024): confirm the effect size and confidence interval before quoting numbers."
],
refs:[
  "Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 guideline for the management of patients with aneurysmal subarachnoid hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314–e370.",
  "Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 guideline for the management of patients with spontaneous intracerebral hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2022;53(7):e282–e361.",
  "Wijdicks EFM, Sheth KN, Carter BS, et al. Recommendations for the management of cerebral and cerebellar infarction with swelling: a statement for healthcare professionals from the AHA/ASA. Stroke. 2014;45(4):1222–1238.",
  "Greenberg MS. Handbook of Neurosurgery. 10th ed. Thieme; 2023.",
  "Perry JJ, Stiell IG, Sivilotti MLA, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248–1255.",
  "Perry JJ, Stiell IG, Sivilotti MLA, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage. BMJ. 2011;343:d4277.",
  "Hunt WE, Hess RM. Surgical risk as related to time of intervention in the repair of intracranial aneurysms. J Neurosurg. 1968;28(1):14–20.",
  "Teasdale GM, Drake CG, Hunt W, et al. A universal subarachnoid hemorrhage scale: report of a committee of the World Federation of Neurosurgical Societies. J Neurol Neurosurg Psychiatry. 1988;51(11):1457.",
  "Frontera JA, Claassen J, Schmidt JM, et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. Neurosurgery. 2006;59(1):21–27.",
  "Vergouwen MDI, Vermeulen M, van Gijn J, et al. Definition of delayed cerebral ischemia after aneurysmal subarachnoid hemorrhage as an outcome event in clinical trials and observational studies. Stroke. 2010;41(10):2391–2395.",
  "Pickard JD, Murray GD, Illingworth R, et al. Effect of oral nimodipine on cerebral infarction and outcome after subarachnoid haemorrhage: British aneurysm nimodipine trial. BMJ. 1989;298(6674):636–642.",
  "Molyneux A, Kerr R, Stratton I, et al. International Subarachnoid Aneurysm Trial (ISAT) of neurosurgical clipping versus endovascular coiling in 2143 patients with ruptured intracranial aneurysms. Lancet. 2002;360(9342):1267–1274.",
  "McDougall CG, Spetzler RF, Zabramski JM, et al. The Barrow Ruptured Aneurysm Trial. J Neurosurg. 2012;116(1):135–144.",
  "Post R, Germans MR, Tjerkstra MA, et al. Ultra-early tranexamic acid after subarachnoid haemorrhage (ULTRA). Lancet. 2021;397(10269):112–118.",
  "Dorhout Mees SM, Algra A, Vandertop WP, et al. Magnesium for aneurysmal subarachnoid haemorrhage (MASH-2). Lancet. 2012;380(9836):44–49.",
  "Kirkpatrick PJ, Turner CL, Smith C, et al. Simvastatin in aneurysmal subarachnoid haemorrhage (STASH). Lancet Neurol. 2014;13(7):666–675.",
  "Wolf S, Mielke D, Barner C, et al. Effectiveness of lumbar cerebrospinal fluid drain among patients with aneurysmal subarachnoid hemorrhage (EARLYDRAIN): a randomized clinical trial. 2023 [VERIFY: I believe JAMA Network Open; confirm journal, volume and pages].",
  "Hemphill JC 3rd, Bonovich DC, Besmertis L, Manley GT, Johnston SC. The ICH score: a simple, reliable grading scale for intracerebral hemorrhage. Stroke. 2001;32(4):891–897.",
  "Mendelow AD, Gregson BA, Fernandes HM, et al. Early surgery versus initial conservative treatment in patients with spontaneous supratentorial intracerebral haematomas (STICH). Lancet. 2005;365(9457):387–397.",
  "Mendelow AD, Gregson BA, Rowan EN, et al. Early surgery versus initial conservative treatment in patients with spontaneous supratentorial lobar intracerebral haematomas (STICH II). Lancet. 2013;382(9890):397–408.",
  "Hanley DF, Thompson RE, Rosenblum M, et al. Efficacy and safety of minimally invasive surgery with thrombolysis in intracerebral haemorrhage evacuation (MISTIE III). Lancet. 2019;393(10175):1021–1032.",
  "Pradilla G, Ratcliff JJ, Hall AJ, et al. Trial of early minimally invasive removal of intracerebral hemorrhage (ENRICH). N Engl J Med. 2024;390(14):1277–1289.",
  "Beck J, Fung C, Strbian D, et al. Decompressive craniectomy plus best medical treatment versus best medical treatment alone for spontaneous severe deep supratentorial intracerebral haemorrhage (SWITCH). Lancet. 2024 [VERIFY: volume and pages].",
  "Hanley DF, Lane K, McBee N, et al. Thrombolytic removal of intraventricular haemorrhage in treatment of severe stroke (CLEAR III). Lancet. 2017;389(10069):603–611.",
  "Anderson CS, Heeley E, Huang Y, et al. Rapid blood-pressure lowering in patients with acute intracerebral hemorrhage (INTERACT2). N Engl J Med. 2013;368(25):2355–2365.",
  "Qureshi AI, Palesch YY, Barsan WG, et al. Intensive blood-pressure lowering in patients with acute cerebral hemorrhage (ATACH-2). N Engl J Med. 2016;375(11):1033–1043.",
  "Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH). Lancet. 2016;387(10038):2605–2613.",
  "Vahedi K, Hofmeijer J, Juettler E, et al. Early decompressive surgery in malignant infarction of the middle cerebral artery: a pooled analysis of three randomised controlled trials. Lancet Neurol. 2007;6(3):215–222.",
  "Jüttler E, Unterberg A, Woitzik J, et al. Hemicraniectomy in older patients with extensive middle-cerebral-artery stroke (DESTINY II). N Engl J Med. 2014;370(12):1091–1100.",
  "Spetzler RF, Martin NA. A proposed grading system for arteriovenous malformations. J Neurosurg. 1986;65(4):476–483.",
  "Mohr JP, Parides MK, Stapf C, et al. Medical management with or without interventional therapy for unruptured brain arteriovenous malformations (ARUBA). Lancet. 2014;383(9917):614–621.",
  "Miyamoto S, Yoshimoto T, Hashimoto N, et al. Effects of extracranial–intracranial bypass for patients with hemorrhagic moyamoya disease: results of the Japan Adult Moyamoya Trial. Stroke. 2014;45(5):1415–1421."
],
cheat:[
 {h:"SAH grades", tbl:{head:["","Hunt–Hess","WFNS"], rows:[["I","Mild headache","GCS 15"],["II","Severe headache, stiff neck","GCS 13–14, no deficit"],["III","Drowsy, mild deficit","GCS 13–14 + deficit"],["IV","Stupor, hemiparesis","GCS 7–12"],["V","Coma, posturing","GCS 3–6"]]}},
 {h:"SAH first days", ul:["Secure early; reverse anticoagulants; control BP","Nimodipine 60 mg every 4 h × 21 days","EVD for hydrocephalus; re-grade afterwards","Normal volume; never fluid-restrict","DCI days 3–14: exclude hydrocephalus, sodium, seizure, rebleed"]},
 {h:"ICH", ul:["ICH score: GCS, volume 30+, IVH, infratentorial, age 80+","SBP about 140, not below 130","Cerebellar 15 mL+, hydrocephalus or brainstem compression → evacuate","Lobar 30–80 mL within 24 h → ask about minimally invasive surgery (ENRICH)","No platelets for aspirin unless surgery (PATCH)"]},
 {h:"Malignant MCA and AVMs", ul:["Hemicraniectomy within 48 h, before herniation; mRS talk with family","Spetzler–Martin: size (1–3), eloquent (1), deep drainage (1)","ARUBA: watch many unruptured AVMs","Moyamoya: no hyperventilation, no hypotension"]}
]
});
})();
