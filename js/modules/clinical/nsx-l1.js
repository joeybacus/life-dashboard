/* Neurosurgery Essentials, Level 1: Foundations.
   Neurosurgical anatomy (skull, meninges, ventricles and CSF, vascular territories, spine levels), ICP physiology
   (Monro–Kellie, CPP, autoregulation), herniation syndromes, GCS and FOUR score, CT head for surgical lesions.
   Sources: Greenberg, Handbook of Neurosurgery (10th ed.); Youmans and Winn; Brain Trauma Foundation 4th ed. (2016);
   Teasdale and Jennett 1974; Teasdale et al. 2014; Wijdicks et al. 2005; Brennan et al. 2018; Marshall et al. 1991;
   Plum and Posner (5th ed.). Our own words. See the format notes in nsx-data.js. */
(function () {
"use strict";

window.NSXDATA.level(1, {
title:"Foundations", sub:"Anatomy, pressure, herniation, coma scales and the CT head", mins:60,
goals:[
  "Name the layers from scalp to cortex and explain why epidural, subdural and subarachnoid blood look different on CT",
  "Trace CSF from the choroid plexus to the venous sinuses and tell obstructive from communicating hydrocephalus",
  "Use the Monro–Kellie doctrine, calculate cerebral perfusion pressure and explain how autoregulation fails",
  "Recognize the herniation syndromes at the bedside, including the false-localizing ones",
  "Score the GCS (as E, V, M) and the FOUR score correctly, and know where each misleads",
  "Read a CT head for surgical lesions with a five-step routine, and match a spinal level to the cord and root"
],
blocks:[
 /* ---------------- module 1 ---------------- */
 {mod:"Neurosurgical anatomy"},
 {h:"Scalp, skull and meninges"},
 {p:"The layers matter because each bleed lives in a different one, and its shape on CT comes from what holds it in. Learn them from outside in: the five scalp layers (<b>S</b>kin, <b>C</b>onnective tissue, <b>A</b>poneurosis or galea, <b>L</b>oose areolar tissue, <b>P</b>ericranium), the skull (outer table, diploë, inner table), then the dura, arachnoid and pia."},
 {fig:"layers"},
 {tbl:{head:["Collection","Space","Usual source","Shape on CT","Limited by"], rows:[
   ["Subgaleal hematoma","Under the galea (loose areolar layer)","Scalp vessels, emissary veins","Scalp swelling outside the skull","Nothing: spreads across sutures. Large ones in infants can cause shock"],
   ["Epidural (extradural) hematoma","Between inner table and dura","Usually arterial: middle meningeal artery, often under a temporal fracture. Venous from a torn sinus in the posterior fossa or vertex","Lens (biconvex), sharp edges","Sutures (the dura is fused there); can cross the midline and the tentorium"],
   ["Subdural hematoma","Between dura and arachnoid","Torn bridging veins (cortex to sinus); sometimes a cortical artery","Crescent over the convexity; may run along the falx or tentorium","Falx and tentorium; crosses sutures"],
   ["Subarachnoid hemorrhage","Between arachnoid and pia, with the CSF and the big arteries","Trauma (most common cause overall); ruptured aneurysm (most common spontaneous cause)","Blood outlining sulci, fissures and basal cisterns","Follows the CSF"]]}},
 {fig:"edhsdh"},
 {pearl:"The <b>pterion</b> (where frontal, parietal, temporal and sphenoid bones meet) is the thinnest part of the lateral skull, and the anterior branch of the middle meningeal artery runs just inside it. A temporal blow with a fracture there is the classic epidural hematoma."},
 {p:"The dura has two layers. Where they separate they enclose the <b>dural venous sinuses</b> (superior and inferior sagittal, straight, transverse, sigmoid, cavernous). The folds of the meningeal layer divide the cranial cavity: the <b>falx cerebri</b> between the hemispheres and the <b>tentorium cerebelli</b> over the cerebellum. The free edge of the tentorium (the tentorial notch, or incisura) is where the midbrain, the third nerve and the posterior cerebral artery sit, which is why herniation over that edge produces its classic signs."},
 {h:"Ventricles and CSF flow"},
 {fig:"ventsys"},
 {fig:"csf"},
 {tbl:{head:["Type","Where the block is","What the CT shows","Typical causes"], rows:[
   ["Obstructive (non-communicating)","Inside the ventricular system","Enlarged ventricles before the block, normal or small after it","Colloid cyst at the foramen of Monro, aqueduct stenosis, posterior fossa tumour, cerebellar hemorrhage or infarct, intraventricular clot"],
   ["Communicating","At the outlets, the subarachnoid space or the granulations","All four ventricles enlarged","Subarachnoid hemorrhage, meningitis (especially TB), high CSF protein, normal pressure hydrocephalus"]]}},
 {trap:"A lumbar puncture in obstructive hydrocephalus or with a posterior fossa mass can drop the pressure below the block and pull the tonsils down (tonsillar herniation). Image before LP when there is reduced consciousness, a focal deficit, papilledema, a new seizure or immunosuppression."},
 {h:"Vascular territories the neurosurgeon will ask about"},
 {tbl:{head:["Vessel","Supplies","Surgical relevance"], rows:[
   ["Middle meningeal artery (from the maxillary artery, ECA; enters via foramen spinosum)","Dura and inner skull","Classic epidural hematoma source; also embolized for recurrent chronic subdural hematoma"],
   ["Anterior cerebral artery","Medial frontal and parietal lobes (leg area)","Compressed against the falx in subfalcine herniation; Acom aneurysms"],
   ["Middle cerebral artery","Lateral convexity: face and arm, language (dominant side)","Malignant MCA infarction (hemicraniectomy, Level 3); MCA bifurcation aneurysms"],
   ["Posterior cerebral artery","Occipital lobe, medial temporal lobe, thalamus","Kinked over the tentorial edge in uncal herniation: occipital infarct after the event"],
   ["Vertebrobasilar (PICA, AICA, SCA)","Brainstem and cerebellum","Cerebellar infarct or hemorrhage can obstruct the fourth ventricle (Level 3)"],
   ["Bridging veins and sinuses","Venous drainage to the sagittal and transverse sinuses","Subdural hematoma; sinus injury in depressed fractures; venous infarction"]]}},
 {h:"Spine levels: vertebra, cord segment and root"},
 {ul:[
   "The adult spinal cord ends at the <b>conus medullaris</b>, usually around L1–L2. Below that the canal holds the cauda equina, which is why a lesion below L2 gives a lower motor neuron, root picture.",
   "There are 7 cervical vertebrae but 8 cervical roots. Cervical roots exit <b>above</b> the vertebra of the same number (C6 above C6); C8 exits between C7 and T1; from T1 down, roots exit <b>below</b> their vertebra.",
   "Cord segments lie higher than the vertebra of the same number, more so lower down. A rough rule: in the neck add one, in the upper thoracic spine add two, in the lower thoracic spine add three. The lumbar segments sit behind roughly T10–T12 and the sacral segments (conus) behind L1.",
   "A sensory level marks the lowest cord segment that still works, not where the lesion is: the lesion can be several levels higher. Image the whole spine when you suspect cord compression."]},
 {tbl:{head:["Disc","Root usually hit","Weakness","Reflex","Sensory"], rows:[
   ["C4–5","C5","Shoulder abduction, elbow flexion","Biceps","Lateral shoulder"],
   ["C5–6","C6","Elbow flexion, wrist extension","Biceps, brachioradialis","Thumb, lateral forearm"],
   ["C6–7","C7","Elbow and wrist extension, finger extension","Triceps","Middle finger"],
   ["C7–T1","C8","Finger flexion, hand intrinsics","None reliable","Little finger, medial forearm"],
   ["L3–4","L4","Knee extension, ankle dorsiflexion","Knee","Medial leg"],
   ["L4–5","L5","Big toe extension, ankle dorsiflexion, hip abduction","None reliable","Dorsum of foot, big toe"],
   ["L5–S1","S1","Plantar flexion","Ankle","Lateral foot, sole"]],
   cap:"Posterolateral disc herniation. A far-lateral lumbar disc hits the root exiting at that level instead (L4–5 far lateral: L4)."}},
 {p:"Dermatome landmarks to remember: C6 thumb, C7 middle finger, C8 little finger, T4 nipple, T10 umbilicus, L1 groin, S1 lateral foot, S2–S4 saddle area. The anterior spinal artery supplies the front two-thirds of the cord; the largest feeder to the lower cord is the <b>artery of Adamkiewicz</b> (arteria radicularis magna). Adams and Victor describe it as a large anterior radicular artery at about T10 or L1; anatomical studies place its origin most often between T8 and L1, on the left in about 77%. It supplies the thoracolumbar cord, including the lumbar enlargement and often the conus, which is why aortic surgery or dissection can cause a lower-cord infarct."},

 /* ---------------- module 2 ---------------- */
 {mod:"ICP physiology"},
 {h:"Monro–Kellie"},
 {p:"In adults the skull is a rigid box holding brain (about 80% of the volume), blood (about 10%) and CSF (about 10%). If one grows, another must shrink or pressure rises. The first buffers are CSF moving into the spinal sac and venous blood leaving the head; once they are used up, small additions raise the pressure steeply."},
 {fig:"pv"},
 {tbl:{head:["Number","Value","Note"], rows:[
   ["Normal ICP (adult, lying)","About 5–15 mmHg","Measured directly (EVD or parenchymal monitor) in mmHg"],
   ["Lumbar opening pressure (adult, lying on the side, relaxed)","Normal 10–18 cm H₂O (100–180 mm H₂O); raised above 20 cm H₂O (200 mm H₂O)","Adams and Victor. 1 mmHg ≈ 1.36 cm H₂O, so 10–18 cm H₂O is about 7–13 mmHg. Sitting up, straining or a tense patient reads falsely high"],
   ["Treat ICP above","22 mmHg","Brain Trauma Foundation 4th edition (2016), severe TBI"],
   ["Cerebral perfusion pressure (CPP)","MAP − ICP","Target 60–70 mmHg in severe TBI (BTF 2016)"]]}},
 {tbl:{head:["Cerebral blood flow","mL/100 g/min","Significance"], rows:[
   ["Normal","55","Normal neuronal function"],
   ["Critical threshold","23","Functional impairment begins: neurons stop firing but are still alive"],
   ["Ischemic penumbra","12–23","Dysfunctional but potentially salvageable: the target of reperfusion and of keeping CPP up"],
   ["Ischemic core (infarction)","Below 10–12","Irreversible injury likely; how fast depends on how low and for how long"],
   ["Severe ischemia","6–8","Marked ATP depletion, ionic imbalance and cellular acidosis"]],
   cap:"Thresholds from Adams and Victor."}},
 {key:"CPP = MAP − ICP. A patient with MAP 80 and ICP 25 has a CPP of 55: too low. You can raise CPP by lowering ICP or by raising MAP, and the safest choice depends on whether autoregulation still works."},
 {h:"Autoregulation and CO₂"},
 {fig:"autoreg"},
 {ul:[
   "<b>Pressure autoregulation:</b> arterioles constrict when blood pressure rises and dilate when it falls, keeping flow steady across a range of pressures. After injury this often fails and flow becomes pressure-passive.",
   "<b>CO₂ reactivity:</b> flow changes by about 2–4% for each mmHg change in PaCO₂ in the normal range. Hyperventilation lowers ICP quickly by constricting vessels, but it also lowers flow and can cause ischemia, so it is only a short bridge to definitive treatment.",
   "<b>Oxygen:</b> flow rises only when PaO₂ falls below about 50–60 mmHg. Hypoxia and hypotension are the two secondary insults that most clearly worsen outcome after head injury.",
   "<b>Cushing reflex</b> (hypertension with a widening pulse pressure, bradycardia and irregular breathing) is the brainstem raising MAP to keep perfusion going. It is a late sign of herniation, not an early warning."]},
 {setting:{p:"Without an ICP monitor you still have the physiology. Raised ICP shows as falling GCS, a new pupil difference, vomiting, Cushing response and effaced cisterns on CT. Treat by clinical and imaging signs, repeat the exam often, and repeat the CT early when the patient changes. The BEST-TRIP trial (Level 2) tested exactly this approach."}},

 /* ---------------- module 3 ---------------- */
 {mod:"Herniation syndromes"},
 {fig:"hern"},
 {tbl:{head:["Herniation","What moves where","What it compresses","Bedside picture","Hidden danger"], rows:[
   ["1. Subfalcine (cingulate)","Cingulate gyrus under the falx","Anterior cerebral artery (pericallosal branches)","Often none; midline shift on CT; leg weakness","Compresses the ACA: frontal (leg) infarct"],
   ["2. Uncal (lateral transtentorial)","Medial temporal lobe (uncus) over the tentorial edge","Third nerve, posterior cerebral artery, the midbrain and the opposite cerebral peduncle","Ipsilateral dilated pupil (third nerve), then ptosis and eye down-and-out; contralateral weakness; falling consciousness","Kernohan notch: the opposite peduncle is pushed onto the tentorium, giving weakness on the same side as the lesion. PCA compression: occipital infarct"],
   ["3. Central (downward transtentorial)","Diencephalon and midbrain down through the notch","Diencephalon, midbrain and their perforating arteries; pituitary stalk (diabetes insipidus)","Drowsiness first, small reactive pupils, then mid-position fixed pupils; Cheyne–Stokes breathing; flexor then extensor posturing","Stretched perforators: Duret (brainstem) hemorrhages, usually fatal"],
   ["4. Tonsillar","Cerebellar tonsils through the foramen magnum","Medulla (breathing and cardiovascular centres)","Neck pain or stiffness, head tilt, then sudden apnea, hypertension and bradycardia","Can follow LP with a posterior fossa mass or obstructive hydrocephalus"],
   ["5. External (transcalvarial)","Brain out through a skull defect or craniectomy","Brain and cortical veins at the bone edge","Bulging, tense flap","Venous congestion and infarction at the bone edge"],
   ["6. Upward (ascending transtentorial)","Cerebellum up through the notch","Midbrain tectum and aqueduct (upgaze palsy, hydrocephalus); superior cerebellar arteries","Falling consciousness, down-gaze, small pupils with a posterior fossa mass","Can be triggered by draining the ventricles too fast above a posterior fossa mass"]]}},
 {pearl:"In uncal herniation the pupil usually dilates first because the pupillary (parasympathetic) fibres run on the outside of the third nerve, where pressure reaches them first. A unilateral dilated, sluggish pupil in a drowsy patient is herniation until proven otherwise."},
 {trap:"Not every big pupil is the third nerve: check for eye trauma, nebulized ipratropium, atropine or mydriatic drops before you act on it. And an awake patient with a dilated pupil is not herniating."},
 {now:{ul:["A new unilateral dilated or sluggish pupil with falling consciousness","GCS falling by 2 or more points (or motor score by 1) between examinations","Cushing response: hypertension with bradycardia and irregular breathing","Posturing (abnormal flexion or extension) that is new","Neck pain, head tilt or breathing changes with a known posterior fossa lesion"]}},
 {wait:{ul:["Airway: intubate if GCS is 8 or less or falling and the airway is at risk; avoid hypotension at induction","Head of bed up to 30°, neck straight, collar not tight, so venous blood can leave the head","Keep oxygen saturation above 90% and systolic pressure up (Level 2 targets); aim for normal CO₂","Osmotherapy for signs of herniation: mannitol (0.25–1 g/kg IV) or hypertonic saline per your unit's protocol","Brief hyperventilation (PaCO₂ about 30–35 mmHg) only as a bridge to surgery, while you watch the pupils","Stop and reverse anticoagulants; send a group and screen; get the CT done or repeated now","Do not do an LP"]}},

 /* ---------------- module 4 ---------------- */
 {mod:"Coma scales: GCS and FOUR"},
 {h:"Glasgow Coma Scale"},
 {tbl:{head:["Score","Eye opening (E)","Verbal (V)","Motor (M)"], rows:[
   ["6","—","—","Obeys commands"],
   ["5","—","Oriented","Localizes (hand comes up past the clavicle toward a head or neck stimulus)"],
   ["4","Spontaneous","Confused","Normal flexion (withdraws)"],
   ["3","To sound","Words","Abnormal flexion (slow, stereotyped, arm across chest)"],
   ["2","To pressure","Sounds","Extension"],
   ["1","None","None","None"],
   ["NT","Eyes closed by swelling","Intubated or other barrier","Paralysed or sedated"]]}},
 {ul:[
   "Always report the parts: <b>E2 V2 M4 = 8</b>. Two patients with a total of 8 can be very different; the motor score carries the most prognostic weight.",
   "Use a standard stimulus: fingertip pressure, then trapezius pinch or supraorbital pressure for localizing. Score the <b>best</b> response from the <b>best</b> limb.",
   "Mild 13–15, moderate 9–12, severe 3–8. In an intubated patient write V as T (for example E2 VT M5) and do not invent a verbal score.",
   "The GCS-Pupils score subtracts the number of unreactive pupils (0, 1 or 2) from the GCS, giving 1–15. It adds prognostic information in head injury."]},
 {h:"FOUR score"},
 {p:"The FOUR (Full Outline of UnResponsiveness) score has four parts, each 0–4 (total 0–16): eye response, motor response, brainstem reflexes and respiration. It needs no verbal score, so it works in intubated patients, and it tests brainstem reflexes and breathing, which the GCS ignores."},
 {tbl:{head:["Score","Eye (E)","Motor (M)","Brainstem (B)","Respiration (R)"], rows:[
   ["4","Open or opened, tracking or blinking to command","Thumbs-up, fist or peace sign to command","Pupil and corneal reflexes present","Not intubated, regular breathing"],
   ["3","Open but not tracking","Localizes to pain","One pupil wide and fixed","Not intubated, Cheyne–Stokes"],
   ["2","Closed, open to loud voice","Flexion to pain","Pupil or corneal reflexes absent","Not intubated, irregular"],
   ["1","Closed, open to pain","Extension to pain","Pupil and corneal reflexes absent","Breathes above the ventilator rate"],
   ["0","Closed even with pain","No response, or myoclonic status","Pupil, corneal and cough reflexes absent","Breathes at the ventilator rate, or apnea"]]}},
 {pearl:"Asking the patient to look up and down and to blink twice is part of FOUR eye 4. That is how the FOUR score picks up a locked-in patient whom the GCS would score as deeply comatose."},
 {trap:"Sedation, paralysis, alcohol, hypoglycemia, a postictal state and hypothermia all lower the scores. Record what the patient had and when, and re-score after it wears off before you call a change neurological."},

 /* ---------------- module 5 ---------------- */
 {mod:"CT head for surgical lesions"},
 {p:"CT is the neurosurgical emergency scan: fast, available and good for blood, bone, mass effect and hydrocephalus. Read every scan the same way so you do not stop at the first finding. One easy order is <b>Blood, Cisterns, Brain, Ventricles, Bone</b> (\"Blood Can Be Very Bad\")."},
 {ol:[
   "<b>Blood:</b> look in each space (epidural, subdural, subarachnoid, intraventricular, intraparenchymal). Note the shape, the maximum thickness in mm and, for a hematoma, the volume (ABC/2).",
   "<b>Cisterns:</b> are the basal cisterns (around the midbrain) open, compressed or gone? Effaced cisterns mean high pressure and herniation risk.",
   "<b>Brain:</b> midline shift (measured at the septum pellucidum from the line between the front and back falx attachments), grey–white differentiation, oedema, contusions, infarcts, masses.",
   "<b>Ventricles:</b> size and shape. Enlarged temporal horns are an early sign of hydrocephalus; look for blood in the ventricles and low density around them (CSF pushed into the white matter).",
   "<b>Bone:</b> in bone window, fractures (skull base, depressed, over a sinus or the middle meningeal groove), pneumocephalus, sinus fluid. Check the top of the cervical spine on the scout and last slices."]},
 {tbl:{head:["Tissue","Approximate density (HU)","Looks"], rows:[
   ["Air","−1000","Black"],["Fat","About −100","Black"],["CSF","0–10","Dark grey"],["White matter","About 25–30","Grey"],["Grey matter","About 35–40","Lighter grey"],
   ["Hyperacute, unclotted blood","40–60","Only a little brighter than brain: active bleeding can look mixed or swirled"],
   ["Acute clotted blood","60–80","Bright"],
   ["Retracted, concentrated clot","80–100","Brighter still"],
   ["Calcification","Often greater than 100","White"],
   ["Bone","Several hundred to over 1000","White"]],
   cap:"Approximate values; they vary with scanner and settings."}},
 {h:"Blood ages on CT"},
 {tbl:{head:["Age (subdural blood)","Density","What to watch for"], rows:[
   ["Acute (about the first 3 days)","Hyperdense","Mixed density with dark swirls inside a bright clot means active bleeding or unclotted blood (swirl sign): it can grow fast"],
   ["Subacute (about 3 days to 3 weeks)","Isodense to brain","Easy to miss: look for effaced sulci, buckled grey–white junction and shift without an obvious clot; bilateral collections may give no shift at all"],
   ["Chronic (over about 3 weeks)","Hypodense","Often mixed with fresh bleeding (acute-on-chronic); membranes and septa"]],
   cap:"Time ranges are approximate and differ between textbooks; severe anaemia makes acute blood look less dense."}},
 {p:"Two CT grading systems you will hear on the neurosurgery round. <b>Marshall</b> classifies head injury CT; <b>ABC/2</b> estimates a hematoma volume (A and B the largest perpendicular diameters on the biggest slice, C the number of slices with blood times slice thickness, all in cm)."},
 {tbl:{head:["Marshall class","Midline shift","Basal cisterns","High or mixed density lesion over 25 mL","Notes"], rows:[
   ["I · Diffuse injury I","None","Present","None","No visible pathology on CT (a comatose patient with a normal CT: think diffuse axonal injury)"],
   ["II · Diffuse injury II","0–5 mm","Present","None (small lesions under 25 mL allowed)","Something is visible: small contusion, thin subdural, traumatic SAH, bone fragments or foreign bodies"],
   ["III · Diffuse injury III (swelling)","0–5 mm","Compressed or absent","None","Diffuse swelling squeezes the cisterns without shifting the midline"],
   ["IV · Diffuse injury IV (shift)","Over 5 mm","Any","None","Shift without a big clot (a lesion over 25 mL moves the scan to V or VI)"],
   ["V · Evacuated mass lesion (EML)","Any","Any","Any","Any lesion that was surgically removed"],
   ["VI · Non-evacuated mass lesion (NEML)","Any","Any","Yes, not removed","High or mixed density lesion over 25 mL managed without surgery"]],
   cap:"Marshall et al. 1991 (Traumatic Coma Data Bank). Use on the head CT in moderate to severe TBI, usually the first scan; it is also used to track change on repeat scans."}},
 {h:"Classifying a scan: the 5 S\u2019s"},
 {p:"Six classes, but only five questions. Ask them <b>in this order, from the worst down, and stop at the first yes</b>. The order matters: shift and swelling only count as diffuse injury (III or IV) when there is no lesion over 25 mL."},
 {tbl:{head:["Step","Question","If yes"], rows:[
   ["1 · <b>Surgery</b>","Was a mass lesion surgically removed?","<b>V</b> (evacuated mass lesion)"],
   ["2 · <b>Size</b>","Is there a high or mixed density lesion over 25 mL (ABC/2)?","<b>VI</b> (non-evacuated mass lesion)"],
   ["3 · <b>Shift</b>","Is the midline shift over 5 mm?","<b>IV</b> (diffuse injury IV)"],
   ["4 · <b>Squeeze</b>","Are the basal cisterns compressed or absent?","<b>III</b> (diffuse injury III, swelling)"],
   ["5 · <b>Something</b>","Is there any visible injury at all?","<b>II</b> (diffuse injury II)"],
   ["—","No to everything","<b>I</b> (diffuse injury I)"]],
   cap:"Mnemonic: Surgery, Size, Shift, Squeeze, Something."}},
 {ul:[
   "<b>Volume:</b> ABC/2 for each high or mixed density lesion (epidural, subdural, intracerebral hematoma or contusion). Oedema is not counted.",
   "<b>Shift:</b> measured at the septum pellucidum (foramen of Monro), at right angles to the line joining the front and back falx attachments.",
   "<b>Cisterns:</b> look at the perimesencephalic cisterns around the midbrain (ambient and quadrigeminal): partly effaced = compressed, not seen = absent."
 ]},
 {tbl:{head:["Practice scan","Marshall class"], rows:[
   ["Small 8 mL contusion, cisterns open, 2 mm shift","II"],
   ["No lesion, cisterns effaced by swelling, 3 mm shift","III"],
   ["Thin 15 mL subdural, 7 mm shift","IV (lesion under 25 mL, shift over 5 mm)"],
   ["40 mL epidural managed without surgery","VI"],
   ["The same 40 mL epidural after craniotomy","V"],
   ["Normal CT in a comatose patient","I (think diffuse axonal injury)"]]}},
 {trap:"Marshall grades the scan, it does not choose the operation: surgery follows the lesion type, thickness, volume and shift (Brain Trauma Foundation criteria below). It is also not for spontaneous bleeds (ICH score), aneurysmal SAH (Fisher or modified Fisher) or ischemic stroke (ASPECTS). And it does not tell lesion types apart (an epidural does better than a contusion of the same size); the Rotterdam score adds traumatic SAH or IVH and epidural hematoma for that. Beware copies of the Marshall table that list IV as having a lesion over 25 mL, or NEML as \u201cany\u201d lesion: both are wrong."},
 {key:"Numbers you will use in Level 2: an epidural hematoma over 30 mL, or a subdural hematoma thicker than 10 mm or with more than 5 mm of midline shift, is a surgical lesion whatever the GCS (Brain Trauma Foundation surgical guidelines, 2006)."},
 {tbl:{head:["Acute subdural hematoma","Surgical indication"], rows:[
   ["Hematoma thickness","More than 10 mm, whatever the GCS"],
   ["Midline shift","More than 5 mm, whatever the GCS"],
   ["GCS deterioration","A fall of 2 or more points (from injury to admission)"],
   ["Pupils","Asymmetric, or fixed and dilated"],
   ["Intracranial pressure","Above 20 mmHg"]],
   cap:"Brain Trauma Foundation surgical guidelines (2006). The last three apply to comatose patients (GCS below 9) whose hematoma is thinner than 10 mm with less than 5 mm of shift: any one of them is an indication for surgery."}},
 {ph:"Axial CT, brain window: acute right temporal epidural hematoma with midline shift. Add a de-identified image from your own teaching file."},
 {ph:"Axial CT: left convexity acute subdural hematoma with effaced basal cisterns. Add a de-identified image."},
 {setting:{p:"Where CT is not available around the clock or the scanner is far from the ward, the clinical exam carries the decision: hourly GCS (E, V, M) and pupils on a chart, a low threshold to transfer, and a clear note of the time of each change. If you are sending images to a neurosurgeon off site, send the full series (brain and bone windows), not phone photos of single slices, if your system allows it, and state the GCS and pupils at the time of the scan."}}
],
pearls:[
  "Epidural hematoma: lens shape, stops at sutures, usually arterial under a temporal fracture. The lucid interval is classic but present in only a minority; do not wait for it.",
  "Subdural hematoma: crescent, crosses sutures, stops at the falx. Bridging veins tear more easily in older and atrophic brains and on anticoagulants.",
  "CPP = MAP − ICP. Low CPP can come from high ICP or from low blood pressure; check both.",
  "The pupil dilates first in uncal herniation. A drowsy patient with a new unilateral dilated pupil needs neurosurgery now.",
  "Report the GCS as E, V and M with the time; the motor score matters most.",
  "The FOUR score tests brainstem reflexes and breathing and detects locked-in states; it works in intubated patients.",
  "A sensory level can lie several segments below the lesion: image the whole spine."
],
pitfalls:[
  "Calling a subacute (isodense) subdural normal: look for effaced sulci and shifted grey–white junction, and window wider.",
  "Doing an LP before imaging in a patient with reduced consciousness, focal signs or papilledema.",
  "Long or deep hyperventilation as ICP treatment: it lowers flow and can cause ischemia.",
  "Ascribing a falling GCS to sedation without re-examining after a sedation hold.",
  "Kernohan notch: weakness on the same side as the mass can make you look for the lesion on the wrong side.",
  "Treating a dilated pupil from eye drops or nebulized ipratropium as herniation (and, worse, the reverse)."
],
trials:[
  {t:"Teasdale and Jennett, Lancet 1974", q:"Can depth of coma be described reliably by different observers?", r:"The Glasgow Coma Scale: three separately scored responses (eye, verbal, motor)", i:"The common language of every neurosurgical referral"},
  {t:"Teasdale et al., Lancet Neurology 2014 (GCS at 40 years)", q:"How should the GCS be done and reported after 40 years of use?", r:"Standard stimuli (fingertip, trapezius, supraorbital), report E, V and M separately, \"NT\" for untestable parts", i:"Score the parts, not only the total; use the agreed stimuli"},
  {t:"Wijdicks et al., Annals of Neurology 2005 (FOUR score)", q:"Is a coma scale without a verbal part, but with brainstem reflexes and breathing, reliable?", r:"Good agreement between examiners, including nurses; picks up locked-in syndrome and different stages of herniation", i:"Useful in intubated ICU patients; a FOUR of 0 should prompt a brain death evaluation"},
  {t:"Brennan, Murray and Teasdale, J Neurosurg 2018 (GCS-Pupils)", q:"Does combining GCS with pupil reactivity improve prognosis after TBI?", r:"GCS minus the number of unreactive pupils (GCS-P, 1–15) extends the prognostic range at the low end", i:"Always record pupil reactivity next to the GCS"},
  {t:"Chesnut et al., J Trauma 1993", q:"How much do secondary insults matter after severe TBI?", r:"A single episode of hypotension (SBP under 90 mmHg) was associated with much worse outcome; hypoxia also mattered", i:"Avoid hypotension and hypoxia from the scene onwards; the basis for blood pressure and oxygen targets"},
  {t:"Marshall et al., J Neurosurg 1991", q:"Can the first CT predict outcome after head injury?", r:"Six-class CT classification based on cisterns, shift and mass lesions over 25 mL; worse classes had higher mortality", i:"Shared language for CT severity; compressed cisterns and shift are bad signs"},
  {t:"Brain Trauma Foundation, 4th edition (Carney et al., Neurosurgery 2017)", q:"What thresholds should guide care in severe TBI?", r:"Treat ICP above 22 mmHg; CPP target 60–70 mmHg; systolic pressure at least 100 mmHg (age 50–69) or 110 mmHg (15–49 or over 70)", i:"The numbers you will see on the neuro-ICU chart; most are low-level evidence"},
  {t:"Lassen, Physiological Reviews 1959", q:"How does cerebral blood flow respond to blood pressure?", r:"Flow stays roughly constant over a wide range of pressures (the classic autoregulation curve)", i:"Basis of CPP thinking; the real plateau is narrower and lost after injury"}
],
cases:[
 {id:"n1a", title:"The talk-and-deteriorate patient",
  stem:"A 24-year-old man came off his motorcycle without a helmet and was knocked out briefly. In the emergency department he was talking, GCS 15, with a right temporal scalp swelling. Three hours later the nurse calls you: he is vomiting and hard to rouse.",
  steps:[
   {h:"Bedside examination", p:"Eyes open to pressure, he mutters words, and he localizes with the right hand. The left arm withdraws only. The right pupil is 5 mm and sluggish; the left is 3 mm and brisk. BP 168/80, pulse 58.",
    q:{q:"What is his GCS?", o:["E2 V3 M5 = 10","E2 V2 M5 = 9","E3 V3 M5 = 11","E2 V3 M4 = 9"], why:"Eyes to pressure E2, words V3, best motor response from the best limb is localizing (M5). Score the best limb, not the worse one."}},
   {h:"What is happening?", p:"Talking after the injury, then deteriorating, a right pupil change and left-sided weakness, with a rising blood pressure and falling pulse.",
    q:{q:"Most likely process?", o:["Right uncal herniation from an expanding right-sided hematoma, probably epidural","Left uncal herniation","Central herniation from diffuse swelling","Postictal state after an unwitnessed seizure"], why:"Ipsilateral third nerve (right pupil) and contralateral weakness (left arm) point to a right-sided mass herniating over the tentorium. The lucid interval and temporal injury suggest an epidural hematoma."}},
   {h:"CT head", p:"A right temporal biconvex hyperdense collection 2.5 cm thick with dark swirls inside it, under a temporal squamous fracture; midline shift 9 mm; the right side of the ambient cistern is effaced.",
    q:{q:"What do you do?", o:["Call neurosurgery now for evacuation, and start neuroprotection while they come","Repeat the CT in 6 hours","Admit to the neurology ward for hourly observation","Load an antiseizure drug and wait for the morning round"], why:"An epidural hematoma with shift and herniation signs needs evacuation now; it is one of the most time-critical operations in neurosurgery. The swirl sign means it may still be growing."}},
   {h:"While you wait", ul:["Secure the airway (falling GCS, vomiting); avoid hypotension at induction","Head up 30°, neck straight, collar loosened, normal CO₂","Osmotherapy (mannitol or hypertonic saline) for the herniation signs","Brief hyperventilation only as a bridge, watching the pupils","Check coagulation and platelets, group and screen; theatre and anaesthesia informed"]}
  ],
  teach:["Only a minority of epidural hematomas show the classic lucid interval, but when it appears, deterioration can be fast: reassess any temporal fracture often.","Herniation signs plus a surgical lesion on CT is a \"call now\" situation; osmotherapy and hyperventilation only buy minutes.","Score the GCS from the best limb and report E, V, M separately; describe the pupils with size and reaction."]},
 {id:"n1b", title:"Numbers on the ICU chart",
  stem:"A 45-year-old woman with severe TBI has a parenchymal ICP monitor. On your evening round: ICP 26 mmHg for the last 20 minutes, arterial pressure 110/65 mmHg, sedated on propofol, PaCO₂ 41 mmHg, sodium 139.",
  steps:[
   {h:"Work out the perfusion", p:"MAP ≈ diastolic + (systolic − diastolic) ÷ 3.",
    q:{q:"What is her CPP?", o:["About 54 mmHg (MAP ≈ 80 − ICP 26)","About 84 mmHg","About 110 mmHg","About 39 mmHg"], why:"MAP ≈ 65 + 45/3 = 80. CPP = 80 − 26 = 54 mmHg, below the 60–70 target."}},
   {h:"Is the number real?", ul:["Check the transducer and the waveform: a damped, flat trace or a step change after moving the patient suggests a technical problem","Check the arterial line is levelled correctly","Look at the patient: pupils, posture, ventilator synchrony, head position, collar, temperature, a full bladder or pain"],
    q:{q:"Which simple cause of raised ICP is most often missed?", o:["Head turned to one side or a tight collar blocking venous outflow","Hypernatremia","PaCO₂ of 41 mmHg","Propofol"], why:"Jugular venous obstruction from head rotation, a tight collar or tube ties raises ICP and is fixed in seconds. A PaCO₂ of 41 is normal."}},
   {h:"Next steps", p:"Head straightened and the collar loosened: ICP falls to 23. The pupils are unchanged.",
    ul:["Call the neurosurgery team: ICP still above 22 mmHg needs a plan and often a repeat CT to look for a new or growing lesion","Next tier steps (Level 2): deepen sedation, osmotherapy, CSF drainage if there is an EVD, and correct fever","Keep CPP 60–70 mmHg; avoid pushing it higher with large fluid volumes or pressors"]}
  ],
  teach:["CPP = MAP − ICP, and both sides of the equation are treatable.","Check the simple things first: position, collar, ventilator, pain, fever, seizures (including nonconvulsive).","ICP that stays above 22 mmHg despite simple measures needs a repeat CT and a neurosurgical decision, not just more drugs."]},
 {id:"n1c", title:"Back pain and an umbilical level",
  stem:"A 61-year-old woman with breast cancer treated three years ago has had worsening mid-back pain for a month, worse lying down at night. Over two days her legs have become weak and she is passing urine less easily. You find a sensory level at the umbilicus.",
  steps:[
   {h:"Localize", p:"Brisk knee and ankle reflexes, upgoing plantars, power 3/5 in both legs, sensory level at the umbilicus.",
    q:{q:"Which dermatome is at the umbilicus, and where should you image?", o:["T10; image the whole spine, because the lesion may be several segments higher and metastases are often multiple","T10; image only T10 vertebra","L1; image the lumbar spine","T4; image the cervical spine only"], why:"The umbilicus is T10. A sensory level marks the lowest working segment, not the lesion; the T10 cord segment sits behind about the T7–T8 vertebrae, and spinal metastases are often at more than one level."}},
   {h:"MRI", p:"Whole-spine MRI: a T7 vertebral metastasis with epidural tumour compressing the cord; a second deposit at L2 without compression.",
    q:{q:"What now?", o:["Call neurosurgery (and oncology) today, start dexamethasone, and keep her on spinal precautions until spinal stability is assessed","Arrange outpatient radiotherapy next week","Start physiotherapy and review in a month","Do a lumbar puncture for cytology"], why:"Malignant cord compression with progressing weakness is an emergency. Surgery plus radiotherapy, or radiotherapy alone, is decided by the spine and oncology teams together; the decision is time-critical (Level 2)."}},
   {h:"While you wait", ul:["Dexamethasone per your hospital protocol, with a proton-pump inhibitor and glucose checks","Bladder scan or catheter for retention; bowel care","Flat bed rest and log-rolling until stability is known; VTE prevention","Pain control; document power and the sensory level with the time so change can be measured"]}
  ],
  teach:["Match the sensory level to the cord segment, then remember the segment sits higher than the vertebra of the same number.","New back pain in a patient with cancer, especially at night or lying down, is metastasis until proven otherwise; image before weakness appears.","Walking status at the start of treatment is the strongest predictor of walking afterwards: speed matters."]}
],
quiz:[
 {q:"A head CT shows a biconvex hyperdense collection that stops at the coronal suture. Where is it?", o:["Between the inner table and the dura","Between the dura and the arachnoid","In the subarachnoid space","Under the galea"], why:"A lens shape limited by sutures is an epidural hematoma: the dura is fused to bone at the sutures."},
 {q:"Which feature favours a subdural over an epidural hematoma?", o:["It crosses a suture but stops at the falx","It is biconvex","It lies under a temporal fracture","It is arterial in origin"], why:"Subdural blood spreads freely over the convexity (across sutures) but is closed off by the falx and tentorium."},
 {q:"CT shows enlarged lateral and third ventricles with a normal-sized fourth ventricle. Where is the block?", o:["Cerebral aqueduct","Foramina of Luschka and Magendie","Arachnoid granulations","There is no block: this is atrophy"], why:"Ventricles before the block enlarge and those after it do not: lateral and third large, fourth normal points to the aqueduct."},
 {q:"MAP is 75 mmHg and ICP is 20 mmHg. What is the CPP?", o:["55 mmHg: below the 60–70 target","95 mmHg","55 mmHg: within target","20 mmHg"], why:"CPP = MAP − ICP = 75 − 20 = 55 mmHg, which is below the BTF target of 60–70 mmHg."},
 {q:"Above what ICP does the Brain Trauma Foundation (4th edition) recommend treatment in severe TBI?", o:["22 mmHg","15 mmHg","30 mmHg","40 mmHg"], why:"BTF 2016 lowered the threshold from 20 to 22 mmHg, based on outcome data."},
 {q:"A drowsy patient with a left hemispheric mass has a dilated left pupil and LEFT-sided weakness. What explains the weakness?", o:["Kernohan notch: the right cerebral peduncle is pushed against the tentorium","A second lesion in the right hemisphere","Central herniation","Left PCA infarction"], why:"The mass pushes the brainstem across so the opposite (right) peduncle is compressed against the tentorial edge, giving weakness on the side of the lesion: a false-localizing sign."},
 {q:"Why does hyperventilation lower ICP, and why is it used only briefly?", o:["Low CO₂ constricts cerebral arterioles, which lowers blood volume but also flow, risking ischemia","Low CO₂ reduces CSF production for days","It raises blood pressure","It dilates cerebral veins"], why:"CO₂ reactivity: lowering PaCO₂ constricts vessels, cutting cerebral blood volume (and ICP) at the cost of flow. Use it as a bridge, not a treatment."},
 {q:"An intubated patient opens the eyes to pressure, and localizes. How do you record the GCS?", o:["E2 VT M5","E2 V1 M5 = 8","E2 V5 M5 = 12","GCS 7"], why:"Record the parts; an intubated patient's verbal score is \"T\" (not testable), not 1."},
 {q:"Which finding is part of the FOUR score but not the GCS?", o:["Corneal and pupil reflexes","Eye opening","Localizing to pain","Following commands"], why:"FOUR adds brainstem reflexes (pupils, corneals, cough) and the breathing pattern, and drops the verbal part."},
 {q:"A cancer patient has a sensory level at the umbilicus. Which statement is right?", o:["The lesion may be several segments above T10, so image the whole spine","The lesion must be at the T10 vertebra","It localizes to the conus","It is a peripheral nerve pattern"], why:"The umbilicus is T10; the lesion is at or above the level and cord segments sit higher than the vertebrae of the same number. Metastases are often multiple."},
 {q:"On CT a subdural collection is the same density as brain, with effaced sulci and a shifted grey–white junction. How old is it most likely?", o:["Subacute (about 3 days to 3 weeks)","Hyperacute (minutes)","Chronic (months)","It is not blood"], why:"Subdural blood becomes isodense in the subacute phase, which makes it easy to miss without looking for indirect signs."},
 {q:"A posterolateral L4–5 disc herniation usually compresses which root?", o:["L5","L4","S1","L3"], why:"A posterolateral disc hits the traversing root (L5 at L4–5); a far-lateral disc hits the exiting root (L4)."}
],
verify:[
  "Youmans and Winn Neurological Surgery: confirm the year of the 8th edition in the references."
],
refs:[
  "Greenberg MS. Handbook of Neurosurgery. 10th ed. Thieme; 2023.",
  "Ropper AH, Samuels MA, Klein JP, Prasad S. Adams and Victor's Principles of Neurology. 12th ed. McGraw Hill; 2023. (Spinal cord blood supply; normal CSF pressure; cerebral blood flow thresholds.)",
  "Winn HR, ed. Youmans and Winn Neurological Surgery. 8th ed. Elsevier; 2022 [VERIFY: edition year].",
  "Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.",
  "Bullock MR, Chesnut R, Ghajar J, et al. Surgical management of traumatic brain injury (guidelines). Neurosurgery. 2006;58(3 Suppl):S2-1–S2-62.",
  "Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.",
  "Teasdale G, Maas A, Lecky F, Manley G, Stocchetti N, Murray G. The Glasgow Coma Scale at 40 years: standing the test of time. Lancet Neurol. 2014;13(8):844–854.",
  "Wijdicks EFM, Bamlet WR, Maramattom BV, Manno EM, McClelland RL. Validation of a new coma scale: the FOUR score. Ann Neurol. 2005;58(4):585–593.",
  "Brennan PM, Murray GD, Teasdale GM. Simplifying the use of prognostic information in traumatic brain injury. Part 1: the GCS-Pupils score. J Neurosurg. 2018;128(6):1612–1620.",
  "Chesnut RM, Marshall LF, Klauber MR, et al. The role of secondary brain injury in determining outcome from severe head injury. J Trauma. 1993;34(2):216–222.",
  "Marshall LF, Marshall SB, Klauber MR, et al. A new classification of head injury based on computerized tomography. J Neurosurg. 1991;75(Suppl):S14–S20.",
  "Kothari RU, Brott T, Broderick JP, et al. The ABCs of measuring intracerebral hemorrhage volumes. Stroke. 1996;27(8):1304–1305.",
  "Lassen NA. Cerebral blood flow and oxygen consumption in man. Physiol Rev. 1959;39(2):183–238.",
  "Posner JB, Saper CB, Schiff ND, Claassen J. Plum and Posner's Diagnosis and Treatment of Stupor and Coma. 5th ed. Oxford University Press; 2019.",
  "Tunkel AR, Hartman BJ, Kaplan SL, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267–1284. (Who needs CT before LP.)"
],
cheat:[
 {h:"Numbers", tbl:{head:["What","Value"], rows:[["Normal ICP (adult)","5–15 mmHg"],["Treat ICP (BTF 2016)","Above 22 mmHg"],["CPP","MAP − ICP; target 60–70"],["SBP floor in TBI","≥100 (age 50–69); ≥110 (15–49, over 70)"],["CBF (Adams)","Normal 55; impaired below 23; penumbra 12–23; core below 10–12 mL/100 g/min"],["LP opening pressure (Adams)","Normal 10–18 cm H₂O; raised above 20"],["1 mmHg","≈1.36 cm H₂O"],["Surgical EDH / SDH (BTF 2006)","EDH over 30 mL; SDH over 10 mm or shift over 5 mm"]]}},
 {h:"GCS", tbl:{head:["","E","V","M"], rows:[["6","","","Obeys"],["5","","Oriented","Localizes"],["4","Spontaneous","Confused","Withdraws"],["3","To sound","Words","Abnormal flexion"],["2","To pressure","Sounds","Extension"],["1","None","None","None"]]}},
 {h:"Herniation at the bedside", ul:["Uncal: ipsilateral big pupil, contralateral weakness (Kernohan: same-side weakness)","Central: drowsy, small pupils → mid-position fixed, Cheyne–Stokes, posturing","Subfalcine: shift, ACA (leg) infarct","Tonsillar: neck pain, apnea, Cushing response; never LP","Upward: posterior fossa mass after rapid ventricular drainage"]},
 {h:"Marshall: the 5 S\u2019s (stop at the first yes)", ul:["<b>Surgery:</b> lesion removed → V","<b>Size:</b> high or mixed density lesion over 25 mL, not removed → VI","<b>Shift:</b> over 5 mm → IV","<b>Squeeze:</b> cisterns compressed or absent → III","<b>Something:</b> any visible injury → II; nothing → I"]},
 {h:"Read the CT: Blood Can Be Very Bad", ul:["Blood: which space, shape, thickness, volume (ABC/2)","Cisterns: open, compressed, absent","Brain: shift at the septum, oedema, contusion","Ventricles: temporal horns, blood, low density around them","Bone: fractures, air, skull base"]}
]
});
})();
