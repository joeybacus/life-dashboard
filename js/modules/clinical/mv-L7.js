/* Mechanical Ventilation Path — Tier 7: Alarms and troubleshooting. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V7", title:"Alarms and troubleshooting", mins:75,

objectives:[
 "Run DOPES and the ‘disconnect and bag’ manoeuvre for any sudden deterioration",
 "Work through high-pressure, low-pressure/low-volume, desaturation and hypotension problems step by step",
 "Recognize tension pneumothorax on the ventilator and decompress it",
 "Recognize the main patient–ventilator asynchronies on the waveforms and fix each one",
 "Approach the agitated, ‘fighting’ patient without reaching straight for more sedation"
],

lessons:[
{h:"Sudden deterioration: DOPES", short:"DOPES", blocks:[
 {tbl:{head:["Letter", "Problem", "Check / fix"], rows:[
  ["<b>D</b>isplacement", "Tube out, in the oesophagus, too deep (mainstem), or up at the cords", "ETCO₂ waveform, depth at the teeth vs documented, breath sounds, look in with a laryngoscope; re-intubate if out"],
  ["<b>O</b>bstruction", "Kink, biting, secretions, mucus plug, blood clot", "Pass a suction catheter down the tube: if it won't pass, the tube is blocked. Bite block, suction, bronchoscopy, change the tube"],
  ["<b>P</b>neumothorax", "Especially tension", "Unequal chest rise and breath sounds, rising Pplat, hypotension, ultrasound (no lung sliding). Decompress"],
  ["<b>E</b>quipment", "Ventilator, circuit, oxygen supply, disconnection, HME blocked", "Disconnect and bag on 100% O₂ from the wall/tank. If the patient improves, the problem is the machine or its settings"],
  ["<b>S</b>tacked breaths", "Auto-PEEP / dynamic hyperinflation", "Disconnect for 20–30 s and watch the BP; then lower rate, V<sub>T</sub>, T<sub>I</sub>"],
  ["(+ <b>S</b>edation / synchrony)", "Pain, agitation, asynchrony, delirium", "After the dangerous causes are excluded"]
 ]}},
 {ol:[
  "<b>Look</b> at the patient and the monitor: SpO₂, ETCO₂ trace, BP, chest movement, the ventilator alarms and waveforms.",
  "<b>Disconnect and bag</b> with 100% O₂ (PEEP valve if high PEEP). Feel the bag: easy or stiff?",
  "<b>Tube</b>: depth, ETCO₂, pass a suction catheter.",
  "<b>Chest</b>: listen, look for symmetry, ultrasound; consider pneumothorax.",
  "<b>Ventilator</b>: only now, with the patient safe on the bag, look at the settings and the machine. Call the RT."
 ]},
 {key:"Hard to bag = problem in the tube or the patient (obstruction, bronchospasm, pneumothorax, stiff lungs). Easy to bag and the patient improves = problem in the ventilator, circuit or settings."}
]},
{h:"High-pressure alarm", short:"High pressure", blocks:[
 {svg:"res_vs_comp"},
 {ol:[
  "Is the patient coughing, biting or fighting? (Brief spikes with secretions or coughing are common.)",
  "Inspiratory hold: compare <b>Ppeak with Pplat</b>.",
  "<b>Gap high (Ppeak ↑, Pplat same)</b> → resistance: kink, biting (bite block, sedation), secretions (suction), mucus plug (suction, saline, bronchoscopy), bronchospasm (bronchodilators), wet HME/filter (change), water in tubing.",
  "<b>Both high (gap normal)</b> → compliance: mainstem (check depth, pull back), pneumothorax (look, listen, ultrasound; decompress), atelectasis/collapse (CXR, physio, bronch), pulmonary oedema (diurese), worsening ARDS, abdominal distension (decompress, measure bladder pressure), auto-PEEP (expiratory hold)."
 ]},
 {trap:"Raising the high-pressure alarm limit to stop the noise. When the limit is reached the ventilator stops the breath, so the patient is under-ventilated; silencing it by raising the limit hides the problem and exposes the lung to the higher pressure."}
]},
{h:"Low-pressure and low-volume alarms", short:"Low pressure / volume", blocks:[
 {tbl:{head:["Cause", "Clues", "Fix"], rows:[
  ["Disconnection", "Sudden, pressure near zero, ETCO₂ lost", "Reconnect; check every connection"],
  ["Extubation / tube at the cords", "Lower depth, voice, gurgling, ETCO₂ falls", "Bag; re-intubate or advance under view"],
  ["Cuff leak", "Audible leak, pilot balloon soft, exhaled < inspired V<sub>T</sub>", "Check cuff pressure; re-inflate; if the cuff or pilot is damaged, change the tube"],
  ["Bronchopleural fistula / chest tube leak", "Continuous bubbling, persistent leak", "Lower PEEP, V<sub>T</sub> and T<sub>I</sub>; surgical review (Tier 8)"],
  ["Falling compliance in PC/PS", "Pressures unchanged, V<sub>T</sub> falls", "Same as a compliance problem in VC"],
  ["Weak or sedated patient on PS", "Low rate, low V<sub>T</sub>, apnoea", "Increase support or return to AC"]
 ]}}
]},
{h:"Desaturation and hypotension", short:"Desaturation, BP", blocks:[
 {h:"Desaturation"},
 {ol:["FiO₂ to 1.0. Check the probe and the waveform (cold fingers, movement).", "DOPES: disconnect and bag if not obvious.", "Suction; look for mucus plugging (sudden, often unilateral; bronchoscopy).", "CXR / ultrasound: pneumothorax, collapse, effusion, oedema, mainstem.", "Then recruitment: raise PEEP (if BP allows), consider proning in ARDS.", "Think beyond the lung: PE, falling cardiac output, anaemia, sepsis, methaemoglobinaemia."]},
 {h:"Hypotension on the ventilator"},
 {tbl:{head:["Cause", "Clue", "Action"], rows:[
  ["Auto-PEEP", "Flow not back to zero, obstructive disease, high rate", "Disconnect 20–30 s; lower rate/V<sub>T</sub>"],
  ["Tension pneumothorax", "Rising Pplat, unequal sounds, hypoxaemia", "Needle/finger decompression, chest tube"],
  ["Positive pressure + hypovolaemia", "Just intubated, PEEP raised", "Fluids, vasopressor, reduce PEEP if possible"],
  ["Sedation", "After boluses, propofol", "Reduce, vasopressor"],
  ["Cardiac", "Ischaemia, tamponade, RV failure (high PEEP/hypercapnia)", "ECG, echo"],
  ["Sepsis, bleeding, PE", "Context", "Treat cause"]
 ]}},
 {h:"Tension pneumothorax on the ventilator"},
 {p:"Positive pressure turns a small pneumothorax into a tension pneumothorax fast. Signs: sudden rise in peak <b>and</b> plateau pressure (VC) or fall in V<sub>T</sub> (PC), hypoxaemia, hypotension and tachycardia, unequal chest rise, absent breath sounds, raised JVP, tracheal deviation (late), subcutaneous emphysema; ultrasound shows absent lung sliding and no B-lines (a lung point confirms). <b>Don't wait for the X-ray</b> if the patient is crashing: decompress (needle at the 4th–5th intercostal space just anterior to the mid-axillary line, or 2nd intercostal space mid-clavicular line; or finger thoracostomy), then a chest tube."}
]},
{h:"Patient–ventilator asynchrony: trigger problems", short:"Trigger asynchrony", blocks:[
 {p:"Asynchrony is a mismatch between what the patient's brain wants and what the ventilator gives. Frequent asynchrony (an asynchrony index above about 10% of breaths) is associated with longer ventilation and higher mortality. Look at the flow trace."},
 {svg:"ineff"},
 {tbl:{head:["Ineffective triggering (missed efforts)", ""], rows:[
  ["See", "A hump in the expiratory flow toward zero, a small dip in pressure, no breath. Patient's rate (chest, diaphragm) > the ventilator's rate."],
  ["Causes", "Auto-PEEP (the commonest), weak muscles, over-assistance (high PS or V<sub>T</sub>), over-sedation, insensitive trigger"],
  ["Fix", "Reduce auto-PEEP (rate, V<sub>T</sub>, T<sub>I</sub>, bronchodilators); add external PEEP ≈ 80% of auto-PEEP; lower PS; lighten sedation; make the trigger more sensitive"]
 ]}},
 {svg:"double"},
 {tbl:{head:["Double triggering", ""], rows:[
  ["See", "Two breaths back to back with little or no exhalation between; delivered V<sub>T</sub> nearly doubles"],
  ["Causes", "Patient's neural inspiration longer than the set T<sub>I</sub>; V<sub>T</sub> too small for a high drive (common with 6 mL/kg in ARDS)"],
  ["Fix", "Longer T<sub>I</sub> (lower flow, add pause), larger V<sub>T</sub> if Pplat/ΔP allow, switch to PC/PS, treat the drive; sedation or paralysis if severe and the stacked volumes are dangerous"]
 ]}},
 {svg:"autotrig"},
 {tbl:{head:["Auto-triggering", ""], rows:[
  ["See", "Breaths with no patient effort, rate above the set rate, no trigger dip"],
  ["Causes", "Trigger too sensitive, leak (cuff, chest tube, BPF), water in the circuit, cardiac oscillations"],
  ["Fix", "Drain the circuit, fix the leak, make the trigger less sensitive. In brain-death assessment, auto-triggering can mimic breathing"]
 ]}},
 {svg:"reverse"},
 {tbl:{head:["Reverse triggering", ""], rows:[
  ["See", "A patient effort that follows each machine breath at a fixed delay; may stack a second breath"],
  ["Causes", "Respiratory entrainment in deeply sedated patients, often early ARDS"],
  ["Fix", "Adjust (often lighten) sedation, change rate or T<sub>I</sub>, switch to a spontaneous mode if appropriate; neuromuscular block only if severe"]
 ]}}
]},
{h:"Patient–ventilator asynchrony: flow and cycle problems", short:"Flow and cycle", blocks:[
 {svg:"starve"},
 {tbl:{head:["Flow starvation", ""], rows:[
  ["See", "Scooped (concave) inspiratory pressure in VC, pressure dipping toward or below PEEP; patient distressed"],
  ["Causes", "Set flow below the patient's demand (pain, anxiety, fever, acidosis, hypoxaemia)"],
  ["Fix", "Raise the flow (60–80+ L/min), switch to a decelerating pattern or a pressure mode, treat the drive"]
 ]}},
 {svg:"cycling"},
 {tbl:{head:["", "Delayed (late) cycling", "Premature (early) cycling"], rows:[
  ["See", "Pressure spike at the end of inspiration; expiratory muscle use; long T<sub>I</sub>", "Effort continues after the breath ends; may double-trigger; short T<sub>I</sub>"],
  ["Common in", "COPD on PS (slow flow decay); PC with T<sub>I</sub> too long", "Stiff lungs on PS (fast flow decay); PC/VC with T<sub>I</sub> too short"],
  ["Fix", "Raise ETS to 40–50%, shorten max T<sub>I</sub>, lower PS; in PC shorten T<sub>I</sub>", "Lower ETS to 10–15%, raise PS, lengthen T<sub>I</sub>"]
 ]}},
 {svg:"secret"},
 {pearl:"Excess flow can also cause asynchrony: a very fast rise time or very high flow makes some patients cough and cycle early. Flow should match the patient, not exceed or undershoot them."}
]},
{h:"The agitated patient who is ‘fighting the vent’", short:"Fighting the vent", blocks:[
 {ol:[
  "<b>Exclude the dangerous causes first</b>: DOPES, hypoxaemia, hypercapnia, pneumothorax, auto-PEEP.",
  "<b>Look at the waveforms</b> for asynchrony and fix the setting (flow, trigger, T<sub>I</sub>, ETS, mode).",
  "<b>Look for discomfort</b>: pain (analgesia first), full bladder, position, tube irritation, thirst, nausea.",
  "<b>Look for drive</b>: fever, metabolic acidosis, sepsis, anxiety, withdrawal.",
  "<b>Delirium</b>: CAM-ICU; treat causes, sleep, mobilize.",
  "Only then <b>sedation</b>, to a target (RASS 0 to −2 in most patients). Deep sedation or paralysis only for specific indications (severe ARDS with dangerous asynchrony, raised ICP)."
 ]},
 {trap:"Paralysing a patient who is fighting because of a pneumothorax or a blocked tube removes the warning sign, not the problem."}
]}
],

numbers:[
 {h:"High-pressure decision", head:["Ppeak", "Pplat", "Gap", "Problem"], rows:[["↑", "Normal", "> 10", "Resistance (tube, airway)"], ["↑", "↑", "≈ normal", "Compliance (lung, pleura, chest wall, abdomen)"], ["Normal / ↓", "—", "—", "Leak, disconnection (low-pressure side)"]]},
 {h:"Asynchrony fixes", head:["Asynchrony", "First fixes"], rows:[["Ineffective triggering", "↓ Auto-PEEP, ext. PEEP ≈ 80% PEEPi, ↓ PS, ↓ sedation, trigger"], ["Double triggering", "↑ T<sub>I</sub>, ↑ V<sub>T</sub> if safe, PC/PS"], ["Auto-triggering", "Fix leak/water, less sensitive trigger"], ["Reverse triggering", "Adjust sedation, rate, T<sub>I</sub>"], ["Flow starvation", "↑ Flow, ramp or pressure mode"], ["Delayed cycling", "↑ ETS (40–50%), ↓ T<sub>I</sub>, ↓ PS"], ["Premature cycling", "↓ ETS (10–15%), ↑ PS or T<sub>I</sub>"]]},
 {h:"Other numbers", head:["Item", "Value"], rows:[["Asynchrony index of concern", "> ≈ 10% of breaths"], ["Disconnect for auto-PEEP crisis", "20–30 s"], ["Sedation target (most)", "RASS 0 to −2"], ["Needle decompression site", "4th–5th ICS anterior to mid-axillary line (or 2nd ICS MCL)"]]}
],

cards:[
 {id:"V7-c01", topic:"DOPES", front:"DOPES", back:"Displacement, Obstruction, Pneumothorax, Equipment, Stacked breaths (+ Sedation/synchrony)."},
 {id:"V7-c02", topic:"DOPES", front:"First move in a sudden unexplained desaturation on the vent", back:"FiO₂ 1.0 and disconnect and bag with 100% O₂."},
 {id:"V7-c03", topic:"DOPES", front:"How to test for tube obstruction quickly", back:"Pass a suction catheter: if it won't pass, the tube is blocked."},
 {id:"V7-c04", topic:"High pressure", front:"High peak, normal plateau", back:"Resistance: kink, biting, secretions, plug, bronchospasm, wet HME."},
 {id:"V7-c05", topic:"High pressure", front:"High peak and high plateau", back:"Compliance: mainstem, pneumothorax, oedema, atelectasis, abdominal distension, auto-PEEP."},
 {id:"V7-c06", topic:"Pneumothorax", front:"Tension pneumothorax on VC", back:"Sudden ↑ peak AND plateau, hypoxaemia, hypotension, unequal chest; no lung sliding. Decompress, then chest tube."},
 {id:"V7-c07", topic:"Asynchrony", front:"Ineffective triggering: most common cause", back:"Auto-PEEP (also over-assist, weak effort, sedation)."},
 {id:"V7-c08", topic:"Asynchrony", front:"Double triggering: fix", back:"Lengthen T<sub>I</sub>, raise V<sub>T</sub> if safe, or switch to PC/PS; treat drive."},
 {id:"V7-c09", topic:"Asynchrony", front:"Auto-triggering: causes", back:"Over-sensitive trigger, leak, water in circuit, cardiac oscillations."},
 {id:"V7-c10", topic:"Asynchrony", front:"Flow starvation: look and fix", back:"Scooped VC pressure curve. Raise flow, ramp, or pressure mode; treat drive."},
 {id:"V7-c11", topic:"Asynchrony", front:"Delayed cycling in COPD on PS: fix", back:"Raise ETS to 40–50%; lower PS; shorten max T<sub>I</sub>."},
 {id:"V7-c12", topic:"Asynchrony", front:"Reverse triggering: what is it?", back:"Machine breaths entrain a patient effort a fixed time later; deeply sedated, early ARDS."},
 {id:"V7-c13", topic:"Hypotension", front:"Hypotension right after raising the rate in COPD", back:"Auto-PEEP: disconnect 20–30 s, then lower the rate."},
 {id:"V7-c14", topic:"Alarms", front:"Why not just raise the high-pressure alarm limit?", back:"The breath stops at the limit (under-ventilation), and it hides the cause."},
 {id:"V7-c15", topic:"Agitation", front:"Order of approach to the agitated ventilated patient", back:"Dangerous causes (DOPES, gases) → waveforms/asynchrony → pain/discomfort → drive → delirium → then sedation to target."}
],

questions:[
 {id:"V7-q01", topic:"DOPES", difficulty:"easy", stem:"Sudden desaturation and high-pressure alarms; cause unclear. First:", choices:["Disconnect and hand-ventilate with 100% O₂", "Order a CXR and wait", "Increase sedation", "Raise the high-pressure alarm"], answer:"A", explanation:"Takes the ventilator out of the equation and tells you if it's the tube/patient.", reference:"Tier 7 · DOPES"},
 {id:"V7-q02", topic:"DOPES", difficulty:"average", stem:"While bagging, the bag is very stiff and a suction catheter won't pass the tube. Most likely:", choices:["Obstructed tube (plug, kink or biting)", "Pneumothorax", "Ventilator failure", "Auto-triggering"], answer:"A", explanation:"Failure to pass a catheter localizes the problem to the tube.", reference:"Tier 7"},
 {id:"V7-q03", topic:"DOPES", difficulty:"average", stem:"While bagging, the patient's SpO₂ rises quickly and the bag is easy to squeeze. Suggests a problem with:", choices:["The ventilator, circuit or settings", "The lungs", "The ETT", "The pleura"], answer:"A", explanation:"The patient is fine with a different gas source.", reference:"Tier 7"},
 {id:"V7-q04", topic:"High pressure", difficulty:"easy", stem:"Ppeak 45 (was 25), Pplat 18 (unchanged). Which action is most appropriate?", choices:["Suction the tube and check for biting or kinks", "Insert a chest drain", "Give furosemide", "Increase PEEP"], answer:"A", explanation:"Resistance problem.", reference:"Tier 7 · High pressure"},
 {id:"V7-q05", topic:"High pressure", difficulty:"average", stem:"Ppeak 44, Pplat 38 (both up 12), BP 75/40, left breath sounds absent, trachea midline, depth unchanged. Most likely:", choices:["Left tension pneumothorax", "Right mainstem intubation", "Mucus plug in the tube", "Bronchospasm"], answer:"A", explanation:"Compliance problem plus haemodynamic collapse and unilateral absent sounds with normal depth.", reference:"Tier 7"},
 {id:"V7-q06", topic:"Pneumothorax", difficulty:"average", stem:"Which ultrasound finding rules out pneumothorax at that spot?", choices:["Lung sliding present", "No lung sliding", "Lung point", "Barcode sign in M-mode"], answer:"A", explanation:"Sliding means the pleural layers are touching.", reference:"Tier 7"},
 {id:"V7-q07", topic:"Low pressure", difficulty:"easy", stem:"Low-pressure alarm, ETCO₂ waveform lost, SpO₂ falling. Check first:", choices:["Disconnection or extubation", "Bronchospasm", "Pneumothorax", "Mucus plug"], answer:"A", explanation:"Loss of pressure and CO₂ together: no gas getting to/from the lungs.", reference:"Tier 7 · Low pressure"},
 {id:"V7-q08", topic:"Low pressure", difficulty:"average", stem:"Exhaled V<sub>T</sub> 280 vs inspired 450, audible gurgle at the mouth, depth now 19 cm (was 23). Action:", choices:["Tube has migrated up toward the cords: re-position under direct view or exchange", "Inflate the cuff to 60 cmH₂O", "Increase V<sub>T</sub>", "Ignore"], answer:"A", explanation:"The cuff is likely at or above the cords.", reference:"Tier 7"},
 {id:"V7-q09", topic:"Hypotension", difficulty:"average", stem:"COPD patient: rate increased 12 → 24 to ‘fix’ PaCO₂. BP falls to 70/40. Expiratory flow is still −30 L/min at the next breath. Action:", choices:["Briefly disconnect, then lower the rate", "Fluid bolus and raise PEEP to 15", "Increase the rate further", "Start a vasopressor only"], answer:"A", explanation:"Dynamic hyperinflation.", reference:"Tier 7 · Desaturation, BP"},
 {id:"V7-q10", topic:"Asynchrony", difficulty:"average", stem:"Expiratory flow shows humps toward zero without a breath; the patient's chest makes 30 efforts/min, ventilator delivers 16. Diagnosis:", choices:["Ineffective triggering", "Double triggering", "Auto-triggering", "Flow starvation"], answer:"A", explanation:"Efforts not rewarded with breaths.", reference:"Tier 7 · Trigger asynchrony"},
 {id:"V7-q11", topic:"Asynchrony", difficulty:"average", stem:"Same patient has COPD and auto-PEEP 9 on PS 15. Best initial change:", choices:["Add external PEEP ≈ 7 and reduce PS", "Increase PS to 22", "More sedation", "Make the trigger less sensitive"], answer:"A", explanation:"Lower the triggering threshold and reduce over-assistance that worsens trapping.", reference:"Tier 7"},
 {id:"V7-q12", topic:"Asynchrony", difficulty:"average", stem:"ARDS on VC 6 mL/kg with T<sub>I</sub> 0.6 s: frequent breaths stacked back to back, exhaled V<sub>T</sub> up to 12 mL/kg. Diagnosis and first fix:", choices:["Double triggering; lengthen T<sub>I</sub> or consider a modestly larger V<sub>T</sub> or PC", "Auto-triggering; reduce trigger sensitivity", "Leak; check cuff", "Ineffective triggering; add PEEP"], answer:"A", explanation:"Neural T<sub>I</sub> > machine T<sub>I</sub>.", reference:"Tier 7"},
 {id:"V7-q13", topic:"Asynchrony", difficulty:"average", stem:"Rate 32 on a set rate of 12, no trigger dips, patient deeply sedated with a hyperdynamic heart; flow trigger 0.5 L/min. Diagnosis:", choices:["Auto-triggering", "Double triggering", "Patient tachypnoea", "Reverse triggering"], answer:"A", explanation:"Cardiac oscillations triggering an over-sensitive trigger.", reference:"Tier 7"},
 {id:"V7-q14", topic:"Asynchrony", difficulty:"easy", stem:"VC with a concave (scooped) inspiratory pressure curve in a distressed patient. Best fix:", choices:["Increase the inspiratory flow", "Decrease the flow", "Increase PEEP", "Lower the rate"], answer:"A", explanation:"Flow starvation.", reference:"Tier 7 · Flow and cycle"},
 {id:"V7-q15", topic:"Asynchrony", difficulty:"average", stem:"COPD on PS 16 with ETS 10%: pressure spike at the end of each breath and abdominal muscle use. Best change:", choices:["Increase ETS to ≈ 40–50%", "Decrease ETS to 5%", "Increase PS", "Increase rise time to maximum"], answer:"A", explanation:"Delayed cycling: end inspiration earlier.", reference:"Tier 7"},
 {id:"V7-q16", topic:"Asynchrony", difficulty:"average", stem:"Pulmonary fibrosis on PS with ETS 50%: very short breaths, effort continues after cycling, occasional double triggers. Change:", choices:["Lower ETS to 10–15%", "Raise ETS to 70%", "Increase the trigger threshold", "Lower PS"], answer:"A", explanation:"Premature cycling: longer breaths.", reference:"Tier 7"},
 {id:"V7-q17", topic:"Asynchrony", difficulty:"difficult", stem:"Deeply sedated early ARDS on VC: each machine breath is followed ~0.4 s later by a patient effort, sometimes triggering a second breath. Name:", choices:["Reverse triggering (entrainment)", "Auto-triggering", "Delayed cycling", "Ineffective triggering"], answer:"A", explanation:"Effort tied to the machine breath; adjust sedation, rate or T<sub>I</sub>.", reference:"Tier 7"},
 {id:"V7-q18", topic:"Agitation", difficulty:"average", stem:"A ventilated patient becomes agitated and desaturates. The resident orders a propofol bolus. Best response:", choices:["First exclude DOPES and check gases and waveforms", "Give the bolus and paralyse", "Lower FiO₂", "Extubate"], answer:"A", explanation:"Sedation can hide a pneumothorax or blocked tube.", reference:"Tier 7 · Fighting the vent"},
 {id:"V7-q19", topic:"Alarms", difficulty:"average", stem:"Repeated high-pressure alarms from coughing in VC. The effect on ventilation is:", choices:["Breaths are cut short at the limit, so V<sub>T</sub> is lost", "No effect", "Extra volume is given", "PEEP rises"], answer:"A", explanation:"Pressure-limit cycling ends inspiration.", reference:"Tier 7"},
 {id:"V7-q20", topic:"Desaturation", difficulty:"average", stem:"Sudden desaturation after turning; CXR: complete white-out of the left lung with mediastinal shift TOWARD the white side. Likely and treatment:", choices:["Mucus plug with lobar/lung collapse: suction, physio, bronchoscopy", "Tension pneumothorax: decompress", "Large effusion: drain", "Pulmonary oedema: diurese"], answer:"A", explanation:"Volume loss pulls the mediastinum toward the collapsed side; effusion pushes it away.", reference:"Tier 7"},
 {id:"V7-q21", topic:"Pneumothorax", difficulty:"average", stem:"On PC, what is the first ventilator sign of a developing tension pneumothorax?", choices:["Falling exhaled V<sub>T</sub> (pressure fixed)", "Rising peak pressure", "Rising PEEP", "Rising FiO₂"], answer:"A", explanation:"In PC the compliance fall shows as smaller volumes.", reference:"Tier 7"},
 {id:"V7-q22", topic:"Asynchrony", difficulty:"easy", stem:"Which waveform best shows most asynchronies?", choices:["Flow–time", "Volume–time", "SpO₂", "Capnogram"], answer:"A", explanation:"Efforts, triggers and cycling show on flow.", reference:"Tier 7"}
]
});
