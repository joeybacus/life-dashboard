/* Neurosurgery Essentials, Level 5: Perioperative and consult mastery.
   EVD and ICP monitor management (waveforms), post-operative complications (CSF leak, seizures, SIADH versus cerebral
   salt wasting versus DI), anticoagulation reversal and restart, VTE prophylaxis timing, brain death; then integrated
   case simulations combining all levels.
   Sources: Neurocritical Care Society/SCCM antithrombotic reversal guideline (Frontera et al., 2016); NCS VTE
   prophylaxis guideline (Nyquist et al., 2016); AHA/ASA ICH guideline (2022); AAN/AAP/CNS/SCCM brain death consensus
   (Greer et al., 2023); IDSA healthcare-associated ventriculitis and meningitis guideline (Tunkel et al., 2017); Greenberg (10th ed.); the trial papers in the table. Our own words. */
(function () {
"use strict";

window.NSXDATA.level(5, {
title:"Perioperative and consult mastery", sub:"Drains, complications, anticoagulation, brain death and integrated cases", mins:95,
goals:[
  "Look after an external ventricular drain and an ICP monitor, and read the waveform",
  "Recognize post-operative emergencies: hematoma, CSF leak, tension pneumocephalus and seizures",
  "Tell SIADH, cerebral salt wasting and diabetes insipidus apart, and treat each correctly",
  "Reverse each antithrombotic drug in intracranial bleeding, and plan when to restart",
  "Time VTE prophylaxis after neurosurgery, ICH, SAH, TBI and spinal injury",
  "Determine brain death by neurologic criteria, and bring all five levels together in complex cases"
],
blocks:[
 /* ---------------- module 1 ---------------- */
 {mod:"EVD and ICP monitor management"},
 {tbl:{head:["","External ventricular drain (EVD)","Parenchymal monitor"], rows:[
   ["What it does","Measures ICP and drains CSF","Measures ICP only"],
   ["Strengths","Treats as well as measures; can be re-zeroed","Easy to place, even in small ventricles; lower infection risk"],
   ["Problems","Infection (ventriculitis), hemorrhage on insertion, blockage, over-drainage","Cannot be re-zeroed after insertion (drift); cannot drain"]]}},
 {h:"Bedside rules for an EVD"},
 {ol:[
   "<b>Level:</b> the zero point is usually the tragus (approximating the foramen of Monro). The drain height (for example 10–15 cm H₂O above the tragus) is set by neurosurgery and written down.",
   "<b>Measuring:</b> ICP is read with the drain closed to drainage and open to the transducer; drainage with an open drain lowers the reading.",
   "<b>Moving the patient:</b> clamp before sitting up, turning, transport or suctioning, then re-level and unclamp. A drain left open below the set height can over-drain in seconds.",
   "<b>Record hourly:</b> ICP, the waveform, CSF volume and colour. Sudden fresh blood, no drainage with a high ICP, or a large output each need a call.",
   "<b>Infection:</b> fever, rising CSF white cells, falling CSF glucose, positive Gram stain or culture. Sample only from the proper port with sterile technique and as rarely as possible.",
   "<b>Weaning:</b> raise the drain or clamp it for a trial (often 24 hours) while watching ICP and the patient, then CT; if the patient fails, a shunt is needed."]},
 {h:"Infection pearls: EVD and shunt"},
 {tbl:{head:["Question","Answer"], rows:[
   ["How long does an EVD stay in?","As short as possible: usually days to about two weeks, often 7–10 days. If CSF diversion is still needed after that, the answer is usually a shunt, not a longer drain."],
   ["When is EVD infection risk highest?","It climbs with every day the drain is in, most steeply over the first week or two (older series showed a jump after day 5). Other risks: frequent sampling or opening the system, a CSF leak at the exit site, flushing, and blood in the ventricles (IVH, SAH)."],
   ["Should an EVD be changed routinely (for example every 5 days)?","No. Scheduled exchange does not lower infection and adds a new pass through the brain. Replace a drain for infection or malfunction, not by the calendar."],
   ["When is shunt infection risk highest?","In the first weeks to months after the operation: most shunt infections show up then, the largest share in the first month. Skin bacteria get in at surgery. A late infection (years) is more often from the abdomen, such as a perforated bowel or peritonitis."],
   ["Which organisms?","Coagulase-negative staphylococci (CoNS, such as <i>S. epidermidis</i>) most often, then <i>S. aureus</i>; also <i>Cutibacterium (Propionibacterium) acnes</i> and Gram-negative bacilli. Ask the lab to hold CSF cultures for 10 days, because <i>C. acnes</i> grows slowly."],
   ["Infected shunt with CoNS: what to do?","Remove the whole shunt, place an EVD, and give IV vancomycin (intraventricular antibiotics if the patient does not respond or the hardware cannot come out). Treat for about 10 days if the CSF is near normal and the patient is well, 10–14 days if the CSF shows significant pleocytosis or low glucose, or the patient is unwell."],
   ["When can a new shunt go in?","It depends on the organism and the CSF (IDSA 2017). CoNS or <i>C. acnes</i> with normal CSF and negative cultures 48 hours after externalization: as early as day 3 after removal. CoNS or <i>C. acnes</i> with abnormal CSF: after 7 days of treatment if repeat cultures are negative (if they stay positive, wait for 7–10 days of negative cultures). <i>S. aureus</i> or Gram-negatives: after 10 days of negative cultures."],
   ["Why does bacterial doubling time matter?","In the lab, staphylococci and <i>E. coli</i> double about every 20–30 minutes, so a handful of bacteria let in when the system is opened can become thousands within hours (more slowly in the body). That is why the drain stays closed, sampling is kept to a minimum with sterile technique, and CSF samples go to the lab straight away."],
   ["Resource-limited setting: the EVD has been in 7 days and is now infected. What next?","<b>1. Sample, then treat:</b> send CSF for Gram stain, cell count, glucose, protein and culture (blood cultures too), then start empirical antibiotics straight away (next row). Where culture is unavailable or slow, the Gram stain, falling CSF glucose, rising white cells and the patient's course guide treatment. <b>2. Take the infected catheter out:</b> antibiotics rarely clear a colonized drain. If the patient still needs CSF drainage (try clamping first), place a new EVD through a fresh site, ideally the other side; if not, remove it and do not replace it. <b>3. If a new drain is not possible:</b> keep the old one closed as much as possible and give intraventricular antibiotics through it alongside IV treatment (IDSA adult doses, preservative-free, once daily, then clamp 15–60 minutes: vancomycin 10–20 mg, gentamicin 4–8 mg, amikacin 30 mg, colistin 10 mg = 125,000 IU). <b>4. Expect resistant Gram-negatives</b> (<i>Acinetobacter</i>, <i>Klebsiella</i>, <i>Pseudomonas</i>) in many ICUs in low-resource settings: follow the local antibiogram, and use colistin IV plus intraventricular when nothing else is sensitive. <b>5. No shunt</b> until the CSF is sterile (the reimplantation rules above), and no prolonged prophylactic antibiotics for the next drain. Decide with neurosurgery and infectious diseases."],
   ["CNS infection: which antibiotics?","It depends on where the infection came from (adult doses, normal kidneys; maximal CSF-penetrating doses). <b>After neurosurgery, an EVD, a shunt or penetrating trauma (healthcare-associated ventriculitis or meningitis):</b> vancomycin (trough 15–20 mg/L or AUC-guided) <i>plus</i> an anti-pseudomonal beta-lactam: cefepime 2 g every 8 h, ceftazidime 2 g every 8 h or meropenem 2 g every 8 h (meropenem where ESBL organisms are common). Severe beta-lactam allergy: aztreonam or ciprofloxacin. No steroids. Narrow to the culture. <b>Community-acquired bacterial meningitis:</b> ceftriaxone 2 g every 12 h plus vancomycin; add ampicillin 2 g every 4 h for <i>Listeria</i> if over 50, pregnant, immunocompromised or alcohol-dependent; dexamethasone 0.15 mg/kg every 6 h for 4 days, started with or just before the first dose. <b>Brain abscess:</b> ceftriaxone (or cefotaxime) plus metronidazole, with vancomycin after neurosurgery or trauma. <b>Suspected HSV encephalitis:</b> aciclovir 10 mg/kg every 8 h. <b>Avoid</b> cefazolin and IV aminoglycosides alone for CNS infection: they barely reach the CSF."]]}},
 {fig:"icpwave"},
 {trap:"Over-draining before an aneurysm is secured can trigger a rebleed, and draining too fast above a posterior fossa mass can cause upward herniation. Both are reasons why drain settings belong to the neurosurgeon."},
 {now:{ul:["ICP above 22 mmHg that does not settle within minutes, or any plateau wave","EVD stops draining with a rising ICP or a damped trace that flushing by the team does not fix","Fresh blood in the drain, or a drain pulled out or disconnected","Fever with cloudy CSF or a rising CSF white count"]}},

 /* ---------------- module 2 ---------------- */
 {mod:"Post-operative complications"},
 {tbl:{head:["Complication","Clues","Action"], rows:[
   ["Post-operative hematoma","Failure to wake, new deficit or seizure, falling GCS, usually in the first hours","Urgent CT; call the operating team; reverse any anticoagulant; airway"],
   ["Tension pneumocephalus","Deterioration (falling GCS, new deficit, seizure) after skull base or subdural surgery, a CSF leak or an over-draining lumbar drain, with air causing mass effect on CT: frontal lobes pushed apart and compressed (\"Mount Fuji\" sign), many small bubbles in the cisterns (ongoing leak), or air that grows on repeat CT. Air after surgery in a stable patient is expected and is not tension","Deteriorating: emergency decompression by neurosurgery (burr hole or reopening the wound to let the air out, then repair of the leak); meanwhile 100% oxygen, head up 30°, stop any lumbar drain. Stable with air: watch on oxygen with repeat CT. Either way: no nitrous oxide, no positive-pressure masks, no straining or nose blowing"],
   ["CSF leak","Clear fluid from the nose (worse leaning forward) or wound; salty taste; positional headache; meningitis","Send the fluid for beta-2 transferrin (beta-trace protein in some labs); head up; avoid nose blowing and straining; lumbar drain or repair by neurosurgery"],
   ["Wound infection, meningitis, ventriculitis, abscess","Fever, wound redness or discharge, meningism, days to weeks later","Cultures before antibiotics if safe; imaging; neurosurgery"],
   ["Seizures","Focal or generalized, often in the first week; nonconvulsive seizures can present as failure to wake","Treat; EEG if alertness is unexplained; prophylaxis is variable between units (if used, levetiracetam for about 7 days)"],
   ["Stroke and vasospasm","New deficit after vascular or skull base surgery","CT and CTA; neurology input"]]}},
 {h:"Low and high sodium: SIADH, salt wasting and diabetes insipidus"},
 {tbl:{head:["","SIADH","Cerebral salt wasting","Diabetes insipidus"], rows:[
   ["Serum sodium","Low","Low","High"],
   ["Volume","Normal (euvolemic)","Low: negative fluid balance, weight loss, rising urea and hematocrit, low CVP","Low if not drinking"],
   ["Urine","Concentrated (osmolality above 100), sodium usually above 30–40 mmol/L","Sodium high (often very high), large volumes","Large volumes of dilute urine (osmolality usually below 300, often below 200; specific gravity below about 1.005)"],
   ["Typical setting","Many brain conditions, drugs, pain, nausea, lung disease","SAH (common), TBI, after brain surgery","Pituitary or hypothalamic surgery, TBI, brain death"],
   ["Treatment","Fluid restriction (not after SAH), salt, urea or vaptans; hypertonic saline if severe","Replace salt and water: isotonic or hypertonic saline; fludrocortisone; never restrict fluid","Desmopressin; replace free water; watch sodium closely"]]}},
 {key:"After pituitary surgery, sodium can follow a three-phase course: diabetes insipidus in the first days, then low sodium from SIADH (often around days 6–10, after discharge), then sometimes permanent DI. Check sodium about a week after surgery."},
 {trap:"Correcting chronic low sodium too fast (more than about 8–10 mmol/L in the first 24 hours) risks osmotic demyelination. Acute symptomatic low sodium with seizures or falling consciousness needs hypertonic saline bolus treatment regardless."},

 /* ---------------- module 3 ---------------- */
 {mod:"Anticoagulation: reversal and restart"},
 {tbl:{head:["Drug","Reverse with","Notes"], rows:[
   ["Warfarin","Four-factor prothrombin complex concentrate (PCC, dosed by INR and weight) plus vitamin K 10 mg IV","Aim for INR below 1.4; plasma only if PCC is unavailable (slower, large volume); recheck INR"],
   ["Dabigatran","Idarucizumab 5 g IV","If unavailable: PCC; dialysis can remove dabigatran"],
   ["Apixaban, rivaroxaban, edoxaban","Andexanet alfa where available, or four-factor PCC (commonly 50 units/kg)","ANNEXA-I (2024): andexanet controlled hematoma growth better than usual care but caused more thrombotic events, without better function or survival"],
   ["Unfractionated heparin","Protamine 1 mg per 100 units given in the previous 2–3 hours (maximum 50 mg)","Watch for hypotension and anaphylaxis"],
   ["Low-molecular-weight heparin","Protamine (partial reversal)","Dose depends on time since the last injection"],
   ["Antiplatelets","No platelet transfusion unless going to surgery (PATCH); desmopressin can be considered","For surgery, platelet transfusion is reasonable"],
   ["Alteplase or tenecteplase","Cryoprecipitate (fibrinogen), or tranexamic acid","Check fibrinogen"]],
   cap:"Based on the Neurocritical Care Society/SCCM guideline (Frontera et al., 2016) and AHA/ASA ICH guideline (2022). Follow your hospital's protocol and product availability."}},
 {setting:{p:"Where PCC, idarucizumab or andexanet are unavailable: for warfarin give IV vitamin K and plasma (accept slower correction); for direct oral anticoagulants note the time of the last dose and renal function, use tranexamic acid or plasma per local protocol, and consider activated charcoal if the last dose was within about 2 hours. Hemodialysis removes dabigatran but not the factor Xa inhibitors."}},
 {h:"When to restart"},
 {ul:[
   "<b>Antiplatelets after ICH:</b> the RESTART trial (2019) found that restarting antiplatelet drugs did not increase recurrent ICH, and may have reduced it. Restarting is reasonable when there is a clear indication.",
   "<b>Anticoagulants after ICH in atrial fibrillation:</b> the evidence is still developing. Many restart after several weeks (often around 7–8 weeks after the bleed is quoted from observational data) [VERIFY: check the AHA 2022 ICH guideline wording and newer trials]. Lobar ICH with cerebral amyloid angiopathy carries a higher recurrence risk: consider left atrial appendage occlusion.",
   "<b>Mechanical heart valves:</b> the clot risk is high, so restart is usually earlier (often within 1–2 weeks), agreed with cardiology and neurosurgery [VERIFY: timing varies by valve type and source].",
   "<b>After elective neurosurgery:</b> the neurosurgeon decides, usually after a stable post-operative CT; write the plan down before discharge."]},

 /* ---------------- module 4 ---------------- */
 {mod:"VTE prophylaxis timing"},
 {p:"Neurosurgical and neurocritical patients have high clot risk (immobility, paralysis, tumours, long surgery). Start intermittent pneumatic compression on admission for everyone who is not walking; CLOTS 3 showed it reduces DVT after stroke. Graduated stockings alone do not work (CLOTS 1). The question is when to add heparin."},
 {tbl:{head:["Situation","Suggested start of heparin (if no new bleeding on CT)"], rows:[
   ["Spontaneous ICH","24–48 hours after onset, once the hematoma is stable"],
   ["Aneurysmal SAH","After the aneurysm is secured (often within 24 hours of securing)"],
   ["TBI","Within 24–72 hours once the CT is stable; low-risk injuries earlier [VERIFY: thresholds vary between guidelines]"],
   ["Elective craniotomy","Within about 24 hours of surgery, if the post-operative CT and the surgeon agree"],
   ["Acute spinal cord injury","Within 72 hours, low-molecular-weight heparin preferred, once bleeding risk allows"],
   ["Brain tumour","Mechanical from admission; heparin after surgery as above"]],
   cap:"Based on the Neurocritical Care Society guideline (Nyquist et al., 2016) and AHA/ASA ICH guideline (2022). Always agree the timing with neurosurgery for post-operative patients."}},

 /* ---------------- module 5 ---------------- */
 {mod:"Brain death (death by neurologic criteria)"},
 {p:"Brain death is the complete and permanent loss of brain function, including the brainstem. The 2023 AAN/AAP/CNS/SCCM consensus guideline sets out the process for adults and children. Laws and hospital policies differ between countries: follow your own national code and hospital policy, which take precedence over this summary."},
 {ol:[
   "<b>Prerequisites:</b> a known catastrophic brain injury that explains the findings, with imaging to match; enough time since the injury (at least 24 hours after cardiac arrest).",
   "<b>Exclude confounders:</b> core temperature at least 36 °C; systolic pressure at least 100 mmHg or MAP at least 60 mmHg; no sedative or paralysing drug effect (check train-of-four; wait several half-lives, longer with kidney or liver failure or hypothermia); severe metabolic or endocrine disturbances corrected.",
   "<b>Examination:</b> coma with no response to pain in the cranial nerve territory (spinal reflexes may persist); pupils non-reactive; no corneal, oculocephalic, oculovestibular (ice water, each ear), gag or cough reflexes; no facial movement to pain.",
   "<b>Apnea test:</b> pre-oxygenate, disconnect or reduce support while maintaining oxygenation, and observe for breathing until PaCO₂ is at least 60 mmHg and at least 20 mmHg above baseline with pH 7.30 or lower. Any breathing effort means the test is not consistent with brain death. Stop if the patient becomes unstable.",
   "<b>Ancillary tests</b> only when part of the examination or apnea test cannot be completed or confounders cannot be excluded: tests of cerebral blood flow such as catheter angiography, radionuclide perfusion scanning or transcranial Doppler [VERIFY: which ancillary tests your national code accepts; EEG and CTA are not accepted for adults in the 2023 consensus]."]},
 {trap:"Hypothermia after cardiac arrest, high-dose sedation, paralysis, severe low sodium or hypoglycemia, and Guillain–Barré or brainstem encephalitis can all mimic brain death. If a confounder cannot be removed, do not proceed with the clinical determination."},
 {setting:{p:"Where blood-flow tests are unavailable and a confounder cannot be excluded, wait and repeat the assessment rather than relying on an ancillary test you do not have. Involve senior colleagues, document each step, and follow your national brain death code."}}
],
pearls:[
  "Clamp the EVD before moving the patient; re-level and unclamp after.",
  "P2 above P1 on the ICP waveform means poor compliance, even if the mean ICP looks fine.",
  "A damped, flat ICP trace is a technical problem until proven otherwise.",
  "SIADH is euvolemic; salt wasting is hypovolemic; DI is high sodium with dilute urine.",
  "Never fluid-restrict after SAH.",
  "Warfarin: PCC plus IV vitamin K. Dabigatran: idarucizumab. Factor Xa inhibitors: andexanet or PCC.",
  "No platelets for antiplatelet-associated ICH unless going to theatre.",
  "Pneumatic compression from admission; heparin when the CT is stable and the surgeon agrees.",
  "Brain death: prerequisites, confounders, examination, apnea test, then ancillary test only if needed."
],
pitfalls:[
  "Measuring ICP with the EVD open to drain.",
  "Fluid-restricting salt wasting, or giving saline for SIADH without restricting water.",
  "Missing the day-7 low sodium after pituitary surgery because the patient went home on day 3.",
  "Forgetting vitamin K after PCC, so the INR rebounds.",
  "Starting the brain death examination with a core temperature of 34 °C or sedatives still on board.",
  "Restarting an anticoagulant after ICH with no plan written down and no one owning the decision."
],
trials:[
  {t:"Lundberg, Acta Psychiatr Scand 1960", q:"What does continuous ICP recording show in brain disease?", r:"Described plateau (A), B and C waves", i:"The language of ICP waveforms still used today"},
  {t:"NCS/SCCM antithrombotic reversal guideline (Frontera et al., Neurocrit Care 2016)", q:"How should each antithrombotic be reversed in intracranial bleeding?", r:"Drug-by-drug recommendations: PCC and vitamin K for warfarin, idarucizumab for dabigatran, andexanet or PCC for Xa inhibitors, protamine for heparin, no platelets for antiplatelets without surgery", i:"The reversal table in this level"},
  {t:"PATCH (Baharoglu et al., Lancet 2016)", q:"Does platelet transfusion help ICH on antiplatelet drugs?", r:"Worse functional outcome with platelet transfusion", i:"No platelets unless going to surgery"},
  {t:"ANNEXA-I (Connolly et al., NEJM 2024)", q:"Andexanet or usual care for ICH on factor Xa inhibitors?", r:"Better hemostatic efficacy with andexanet, but more thrombotic events and no better function or survival", i:"A choice for each centre and patient; PCC remains widely used"},
  {t:"RESTART (Lancet 2019)", q:"Is it safe to restart antiplatelet drugs after ICH?", r:"Restarting did not increase recurrent ICH (possibly fewer recurrences)", i:"Restart antiplatelets when indicated"},
  {t:"CLOTS 1 (2009) and CLOTS 3 (Lancet 2013)", q:"Do stockings or pneumatic compression prevent DVT after stroke?", r:"Stockings: no benefit; intermittent pneumatic compression: fewer DVTs", i:"Pneumatic compression from admission for immobile patients"},
  {t:"NCS VTE prophylaxis guideline (Nyquist et al., Neurocrit Care 2016)", q:"When is pharmacological VTE prophylaxis safe in neurocritical care?", r:"Condition-specific timing (ICH, SAH, TBI, craniotomy, spinal cord injury)", i:"The timing table in this level"},
  {t:"AAN/AAP/CNS/SCCM brain death consensus (Greer et al., Neurology 2023)", q:"How should brain death be determined in adults and children?", r:"Prerequisites, confounders, a standard examination, apnea test thresholds and limited ancillary tests", i:"Follow it alongside national law and hospital policy"}
],
cases:[
 {id:"n5a", title:"The drain that went quiet",
  stem:"Night shift. A 39-year-old man is on day 4 after an EVD for intraventricular hemorrhage. The nurse says the drain has produced nothing for 3 hours and the ICP trace looks flat at 14 mmHg. He seems sleepier.",
  steps:[
   {h:"Look", p:"GCS has dropped from 14 to 11 (E3 V3 M5). Pupils equal. The trace has no pulsation. The drain chamber is at the set height and the clamp is open.",
    q:{q:"What does a flat trace with no drainage and a sleepier patient suggest?", o:["A blocked catheter, with the true ICP probably high","Recovery: the ICP is normal","Over-drainage","A normal night"], why:"A damped, non-pulsatile trace and no CSF output with clinical decline means the reading is unreliable: likely blockage by clot. Do not believe the number."}},
   {h:"Act", ul:["Call neurosurgery now (they may flush the catheter or replace it)","Head up 30°, airway check, normal CO₂; osmotherapy if he shows herniation signs","Urgent CT to look at the ventricles and the catheter position","Do not flush or manipulate the drain yourself unless that is your unit's practice"]},
   {h:"Day 7", p:"Now draining well. He has a temperature of 38.6 °C and the CSF white count has risen sharply, with low glucose.",
    q:{q:"Most likely diagnosis?", o:["EVD-associated ventriculitis","Central fever only","Aspiration pneumonia only","Normal after IVH"], why:"Rising CSF white cells and low glucose with fever in a patient with an EVD suggests ventriculitis; blood in the CSF makes interpretation harder, so trends matter. Culture, start antibiotics that cover skin organisms and Gram-negatives per protocol, and consider changing the catheter."}}
  ],
  teach:["A flat trace with no drainage is a technical failure until proven otherwise; trust the patient over the number.","EVD infections rise with the days the drain stays in; sample rarely and sterilely.","Write down drain height, zero point and clamping rules for every shift."]},
 {id:"n5b", title:"Sodium after pituitary surgery",
  stem:"A 44-year-old woman had transsphenoidal removal of a non-functioning pituitary macroadenoma.",
  steps:[
   {h:"Day 1", p:"Urine output 350 mL an hour for 3 hours, urine dilute (osmolality 140). Serum sodium has risen from 140 to 147. She is thirsty.",
    q:{q:"What is happening?", o:["Diabetes insipidus","SIADH","Cerebral salt wasting","Normal post-operative diuresis with concentrated urine"], why:"Large volumes of dilute urine with a rising sodium after pituitary surgery: diabetes insipidus. Give desmopressin and let her drink to thirst; check sodium often."}},
   {h:"Day 3", p:"The DI has settled and she goes home on hydrocortisone.",
    q:{q:"What should be arranged?", o:["A sodium check around day 7 and clear advice about headache, nausea and confusion","Nothing more","Fluid loading at home","Stop hydrocortisone at discharge"], why:"The triphasic response can bring SIADH and low sodium around days 6–10. Steroid cover continues until her own cortisol is confirmed."}},
   {h:"Day 8", p:"She returns with nausea and confusion. Sodium 121. Clinically euvolemic. Urine osmolality 520, urine sodium 62.",
    ul:["SIADH, the second phase","Fluid restriction; hypertonic saline if she has seizures or reduced consciousness; correct no faster than about 8–10 mmol/L in 24 hours","Check cortisol cover: adrenal insufficiency also lowers sodium","Watch for a third phase: permanent DI"]},
   {h:"Day 10", p:"Clear fluid drips from her nose when she leans forward.",
    q:{q:"What is the next step?", o:["Collect the fluid for beta-2 transferrin and call neurosurgery","Nasal decongestant","Reassure: post-operative mucus","Antibiotics only"], why:"A CSF leak after transsphenoidal surgery risks meningitis; confirm with beta-2 transferrin and refer for repair or lumbar drainage."}}
  ],
  teach:["Pituitary surgery: DI early, SIADH around day 7, sometimes permanent DI.","Check sodium about a week after discharge.","Clear rhinorrhea after skull base surgery is CSF until proven otherwise."]},
 {id:"n5i1", title:"Integrated: a Saturday-night SAH",
  stem:"Integrated case (Levels 1, 2, 3 and 5). A 49-year-old woman collapses at a wedding after a sudden headache. On arrival: E2 V2 M5 (GCS 9), pupils equal and reactive, BP 210/110. She takes no regular medicines. Your hospital has CT and a neurosurgeon on call, but coiling is in another hospital two hours away.",
  steps:[
   {h:"Airway, grade and image", p:"She is intubated after a smooth induction. CT: diffuse thick SAH, blood in all ventricles, enlarged temporal horns. CTA: 6 mm basilar tip aneurysm.",
    q:{q:"WFNS grade on arrival, and what most likely explains her low GCS right now?", o:["WFNS IV; acute hydrocephalus (and the bleed itself)","WFNS II; vasospasm","WFNS V; brain death","WFNS III; seizure only"], why:"GCS 7–12 is WFNS IV. Enlarged temporal horns and intraventricular blood point to acute hydrocephalus, which is treatable: re-grade after the drain."}},
   {h:"First hour", ul:["Call neurosurgery now: EVD for hydrocephalus (Level 2)","Systolic below about 160 mmHg with a titratable drug until the aneurysm is secured; avoid hypotension","Nimodipine via tube; normal volume; sodium daily","Call the neurovascular centre: a basilar tip aneurysm is usually best coiled (ISAT, BRAT); plan transfer once she is stable with the drain"],
    q:{q:"After the EVD her ICP is 28 mmHg and the waveform shows P2 higher than P1. What does that tell you?", o:["Poor intracranial compliance: she is on the steep part of the pressure–volume curve","Normal compliance","The transducer is broken","Vasospasm"], why:"A dominant P2 means low compliance (Level 1 curve, Level 5 waveform). Treat raised ICP in tiers while securing the aneurysm."}},
   {h:"Transfer and coiling", p:"After the drain she improves to E3 VT M6. She is transferred with the EVD clamped for transport and the aneurysm is coiled the next morning.",
    ul:["Transport: clamp the EVD, then re-level and open it on arrival; document the height","After coiling: heparin prophylaxis can start, typically within about 24 hours of securing, if CT is stable"]},
   {h:"Day 6", p:"Back on your unit. She becomes less responsive with a new left arm weakness. Sodium 126, fluid balance −2 L over 3 days. EVD draining, ICP 12.",
    q:{q:"Best immediate approach?", o:["Treat as possible DCI: restore volume with isotonic saline, correct sodium with salt (not fluid restriction), CT and CT perfusion or angiography, EEG if fluctuating","Fluid restrict for SIADH","Stop nimodipine","Clamp the EVD"], why:"Salt wasting with hypovolemia worsens DCI. Exclude hydrocephalus, rebleeding and seizures, then treat DCI per protocol (Levels 3 and 5)."}},
   {h:"Day 12", p:"She is improving. Temperature 38.4 °C, CSF white count rising.",
    ul:["Think ventriculitis: CSF culture and antibiotics per protocol","Plan EVD weaning when CSF is clear: raise or clamp the drain and watch ICP and the patient; a shunt if she fails"]}
  ],
  teach:["Poor grade on arrival may be hydrocephalus: drain and re-grade.","Know your network: where coiling happens, how to transfer safely with an EVD.","Every SAH day has its threat: rebleed (day 0–1), hydrocephalus (early), DCI and low sodium (days 3–14), drain infection (later)."]},
 {id:"n5i2", title:"Integrated: the anticoagulated faller",
  stem:"Integrated case (Levels 1, 2 and 5). A 76-year-old man on rivaroxaban for atrial fibrillation fell down six stairs two hours ago. He is confused (E3 V4 M6), with neck pain and a left frontal scalp laceration. Last rivaroxaban dose this morning.",
  steps:[
   {h:"The neck first", q:{q:"Does his cervical spine need imaging?", o:["Yes: he is not alert (GCS under 15), over 65 and fell 5 or more stairs","No: he can move his neck","Only plain films","Only if he has a deficit"], why:"The Canadian C-spine Rule does not apply when GCS is below 15, and age and mechanism are high-risk factors anyway: CT the cervical spine with the head."}},
   {h:"CT head and neck", p:"Right acute subdural hematoma 13 mm thick, midline shift 7 mm; small left frontal contusion. Cervical spine CT: no fracture.",
    q:{q:"Which management fits the BTF surgical criteria?", o:["Evacuation: subdural thicker than 10 mm with shift over 5 mm","Observation because GCS is 13","Burr holes in a week","Dexamethasone"], why:"An acute subdural over 10 mm or with shift over 5 mm should be evacuated regardless of GCS (Level 2)."}},
   {h:"Before theatre", ul:["Reverse rivaroxaban: andexanet alfa or four-factor PCC per local protocol (ANNEXA-I: andexanet had better hemostasis but more thrombotic events)","Tranexamic acid within 3 hours of injury can be considered (CRASH-3, mild-to-moderate TBI)","Hold antiplatelets; check platelets and coagulation","Collar can come off after a negative high-quality CT if he is examinable and has no midline tenderness, per protocol"]},
   {h:"Post-operative night", p:"He was awake after surgery but at 03:00 has a focal seizure of the left arm and is now drowsy.",
    q:{q:"First step after stopping the seizure?", o:["Urgent CT for a post-operative hematoma","Wait until morning","Restart rivaroxaban","Lumbar puncture"], why:"A seizure or decline in the first hours after craniotomy is a post-operative hematoma until proven otherwise; also look for nonconvulsive seizures if he stays drowsy."}},
   {h:"Day 3 and discharge plan", ul:["CT stable: start heparin prophylaxis with neurosurgical agreement; pneumatic compression already running","Anticoagulant restart: a written plan agreed by neurosurgery, neurology and cardiology, usually after weeks rather than days, with a follow-up CT","Fall assessment: why did he fall? Syncope, alcohol, vision, gait, medications"]}
  ],
  teach:["Anticoagulated older patients get CT head and neck with a low threshold.","BTF thresholds decide surgery, not the GCS alone.","Reversal, surgery, seizures, VTE prophylaxis and restart timing are one continuous plan; write it down."]},
 {id:"n5i3", title:"Integrated: when the brainstem is silent",
  stem:"Integrated case (Levels 1, 2 and 5). A 23-year-old motorcyclist arrives after a high-speed crash: GCS 3, both pupils fixed and dilated. CT: large left acute subdural hematoma, 15 mm shift, effaced basal cisterns, Duret hemorrhages in the pons. He was given propofol and fentanyl for intubation in the field.",
  steps:[
   {h:"What do the CT findings mean?", q:{q:"Which finding implies brainstem compression from herniation?", o:["Effaced basal cisterns with Duret hemorrhages","The subdural blood alone","A frontal contusion","A scalp hematoma"], why:"Effaced cisterns and Duret (brainstem) hemorrhages show downward herniation with brainstem injury (Level 1)."}},
   {h:"Neurosurgical decision", p:"Neurosurgery reviews him: no surgery is offered because of the brainstem injury and the examination. ICU care continues.",
    ul:["Talk with the family early, honestly and with the same message from every team member","Keep the physiology normal (blood pressure, oxygen, temperature, sodium): potential organ donation, if relevant and lawful, needs a stable patient","Ask about the patient's wishes"]},
   {h:"Next morning", p:"No sedation for 14 hours. Core temperature 35.4 °C. MAP 72 on norepinephrine. Sodium 158 with 500 mL/h of dilute urine. No cranial nerve reflexes, no breathing above the ventilator.",
    q:{q:"Can the brain death examination proceed now?", o:["No: warm him to at least 36 °C, treat the diabetes insipidus and high sodium, and confirm drug effects have cleared first","Yes: the reflexes are absent","Yes, but skip the apnea test","Only with an EEG"], why:"Hypothermia, a significant sodium disturbance and recent sedatives are confounders. Correct them first (Level 5), and treat DI with desmopressin."}},
   {h:"After correction", p:"Temperature 36.6 °C, MAP 80, sodium 148, drug levels expected to be negligible (more than 5 half-lives, normal kidney and liver function), train-of-four normal. Examination: coma, no pupillary, corneal, oculocephalic, oculovestibular, gag or cough reflexes, no facial response to pain.",
    q:{q:"Apnea test: PaCO₂ rises from 40 to 64 mmHg, pH 7.24, no breathing effort. Is this consistent with brain death?", o:["Yes: PaCO₂ at least 60 and at least 20 above baseline, pH 7.30 or lower, no breaths","No: PaCO₂ must exceed 80","No: an ancillary test is always required","No: pH must be above 7.30"], why:"These meet the 2023 consensus thresholds. Follow your national code for how many examiners and examinations are needed."}}
  ],
  teach:["Herniation signs on CT (effaced cisterns, Duret hemorrhages) carry a grave prognosis.","Brain death determination starts with prerequisites and confounders: temperature, pressure, drugs, sodium.","Support the family throughout; follow national law and hospital policy."]}
],
quiz:[
 {q:"How should ICP be read from an EVD?", o:["With the system closed to drainage and open to the transducer","With the drain open to drain","Only at the start of each shift","Without levelling"], why:"Draining while measuring gives a falsely low reading."},
 {q:"On the ICP waveform, P2 higher than P1 means:", o:["Reduced intracranial compliance","Normal compliance","Arterial line fault","Low ICP"], why:"P2 (tidal wave) rises when the brain cannot absorb the arterial pulse."},
 {q:"A Lundberg A wave is:", o:["A plateau of very high ICP lasting minutes: an emergency","A normal respiratory oscillation","A cardiac pulse","Artifact"], why:"Plateau waves (50 mmHg or more for 5–20 minutes) mean exhausted compliance."},
 {q:"After craniotomy the patient fails to wake and has a new seizure in the first hours. First step?", o:["Urgent CT for post-operative hematoma","Increase sedation","Lumbar puncture","Wait for morning"], why:"Post-operative hematoma must be excluded immediately."},
 {q:"Clear fluid from the nose after skull base surgery. Which test confirms CSF?", o:["Beta-2 transferrin","Glucose stick test","Protein only","Gram stain"], why:"Beta-2 transferrin (or beta-trace protein) is specific for CSF; glucose testing is unreliable."},
 {q:"Low sodium after SAH with weight loss, negative balance and high urine sodium is:", o:["Cerebral salt wasting: replace salt and volume","SIADH: restrict fluid","DI: desmopressin","Pseudohyponatremia"], why:"Hypovolemia distinguishes salt wasting from SIADH; restricting fluid risks DCI."},
 {q:"Polyuria of dilute urine with rising sodium after pituitary surgery:", o:["Diabetes insipidus","SIADH","Salt wasting","Normal"], why:"Dilute polyuria with high sodium is DI."},
 {q:"Warfarin-associated ICH, INR 3.2. Reversal?", o:["Four-factor PCC plus vitamin K 10 mg IV","Vitamin K orally only","Platelets","Idarucizumab"], why:"PCC works within minutes; vitamin K prevents rebound."},
 {q:"Dabigatran-associated ICH. Specific reversal?", o:["Idarucizumab 5 g IV","Andexanet alfa","Protamine","Vitamin K"], why:"Idarucizumab binds dabigatran; andexanet is for factor Xa inhibitors."},
 {q:"What did RESTART show?", o:["Restarting antiplatelets after ICH did not increase recurrent ICH","Antiplatelets doubled recurrence","Anticoagulants are safe after 1 week","Statins prevent ICH"], why:"Restarting antiplatelets was not associated with more recurrent ICH."},
 {q:"Which VTE prevention should start at admission in an immobile ICH patient?", o:["Intermittent pneumatic compression","Graduated stockings alone","Full-dose anticoagulation","Nothing for a week"], why:"CLOTS 3 supports pneumatic compression; stockings alone did not work (CLOTS 1)."},
 {q:"When can heparin prophylaxis usually start after aneurysmal SAH?", o:["After the aneurysm is secured, if CT is stable","Immediately on arrival","Only after 2 weeks","Never"], why:"Once the aneurysm is secured, prophylactic heparin is usually started."},
 {q:"Which finding prevents proceeding with a brain death examination?", o:["Core temperature 34.5 °C","Spinal reflexes in the legs","Absent cough reflex","MAP 70 mmHg"], why:"Core temperature must be at least 36 °C; spinal reflexes are compatible with brain death."},
 {q:"Apnea test result consistent with brain death:", o:["No breathing with PaCO₂ 62 (baseline 40) and pH 7.27","No breathing with PaCO₂ 50","One breath at PaCO₂ 65","No breathing with pH 7.36"], why:"PaCO₂ at least 60 and at least 20 above baseline, pH 7.30 or lower, no breathing effort."}
],
verify:[
  "Anticoagulant restart after ICH in atrial fibrillation: the commonly quoted 7–8 week window comes from observational data; check the AHA 2022 ICH guideline wording and any newer trials.",
  "Restart timing with a mechanical heart valve after intracranial bleeding: varies by valve type and source.",
  "VTE prophylaxis after TBI: timing thresholds differ between guidelines; confirm against your trauma protocol.",
  "Brain death ancillary tests: confirm which are accepted in your national code (the 2023 consensus does not accept EEG or CTA for adults)."
],
refs:[
  "Greenberg MS. Handbook of Neurosurgery. 10th ed. Thieme; 2023.",
  "Lundberg N. Continuous recording and control of ventricular fluid pressure in neurosurgical practice. Acta Psychiatr Scand Suppl. 1960;36(149):1–193.",
  "Frontera JA, Lewin JJ 3rd, Rabinstein AA, et al. Guideline for reversal of antithrombotics in intracranial hemorrhage: a statement for healthcare professionals from the Neurocritical Care Society and Society of Critical Care Medicine. Neurocrit Care. 2016;24(1):6–46.",
  "Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 guideline for the management of patients with spontaneous intracerebral hemorrhage. Stroke. 2022;53(7):e282–e361.",
  "Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for factor Xa inhibitor-associated acute intracerebral hemorrhage (ANNEXA-I). N Engl J Med. 2024;390(19):1745–1755.",
  "Baharoglu MI, Cordonnier C, Al-Shahi Salman R, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH). Lancet. 2016;387(10038):2605–2613.",
  "RESTART Collaboration. Effects of antiplatelet therapy after stroke due to intracerebral haemorrhage (RESTART). Lancet. 2019;393(10191):2613–2623.",
  "CLOTS Trials Collaboration. Effectiveness of thigh-length graduated compression stockings to reduce the risk of deep vein thrombosis after stroke (CLOTS trial 1). Lancet. 2009;373(9679):1958–1965.",
  "CLOTS Trials Collaboration. Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3). Lancet. 2013;382(9891):516–524.",
  "Nyquist P, Bautista C, Jichici D, et al. Prophylaxis of venous thrombosis in neurocritical care patients: an evidence-based guideline. Neurocrit Care. 2016;24(1):47–60.",
  "Greer DM, Kirschen MP, Lewis A, et al. Pediatric and adult brain death/death by neurologic criteria determination: consensus guideline. Neurology. 2023;101(24):1112–1132.",
  "Tunkel AR, Hasbun R, Bhimraj A, et al. 2017 Infectious Diseases Society of America's clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis. 2017;64(6):e34–e65.",
  "Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267–1284.",
  "van de Beek D, Cabellos C, Dzupova O, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22 Suppl 3:S37–S62.",
  "Mayhall CG, Archer NH, Lamb VA, et al. Ventriculostomy-related infections: a prospective epidemiologic study. N Engl J Med. 1984;310(9):553–559.",
  "Lozier AP, Sciacca RR, Romagnoli MF, Connolly ES Jr. Ventriculostomy-related infections: a critical review of the literature. Neurosurgery. 2002;51(1):170–182.",
  "Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med. 2013;126(10 Suppl 1):S1–S42."
],
cheat:[
 {h:"EVD and ICP", ul:["EVD in for days to ~2 weeks; infection risk climbs daily; no routine exchange","Shunt infection: mostly early (first month); CoNS most common; remove shunt + EVD + vancomycin","New shunt: CoNS with normal CSF from day 3; S. aureus or Gram-negative after 10 days of negative cultures","Zero at the tragus; clamp to move; read ICP closed to drainage","P1 > P2 > P3 normal; P2 > P1 = low compliance","Flat trace = technical until proven otherwise","A waves (plateau) are an emergency"]},
 {h:"Sodium", tbl:{head:["","Volume","Urine","Treat"], rows:[["SIADH","Normal","Concentrated, Na high","Restrict water (not in SAH)"],["Salt wasting","Low","Na very high, large volume","Salt and volume, fludrocortisone"],["DI","Low or normal","Dilute, large volume","Desmopressin, free water"]]}},
 {h:"Reversal", tbl:{head:["Drug","Reverse"], rows:[["Warfarin","4F-PCC + vitamin K 10 mg IV"],["Dabigatran","Idarucizumab 5 g"],["Xa inhibitors","Andexanet or 4F-PCC 50 U/kg"],["Heparin","Protamine"],["Antiplatelets","No platelets unless surgery"],["Thrombolytic","Cryoprecipitate or TXA"]]}},
 {h:"Brain death checklist", ul:["Known cause, matching imaging, enough time","Temp 36 °C or more, SBP 100+ (MAP 60+), no drugs or paralysis, metabolic disorders fixed","No brainstem reflexes, no response to pain in cranial territory","Apnea: PaCO₂ 60+ and 20+ over baseline, pH 7.30 or lower, no breaths","Ancillary test only if needed; follow national law"]}
]
});
})();
