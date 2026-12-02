/* Mechanical Ventilation Path — Tier 1: The machine and the airway. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V1", title:"The machine and the airway", mins:50,

objectives:[
 "Trace gas through the ventilator circuit and name what each part does, including where dead space is",
 "Choose between a heated humidifier and an HME, and know when an HME is a bad idea",
 "Choose an endotracheal tube size, check its depth at the teeth and on the chest X-ray, and keep the cuff in range",
 "Read a ventilator screen: set values, measured values and alarm limits",
 "Interpret the common capnography shapes and use ETCO₂ to confirm and protect the airway",
 "Run the checklist for the first ten minutes after intubation"
],

lessons:[
{h:"The ventilator and its circuit", short:"Circuit", blocks:[
 {svg:"circuit"},
 {ul:[
  "<b>Gas supply and blender</b>: wall oxygen and air at about 50 psi are mixed to the set FiO₂.",
  "<b>Inspiratory valve and flow sensor</b>: deliver the set flow or pressure. The ventilator's computer measures pressure and flow many times a second; everything on the screen comes from those two signals.",
  "<b>Humidification</b>: dry wall gas damages the airway and thickens secretions.",
  "<b>Expiratory valve</b>: closed during inspiration, opens for expiration and holds the PEEP.",
  "<b>Y-piece and patient attachments</b>: HME or catheter mount, ETCO₂ adapter, closed in-line suction, the tube."
 ]},
 {h:"Heated humidifier or HME?"},
 {tbl:{head:["", "Heated humidifier (active)", "HME, “artificial nose” (passive)"], rows:[
  ["How", "Heated water chamber on the inspiratory limb; heated wire circuit", "Traps the patient's own heat and moisture from exhalation"],
  ["Target", "≈ 37 °C, 100% relative humidity (≈ 44 mg H₂O/L)", "Less, ≈ 25–35 mg/L"],
  ["Dead space", "None added", "≈ 30–100 mL added at the Y-piece"],
  ["Avoid when", "", "Thick or bloody secretions, large leak (BPF), hypothermia, high minute ventilation (> ≈ 10 L/min), very small V<sub>T</sub> (lung-protective ARDS), aerosol therapy in-line"]
 ]}},
 {pearl:"In severe ARDS with V<sub>T</sub> 350 mL, swapping an HME (≈ 50–100 mL of dead space) for a heated humidifier can drop the PaCO₂ by several mmHg without changing a single setting. Same for shortening the catheter mount."},
 {trap:"An HME that suddenly becomes clogged with secretions or water raises resistance: rising peak pressure, falling exhaled volume. Change it before blaming the lungs."}
]},
{h:"The endotracheal tube", short:"ETT", blocks:[
 {tbl:{head:["", "Typical adult"], rows:[
  ["Size (internal diameter)", "Women 7.0–7.5 mm; men 7.5–8.0 mm. ≥ 7.5–8.0 makes bronchoscopy and later weaning easier"],
  ["Depth at the incisors", "≈ 21 cm women, ≈ 23 cm men (adjust for height)"],
  ["Tip on chest X-ray", "3–5 cm above the carina (≈ T2–T4; at the level of the clavicular heads)"],
  ["Cuff pressure", "20–30 cmH₂O (check every shift and after moving the tube)"],
  ["Confirmation", "Sustained waveform capnography (gold standard) + bilateral breath sounds and chest rise + CXR for depth"]
 ]}},
 {ul:[
  "<b>Cuff too low</b> (< 20): leak, aspiration of secretions pooled above the cuff, VAP.",
  "<b>Cuff too high</b> (> 30): tracheal mucosal ischaemia, later stenosis or tracheo-oesophageal fistula.",
  "<b>Head and tube move together</b>: flexing the neck (chin down) pushes the tip deeper by about 2 cm; extension pulls it up. “The tube follows the chin.”",
  "<b>Resistance rises steeply as the tube narrows</b> (Poiseuille: resistance ∝ 1/r⁴): a 7.0 tube has about 1.7 times the resistance of an 8.0 ((8/7)⁴ ≈ 1.7), more with secretions inside.",
  "<b>Subglottic secretion drainage</b> tubes (a suction port above the cuff) reduce VAP in patients expected to need more than about 48–72 hours."
 ]},
 {trap:"Right mainstem intubation: the right bronchus is wider and straighter. Signs: absent left breath sounds, high peak and plateau pressures, desaturation, left lung collapse on CXR. Fix: deflate the cuff, pull back 2–3 cm, re-check."},
 {key:"No ETCO₂ waveform after intubation = oesophageal intubation until proven otherwise (or cardiac arrest with no flow). “No trace, wrong place.”"}
]},
{h:"Reading the ventilator screen", short:"The screen", blocks:[
 {p:"Every ventilator screen has three kinds of number. Learn to separate them:"},
 {tbl:{head:["Kind", "Examples", "Meaning"], rows:[
  ["<b>Set</b> (what you ordered)", "Mode, V<sub>T</sub> or P<sub>insp</sub>, rate, PEEP, FiO₂, flow or T<sub>I</sub>, trigger, PS", "Change these"],
  ["<b>Measured</b> (what happened)", "Ppeak, Pmean, Pplat (on hold), exhaled V<sub>T</sub> (V<sub>TE</sub>), total rate, V̇E, I:E, auto-PEEP (on hold), ETCO₂", "The patient's response; trend them"],
  ["<b>Alarms</b> (limits you set)", "High/low pressure, low V<sub>TE</sub>, low/high V̇E, high rate, apnoea, disconnect", "Tell you when measured values leave the safe range"]
 ]}},
 {pearl:"Always compare <b>set</b> rate with <b>total</b> rate. If the patient's total rate is 30 on a set rate of 14, every extra breath is patient-triggered: look for pain, agitation, acidosis, fever, hypoxaemia, or auto-triggering. In volume control, compare set V<sub>T</sub> with <b>exhaled</b> V<sub>T</sub>: a big difference is a leak."},
 {h:"Typical alarm limits"},
 {tbl:{head:["Alarm", "Usual setting", "Common causes"], rows:[
  ["High pressure", "≈ 10 cmH₂O above the usual peak (usually ≤ 40–50)", "Cough, biting, secretions, bronchospasm, kink, mainstem, pneumothorax, asynchrony. The breath ends early when it trips, so V<sub>T</sub> is lost."],
  ["Low pressure", "≈ 5–10 below the usual peak (well above PEEP)", "Disconnection, large leak, extubation"],
  ["Low exhaled V<sub>T</sub> / low V̇E", "≈ 15–25% below the target", "Leak, disconnection, falling compliance in PC/PS, weak patient on PS"],
  ["High V̇E / high rate", "Rate ≈ 35–40", "Distress, pain, acidosis, auto-triggering"],
  ["Apnoea", "≈ 15–20 s", "No breath in a spontaneous mode; sedation, neurological event"]
 ]}}
]},
{h:"Capnography", short:"ETCO₂", blocks:[
 {svg:"capno"},
 {ul:[
  "Normal ETCO₂ 35–45 mmHg, about 2–5 mmHg below PaCO₂. The gap widens when dead space rises (PE, low cardiac output, high PEEP, hypovolaemia, COPD).",
  "A <b>sudden</b> fall to near zero: tube dislodged, circuit disconnected, complete obstruction, cardiac arrest.",
  "A <b>sudden</b> large fall (not to zero): massive PE, sudden hypotension or arrest, big leak.",
  "A gradual rise: hypoventilation, fever or rising metabolism, sodium bicarbonate, release of a tourniquet.",
  "During CPR: ETCO₂ < 10 mmHg means poor compressions or poor prognosis; a sudden jump (often > 35–40) suggests return of circulation."
 ]},
 {trap:"ETCO₂ is not PaCO₂. In a patient with a big dead space (ARDS, PE, shock), an ETCO₂ of 35 can sit with a PaCO₂ of 60. Calibrate the ETCO₂ against a blood gas, then trend it."}
]},
{h:"The first ten minutes after intubation", short:"First 10 minutes", blocks:[
 {ol:[
  "<b>Confirm</b>: sustained ETCO₂ waveform, chest rise, breath sounds both sides and not over the stomach.",
  "<b>Secure</b> the tube and write down the depth at the teeth.",
  "<b>Set the ventilator</b> (Tier 2): AC-VC, V<sub>T</sub> 6–8 mL/kg PBW, rate to match the patient's needs, PEEP 5 (more if hypoxaemic or obese), FiO₂ 1.0 then wean to SpO₂ 92–96%.",
  "<b>Check the pressures</b>: inspiratory hold for Pplat (≤ 30), expiratory hold for auto-PEEP.",
  "<b>Watch the blood pressure</b> every few minutes; fluids or vasopressor ready.",
  "<b>Analgesia first, then sedation</b> (for example fentanyl + propofol): induction agents wear off within minutes and an awake, paralysed patient is a disaster.",
  "<b>Chest X-ray</b>: tube depth, lines, pneumothorax. Orogastric tube. Head of bed 30–45°.",
  "<b>Blood gas</b> about 20–30 minutes after settings stabilize; adjust (Tier 6).",
  "<b>Cuff pressure</b> 20–30 cmH₂O."
 ]},
 {pearl:"Long-acting paralytics (rocuronium lasts 45–70 minutes at intubating doses) outlast short-acting sedatives. Start sedation and analgesia promptly after intubation and never assume a still patient is asleep."},
 {h:"When in doubt, disconnect and bag"},
 {p:"If the patient deteriorates suddenly and the cause is not obvious, take the ventilator out of the equation: disconnect, ventilate by hand with a bag-valve device on 100% O₂ (with a PEEP valve if they need PEEP), and feel the bag. Easy to bag and the patient improves: the problem is the ventilator or its settings. Hard to bag: the problem is the tube or the patient (Tier 7, DOPES)."}
]}
],

numbers:[
 {h:"Airway", head:["Item", "Value"], rows:[["ETT size", "Women 7.0–7.5, men 7.5–8.0"], ["Depth at incisors", "≈ 21 cm (W), ≈ 23 cm (M)"], ["Tip to carina on CXR", "3–5 cm"], ["Neck flexion", "Tip moves ≈ 2 cm deeper"], ["Cuff pressure", "20–30 cmH₂O"], ["Resistance vs radius", "∝ 1/r⁴ (7.0 ≈ 1.7× an 8.0)"]]},
 {h:"Humidification", head:["Item", "Value"], rows:[["Target at the airway", "≈ 37 °C, 44 mg H₂O/L, 100% RH"], ["HME dead space", "≈ 30–100 mL"], ["Avoid HME if", "Thick/bloody secretions, big leak, hypothermia, V̇E > ≈ 10 L/min, small V<sub>T</sub>"]]},
 {h:"Capnography", head:["Finding", "Value / meaning"], rows:[["Normal ETCO₂", "35–45 mmHg"], ["PaCO₂ − ETCO₂", "2–5 mmHg normally; wider with dead space"], ["Oesophageal intubation", "No sustained waveform after ≈ 6 breaths"], ["CPR", "< 10 mmHg poor; sudden rise → ROSC"]]},
 {h:"Alarm limits (typical)", head:["Alarm", "Setting"], rows:[["High pressure", "≈ 10 above usual peak, ≤ 40–50"], ["Low pressure", "≈ 5–10 below usual peak"], ["Low V̇E / V<sub>TE</sub>", "≈ 15–25% below target"], ["High rate", "≈ 35–40"], ["Apnoea", "≈ 15–20 s"]], note:"Alarm settings vary by unit and ventilator. Set them for this patient, not the defaults."}
],

cards:[
 {id:"V1-c01", topic:"ETT", front:"Normal cuff pressure", back:"20–30 cmH₂O."},
 {id:"V1-c02", topic:"ETT", front:"ETT tip position on CXR", back:"3–5 cm above the carina (≈ T2–T4)."},
 {id:"V1-c03", topic:"ETT", front:"Usual depth at the teeth", back:"≈ 21 cm women, ≈ 23 cm men."},
 {id:"V1-c04", topic:"ETT", front:"Which way does the tube move when the chin goes down?", back:"Deeper (≈ 2 cm). The tube follows the chin."},
 {id:"V1-c05", topic:"ETT", front:"Gold-standard confirmation of tracheal placement", back:"Sustained waveform capnography."},
 {id:"V1-c06", topic:"Humidity", front:"When should you avoid an HME?", back:"Thick or bloody secretions, large leak, hypothermia, high minute ventilation, small V<sub>T</sub> where dead space matters, in-line aerosols."},
 {id:"V1-c07", topic:"Circuit", front:"What holds PEEP?", back:"The expiratory valve, which closes to the set PEEP at the end of expiration."},
 {id:"V1-c08", topic:"Screen", front:"Set rate 14, total rate 32: what does it mean?", back:"18 extra patient-triggered breaths a minute: look for distress, pain, acidosis, fever, hypoxaemia, or auto-triggering."},
 {id:"V1-c09", topic:"Screen", front:"Set V<sub>T</sub> 450, exhaled V<sub>T</sub> 320 in VC", back:"About 130 mL lost: a leak (cuff, circuit, chest tube/BPF)."},
 {id:"V1-c10", topic:"Capnography", front:"Shark-fin capnogram", back:"Slow upstroke from bronchospasm or obstruction."},
 {id:"V1-c11", topic:"Capnography", front:"Sudden ETCO₂ to zero", back:"Dislodged tube, disconnection, complete obstruction or cardiac arrest."},
 {id:"V1-c12", topic:"Capnography", front:"Why can ETCO₂ underestimate PaCO₂ badly?", back:"High dead space (ARDS, PE, low cardiac output): the gap widens beyond the normal 2–5 mmHg."},
 {id:"V1-c13", topic:"After intubation", front:"Why start sedation quickly after intubation with rocuronium?", back:"Rocuronium paralysis (45–70 min) outlasts induction agents: risk of awareness under paralysis."},
 {id:"V1-c14", topic:"After intubation", front:"Sudden unexplained deterioration on the vent: first move?", back:"Disconnect and hand-ventilate with 100% O₂ (bag), then work through DOPES."}
],

questions:[
 {id:"V1-q01", topic:"ETT", difficulty:"easy", stem:"Ideal ETT tip position on chest X-ray:", choices:["3–5 cm above the carina", "At the carina", "Just below the vocal cords", "In the right main bronchus"], answer:"A", explanation:"3–5 cm above the carina allows for head movement without mainstem or extubation.", reference:"Tier 1 · ETT"},
 {id:"V1-q02", topic:"ETT", difficulty:"easy", stem:"Target ETT cuff pressure:", choices:["20–30 cmH₂O", "5–10 cmH₂O", "40–50 cmH₂O", "60 mmHg"], answer:"A", explanation:"Below 20 risks aspiration and leak; above 30 risks tracheal mucosal ischaemia.", reference:"Tier 1"},
 {id:"V1-q03", topic:"ETT", difficulty:"average", stem:"After intubation: high peak and plateau pressures, absent breath sounds on the left, SpO₂ 86%. Depth 27 cm at the teeth. First action:", choices:["Deflate the cuff and withdraw the tube 2–4 cm, then reassess", "Insert a left chest drain", "Increase PEEP to 15", "Give salbutamol"], answer:"A", explanation:"Classic right mainstem intubation (27 cm is too deep for most adults). Pull back and recheck before anything invasive.", reference:"Tier 1"},
 {id:"V1-q04", topic:"ETT", difficulty:"average", stem:"Changing from an 8.0 to a 7.0 ETT increases tube resistance by roughly:", choices:["1.7 times", "1.1 times", "3 times", "No change"], answer:"A", explanation:"Resistance ∝ 1/r⁴: (8/7)⁴ ≈ 1.7.", reference:"Tier 1"},
 {id:"V1-q05", topic:"ETT", difficulty:"easy", stem:"Flexing the patient's neck (chin to chest) moves the ETT tip:", choices:["Deeper toward the carina", "Up toward the cords", "Not at all", "Into the oesophagus"], answer:"A", explanation:"The tube follows the chin: flexion moves it down about 2 cm.", reference:"Tier 1"},
 {id:"V1-q06", topic:"Capnography", difficulty:"easy", stem:"After intubation there is no ETCO₂ waveform and the patient has a pulse. Most likely:", choices:["Oesophageal intubation", "Bronchospasm", "Right mainstem intubation", "Hyperventilation"], answer:"A", explanation:"No trace, wrong place. Mainstem intubation still shows CO₂.", reference:"Tier 1 · Capnography"},
 {id:"V1-q07", topic:"Capnography", difficulty:"average", stem:"A capnogram with a slow upstroke and a sloping plateau (shark fin) suggests:", choices:["Bronchospasm or airflow obstruction", "Oesophageal intubation", "Rebreathing", "Normal lungs"], answer:"A", explanation:"Uneven emptying of obstructed lung units gives the sloping plateau.", reference:"Tier 1"},
 {id:"V1-q08", topic:"Capnography", difficulty:"average", stem:"ETCO₂ suddenly falls from 38 to 18 with no change in settings, and the BP drops. Think of:", choices:["Massive PE or a sudden fall in cardiac output", "Hypoventilation", "Fever", "Bicarbonate given"], answer:"A", explanation:"Less pulmonary blood flow delivers less CO₂ to the lungs: dead space rises and ETCO₂ falls.", reference:"Tier 1"},
 {id:"V1-q09", topic:"Capnography", difficulty:"difficult", stem:"ARDS patient: ETCO₂ 32, PaCO₂ 58. The widened gap is best explained by:", choices:["Increased alveolar dead space", "Equipment error, since the gap should be 0", "Hyperventilation", "Shunt only"], answer:"A", explanation:"Dead space (unperfused but ventilated units) dilutes the exhaled CO₂. Trend ETCO₂ but check the PaCO₂.", reference:"Tier 1"},
 {id:"V1-q10", topic:"Humidity", difficulty:"average", stem:"An HME is least appropriate in:", choices:["Severe ARDS on V<sub>T</sub> 330 mL with PaCO₂ 65", "A stable post-op patient for 6 hours", "Transport of a stable patient", "Short-term ventilation without secretions"], answer:"A", explanation:"The HME's dead space is a large fraction of a small V<sub>T</sub>; a heated humidifier lowers PaCO₂.", reference:"Tier 1 · Circuit"},
 {id:"V1-q11", topic:"Humidity", difficulty:"easy", stem:"Ideal humidification at the airway:", choices:["≈ 37 °C and 100% relative humidity", "Room temperature, dry", "42 °C", "50% relative humidity"], answer:"A", explanation:"Body conditions: 37 °C, 44 mg H₂O/L.", reference:"Tier 1"},
 {id:"V1-q12", topic:"Screen", difficulty:"average", stem:"In VC: set V<sub>T</sub> 450, inspired 450, exhaled 300. Most likely:", choices:["A leak (cuff, circuit or bronchopleural fistula)", "Auto-PEEP", "Bronchospasm", "Low compliance"], answer:"A", explanation:"Volume goes in but not all comes back out.", reference:"Tier 1 · The screen"},
 {id:"V1-q13", topic:"Screen", difficulty:"easy", stem:"Which value is measured, not set, on a VC screen?", choices:["Peak inspiratory pressure", "Tidal volume", "PEEP", "FiO₂"], answer:"A", explanation:"In VC the volume is set and the peak pressure is the result.", reference:"Tier 1"},
 {id:"V1-q14", topic:"Screen", difficulty:"average", stem:"Typical high-pressure alarm limit:", choices:["About 10 cmH₂O above the patient's usual peak pressure", "Equal to PEEP", "80 cmH₂O", "5 cmH₂O below the peak"], answer:"A", explanation:"Close enough to catch problems, far enough to avoid nuisance alarms. When it trips, inspiration stops.", reference:"Tier 1"},
 {id:"V1-q15", topic:"Screen", difficulty:"average", stem:"A low-pressure alarm with low exhaled volume suddenly sounds. Most likely:", choices:["Disconnection or a large leak", "Bronchospasm", "Mucus plug", "Pneumothorax"], answer:"A", explanation:"The others raise pressure.", reference:"Tier 1"},
 {id:"V1-q16", topic:"After intubation", difficulty:"average", stem:"Ten minutes after RSI with etomidate and rocuronium, BP and HR rise and the patient tears. Best action:", choices:["Give analgesia and sedation now (possible awareness under paralysis)", "Give more rocuronium", "Increase PEEP", "Reassure: paralysed patients cannot feel"], answer:"A", explanation:"Etomidate lasts minutes, rocuronium about an hour.", reference:"Tier 1"},
 {id:"V1-q17", topic:"After intubation", difficulty:"easy", stem:"The patient suddenly desaturates on the ventilator and the cause isn't obvious. First step:", choices:["Disconnect and hand-ventilate with 100% O₂", "Increase PEEP by 10", "Order a CT", "Give a diuretic"], answer:"A", explanation:"Removes the ventilator from the problem and tells you whether it's the machine or the patient/tube.", reference:"Tier 1"},
 {id:"V1-q18", topic:"ETT", difficulty:"average", stem:"Why use a subglottic suction ETT in a patient expected to be ventilated for days?", choices:["It drains secretions above the cuff and reduces VAP", "It lowers airway resistance", "It allows speaking", "It replaces cuff pressure checks"], answer:"A", explanation:"Pooled subglottic secretions leak past the cuff into the lungs.", reference:"Tier 1"},
 {id:"V1-q19", topic:"Circuit", difficulty:"average", stem:"Apparatus dead space is the part of the circuit:", choices:["Between the Y-piece and the patient, shared by inspired and expired gas", "In the inspiratory limb", "In the expiratory limb", "Inside the ventilator"], answer:"A", explanation:"Only the shared path is rebreathed.", reference:"Tier 1"},
 {id:"V1-q20", topic:"Capnography", difficulty:"easy", stem:"During CPR, an ETCO₂ that suddenly rises from 12 to 40 suggests:", choices:["Return of spontaneous circulation", "Tube dislodgement", "Hyperventilation", "Equipment failure"], answer:"A", explanation:"Restored circulation delivers CO₂ to the lungs.", reference:"Tier 1"}
]
});
