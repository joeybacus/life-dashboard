/* Neurosurgery Essentials, Level 4: Tumours, CSF, spine and functional.
   Tumour surgery principles, pituitary apoplexy, hydrocephalus and NPH, shunts and shunt failure, ETV, degenerative
   cervical myelopathy and radiculopathy, Chiari malformation, epilepsy surgery (resection, LITT, VNS, RNS), DBS,
   trigeminal neuralgia procedures, peripheral nerve injury (Seddon, Sunderland).
   Sources: Greenberg (10th ed.); Youmans and Winn; EANO and SNO guidance; UK pituitary apoplexy guideline (2011);
   AO Spine degenerative cervical myelopathy guideline (2017); ILAE definition of drug-resistant epilepsy (2010);
   EAN trigeminal neuralgia guideline (2019); the trial papers in the table. Our own words. */
(function () {
"use strict";

window.NSXDATA.level(4, {
title:"Tumours, CSF, spine and functional", sub:"What the operation is for, and when it is offered", mins:90,
goals:[
  "Explain biopsy versus resection, extent of resection and awake craniotomy, and what to do (and not do) before a tumour biopsy",
  "Recognize pituitary apoplexy and start the right treatment in the first hour",
  "Diagnose NPH and shunt failure, and know what a shunt and an ETV can and cannot do",
  "Decide when degenerative cervical myelopathy, radiculopathy and Chiari malformation need a surgeon",
  "Refer the right patients for epilepsy surgery, DBS and trigeminal neuralgia procedures",
  "Grade a peripheral nerve injury (Seddon and Sunderland) and time the referral"
],
blocks:[
 /* ---------------- module 1 ---------------- */
 {mod:"Brain tumour surgery"},
 {p:"Surgery for a brain tumour has two jobs: to get <b>tissue</b> (histology and molecular markers now decide the diagnosis and the treatment) and, where safe, to <b>remove</b> tumour to relieve mass effect and improve survival. The neurologist's part is to make the referral early, protect the diagnosis, and manage seizures and oedema."},
 {tbl:{head:["Choice","When","Notes"], rows:[
   ["Maximal safe resection","Accessible tumour, likely glioma or symptomatic mass, fit patient","In glioblastoma, more complete removal of the enhancing tumour is linked to longer survival; fluorescence (5-ALA) helps the surgeon see tumour"],
   ["Biopsy (stereotactic or open)","Deep or eloquent tumours, multifocal disease, suspected lymphoma, frail patients, diagnosis uncertain","Small risk of hemorrhage; enough tissue for molecular tests"],
   ["Awake craniotomy","Tumour in or next to language or motor areas","The patient talks or moves during mapping, so the surgeon can remove more while protecting function"],
   ["No surgery","Radiological diagnosis is secure and treatment does not need tissue (for example small typical meningioma, some metastases treated with radiosurgery)","Watch-and-wait with MRI"]]}},
 {trap:"Steroids before a biopsy can make a primary CNS lymphoma shrink or vanish and leave the pathologist with nothing to diagnose. If lymphoma is possible and the patient is not herniating, hold dexamethasone until tissue is taken; discuss with neurosurgery first."},
 {ul:[
   "<b>Oedema:</b> dexamethasone for symptomatic vasogenic oedema, at the lowest effective dose for the shortest time, with gastric protection and glucose checks.",
   "<b>Seizures:</b> treat seizures; do not start prophylactic antiseizure drugs in patients who have never had one (EANO and SNO guidance). Levetiracetam is common because it has few interactions with chemotherapy.",
   "<b>Brain metastases:</b> a single accessible metastasis does better with surgery plus radiotherapy than radiotherapy alone (Patchell, 1990). Surgery is favoured for large lesions (over about 3 cm), mass effect, posterior fossa lesions with hydrocephalus, or an unknown primary; radiosurgery suits small lesions.",
   "<b>Thromboembolism</b> is common in glioma: prophylaxis after surgery when the neurosurgeon agrees (Level 5)."]},
 {when:{ul:["Any new enhancing mass: early neurosurgical review and MRI with contrast","Mass with hydrocephalus, posterior fossa mass, or falling consciousness: urgently","Suspected lymphoma: ask before steroids","New tumour in a patient with known cancer: neurosurgery and oncology together"]}},
 {h:"Pituitary apoplexy"},
 {p:"Sudden hemorrhage or infarction of a pituitary tumour, often the first sign that the tumour exists. Triggers include anticoagulation, surgery, dopamine agonists, pregnancy and pituitary stimulation tests."},
 {ul:[
   "<b>Picture:</b> thunderclap headache, vomiting, visual loss (classically bitemporal), ophthalmoplegia (third nerve most often, also IV and VI from cavernous sinus compression), reduced consciousness, sometimes meningism. It can mimic SAH or meningitis.",
   "<b>Life threat:</b> acute adrenal insufficiency (low cortisol) causing hypotension and low sodium.",
   "<b>Imaging:</b> MRI pituitary (CT may show a hyperdense sellar mass)."]},
 {now:{ul:["Reduced visual acuity, severe or worsening field loss","Reduced consciousness","Any suspected apoplexy: neurosurgery and endocrinology together"]}},
 {wait:{ul:["Take blood for cortisol (and other pituitary hormones, electrolytes) then give hydrocortisone 100 mg IV straight away, without waiting for the result; continue 50–100 mg every 6 hours or as an infusion","Treat hypotension and correct sodium carefully","Formal visual acuity and fields, and eye movements, recorded and repeated","Ophthalmoplegia alone often recovers with conservative care; poor or worsening vision or consciousness favours early transsphenoidal decompression"]}},

 /* ---------------- module 2 ---------------- */
 {mod:"Hydrocephalus, NPH, shunts and ETV"},
 {h:"Normal pressure hydrocephalus"},
 {p:"Communicating hydrocephalus of older adults with the triad of <b>gait disturbance</b> (broad-based, slow, \"magnetic\" with poor turning; usually first and most responsive to treatment), <b>cognitive decline</b> (slowness, apathy, executive) and <b>urinary urgency or incontinence</b>. Pressure on LP is normal or near normal."},
 {tbl:{head:["Imaging sign","Meaning"], rows:[
   ["Evans index above 0.3","Frontal horn width divided by maximal inner skull width: ventricles enlarged"],
   ["DESH","Disproportionately enlarged subarachnoid spaces: wide sylvian fissures with tight high-convexity sulci"],
   ["Callosal angle under 90°","Steep angle on coronal MRI at the posterior commissure; favours NPH over atrophy"],
   ["Flow void in the aqueduct","Supportive but not specific"]]}},
 {ul:[
   "<b>Tap test:</b> remove about 30–50 mL of CSF by LP and measure gait (timed walk, steps, turning) before and after. Improvement supports shunting; no improvement does not rule NPH out. Extended lumbar drainage over a few days is more sensitive.",
   "<b>Treatment:</b> a ventriculoperitoneal (or lumboperitoneal) shunt with a programmable valve. Gait improves most; cognition and continence less often, especially when the history is long.",
   "<b>Mimics and companions:</b> vascular disease, Parkinsonism, Alzheimer disease, cervical myelopathy and lumbar stenosis; many patients have more than one."]},
 {h:"Shunts and shunt failure"},
 {fig:"shunt"},
 {tbl:{head:["Failure","Clues","Timing"], rows:[
   ["Obstruction (commonest)","Headache, vomiting, drowsiness, upgaze palsy, papilledema; return of the original symptoms","Any time; risk highest early"],
   ["Infection","Fever, wound redness, abdominal pain, symptoms of obstruction","Usually within the first months after surgery"],
   ["Over-drainage","Headache on standing that eases lying down; subdural hygroma or hematoma; slit ventricles","Any time, often with low valve settings"],
   ["Disconnection or fracture","Swelling along the tract; gap on the shunt X-ray series","Years later, as the tubing calcifies"],
   ["Abdominal","Pseudocyst, pain, distension","Any time"]]}},
 {now:{ul:["Known shunt with headache, vomiting and drowsiness","Shunt with fever or a red wound","Any change in consciousness in a shunted patient"]}},
 {wait:{ul:["CT head (compare ventricle size with previous scans; normal-sized ventricles do not exclude failure) and a shunt X-ray series","Fundoscopy; check the valve type and setting, and whether the patient has had an MRI since it was set","Blood cultures if febrile; do not tap the shunt yourself","Keep nil by mouth; airway plan if drowsy"]}},
 {trap:"\"Pumping\" the shunt reservoir is not a reliable test of function. And an MRI scan can change the setting of many programmable valves: after any MRI the valve should be checked."},
 {h:"Endoscopic third ventriculostomy (ETV)"},
 {p:"A hole made endoscopically in the floor of the third ventricle lets CSF bypass an obstruction below it (for example aqueductal stenosis or a posterior fossa tumour) and flow into the basal cisterns. No hardware to fail or infect. It works for obstructive hydrocephalus, not for most communicating hydrocephalus. It can fail suddenly, even years later, so patients need the same warning signs as shunt patients."},
 {h:"Idiopathic intracranial hypertension"},
 {p:"Usually medical (weight loss, acetazolamide). When vision is threatened despite treatment, options include CSF shunting, optic nerve sheath fenestration and venous sinus stenting for transverse sinus stenosis with a pressure gradient. Fulminant visual loss is an emergency for a surgical or interventional team."},

 /* ---------------- module 3 ---------------- */
 {mod:"Spine: myelopathy, radiculopathy and Chiari"},
 {h:"Degenerative cervical myelopathy (DCM)"},
 {p:"The commonest cause of spinal cord dysfunction in adults. Spondylosis, disc bulges, ligament thickening or ossification (OPLL) slowly squeeze the cord. It is often missed for years: hands become clumsy and numb (buttons, handwriting), gait becomes unsteady, and there may be Lhermitte phenomenon and bladder urgency. Signs: hyperreflexia, Hoffmann sign, inverted supinator jerk, wasting of the hands, positive Romberg."},
 {tbl:{head:["mJOA severity","Score","AO Spine guideline (2017)"], rows:[
   ["Mild","15–17","Surgery or a supervised trial of structured rehabilitation; operate if it worsens"],
   ["Moderate","12–14","Surgery recommended"],
   ["Severe","0–11","Surgery recommended"],
   ["Cord compression without myelopathy","—","No prophylactic surgery; explain the warning symptoms and follow up (surgery if radiculopathy is present is reasonable)"]],
   cap:"Modified Japanese Orthopaedic Association scale (0–18). Earlier surgery gives better recovery: established deficits often do not fully return."}},
 {trap:"Do not let \"mild\" myelopathy drift: a fall with a hyperextension injury in a narrow canal can cause a central cord syndrome. Advise patients to avoid high-risk activities and to come back promptly if they worsen."},
 {h:"Cervical and lumbar radiculopathy"},
 {ul:[
   "Most radiculopathies improve without surgery within weeks to months: analgesia, activity, physiotherapy.",
   "<b>Refer for surgery</b> with progressive or significant motor weakness, intractable pain despite good conservative treatment for about 6–12 weeks, or any sign of myelopathy or cauda equina syndrome (emergency, Level 2).",
   "Cervical operations: anterior discectomy and fusion, disc arthroplasty, posterior foraminotomy. Lumbar: microdiscectomy. In lumbar sciatica, early surgery gives faster relief, with outcomes converging by about a year (Peul, 2007)."]},
 {h:"Chiari I malformation"},
 {ul:[
   "Cerebellar tonsils 5 mm or more below the foramen magnum (on sagittal MRI). Often incidental.",
   "Symptoms: occipital headache brought on by coughing, straining or laughing (Valsalva), lower cranial nerve or brainstem signs, ataxia, and syringomyelia (cape-like loss of pain and temperature, hand wasting).",
   "Surgery (posterior fossa decompression) for symptomatic Chiari or an enlarging syrinx; incidental asymptomatic Chiari is observed.",
   "Rule out raised ICP (for example IIH) before blaming the tonsils: a low-lying tonsil can be pushed down by pressure above."]},

 /* ---------------- module 4 ---------------- */
 {mod:"Functional neurosurgery"},
 {h:"Epilepsy surgery"},
 {p:"<b>Drug-resistant epilepsy</b> (ILAE 2010) is failure of adequate trials of two tolerated, appropriately chosen and used antiseizure drugs to achieve sustained seizure freedom. That is the moment to refer to an epilepsy surgery centre, not after years of further drug trials. Surgery is underused, and delay costs years of seizures, injuries and sudden death risk."},
 {tbl:{head:["Option","What it does","Best for"], rows:[
   ["Resection (for example anterior temporal lobectomy, lesionectomy)","Removes the epileptogenic zone","Mesial temporal sclerosis, focal lesions concordant with EEG and semiology; highest seizure-freedom rates"],
   ["Laser interstitial thermal therapy (LITT)","MRI-guided laser ablation through a small burr hole","Mesial temporal sclerosis, hypothalamic hamartoma, small deep lesions; less seizure freedom than resection, fewer cognitive effects"],
   ["Vagus nerve stimulation (VNS)","Stimulator on the left vagus nerve","Not a resection candidate; reduces seizure frequency, improves over years; seizure freedom is uncommon"],
   ["Responsive neurostimulation (RNS)","Records from one or two foci and stimulates when it detects seizure onset","One or two onset zones in eloquent cortex, or bilateral mesial temporal onset"],
   ["Deep brain stimulation (anterior nucleus of thalamus)","Continuous thalamic stimulation","Focal epilepsy not suitable for resection"]]}},
 {key:"Wiebe (2001): in temporal lobe epilepsy, 58% were free of seizures that impair awareness one year after surgery versus 8% with continued medical treatment. ERSET (2012): early surgery in drug-resistant mesial temporal epilepsy made 11 of 15 patients seizure-free, versus none of 23 on medical treatment."},
 {h:"Deep brain stimulation (DBS)"},
 {tbl:{head:["Condition","Target","Good candidate"], rows:[
   ["Parkinson disease","Subthalamic nucleus or globus pallidus internus","Clear levodopa response (usually 30% or more improvement in motor score), motor fluctuations or dyskinesia, or drug-resistant tremor; no significant dementia or uncontrolled psychiatric illness"],
   ["Essential tremor","Ventral intermediate nucleus of the thalamus","Disabling tremor despite medication; focused ultrasound ablation is a non-incisional alternative for one side"],
   ["Dystonia","Globus pallidus internus","Generalized or segmental dystonia not controlled with medication or botulinum toxin; improvement builds over months"]]}},
 {pearl:"DBS improves what levodopa improves (plus tremor). Freezing, falls and speech problems that do not respond to levodopa usually do not respond to DBS either. Test the levodopa response before you refer."},
 {h:"Trigeminal neuralgia"},
 {ul:[
   "First line: carbamazepine or oxcarbazepine. MRI with high-resolution sequences in everyone, looking for neurovascular compression with root distortion, multiple sclerosis or a tumour.",
   "<b>Refer</b> when pain is not controlled or side effects are intolerable, early rather than after many drugs.",
   "<b>Microvascular decompression</b> (posterior fossa craniotomy, moving the vessel off the nerve): the most durable relief, without numbness; best for fit patients with compression on MRI. About 70% had excellent results at 10 years in a large series (Barker, 1996).",
   "<b>Percutaneous procedures</b> (balloon compression, glycerol, radiofrequency thermocoagulation): quicker, suit older or frailer patients, leave some numbness, and pain tends to return.",
   "<b>Stereotactic radiosurgery:</b> non-invasive, relief takes weeks to months, some numbness."]},
 {h:"Peripheral nerve injury"},
 {tbl:{head:["Seddon","Sunderland","What is damaged","Recovery"], rows:[
   ["Neurapraxia","I","Myelin only (conduction block); axon intact","Full, within weeks to about 3 months"],
   ["Axonotmesis","II","Axon; all connective tissue sheaths intact","Full but slow: regrowth about 1 mm a day (about an inch a month)"],
   ["Axonotmesis","III","Axon and endoneurium","Incomplete, with misdirected regrowth"],
   ["Axonotmesis","IV","Axon, endoneurium and perineurium (neuroma in continuity)","Poor without surgery"],
   ["Neurotmesis","V","Whole nerve cut","None without repair"]],
   cap:"Mixed injuries along one nerve are common (sometimes called Sunderland VI)."}},
 {ul:[
   "<b>Sharp, clean laceration</b> with a deficit: early repair, ideally within about 72 hours.",
   "<b>Blunt or ragged transection</b>: tag the ends and repair at about 3 weeks, when the damaged zone is clear.",
   "<b>Closed injury</b> (stretch, contusion, gunshot): baseline EMG and nerve conduction at about 3–4 weeks (after Wallerian degeneration), repeat at about 3 months; explore if there is no clinical or EMG recovery by 3–4 months.",
   "Muscle end plates do not survive long without a nerve (roughly 12–18 months), so late referral loses the chance of useful repair; nerve transfers can help when the gap to the muscle is long."]},
 {setting:{p:"Where EMG is not available, follow closed nerve injuries clinically with documented muscle grading and a Tinel sign advancing along the nerve (about an inch a month). A Tinel sign that does not move, and no clinical recovery by 3–4 months, is the trigger to refer for exploration."}}
],
pearls:[
  "Hold steroids before biopsy when lymphoma is possible.",
  "No seizure prophylaxis in brain tumour patients who have never had a seizure.",
  "Pituitary apoplexy: hydrocortisone first, after drawing a cortisol, then imaging and decisions.",
  "In NPH, gait responds best; a negative tap test does not exclude it.",
  "Ventricles may not enlarge in shunt failure: compare with old scans and ask neurosurgery.",
  "Refer drug-resistant epilepsy after two failed appropriate drugs.",
  "DBS helps levodopa-responsive symptoms and tremor; test the levodopa response first.",
  "Closed nerve injury: EMG at 3–4 weeks, explore if no recovery by 3–4 months."
],
pitfalls:[
  "Giving dexamethasone for a periventricular enhancing lesion before the biopsy.",
  "Calling pituitary apoplexy a migraine or SAH and missing the cortisol.",
  "Pumping a shunt and calling it working; forgetting that MRI can reset a programmable valve.",
  "Leaving mild myelopathy without follow-up or advice.",
  "Trying a fifth and sixth antiseizure drug instead of referring for surgery evaluation.",
  "Referring a closed nerve injury at 12 months, when the muscle can no longer be reinnervated."
],
trials:[
  {t:"Patchell et al., NEJM 1990", q:"Surgery plus whole-brain radiotherapy or radiotherapy alone for a single brain metastasis?", r:"Fewer local recurrences, longer survival and longer functional independence with surgery", i:"Surgery for accessible single metastases in fit patients"},
  {t:"Stummer et al., Lancet Oncol 2006 (5-ALA)", q:"Does fluorescence-guided resection of malignant glioma help?", r:"More complete resections and better 6-month progression-free survival", i:"Fluorescence-guided surgery is widely used for high-grade glioma"},
  {t:"UK guidelines for pituitary apoplexy (Rajasekaran et al., Clin Endocrinol 2011)", q:"How should pituitary apoplexy be managed?", r:"Immediate hydrocortisone; surgery for severe or worsening visual loss or reduced consciousness; conservative care for others with close monitoring", i:"The hydrocortisone-first approach in this level"},
  {t:"AO Spine DCM guideline (Fehlings et al., Global Spine J 2017)", q:"Who with degenerative cervical myelopathy should have surgery?", r:"Surgery for moderate and severe DCM; surgery or supervised rehab for mild; no prophylactic surgery without myelopathy", i:"Use the mJOA to grade and refer"},
  {t:"Peul et al., NEJM 2007", q:"Early surgery or prolonged conservative care for sciatica?", r:"Faster recovery with early surgery; similar outcomes at 1 year", i:"Surgery is a choice for lasting sciatica, mandatory only for red flags"},
  {t:"Wiebe et al., NEJM 2001", q:"Surgery or medicines for temporal lobe epilepsy?", r:"58% versus 8% free of seizures impairing awareness at 1 year", i:"Refer drug-resistant temporal lobe epilepsy"},
  {t:"ERSET (Engel et al., JAMA 2012)", q:"Early surgery for new drug-resistant mesial temporal epilepsy?", r:"11 of 15 seizure-free with surgery, 0 of 23 with medicines", i:"Refer early, not after decades"},
  {t:"Deuschl et al., NEJM 2006", q:"DBS of the subthalamic nucleus or best medical treatment for advanced Parkinson disease?", r:"Better quality of life and motor function with DBS", i:"DBS for fluctuating, levodopa-responsive Parkinson disease"},
  {t:"EARLYSTIM (Schuepbach et al., NEJM 2013)", q:"DBS earlier in Parkinson disease (early motor complications)?", r:"Better quality of life than medical therapy at 2 years", i:"Consider DBS once motor complications appear"},
  {t:"Elias et al., NEJM 2016", q:"Does focused ultrasound thalamotomy help essential tremor?", r:"Less hand tremor and better quality of life than sham", i:"A non-incisional option for one-sided tremor"},
  {t:"Barker et al., NEJM 1996", q:"How durable is microvascular decompression for trigeminal neuralgia?", r:"About 70% had excellent results 10 years after surgery in a large series", i:"MVD for fit patients with compression on MRI"}
],
cases:[
 {id:"n4a", title:"Headache and double vision",
  stem:"A 58-year-old man on apixaban had a sudden severe frontal headache with vomiting three hours ago. Now his right eyelid droops and he sees double. BP 92/58, sodium 129. CT head is reported as \"no SAH, possible sellar mass\".",
  steps:[
   {h:"Examine", p:"Right third nerve palsy with a dilated pupil, bitemporal field loss to confrontation, acuity 6/18 on the right, 6/9 on the left. Drowsy but oriented.",
    q:{q:"Most likely diagnosis?", o:["Pituitary apoplexy","Posterior communicating artery aneurysm only","Migraine with aura","Bacterial meningitis"], why:"Sudden headache, ophthalmoplegia, bitemporal field loss, low blood pressure and low sodium with a sellar mass: apoplexy. A Pcom aneurysm still needs excluding with vascular imaging."}},
   {h:"First hour", q:{q:"What is the most urgent treatment?", o:["Draw a cortisol, then give IV hydrocortisone 100 mg immediately","Wait for the cortisol result","Start a dopamine agonist","Give a fluid restriction for the low sodium"], why:"Acute adrenal insufficiency can kill; hydrocortisone is given without waiting for the result."}},
   {h:"Plan", ul:["MRI pituitary and vascular imaging (CTA) to exclude an aneurysm","Neurosurgery and endocrinology together; reduced acuity and field loss favour early transsphenoidal decompression","Stop apixaban; reversal if surgery is planned","Formal fields and acuity repeated; sodium checked often"]}
  ],
  teach:["Pituitary apoplexy mimics SAH and meningitis; look at the sella on every CT.","Hydrocortisone first, then decisions.","Vision and consciousness drive the decision to operate; isolated ophthalmoplegia often recovers."]},
 {id:"n4b", title:"Twenty years with a shunt",
  stem:"A 26-year-old woman had a VP shunt as a child for aqueductal stenosis. She has had headaches for three days, vomited twice this morning and is now sleepy. She had a knee MRI last week.",
  steps:[
   {h:"Examine", p:"GCS 13 (E3 V4 M6), bilateral sixth nerve palsies, impaired upgaze, papilledema. Afebrile. CT: ventricles slightly larger than on a scan from 2019, no transependymal change.",
    q:{q:"What is the most likely problem?", o:["Shunt failure (obstruction or valve change) with raised pressure","Migraine","IIH","Viral meningitis"], why:"Headache, vomiting, drowsiness, upgaze palsy and papilledema in a shunted patient is shunt failure until proven otherwise. Even a small increase in ventricle size matters; normal size does not exclude it."}},
   {h:"Act", q:{q:"Which is the most useful next step besides calling neurosurgery?", o:["Shunt X-ray series and checking the valve setting after the recent MRI","Pump the reservoir to test it","Lumbar puncture to measure pressure","Discharge with analgesia"], why:"Look for disconnection or fracture and check whether the MRI changed a programmable valve. Pumping is unreliable, and an LP is unsafe and unhelpful here."}},
   {h:"Outcome", p:"The shunt series is intact; the valve was reset by the MRI to a much higher pressure. Neurosurgery reprograms it and she improves within hours.",
    ul:["Teach her the warning signs; give her the valve make and setting","Any future MRI needs a valve check afterwards"]}
  ],
  teach:["A shunted patient with headache, vomiting and drowsiness has shunt failure until proven otherwise.","Compare with old scans; normal-sized ventricles do not exclude failure.","MRI can reset many programmable valves."]},
 {id:"n4c", title:"Clumsy hands, stiff legs",
  stem:"A 63-year-old tailor has dropped needles and struggled with buttons for a year. She trips on steps and needs to hurry to the toilet. A neurologist saw her for \"possible motor neuron disease\".",
  steps:[
   {h:"Examine", p:"Wasting of the small hand muscles, numb fingers, brisk reflexes in arms and legs, positive Hoffmann sign on both sides, inverted supinator jerks, mild spastic gait. No fasciculations in the tongue or legs. mJOA 13.",
    q:{q:"What is the most likely diagnosis?", o:["Degenerative cervical myelopathy","Motor neuron disease","Carpal tunnel syndrome","Multiple sclerosis"], why:"Sensory symptoms in the hands, sphincter urgency, upper motor neuron signs in arms and legs and an inverted supinator jerk point to cervical myelopathy. MND does not cause numbness or early sphincter problems."}},
   {h:"MRI", p:"Multilevel spondylosis with cord compression at C4–C6 and high signal in the cord on T2.",
    q:{q:"According to AO Spine guidance, what is right for mJOA 13?", o:["Moderate myelopathy: surgery recommended","Mild: physiotherapy only","Observe until mJOA falls below 10","Surgery only if she falls"], why:"mJOA 12–14 is moderate DCM; surgery is recommended to stop progression."}},
   {h:"Counsel", ul:["Surgery aims to stop progression; some recovery is likely, but established deficits may not fully return","Avoid falls and high-risk neck positions while waiting","Neurology follow-up: if signs do not fit after decompression, rethink (MND and DCM can coexist)"]}
  ],
  teach:["Numb, clumsy hands with upper motor neuron signs: image the cervical spine.","Grade with the mJOA; moderate and severe DCM need surgery.","Earlier surgery means more recovery."]}
],
quiz:[
 {q:"A periventricular enhancing lesion in an immunocompetent 65-year-old could be lymphoma. Before biopsy you should:", o:["Hold steroids unless there is life-threatening mass effect","Start high-dose dexamethasone","Start radiotherapy","Give antiseizure prophylaxis"], why:"Steroids can make lymphoma disappear and leave a non-diagnostic biopsy."},
 {q:"A patient with a newly found glioma has never had a seizure. Antiseizure prophylaxis?", o:["Not recommended","Levetiracetam for life","Phenytoin for 1 year","Valproate until surgery always"], why:"Guidelines advise against prophylaxis in tumour patients without seizures."},
 {q:"The first treatment in suspected pituitary apoplexy is:", o:["IV hydrocortisone after drawing a cortisol","MRI before anything else","Bromocriptine","Fluid restriction"], why:"Adrenal insufficiency is the immediate threat."},
 {q:"Which feature of NPH is most likely to improve after a shunt?", o:["Gait","Urinary incontinence","Memory","Apathy"], why:"Gait responds best and earliest; cognition and continence less reliably."},
 {q:"Which CT or MRI finding supports NPH?", o:["Evans index above 0.3 with tight high-convexity sulci","Small ventricles","Widened high-convexity sulci only","Aqueduct stenosis"], why:"Ventriculomegaly with DESH (tight high convexity, wide sylvian fissures) supports NPH."},
 {q:"In suspected shunt failure, which statement is right?", o:["Ventricles may look the same size as before","Pumping the reservoir reliably confirms function","An LP is the safest first test","Infection never causes obstruction"], why:"Ventricles may not enlarge; compare with old scans and ask neurosurgery. Pumping is unreliable."},
 {q:"An ETV is most suitable for:", o:["Obstructive hydrocephalus from aqueductal stenosis","Normal pressure hydrocephalus","Hydrocephalus after meningitis","Idiopathic intracranial hypertension"], why:"ETV bypasses a block below the third ventricle; communicating hydrocephalus usually needs a shunt."},
 {q:"mJOA 16 with mild myelopathy. The AO Spine guideline suggests:", o:["Surgery or a supervised trial of rehabilitation, with surgery if it worsens","Surgery is contraindicated","No follow-up","Urgent surgery within 24 hours"], why:"Mild DCM: either option; moderate and severe: surgery."},
 {q:"Chiari I is defined as tonsillar descent below the foramen magnum of at least:", o:["5 mm","1 mm","15 mm","Any amount with a syrinx"], why:"5 mm or more on sagittal MRI."},
 {q:"Drug-resistant epilepsy (ILAE) means failure of:", o:["Two appropriate, tolerated antiseizure drugs","One drug","Five drugs","Any drug at any dose"], why:"Two adequate trials define drug resistance and should prompt referral."},
 {q:"Which Parkinson symptom is least likely to improve with DBS?", o:["Levodopa-unresponsive freezing and falls","Levodopa-responsive rigidity","Tremor","Motor fluctuations"], why:"DBS helps levodopa-responsive symptoms and tremor; levodopa-resistant axial symptoms usually do not improve."},
 {q:"A fit 45-year-old with trigeminal neuralgia not controlled on carbamazepine has a vessel compressing the nerve root on MRI. Best surgical option?", o:["Microvascular decompression","Glycerol rhizolysis","Radiosurgery first","Peripheral neurectomy"], why:"MVD gives the most durable relief without numbness in fit patients with compression."},
 {q:"Sunderland grade IV injury means:", o:["Axon, endoneurium and perineurium damaged: neuroma in continuity, needs surgery","Conduction block only","Complete transection","Axon damage only, full recovery expected"], why:"Grade IV leaves only the epineurium; recovery is poor without surgery."},
 {q:"A closed radial nerve injury with wrist drop. When is the first useful EMG?", o:["About 3–4 weeks after injury","Day 1","After 1 year","Never: explore at once"], why:"Wallerian degeneration takes time; EMG at 3–4 weeks, repeat at 3 months, explore if no recovery by 3–4 months."}
],
verify:[],
refs:[
  "Greenberg MS. Handbook of Neurosurgery. 10th ed. Thieme; 2023.",
  "Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021;18(3):170–186.",
  "Walbert T, Harrison RA, Schiff D, et al. SNO and EANO practice guideline update: anticonvulsant prophylaxis in patients with newly diagnosed brain tumors. Neuro Oncol. 2021;23(11):1835–1844.",
  "Patchell RA, Tibbs PA, Walsh JW, et al. A randomized trial of surgery in the treatment of single metastases to the brain. N Engl J Med. 1990;322(8):494–500.",
  "Stummer W, Pichlmeier U, Meinel T, et al. Fluorescence-guided surgery with 5-aminolevulinic acid for resection of malignant glioma. Lancet Oncol. 2006;7(5):392–401.",
  "Rajasekaran S, Vanderpump M, Baldeweg S, et al. UK guidelines for the management of pituitary apoplexy. Clin Endocrinol. 2011;74(1):9–20.",
  "Nakajima M, Yamada S, Miyajima M, et al. Guidelines for management of idiopathic normal pressure hydrocephalus (third edition). Neurol Med Chir (Tokyo). 2021;61(2):63–97.",
  "Fehlings MG, Tetreault LA, Riew KD, et al. A clinical practice guideline for the management of patients with degenerative cervical myelopathy. Global Spine J. 2017;7(3 Suppl):70S–83S.",
  "Peul WC, van Houwelingen HC, van den Hout WB, et al. Surgery versus prolonged conservative treatment for sciatica. N Engl J Med. 2007;356(22):2245–2256.",
  "Kwan P, Arzimanoglou A, Berg AT, et al. Definition of drug resistant epilepsy: consensus proposal by the ad hoc Task Force of the ILAE Commission on Therapeutic Strategies. Epilepsia. 2010;51(6):1069–1077.",
  "Wiebe S, Blume WT, Girvin JP, Eliasziw M. A randomized, controlled trial of surgery for temporal-lobe epilepsy. N Engl J Med. 2001;345(5):311–318.",
  "Engel J Jr, McDermott MP, Wiebe S, et al. Early surgical therapy for drug-resistant temporal lobe epilepsy: a randomized trial (ERSET). JAMA. 2012;307(9):922–930.",
  "Deuschl G, Schade-Brittinger C, Krack P, et al. A randomized trial of deep-brain stimulation for Parkinson's disease. N Engl J Med. 2006;355(9):896–908.",
  "Schuepbach WMM, Rau J, Knudsen K, et al. Neurostimulation for Parkinson's disease with early motor complications (EARLYSTIM). N Engl J Med. 2013;368(7):610–622.",
  "Elias WJ, Lipsman N, Ondo WG, et al. A randomized trial of focused ultrasound thalamotomy for essential tremor. N Engl J Med. 2016;375(8):730–739.",
  "Bendtsen L, Zakrzewska JM, Abbott J, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26(6):831–849.",
  "Barker FG 2nd, Jannetta PJ, Bissonette DJ, et al. The long-term outcome of microvascular decompression for trigeminal neuralgia. N Engl J Med. 1996;334(17):1077–1083.",
  "Seddon HJ. Three types of nerve injury. Brain. 1943;66(4):237–288.",
  "Sunderland S. A classification of peripheral nerve injuries producing loss of function. Brain. 1951;74(4):491–516."
],
cheat:[
 {h:"Tumour basics", ul:["Tissue first: hold steroids if lymphoma is possible","Maximal safe resection when accessible; biopsy when deep, multifocal or eloquent","No seizure prophylaxis without seizures","Single accessible metastasis: surgery plus radiotherapy"]},
 {h:"CSF", ul:["NPH: gait, cognition, urine; Evans above 0.3, DESH, callosal angle under 90°; tap test","Shunt failure: headache, vomiting, drowsiness, upgaze palsy; CT vs old scans, shunt series, valve check after MRI","ETV: obstructive hydrocephalus only; can fail suddenly"]},
 {h:"Spine", ul:["DCM: mJOA 15–17 mild, 12–14 moderate, 0–11 severe; surgery for moderate and severe","Radiculopathy: conservative first; refer for weakness or intractable pain","Chiari I: 5 mm or more; operate if symptomatic or syrinx"]},
 {h:"Functional and nerve", ul:["Drug-resistant epilepsy after two drugs → surgery centre","DBS helps levodopa-responsive symptoms and tremor","Trigeminal neuralgia: MVD for fit patients with compression; percutaneous or radiosurgery for others","Seddon/Sunderland; closed injury EMG 3–4 weeks, explore by 3–4 months"]}
]
});
})();
