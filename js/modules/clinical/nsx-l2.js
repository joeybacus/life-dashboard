/* Neurosurgery Essentials, Level 2: Neurosurgical emergencies.
   Traumatic brain injury (EDH, SDH acute and chronic, contusions, DAI), tiered ICP management, acute hydrocephalus,
   spinal cord compression, cauda equina syndrome, spinal trauma and cervical spine clearance.
   Sources: Greenberg (10th ed.); Brain Trauma Foundation 4th ed. (2016) and surgical guidelines (2006); SIBICC
   consensus (2019); Canadian CT Head Rule, NEXUS and Canadian C-spine Rule papers; EAST cervical spine guideline (2015);
   AANS/CNS acute cervical spine and spinal cord injury guidelines (2013); AO Spine guidelines; the trial papers in the
   table. Our own words. See the format notes in nsx-data.js. */
(function () {
"use strict";

window.NSXDATA.level(2, {
title:"Neurosurgical emergencies", sub:"Trauma, raised ICP, hydrocephalus and the compressed cord", mins:80,
goals:[
  "Decide who needs a CT after head injury and recognize the CT lesions that need an operation (BTF surgical criteria)",
  "Recognize chronic subdural hematoma and know what changes its management (drain, steroids, embolization)",
  "Run a tiered plan for raised ICP and explain what DECRA, RESCUEicp, Eurotherm and BEST-TRIP showed",
  "Recognize acute hydrocephalus and know when a ventricular drain is needed and when an LP is dangerous",
  "Recognize spinal cord compression and cauda equina syndrome early, and act within hours",
  "Clear the cervical spine with NEXUS or the Canadian C-spine Rule and start care for acute spinal cord injury"
],
blocks:[
 /* ---------------- module 1 ---------------- */
 {mod:"Traumatic brain injury"},
 {p:"Two injuries happen in TBI. The <b>primary injury</b> is done at impact. The <b>secondary injury</b> comes over the next hours and days from hypotension, hypoxia, rising ICP, expanding hematomas, seizures, fever and low sodium. Neurosurgery removes mass lesions and controls pressure; everyone else prevents the secondary insults."},
 {tbl:{head:["Severity","GCS","Usual pathway"], rows:[
   ["Mild","13–15","CT by a decision rule; observation; discharge advice. Watch anticoagulated and older patients"],
   ["Moderate","9–12","CT, admission, frequent neuro checks; neurosurgical opinion"],
   ["Severe","3–8","Airway, ICU, neurosurgery, ICP monitoring where available"]]}},
 {h:"Who needs a CT: the Canadian CT Head Rule"},
 {p:"For adults with minor head injury (GCS 13–15 with witnessed loss of consciousness, amnesia or disorientation). CT is needed if <b>any</b> factor is present."},
 {tbl:{head:["Risk","Factor"], rows:[
   ["High (may need neurosurgery)","GCS below 15 two hours after the injury"],
   ["","Suspected open or depressed skull fracture"],
   ["","Any sign of skull base fracture: hemotympanum, raccoon eyes, Battle sign, CSF from nose or ear"],
   ["","Vomiting two or more times"],
   ["","Age 65 or over"],
   ["Medium (brain injury on CT)","Amnesia for more than 30 minutes before the impact"],
   ["","Dangerous mechanism: pedestrian hit by a vehicle, ejected from a vehicle, fall from more than 3 feet (about 1 m) or 5 stairs"]],
   cap:"The rule was not derived for patients on anticoagulants, with a seizure, under 16, or without loss of consciousness, amnesia or disorientation."}},
 {trap:"Anticoagulants and antiplatelets change everything. Most guidelines advise a CT for any head injury in a patient on an anticoagulant, even if they look well, and a low threshold for a repeat scan if anything changes."},
 {h:"Mass lesions and when they need an operation"},
 {fig:"edhsdh"},
 {tbl:{head:["Lesion","Operate when","Can be watched when"], rows:[
   ["Epidural hematoma","Volume over 30 mL, whatever the GCS. GCS under 9 with a unilateral dilated pupil: as soon as possible","Under 30 mL, under 15 mm thick, under 5 mm shift, GCS over 8, no focal deficit, with serial CT in a neurosurgical centre"],
   ["Acute subdural hematoma","Thicker than 10 mm or shift over 5 mm, whatever the GCS. Smaller but GCS under 9 with a fall of 2 or more points, a dilated or fixed pupil, or ICP over 20 mmHg","Thin, little shift, stable exam: ICP monitoring if GCS under 9"],
   ["Contusion or traumatic ICH","Deterioration from the lesion, mass effect on CT, or uncontrollable ICP. GCS 6–8 with a frontal or temporal contusion over 20 mL and shift of 5 mm or more or compressed cisterns. Any lesion over 50 mL","No mass effect, controlled ICP, stable exam, with close monitoring and repeat CT (contusions often grow in the first day)"],
   ["Posterior fossa mass","Mass effect: distorted or effaced fourth ventricle, compressed basal cisterns, obstructive hydrocephalus, or neurological decline","No mass effect and stable"],
   ["Depressed skull fracture","Open fracture depressed more than the skull thickness","Closed, or open with no dural tear, little depression (under 1 cm), no frontal sinus, no big hematoma, air or contamination"]],
   cap:"Brain Trauma Foundation surgical guidelines (Bullock et al., 2006). The neurosurgeon makes the final call; these are the triggers to call them."}},
 {now:{ul:["Epidural hematoma of any size with a falling GCS or a new pupil change","Any traumatic mass lesion over the surgical thresholds above","Posterior fossa hematoma with fourth ventricle effacement or hydrocephalus","Open depressed fracture, or CSF leak with pneumocephalus","GCS 8 or less after head injury (for ICP monitoring and a plan)"]}},
 {wait:{ul:["Airway and breathing: intubate if GCS is 8 or less or falling; SpO₂ above 90% (most units aim higher); normal CO₂","Blood pressure: systolic at least 100 mmHg (age 50–69) or 110 mmHg (15–49 or over 70); treat hypotension before anything else","Head up 30°, neck straight, collar not tight; cervical spine precautions until cleared","Reverse anticoagulants and correct platelets as your protocol says (details in Level 5)","Osmotherapy only for signs of herniation; no steroids","Keep normal temperature, glucose and sodium; treat seizures; send a group and screen"]}},
 {h:"Diffuse axonal injury"},
 {p:"Rotational acceleration shears axons at the grey–white junction, the corpus callosum and the dorsolateral upper brainstem. The patient is deeply unconscious from the moment of injury, yet the CT can look almost normal, with only small hemorrhages in those places. MRI (susceptibility-weighted and diffusion sequences) shows far more. Treatment is the ICP and secondary-injury care in this level; there is nothing to evacuate."},
 {pearl:"Deep coma from the moment of injury with a near-normal CT points to diffuse axonal injury. A lucid interval followed by decline points to an expanding mass lesion."},
 {h:"Chronic subdural hematoma"},
 {p:"The neurologist often meets this one first. It is a disease of older people, especially those on antithrombotic drugs or with alcohol use or brain atrophy, after a fall that may have been trivial or forgotten. It presents over days to weeks with headache, confusion, falls, gait change, hemiparesis or speech disturbance, and sometimes with brief spells that look exactly like TIAs or focal seizures."},
 {ul:[
   "<b>Surgery</b> (burr-hole drainage) for symptoms with mass effect. Leaving a <b>subdural drain</b> for a day or two after burr-hole drainage halved recurrence and lowered 6-month mortality in a randomized trial (Santarius, 2009).",
   "<b>Dexamethasone</b> is not a substitute: in the Dex-CSDH trial it gave fewer good outcomes than placebo.",
   "<b>Middle meningeal artery embolization</b> added to surgery reduced recurrence needing another operation in recent trials (EMBOLISE, MAGIC-MT; 2024). Availability varies.",
   "Small, symptom-free collections can be watched with repeat imaging, with a plan about the antithrombotic drug."]},
 {trap:"A \"TIA\" in an older patient on an anticoagulant who fell weeks ago may be a chronic subdural. Scan before you start or intensify antithrombotics or give a thrombolytic."},
 {h:"Drugs in TBI: what helps and what harms"},
 {tbl:{head:["Drug","Evidence","Use"], rows:[
   ["Corticosteroids","CRASH (2004): methylprednisolone increased deaths","Never for TBI"],
   ["Tranexamic acid","CRASH-3 (2019): given within 3 hours, fewer head-injury deaths in mild-to-moderate TBI; no clear benefit in severe TBI or with unreactive pupils","Consider within 3 hours, per local protocol"],
   ["Phenytoin for 7 days","Temkin (1990): fewer early (first-week) seizures, no effect on late epilepsy","BTF: to prevent early seizures only; levetiracetam is widely used instead"],
   ["Mannitol, hypertonic saline","Lower ICP quickly; no trial shows a better long-term outcome with either","Bolus for raised ICP or herniation signs, not on a schedule"]]}},

 /* ---------------- module 2 ---------------- */
 {mod:"Tiered management of raised ICP"},
 {p:"Raised ICP is treated in steps, from the safest to the riskiest, moving up only when the step below fails. The 2019 SIBICC consensus (Seattle International Severe Traumatic Brain Injury Consensus Conference) gives the most-used version for patients with an ICP monitor. At every tier, look for a <b>surgical cause</b> first: a rising ICP is a reason to repeat the CT."},
 {tbl:{head:["Tier","Measures"], rows:[
   ["0 · Basics for every severe TBI","ICU, intubation and ventilation, frequent neuro and pupil checks, head up 30–45°, pain relief and sedation to prevent agitation and ventilator fighting, prevent fever, CPP at least 60 mmHg, hemoglobin above 7 g/dL, avoid low sodium, keep the head midline and collar loose, arterial line, SpO₂ 94% or more"],
   ["1","CPP 60–70 mmHg; more analgesia and sedation; PaCO₂ at the low end of normal (35–38 mmHg); mannitol (0.25–1 g/kg) or hypertonic saline as intermittent boluses; drain CSF if there is an EVD (or place one); consider EEG"],
   ["2","Mild hypocapnia (PaCO₂ 32–35 mmHg); neuromuscular paralysis if it helps; a MAP challenge to test autoregulation, then raise CPP with fluids or vasopressors if autoregulation is intact"],
   ["3","Barbiturate coma (pentobarbital or thiopental) titrated to ICP; secondary decompressive craniectomy; mild hypothermia (35–36 °C)"],
   ["Not recommended","Mannitol infusion, scheduled hypertonic saline, lumbar CSF drainage, steroids, PaCO₂ below 30 mmHg, routine CPP above 90 mmHg, routine cooling below 35 °C"]],
   cap:"Adapted from the SIBICC algorithm (Hawryluk et al., 2019). Your unit's protocol takes precedence."}},
 {key:"What the trials showed: early decompressive craniectomy for moderately raised ICP (DECRA) lowered ICP but did not improve outcome; last-tier craniectomy for refractory ICP (RESCUEicp) saved lives but more survivors were severely disabled; hypothermia to lower ICP (Eurotherm3235) made outcomes worse; and treatment guided by an ICP monitor was not better than a careful exam-and-imaging protocol (BEST-TRIP)."},
 {pearl:"Craniectomy decisions are about values as well as numbers. RESCUEicp turned deaths into survival with dependency for many patients. Talk with the family about what the patient would consider an acceptable outcome before the last tier, not after."},
 {setting:{t:"No ICP monitor", p:"BEST-TRIP was run in Bolivia and Ecuador. Its comparison arm (imaging and clinical examination, ICE) is a usable model where monitors are not available: a baseline CT and a repeat CT within 48 hours, then treatment of presumed raised ICP for clinical or CT signs (falling GCS, pupil changes, compressed cisterns, shift) with hyperosmolar therapy and the basic measures, and further imaging when the patient changes. What the trial does not show is that ICP data are useless; it shows the protocol matters."}},
 {now:"ICP above 22 mmHg that does not settle with tier 0–1 measures; a new or growing lesion on repeat CT; any herniation sign. Each of these is a neurosurgical decision about evacuation, a ventricular drain or a craniectomy.",},

 /* ---------------- module 3 ---------------- */
 {mod:"Acute hydrocephalus"},
 {p:"Hydrocephalus becomes an emergency when CSF outflow is blocked suddenly. The ventricles enlarge, pressure rises and the patient can die quickly, especially with a fourth ventricle or foramen of Monro block. It is one of the few causes of coma that a ventricular drain can reverse within minutes."},
 {tbl:{head:["Cause","Clue"], rows:[
   ["Intraventricular or subarachnoid hemorrhage","Blood in the ventricles or basal cisterns; drowsiness hours to days after the bleed"],
   ["Cerebellar hemorrhage or infarct","Vertigo, vomiting, ataxia, then drowsiness and gaze palsies as the fourth ventricle is squeezed"],
   ["Colloid cyst of the third ventricle","Positional headache, drop attacks; risk of sudden death"],
   ["Tumour (posterior fossa, pineal, intraventricular)","Morning headache and vomiting over weeks, then sudden decline"],
   ["Meningitis (especially tuberculous)","Fever, cranial nerve palsies, basal enhancement"],
   ["Shunt failure","A shunt in place; headache, vomiting, drowsiness (Level 4)"]]}},
 {ul:[
   "<b>Bedside:</b> headache, vomiting, falling consciousness, papilledema, sixth nerve palsies, impaired upgaze with lid retraction and convergence–retraction nystagmus (dorsal midbrain), then Cushing response.",
   "<b>CT:</b> enlarged and rounded temporal horns (an early sign), ballooned frontal horns and third ventricle, effaced sulci, and low density around the ventricles from CSF forced into white matter (transependymal flow).",
   "<b>Treatment:</b> an external ventricular drain (EVD) placed by neurosurgery, then treatment of the cause. Posterior fossa masses often need suboccipital decompression as well; endoscopic third ventriculostomy is an option for some obstructive causes (Level 4)."]},
 {ph:"Axial CT: acute obstructive hydrocephalus with enlarged temporal horns and periventricular low density. Add a de-identified image."},
 {now:{ul:["Enlarged ventricles with drowsiness, vomiting or upgaze palsy","Cerebellar hemorrhage or infarct with a squeezed fourth ventricle, hydrocephalus or a falling GCS","Known shunt with headache, vomiting and drowsiness","Colloid cyst with headache or reduced consciousness"]}},
 {wait:{ul:["Airway first if consciousness is falling","Head up 30°, avoid hypercapnia, treat vomiting and keep NPO for theatre","Do not do a lumbar puncture: with an obstructive block it can cause herniation","Stop and reverse antithrombotics if a drain is likely","Watch pupils and breathing closely: deterioration can be sudden"]}},
 {trap:"In a cerebellar stroke, a ventricular drain alone can pull the cerebellum upward through the tentorial notch. Neurosurgery often combines it with posterior fossa decompression; let them decide the order."},

 /* ---------------- module 4 ---------------- */
 {mod:"Spinal cord compression and cauda equina"},
 {h:"Spinal cord compression"},
 {p:"Common causes: metastases (breast, lung, prostate, kidney, myeloma, lymphoma), spinal epidural abscess, epidural hematoma (anticoagulants, after spinal procedures), disc or spondylosis, trauma. The usual order is pain first, then weakness and sensory change, then sphincter loss. The best predictor of walking after treatment is walking before it, so the aim is diagnosis while the patient still walks."},
 {tbl:{head:["Cause","Look for","Neurosurgery adds"], rows:[
   ["Metastatic cord compression","Known or unknown cancer; back pain worse lying down or at night; band-like thoracic pain","Decompression and stabilization for selected patients; spinal stability scoring (SINS)"],
   ["Spinal epidural abscess","Back pain, fever and a deficit (all three together in only a minority); injecting drug use, diabetes, recent spinal procedure, bacteremia; raised CRP and ESR","Drainage plus antibiotics; blood cultures before antibiotics if they do not delay treatment"],
   ["Spinal epidural hematoma","Sudden severe back pain then weakness, on anticoagulants or after LP or epidural","Urgent evacuation; outcome depends on time to surgery"],
   ["Trauma","Mechanism, neck or back pain, deficit","Alignment, decompression and fixation"]]}},
 {p:"In metastatic compression, Patchell's trial (2005) showed that surgery followed by radiotherapy kept more patients walking, and for longer, than radiotherapy alone in selected patients (one level of compression, not very radiosensitive tumours, not paraplegic for more than 48 hours). The <b>Spinal Instability Neoplastic Score</b> (SINS, 0–18) helps decide who needs fixation: 0–6 stable, 7–12 possibly unstable, 13–18 unstable."},
 {now:{ul:["New weakness, a sensory level or sphincter change with back pain","Back pain plus fever or known infection with any neurological sign","Sudden back pain with deficit in an anticoagulated patient or after a spinal procedure","Known spinal metastasis with new neurological symptoms"]}},
 {wait:{ul:["Whole-spine MRI as an emergency (with contrast if infection or tumour is suspected)","Malignant compression: dexamethasone per protocol (commonly 16 mg a day) with gastric protection and glucose checks; tell oncology","Infection: blood cultures, then antibiotics; do not give steroids","Flat bed rest and log-roll until stability is known; VTE prevention when safe","Bladder scan or catheter; bowel care; pressure care","Chart power, sensory level and sphincters with the time, so a change is visible"]}},
 {h:"Cauda equina syndrome"},
 {p:"Compression of the lumbosacral roots below the conus, most often by a large central lumbar disc (L4–5 or L5–S1); also tumour, abscess, hematoma or spinal stenosis. It is a clinical diagnosis to confirm with an emergency MRI. Waiting for painless retention means waiting too long."},
 {tbl:{head:["Feature","Notes"], rows:[
   ["Back pain and bilateral or alternating sciatica","Red flag in a patient who had one-sided sciatica"],
   ["Saddle numbness","Perineum, buttocks, inner thighs; test pinprick, do not just ask"],
   ["Bladder","Early: altered sensation, hesitancy, poor stream, straining (CES-incomplete). Late: painless retention with overflow (CES with retention)"],
   ["Bowel and sexual","Reduced anal tone or squeeze, loss of anal sensation; erectile or genital sensory change"],
   ["Legs","Lower motor neuron weakness, reduced ankle reflexes; can be mild"]]}},
 {now:"Any one of: new saddle numbness, new bladder or bowel disturbance, or bilateral sciatica, with back pain. Arrange emergency MRI and call the spinal surgeon at the same time; do not wait for the scan to call.",},
 {wait:{ul:["Post-void bladder scan; catheterize if in retention, and record the volume","Document saddle sensation, anal tone and squeeze, and leg power with the time","Keep nil by mouth if surgery is likely; stop and reverse antithrombotics","Analgesia; VTE prevention when cleared"]}},
 {pearl:"Patients operated on while the cauda equina syndrome is still incomplete (before painless retention) have much better bladder outcomes. Earlier decompression is generally associated with better outcomes, although the best data are observational [VERIFY: Ahn 2000 meta-analysis supported decompression within 48 hours; current UK pathways aim for much faster imaging and surgery]."},

 /* ---------------- module 5 ---------------- */
 {mod:"Spinal trauma and cervical spine clearance"},
 {h:"Who needs imaging"},
 {p:"<b>NEXUS</b>: no imaging is needed if all five are true: no midline posterior neck tenderness, no intoxication, normal alertness, no focal neurological deficit and no painful distracting injury. The <b>Canadian C-spine Rule</b> was more sensitive when the two were compared head to head (Stiell, 2003)."},
 {fig:"ccr"},
 {ul:[
   "<b>CT</b> is the first test in adults who need imaging; plain films miss too much.",
   "<b>Obtunded patients:</b> the EAST guideline (2015) suggests removing the collar after a negative high-quality cervical CT alone; many units still add MRI in selected cases. Follow your protocol.",
   "<b>MRI</b> when there is a neurological deficit, a deficit that does not match the CT, or suspected ligament or disc injury."]},
 {h:"Acute spinal cord injury"},
 {tbl:{head:["ASIA grade","Meaning"], rows:[
   ["A · Complete","No motor or sensory function in the sacral segments S4–S5"],
   ["B · Sensory incomplete","Sensation kept below the level including S4–S5; no motor function more than three levels below the motor level"],
   ["C · Motor incomplete","Motor function kept below the level; more than half of key muscles below it are weaker than grade 3"],
   ["D · Motor incomplete","At least half of key muscles below the level are grade 3 or better"],
   ["E · Normal","Normal sensation and power in someone who had a deficit"]],
   cap:"International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI). Sacral sparing decides complete versus incomplete, so examine perianal sensation and anal contraction."}},
 {fig:"cord"},
 {ul:[
   "<b>Neurogenic shock</b> (injury at T6 or above): low blood pressure with a slow pulse and warm limbs, from loss of sympathetic tone. Treat with fluids and a vasopressor with alpha and beta effects such as norepinephrine; atropine for symptomatic bradycardia. Rule out bleeding first.",
   "<b>Spinal shock</b> is different: temporary loss of reflexes and tone below the injury, lasting days to weeks.",
   "<b>Breathing:</b> the diaphragm is C3–C5. Injuries at C5 and above can fail over hours to days; follow vital capacity and intubate early if it falls.",
   "<b>Blood pressure:</b> AANS/CNS guidelines (2013) suggest keeping mean arterial pressure at 85–90 mmHg for the first 7 days. The 2024 AO Spine update suggests a MAP of at least 75–80 mmHg and no higher than 90–95 mmHg for 3–7 days [VERIFY: exact AO Spine 2024 wording and ranges].",
   "<b>Steroids:</b> high-dose methylprednisolone (NASCIS protocols) is not routine. The AANS/CNS guideline recommends against it; the AO Spine guideline suggests it as an option within 8 hours. Know your unit's position.",
   "<b>Early decompression:</b> surgery within 24 hours was associated with better neurological recovery in an observational study (STASCIS, 2012), and AO Spine guidelines suggest early surgery."]},
 {now:{ul:["Any neurological deficit after spinal trauma","Fracture or malalignment on CT, even without a deficit","A deficit that worsens, or one that does not match the CT","Central cord syndrome in an older patient (a decision about early surgery)"]}},
 {wait:{ul:["Keep the spine immobilized and log-roll; collar sized correctly and not tight","MAP targets as above; treat hypotension (bleeding first, then neurogenic shock)","Watch breathing and vital capacity in cervical injuries","Catheterize; prevent pressure sores from the first hour; VTE prevention when safe","Document the ASIA examination with the time"]}},
 {setting:{ul:["No MRI: CT with careful reformats; CT myelography where available; transfer early if the deficit is unexplained","No spine surgeon on site: immobilize, treat blood pressure and breathing, document the neurological exam, send the images and transfer; do not delay transfer for further imaging","No ICU bed: high cervical injuries still need someone watching breathing closely, because they can tire over hours"]}}
],
pearls:[
  "BTF surgical triggers to know by heart: epidural over 30 mL, subdural over 10 mm or shift over 5 mm, contusion over 50 mL.",
  "Deep coma from impact with a near-normal CT suggests diffuse axonal injury; decline after a lucid interval suggests a growing mass lesion.",
  "Leaving a drain after burr-hole drainage of a chronic subdural reduces recurrence; dexamethasone does not help.",
  "A rising ICP is a reason to repeat the CT before climbing the treatment ladder.",
  "Never steroids in TBI; tranexamic acid within 3 hours may help mild-to-moderate TBI.",
  "In spinal compression, walking before treatment predicts walking after it: image the whole spine early.",
  "Ask about saddle numbness and bladder symptoms in every patient with back pain and bilateral leg symptoms, and examine perianal sensation."
],
pitfalls:[
  "Doing an LP in a drowsy patient with obstructive hydrocephalus or a posterior fossa mass.",
  "Calling a chronic subdural a TIA and starting or increasing antithrombotics.",
  "Waiting for painless urinary retention before calling a cauda equina syndrome.",
  "Giving steroids for spinal epidural abscess, or giving antibiotics before blood cultures when there is time to take them.",
  "Treating neurogenic shock with fluids alone, or assuming hypotension is neurogenic before excluding bleeding.",
  "Long hyperventilation or deep cooling to control ICP: both were harmful or unhelpful in trials.",
  "Applying the Canadian C-spine Rule to patients it excludes (GCS under 15, unstable, under 16, known spine disease)."
],
trials:[
  {t:"Canadian CT Head Rule (Stiell et al., Lancet 2001)", q:"Which adults with minor head injury need CT?", r:"Five high-risk and two medium-risk factors identified nearly all patients needing neurosurgery or with important CT findings", i:"Fewer unnecessary CTs; not for anticoagulated patients"},
  {t:"NEXUS (Hoffman et al., NEJM 2000)", q:"Can five clinical criteria rule out cervical spine injury?", r:"Patients meeting all five criteria almost never had an important injury (sensitivity about 99.6%)", i:"No imaging for low-risk patients"},
  {t:"Canadian C-spine Rule (Stiell et al., JAMA 2001; NEJM 2003)", q:"Which alert, stable trauma patients need cervical imaging? Is it better than NEXUS?", r:"High-risk, low-risk and neck-rotation steps; in the head-to-head study it was more sensitive than NEXUS and led to less imaging", i:"Preferred rule for alert, stable adults"},
  {t:"BTF surgical guidelines (Bullock et al., Neurosurgery 2006)", q:"Which traumatic mass lesions need evacuation?", r:"Size, shift and GCS criteria for epidural, subdural, parenchymal and posterior fossa lesions and depressed fractures", i:"The thresholds in this level"},
  {t:"CRASH (Lancet 2004)", q:"Do corticosteroids help after head injury?", r:"Methylprednisolone increased death compared with placebo", i:"No steroids in TBI"},
  {t:"CRASH-3 (Lancet 2019)", q:"Does tranexamic acid within 3 hours of TBI reduce head-injury death?", r:"Reduced head-injury death in mild-to-moderate TBI; no clear effect in severe TBI or with unreactive pupils; earlier was better", i:"Consider within 3 hours in mild-to-moderate TBI"},
  {t:"Temkin et al., NEJM 1990", q:"Does phenytoin prevent post-traumatic seizures?", r:"Fewer seizures in the first week; no reduction in later seizures", i:"Seizure prophylaxis for 7 days only"},
  {t:"BEST-TRIP (Chesnut et al., NEJM 2012)", q:"Does ICP-monitor-guided care beat care guided by imaging and clinical exam?", r:"No significant difference in 6-month functional and cognitive outcome (Bolivia and Ecuador)", i:"A structured exam-and-imaging protocol is reasonable where monitors are unavailable"},
  {t:"DECRA (Cooper et al., NEJM 2011)", q:"Does early bifrontal decompressive craniectomy help diffuse TBI with ICP above 20 mmHg despite first-tier care?", r:"Lower ICP and shorter ICU stay, but worse functional outcome at 6 months", i:"Not for early, moderately raised ICP"},
  {t:"RESCUEicp (Hutchinson et al., NEJM 2016)", q:"Does last-tier craniectomy help refractory ICP above 25 mmHg?", r:"Lower 6-month mortality, but more survivors in a vegetative state or severely disabled", i:"An option at the last tier after a frank conversation about outcomes"},
  {t:"Eurotherm3235 (Andrews et al., NEJM 2015)", q:"Does hypothermia (32–35 °C) to lower ICP improve outcome?", r:"Lower ICP but worse functional outcome; stopped early", i:"No routine cooling to treat ICP"},
  {t:"SIBICC consensus (Hawryluk et al., Intensive Care Med 2019)", q:"How should raised ICP be treated step by step?", r:"Expert tiered algorithm (tiers 0–3) with a list of measures to avoid", i:"The ladder in this level"},
  {t:"Santarius et al., Lancet 2009", q:"Does a drain after burr-hole drainage of chronic subdural hematoma help?", r:"Recurrence roughly halved and 6-month mortality lower with a drain", i:"Drain after burr-hole drainage when safe"},
  {t:"Dex-CSDH (Hutchinson et al., NEJM 2020)", q:"Does dexamethasone improve chronic subdural outcome?", r:"Fewer favourable outcomes at 6 months than placebo, though fewer repeat operations", i:"No routine dexamethasone"},
  {t:"EMBOLISE (Davies et al., NEJM 2024)", q:"Does middle meningeal artery embolization added to surgery reduce recurrence?", r:"Less recurrence or progression needing repeat surgery, with similar complications [VERIFY: confirm figures in the paper]", i:"Adjunct where available; MAGIC-MT (2024) pointed the same way"},
  {t:"Patchell et al., Lancet 2005", q:"Surgery plus radiotherapy or radiotherapy alone for metastatic cord compression?", r:"More patients walked after treatment and kept walking longer with surgery plus radiotherapy (selected patients)", i:"Early spine surgery referral for suitable patients"},
  {t:"STASCIS (Fehlings et al., PLoS One 2012)", q:"Is decompression within 24 hours of cervical cord injury better?", r:"More patients improved by 2 or more ASIA grades with early surgery (observational)", i:"Early decompression where feasible"}
],
cases:[
 {id:"n2a", title:"The forgotten fall",
  stem:"A 79-year-old woman on apixaban for atrial fibrillation is brought in by her daughter: for two weeks she has been muddled, has headaches and has twice dropped things from her right hand. This morning she could not find her words for ten minutes. The emergency team calls you about a possible TIA.",
  steps:[
   {h:"First thought", p:"She is drowsy but obeys commands, with mild right pronator drift and word-finding pauses. The daughter remembers a fall in the garden about a month ago.",
    q:{q:"What should happen before anything else?", o:["Non-contrast CT head","Increase her anticoagulant","Start aspirin as well","Thrombolysis assessment"], why:"Fluctuating focal symptoms, confusion and headache weeks after a fall in an anticoagulated older person: chronic subdural hematoma until proven otherwise. Image before changing any antithrombotic."}},
   {h:"CT head", p:"Left convexity mixed-density (mostly low density with some brighter layers) subdural collection 19 mm thick, midline shift 8 mm.",
    q:{q:"Which management is best?", o:["Call neurosurgery for burr-hole drainage with a subdural drain, and reverse the apixaban","Dexamethasone and review in two weeks","Observe with repeat CT in a month","Restart apixaban and add levetiracetam"], why:"A symptomatic chronic subdural with mass effect needs drainage; a drain after burr holes lowers recurrence. Dexamethasone gave worse outcomes in Dex-CSDH. Anticoagulant reversal is needed before surgery."}},
   {h:"While you wait", ul:["Stop apixaban; time of last dose and renal function; reversal per protocol (Level 5)","Neuro observations with GCS as E, V, M and pupils","Treat seizures if they occur; prophylaxis is not routine","Ask neurosurgery whether middle meningeal artery embolization is available as an adjunct"]},
   {h:"After surgery", p:"Her speech and drift resolve within two days. The family asks when the anticoagulant can be restarted.",
    ul:["This is a balance of recurrence against stroke risk, made jointly with neurosurgery and usually after a follow-up scan; Level 5 covers timing.","Document the fall and ask about the cause: syncope, gait, vision, alcohol, medicines."]}
  ],
  teach:["Transient focal spells in an older anticoagulated patient can be a chronic subdural: scan first.","Burr-hole drainage with a drain is the standard; dexamethasone is not a substitute.","Anticoagulant restart timing is a shared decision with neurosurgery."]},
 {id:"n2b", title:"Climbing the ladder",
  stem:"A 28-year-old man was hit by a car. GCS on arrival E1 V1 M4 = 6, pupils equal and reactive. CT: scattered small contusions, compressed basal cisterns, no mass lesion over 25 mL, shift 2 mm. He is intubated and a parenchymal ICP monitor is placed.",
  steps:[
   {h:"Classify the CT", q:{q:"Which Marshall class is this?", o:["III (diffuse injury with swelling)","II","IV","VI"], why:"Compressed cisterns, shift under 5 mm and no mass lesion over 25 mL is Marshall III, a class with a worse outlook than II."}},
   {h:"Hour 6", p:"ICP 27 mmHg. Head up 30°, sedated with propofol and fentanyl, normothermic, PaCO₂ 39 mmHg, sodium 141, MAP 85.",
    q:{q:"What is the best next step?", o:["Check the collar and head position, deepen sedation, give a hypertonic saline or mannitol bolus, and arrange a repeat CT","Start barbiturate coma straight away","Cool to 33 °C","Hyperventilate to a PaCO₂ of 25 mmHg"], why:"Tier 1 measures first, and a rising ICP should prompt a repeat CT for a new or growing lesion. Deep hyperventilation and cooling are not recommended; barbiturates are tier 3."}},
   {h:"Day 2", p:"The repeat CT shows no new mass lesion. Despite tier 1 and 2 measures, including CSF drainage through a new EVD and mild hypocapnia, ICP stays above 25 mmHg for several hours.",
    q:{q:"What does the evidence say about decompressive craniectomy now?", o:["As a last-tier option it lowers mortality (RESCUEicp) but more survivors are severely disabled; discuss with the family","It improves functional outcome when done early for any ICP above 20 (DECRA)","It has no effect on mortality","It is contraindicated in diffuse injury"], why:"RESCUEicp studied exactly this situation: fewer deaths but more vegetative and severely disabled survivors. DECRA, earlier and for lower ICP, showed worse function."}},
   {h:"If there were no ICP monitor", ul:["Treat presumed raised ICP on clinical and CT signs: GCS, pupils, cisterns and shift","Baseline CT and a repeat within 48 hours, and sooner if he changes (the BEST-TRIP ICE approach)","Hyperosmolar therapy for signs of raised ICP; keep the tier 0 basics perfect"]}
  ],
  teach:["Climb the ladder one step at a time, and repeat the CT when ICP rises.","Know what each trial showed: DECRA (early craniectomy: worse function), RESCUEicp (late craniectomy: fewer deaths, more disability), Eurotherm (cooling: harm).","Without a monitor, a disciplined exam-and-imaging protocol is evidence-based (BEST-TRIP)."]},
 {id:"n2c", title:"Sciatica in both legs",
  stem:"A 41-year-old warehouse worker has had left sciatica for a week. Since last night the pain is in both legs, and this morning he found it hard to start passing urine. He is referred to you as \"possible Guillain–Barré\" because his legs feel weak.",
  steps:[
   {h:"Examine", p:"Bilateral L5 and S1 weakness (4/5), absent ankle reflexes, reduced pinprick over the perineum and inner buttocks, reduced anal squeeze. Bladder scan after voiding: a large residual volume.",
    q:{q:"Most likely diagnosis?", o:["Cauda equina syndrome from a central lumbar disc","Guillain–Barré syndrome","Conus medullaris infarct","Functional weakness"], why:"Back pain with sciatica becoming bilateral, saddle sensory loss, reduced anal tone and urinary hesitancy with a residual volume: cauda equina syndrome. GBS does not cause saddle anaesthesia with early sphincter loss and a pain onset like this."}},
   {h:"Act", q:{q:"What do you do now?", o:["Emergency lumbar MRI and call the spinal surgeon at the same time","Outpatient MRI and physiotherapy","Nerve conduction studies tomorrow","IV immunoglobulin"], why:"Suspected cauda equina syndrome needs emergency MRI and a surgeon involved from the start; bladder outcome depends on decompression before painless retention."}},
   {h:"MRI", p:"A large central L4–5 disc extrusion filling most of the canal.",
    ul:["Urgent decompression (discectomy) by the spinal team","Catheterize and record the volume; nil by mouth; document perineal sensation and anal tone with the time","Explain the bladder, bowel and sexual function risks honestly to the patient"]}
  ],
  teach:["Sciatica that becomes bilateral is a red flag.","Examine perianal sensation and anal tone yourself; ask about bladder sensation and stream, not only incontinence.","Incomplete cauda equina syndrome is the window: operating before painless retention gives better bladder outcomes."]}
],
quiz:[
 {q:"A 70-year-old has minor head injury with brief loss of consciousness, GCS 15, not anticoagulated, no other risk factors. Under the Canadian CT Head Rule:", o:["CT is needed because age 65 or over is a high-risk factor","No CT is needed","CT only if vomiting twice","CT only if amnesia over 30 minutes"], why:"Age 65 or over is a high-risk factor on its own."},
 {q:"Which traumatic epidural hematoma should be evacuated whatever the GCS?", o:["Volume over 30 mL","Thickness over 5 mm","Any temporal epidural","Volume over 10 mL"], why:"BTF surgical guidelines: epidural hematoma over 30 mL should be evacuated regardless of GCS."},
 {q:"An acute subdural hematoma 12 mm thick with 4 mm shift in a patient with GCS 14:", o:["Meets surgical criteria (thicker than 10 mm)","Can always be watched because GCS is 14","Needs surgery only if GCS falls below 9","Needs dexamethasone"], why:"Subdural thicker than 10 mm or shift over 5 mm: evacuation is recommended regardless of GCS."},
 {q:"Which statement about chronic subdural hematoma is correct?", o:["A subdural drain after burr-hole drainage reduces recurrence","Dexamethasone improves 6-month outcome","Most need craniotomy","Anticoagulation does not affect risk"], why:"Santarius 2009: drains roughly halved recurrence. Dex-CSDH: dexamethasone gave fewer favourable outcomes."},
 {q:"In DECRA, early bifrontal decompressive craniectomy in diffuse TBI:", o:["Lowered ICP but led to worse functional outcome at 6 months","Lowered mortality","Improved functional outcome","Had no effect on ICP"], why:"DECRA: lower ICP and ICU days, but worse extended Glasgow Outcome Scale at 6 months."},
 {q:"Which measure belongs to the lowest tiers of ICP management?", o:["Head up 30°, sedation and analgesia, and normal temperature","Barbiturate coma","Decompressive craniectomy","Hypothermia to 35 °C"], why:"These are tier 0 basics; barbiturates, craniectomy and cooling are tier 3."},
 {q:"BEST-TRIP showed that:", o:["ICP-monitor-guided care was not better than a protocol using imaging and clinical examination","ICP monitoring is harmful","Hypertonic saline beats mannitol","Hyperventilation improves outcome"], why:"No significant outcome difference between the two protocols; it tested the management approach, not the value of physiology."},
 {q:"A drowsy patient has a cerebellar hemorrhage with a compressed fourth ventricle and enlarged temporal horns. Which is wrong?", o:["A lumbar puncture to relieve the pressure","Urgent neurosurgical referral","Airway protection if GCS falls","Reversing anticoagulation"], why:"Obstructive hydrocephalus with a posterior fossa mass: an LP risks tonsillar herniation."},
 {q:"Which finding most strongly suggests cauda equina syndrome in a patient with back pain?", o:["New saddle numbness with urinary hesitancy","Pain worse on coughing","Unilateral sciatica with a positive straight leg raise","Morning stiffness"], why:"Saddle sensory loss and bladder change are the core features; unilateral sciatica alone is common and benign."},
 {q:"Under NEXUS, which patient needs cervical imaging?", o:["Alert, sober, no deficit, but tender over the C5 spinous process","Alert, sober, no tenderness, no deficit, no distracting injury","All trauma patients","Only those over 65"], why:"Midline posterior tenderness fails one of the five NEXUS criteria."},
 {q:"After a fall onto his face, a 72-year-old with cervical spondylosis has weak hands and arms but nearly normal legs. Most likely?", o:["Central cord syndrome","Anterior cord syndrome","Brown-Séquard syndrome","Cauda equina syndrome"], why:"Hyperextension in a narrow spondylotic canal, arms worse than legs: central cord syndrome."},
 {q:"Hypotension with bradycardia and warm feet after a C5 fracture is best explained by:", o:["Neurogenic shock from loss of sympathetic tone","Hemorrhagic shock","Spinal shock","Septic shock"], why:"Neurogenic shock (injury at T6 or above): low blood pressure with a slow pulse. Exclude bleeding, then use a vasopressor such as norepinephrine."},
 {q:"Metastatic spinal cord compression: which is true?", o:["Walking ability at treatment start strongly predicts walking afterwards","Pain usually follows weakness","Only the painful level needs imaging","Steroids are contraindicated"], why:"Early diagnosis while the patient still walks is the key; pain usually comes first, and the whole spine should be imaged."},
 {q:"Which drug increased mortality after TBI in a large randomized trial?", o:["Methylprednisolone (CRASH)","Tranexamic acid (CRASH-3)","Phenytoin","Mannitol"], why:"CRASH showed more deaths with corticosteroids; CRASH-3 suggested benefit from tranexamic acid in mild-to-moderate TBI."}
],
verify:[
  "Cauda equina timing: Ahn 2000 meta-analysis supported decompression within 48 hours; check the timeframes in your national pathway (for example the UK GIRFT suspected-CES pathway) before teaching a specific number.",
  "AO Spine 2024 MAP guidance after acute spinal cord injury: confirm the exact lower and upper MAP limits and duration.",
  "EMBOLISE (2024): confirm the recurrence figures and the reference details."
],
refs:[
  "Greenberg MS. Handbook of Neurosurgery. 10th ed. Thieme; 2023.",
  "Bullock MR, Chesnut R, Ghajar J, et al. Surgical management of traumatic brain injury (guidelines). Neurosurgery. 2006;58(3 Suppl):S2-1–S2-62.",
  "Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.",
  "Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783–1794.",
  "Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.",
  "Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94–99.",
  "Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.",
  "Stiell IG, Clement CM, McKnight RD, et al. The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. N Engl J Med. 2003;349(26):2510–2518.",
  "CRASH trial collaborators. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial). Lancet. 2004;364(9442):1321–1328.",
  "CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet. 2019;394(10210):1713–1723.",
  "Temkin NR, Dikmen SS, Wilensky AJ, et al. A randomized, double-blind study of phenytoin for the prevention of post-traumatic seizures. N Engl J Med. 1990;323(8):497–502.",
  "Chesnut RM, Temkin N, Carney N, et al. A trial of intracranial-pressure monitoring in traumatic brain injury (BEST-TRIP). N Engl J Med. 2012;367(26):2471–2481.",
  "Cooper DJ, Rosenfeld JV, Murray L, et al. Decompressive craniectomy in diffuse traumatic brain injury (DECRA). N Engl J Med. 2011;364(16):1493–1502.",
  "Hutchinson PJ, Kolias AG, Timofeev IS, et al. Trial of decompressive craniectomy for traumatic intracranial hypertension (RESCUEicp). N Engl J Med. 2016;375(12):1119–1130.",
  "Andrews PJD, Sinclair HL, Rodriguez A, et al. Hypothermia for intracranial hypertension after traumatic brain injury (Eurotherm3235). N Engl J Med. 2015;373(25):2403–2412.",
  "Santarius T, Kirkpatrick PJ, Ganesan D, et al. Use of drains versus no drains after burr-hole evacuation of chronic subdural haematoma: a randomised controlled trial. Lancet. 2009;374(9695):1067–1073.",
  "Hutchinson PJ, Edlmann E, Bulters D, et al. Trial of dexamethasone for chronic subdural hematoma (Dex-CSDH). N Engl J Med. 2020;383(27):2616–2627.",
  "Davies JM, Knopman J, Mokin M, et al. Adjunctive middle meningeal artery embolization for subdural hematoma (EMBOLISE). N Engl J Med. 2024 [VERIFY: volume and pages].",
  "Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.",
  "Fisher CG, DiPaola CP, Ryken TC, et al. A novel classification system for spinal instability in neoplastic disease (SINS). Spine. 2010;35(22):E1221–E1229.",
  "Darouiche RO. Spinal epidural abscess. N Engl J Med. 2006;355(19):2012–2020.",
  "Ahn UM, Ahn NU, Buchowski JM, et al. Cauda equina syndrome secondary to lumbar disc herniation: a meta-analysis of surgical outcomes. Spine. 2000;25(12):1515–1522.",
  "Patel MB, Humble SS, Cullinane DC, et al. Cervical spine collar clearance in the obtunded adult blunt trauma patient: a systematic review and practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;78(2):430–441.",
  "Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the management of acute cervical spine and spinal cord injuries: 2013 update. Neurosurgery. 2013;60(Suppl 1):82–91.",
  "Fehlings MG, Vaccaro A, Wilson JR, et al. Early versus delayed decompression for traumatic cervical spinal cord injury (STASCIS). PLoS One. 2012;7(2):e32037.",
  "Kirshblum SC, Burns SP, Biering-Sorensen F, et al. International standards for neurological classification of spinal cord injury (revised 2011). J Spinal Cord Med. 2011;34(6):535–546."
],
cheat:[
 {h:"BTF surgical triggers (2006)", tbl:{head:["Lesion","Operate"], rows:[["Epidural","Over 30 mL; GCS under 9 with anisocoria"],["Acute subdural","Over 10 mm or shift over 5 mm; GCS under 9 and falling 2+, pupil, or ICP over 20"],["Contusion","Over 50 mL; or GCS 6–8, frontal/temporal over 20 mL with shift 5+ mm or cisterns compressed"],["Posterior fossa","Fourth ventricle effaced, cisterns compressed, hydrocephalus, or decline"]]}},
 {h:"ICP ladder (SIBICC 2019)", ul:["Tier 0: ICU, ventilation, head up, sedation and analgesia, no fever, CPP 60 or more, Na normal, Hb above 7","Tier 1: CPP 60–70, PaCO₂ 35–38, mannitol or hypertonic saline boluses, CSF drainage","Tier 2: PaCO₂ 32–35, paralysis, MAP challenge","Tier 3: barbiturates, decompressive craniectomy, 35–36 °C","Avoid: steroids, PaCO₂ under 30, routine cooling below 35 °C"]},
 {h:"Spine red flags", ul:["Cord: back pain plus weakness, sensory level or sphincter change → whole-spine MRI now","Cauda equina: bilateral sciatica, saddle numbness, bladder change → MRI now and call the surgeon","Abscess: back pain plus fever or infection plus any deficit","Hematoma: sudden pain and deficit on anticoagulants or after LP or epidural"]},
 {h:"ASIA grades", ul:["A complete (no S4–S5 function)","B sensory incomplete","C motor incomplete, most key muscles below level under grade 3","D motor incomplete, half or more grade 3+","E normal"]}
]
});
})();
