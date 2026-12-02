/* Mechanical Ventilation Path — Tier 9: Liberation. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V9", title:"Liberation", mins:65,

objectives:[
 "Screen every ventilated patient daily for readiness and pair the sedation-awakening trial with the breathing trial",
 "Run a spontaneous breathing trial, apply its failure criteria and calculate the RSBI",
 "Decide on extubation using airway protection, secretions, cough and the cuff-leak test",
 "Choose post-extubation support (HFNC, NIV) by risk, and know when NIV is harmful",
 "Work through the causes of failure to wean",
 "Know when and why to place a tracheostomy, and the VAP prevention bundle"
],

lessons:[
{h:"Think liberation from day one", short:"Daily screen", blocks:[
 {p:"Most of the time a patient spends on a ventilator is spent weaning, and every extra day adds risk (VAP, delirium, weakness). The two habits with the strongest evidence:"},
 {ul:["<b>Daily spontaneous awakening trial (SAT)</b>: stop or reduce sedation until the patient is awake or shows distress.", "<b>Daily spontaneous breathing trial (SBT)</b> in everyone who passes a readiness screen.", "Paired (‘wake up and breathe’, ABC trial 2008): more ventilator-free days and lower one-year mortality than SBT alone."]},
 {h:"Readiness screen (all should be roughly true)"},
 {tbl:{head:["Domain", "Criterion"], rows:[
  ["Cause", "The reason for ventilation is improving"],
  ["Oxygenation", "FiO₂ ≤ 0.4–0.5, PEEP ≤ 5–8, P/F ≥ 150–200, SpO₂ ≥ 90%"],
  ["Ventilation", "pH ≥ 7.25; V̇E < ≈ 10–15 L/min"],
  ["Circulation", "Stable: no or low-dose vasopressors, no active ischaemia"],
  ["Neurology", "Able to breathe spontaneously; ideally awake, following commands (not mandatory: see below)"],
  ["Other", "No planned procedure needing ventilation soon; manageable secretions"]
 ]}},
 {h:"Weaning categories"},
 {tbl:{head:["Category", "Definition", "Share"], rows:[["Simple", "Extubated after the first SBT", "≈ 55–70%"], ["Difficult", "Up to 3 SBTs or ≤ 7 days from the first", "≈ 25–40%"], ["Prolonged", "> 3 SBTs or > 7 days", "≈ 6–15%; highest mortality"]]}}
]},
{h:"The spontaneous breathing trial", short:"SBT", blocks:[
 {svg:"sbt"},
 {tbl:{head:["", "Details"], rows:[
  ["Methods", "Low pressure support (PS 5–8 with PEEP 0–5) or a T-piece (no support). Guidelines favour PS for patients ventilated > 24 h; PS 8 for 30 min led to more successful extubations than T-piece for 2 h in one large trial"],
  ["Duration", "30–120 minutes (30 min enough for most; 120 min for high-risk or after failures)"],
  ["RSBI", "Rate ÷ V<sub>T</sub> (L), at about 1 minute: < 105 predicts success (Yang & Tobin 1991). Better at predicting failure than success"],
  ["Watch", "Rate, V<sub>T</sub>, SpO₂, heart rate, BP, mental state, accessory muscles, sweating, paradox"]
 ]}},
 {h:"SBT failure criteria (stop the trial and return to full support)"},
 {ul:[
  "Respiratory rate > 35 for > 5 min, or RSBI > 105",
  "SpO₂ < 88–90% or PaO₂ < 60 on FiO₂ ≥ 0.4–0.5",
  "Heart rate > 140 (or ↑ > 20%), new arrhythmia",
  "Systolic BP > 180 or < 90 (or change > 20%)",
  "Agitation, anxiety, reduced consciousness, diaphoresis",
  "Signs of increased work: accessory muscles, paradox, tracheal tug",
  "pH < 7.32 or PaCO₂ rise ≥ 10 mmHg (if a gas is drawn)"
 ]},
 {trap:"Failing an SBT is not a reason to keep tiring the patient: stop, rest them fully (AC) until the next day, and spend the day finding out <b>why</b> they failed. Repeated failed trials in the same day don't speed things up."}
]},
{h:"The extubation decision", short:"Extubation", blocks:[
 {p:"Passing the SBT means the patient can <b>breathe</b>. Extubation also needs them to <b>protect and clear the airway</b>:"},
 {tbl:{head:["Question", "Good signs"], rows:[
  ["Cough", "Strong on suctioning or command; peak cough flow > 60 L/min"],
  ["Secretions", "Suction needed less than every 2 hours; not copious"],
  ["Consciousness", "Awake and following commands is ideal; in brain-injured patients, a GCS ≥ 8 is not a strict requirement: swallowing, cough, gag and tracking eyes matter more"],
  ["Upper airway", "No major oedema: cuff leak present in high-risk patients"]
 ]}},
 {h:"Cuff-leak test (upper-airway oedema)"},
 {ul:[
  "Who: high risk of post-extubation stridor: intubated > ≈ 6 days, traumatic or difficult intubation, large tube, female, airway or neck injury, previous stridor.",
  "How (in VC): deflate the cuff, measure the exhaled V<sub>T</sub> over several breaths; leak = inspired − exhaled.",
  "Positive (concerning) test: leak < 110 mL, or < ≈ 12–24% of the delivered V<sub>T</sub>.",
  "If the leak is small: give systemic steroids at least 4 hours before extubation (for example methylprednisolone 20 mg every 4 h × 4, starting 12 h before; VERIFY your local regimen) and re-test; have a difficult-airway plan.",
  "A present leak does not guarantee safety; an absent leak doesn't forbid extubation."
 ]},
 {h:"After extubation"},
 {tbl:{head:["Risk", "Support"], rows:[
  ["Low risk", "Conventional oxygen or HFNC for 24 h (HFNC reduced reintubation vs conventional O₂ in low-risk patients)"],
  ["High risk (age > 65, heart failure, COPD, BMI > 30, hypercapnia, weak cough, prolonged ventilation, failed SBTs)", "Prophylactic NIV immediately after extubation, especially if hypercapnic, often alternating with HFNC"],
  ["Post-extubation stridor", "Nebulized adrenaline (epinephrine), steroids, heliox; reintubate early if failing"],
  ["Established respiratory failure after extubation", "<b>Reintubate</b>. NIV as rescue delayed reintubation and increased mortality (except perhaps in COPD)"]
 ]}},
 {pearl:"Reintubation within 48–72 hours happens in ≈ 10–20% and is associated with much higher mortality, mainly because of delay. Decide early."}
]},
{h:"Why patients fail to wean", short:"Failure to wean", blocks:[
 {p:"Weaning fails when the load on the breathing muscles exceeds their capacity, or the heart, brain or metabolism can't cope with breathing on their own. Work through it systematically:"},
 {tbl:{head:["System", "Causes", "Tests / fixes"], rows:[
  ["Load ↑ (lungs)", "Persistent infection, oedema, bronchospasm, auto-PEEP, secretions, effusions, high CO₂ production (overfeeding, fever)", "CXR/US, diuresis, bronchodilators, drain effusions, treat infection"],
  ["Heart", "Weaning-induced pulmonary oedema (preload and afterload rise when support is removed), ischaemia", "BNP or echo changes during the SBT; diuretics, nitrates, extubate to NIV"],
  ["Muscles", "Diaphragm dysfunction, ICU-acquired weakness, critical illness myopathy/neuropathy, steroids + paralysis", "Diaphragm ultrasound (excursion < ≈ 10 mm, thickening fraction < ≈ 20–30%), MIP; rehab, inspiratory muscle training"],
  ["Brain", "Delirium, over-sedation, central hypoventilation, anxiety", "CAM-ICU, sedation holds, dexmedetomidine"],
  ["Metabolic", "Metabolic alkalosis, low phosphate, magnesium or potassium, hypothyroidism, anaemia, malnutrition", "Correct"],
  ["Upper airway / tube", "Small tube (adds work), oedema", "Larger tube or trach; cuff-leak test"]
 ]}}
]},
{h:"Tracheostomy and VAP prevention", short:"Trach and VAP", blocks:[
 {h:"Tracheostomy"},
 {ul:[
  "Consider when prolonged ventilation is expected (often after 7–14 days), failed extubations, or airway protection problems (neuro patients).",
  "Timing: early (≈ day 4) vs late (≈ day 10) tracheostomy did not change mortality (TracMan 2013); many early-trach patients would have been extubated anyway.",
  "Benefits: comfort, less sedation, lower dead space and resistance, easier oral care and mobilization, speaking valve, faster trach-collar weaning.",
  "Weaning through a trach: daily trach-collar trials (unassisted breathing) shortened weaning compared with PS reduction in prolonged weaning (Jubran 2013).",
  "Speaking valve (one-way): the cuff <b>must be fully deflated</b> first, or the patient cannot exhale."
 ]},
 {h:"Ventilator-associated pneumonia (VAP) bundle"},
 {ul:["Head of bed 30–45°", "Daily SAT and SBT (shortest possible ventilation)", "Subglottic secretion drainage tube if > 48–72 h expected", "Cuff pressure 20–30 cmH₂O", "Oral care (chlorhexidine is debated: possible harm; tooth brushing favoured)", "Avoid routine circuit changes (change only when soiled)", "Early mobility, minimize sedation, prefer orotracheal and orogastric tubes"]},
 {trap:"A speaking valve on a trach with an inflated cuff = the patient can breathe in but not out. Rapid barotrauma and arrest. Always deflate first."}
]}
],

numbers:[
 {h:"Readiness and SBT", head:["Item", "Value"], rows:[["FiO₂", "≤ 0.4–0.5"], ["PEEP", "≤ 5–8"], ["P/F", "≥ 150–200"], ["pH", "≥ 7.25"], ["SBT method", "PS 5–8 / PEEP 0–5 or T-piece"], ["SBT duration", "30–120 min"], ["RSBI", "< 105 good"], ["Fail: RR", "> 35 for > 5 min"], ["Fail: SpO₂", "< 88–90%"], ["Fail: HR", "> 140 or ↑ 20%"], ["Fail: SBP", "> 180 or < 90"]]},
 {h:"Extubation", head:["Item", "Value"], rows:[["Peak cough flow", "> 60 L/min"], ["Suction frequency", "< every 2 h"], ["Cuff leak (concerning)", "< 110 mL or < 12–24% of V<sub>T</sub>"], ["Steroids before extubation", "≥ 4 h prior (e.g. methylpred 20 mg q4h × 4)"], ["Reintubation rate", "≈ 10–20%"], ["NIF / MIP", "More negative than −20 to −30 cmH₂O"], ["Vital capacity", "> 10–15 mL/kg"]]},
 {h:"Weaning categories", head:["Category", "Definition"], rows:[["Simple", "First SBT"], ["Difficult", "≤ 3 SBTs or ≤ 7 days"], ["Prolonged", "> 3 SBTs or > 7 days"]]},
 {h:"Diaphragm ultrasound (approximate)", head:["Measure", "Concerning"], rows:[["Excursion (quiet breathing)", "< ≈ 10 mm"], ["Thickening fraction", "< ≈ 20–30%"]], note:"Thresholds vary between studies. VERIFY against the method your unit uses."}
],

cards:[
 {id:"V9-c01", topic:"Daily", front:"The paired daily trials (ABC)", back:"Spontaneous awakening trial + spontaneous breathing trial: more ventilator-free days, lower 1-year mortality."},
 {id:"V9-c02", topic:"Screen", front:"Readiness screen essentials", back:"Cause improving; FiO₂ ≤ 0.4–0.5, PEEP ≤ 5–8; pH ≥ 7.25; haemodynamically stable; able to breathe spontaneously."},
 {id:"V9-c03", topic:"SBT", front:"SBT settings", back:"PS 5–8 / PEEP 0–5 or T-piece, 30–120 min."},
 {id:"V9-c04", topic:"SBT", front:"RSBI: formula and cut-off", back:"Rate ÷ V<sub>T</sub> in litres; < 105 predicts success."},
 {id:"V9-c05", topic:"SBT", front:"SBT failure criteria", back:"RR > 35, SpO₂ < 90%, HR > 140 or ↑ 20%, SBP > 180 or < 90, agitation, diaphoresis, accessory muscles."},
 {id:"V9-c06", topic:"Extubation", front:"Beyond the SBT: three airway questions", back:"Can they cough? Can they manage secretions? Is the upper airway open (cuff leak in high risk)?"},
 {id:"V9-c07", topic:"Extubation", front:"Cuff-leak test: concerning result", back:"Leak < 110 mL or < 12–24% of V<sub>T</sub>: steroids ≥ 4 h before extubation, airway plan."},
 {id:"V9-c08", topic:"Extubation", front:"Post-extubation NIV for established failure?", back:"No: it delays reintubation and increased mortality. Reintubate."},
 {id:"V9-c09", topic:"Extubation", front:"Prophylactic NIV after extubation: who?", back:"High-risk, especially hypercapnic/COPD/heart failure; often alternating with HFNC."},
 {id:"V9-c10", topic:"Failure", front:"Weaning-induced pulmonary oedema: mechanism", back:"Removing positive pressure raises venous return and LV afterload; ischaemia; treat with diuretics/nitrates, extubate to NIV."},
 {id:"V9-c11", topic:"Failure", front:"Metabolic causes of weaning failure", back:"Metabolic alkalosis, low phosphate/Mg/K, hypothyroidism, anaemia, malnutrition, overfeeding."},
 {id:"V9-c12", topic:"Trach", front:"TracMan result", back:"Early (day ≈ 4) vs late (day ≈ 10) tracheostomy: no mortality difference."},
 {id:"V9-c13", topic:"Trach", front:"Speaking valve safety rule", back:"Deflate the cuff completely first."},
 {id:"V9-c14", topic:"VAP", front:"VAP prevention bundle", back:"HOB 30–45°, daily SAT/SBT, subglottic drainage, cuff 20–30, oral care, no routine circuit changes, early mobility."}
],

questions:[
 {id:"V9-q01", topic:"SBT", difficulty:"easy", stem:"During an SBT: RR 30, V<sub>T</sub> 300 mL. RSBI:", choices:["100", "9", "300", "33"], answer:"A", explanation:"30 ÷ 0.3 = 100 (borderline, just under 105).", reference:"Tier 9 · SBT"},
 {id:"V9-q02", topic:"SBT", difficulty:"easy", stem:"Which is an SBT failure criterion?", choices:["RR 38 for 10 minutes", "RR 22", "HR rising from 90 to 98", "SpO₂ 95% on FiO₂ 0.35"], answer:"A", explanation:"RR > 35 for > 5 min.", reference:"Tier 9"},
 {id:"V9-q03", topic:"SBT", difficulty:"average", stem:"A patient fails an SBT at 20 min with tachypnoea and sweating. Best plan:", choices:["Return to full support, rest until tomorrow, and look for the cause", "Repeat the SBT every hour", "Extubate to NIV", "Leave on PS 5 overnight"], answer:"A", explanation:"Rest, find the reason, retry daily.", reference:"Tier 9"},
 {id:"V9-q04", topic:"SBT", difficulty:"average", stem:"Preferred SBT method for patients ventilated > 24 h per recent guidelines:", choices:["Low-level pressure support (5–8)", "CPAP 10", "SIMV rate 4", "PS 15"], answer:"A", explanation:"Inspiratory pressure augmentation over T-piece.", reference:"Tier 9"},
 {id:"V9-q05", topic:"Screen", difficulty:"average", stem:"Which patient is NOT ready for an SBT?", choices:["FiO₂ 0.6, PEEP 12", "FiO₂ 0.35, PEEP 5, stable", "FiO₂ 0.4, PEEP 6, low-dose noradrenaline", "FiO₂ 0.3, PEEP 5, awake"], answer:"A", explanation:"Oxygenation still needs too much support.", reference:"Tier 9 · Daily screen"},
 {id:"V9-q06", topic:"Daily", difficulty:"average", stem:"Pairing a daily spontaneous awakening trial with the SBT (ABC trial) resulted in:", choices:["More ventilator-free days and lower 1-year mortality", "More self-extubations with worse outcomes", "No difference", "Longer ICU stay"], answer:"A", explanation:"Wake up and breathe.", reference:"Tier 9"},
 {id:"V9-q07", topic:"Extubation", difficulty:"average", stem:"Passed SBT, but needs suctioning every hour for thick secretions and has a weak cough. Best decision:", choices:["Delay extubation and treat secretions; reassess", "Extubate now", "Extubate to T-piece", "Tracheostomy today"], answer:"A", explanation:"Airway clearance is part of readiness.", reference:"Tier 9 · Extubation"},
 {id:"V9-q08", topic:"Extubation", difficulty:"average", stem:"Cuff-leak test after 9 days intubated: inspired V<sub>T</sub> 480, exhaled with cuff down 420. Interpretation:", choices:["Leak 60 mL: concerning; steroids ≥ 4 h before and an airway plan", "Large leak: safe", "Test invalid", "Indicates tracheomalacia"], answer:"A", explanation:"< 110 mL.", reference:"Tier 9"},
 {id:"V9-q09", topic:"Extubation", difficulty:"difficult", stem:"12 hours after extubation: RR 34, SpO₂ 88% on 60% HFNC, accessory muscles, pH 7.30. Not COPD. Best action:", choices:["Reintubate", "Start NIV and observe for 12 h", "Increase HFNC flow and wait", "Give furosemide and wait"], answer:"A", explanation:"Rescue NIV for established post-extubation failure delays reintubation and increased mortality.", reference:"Tier 9"},
 {id:"V9-q10", topic:"Extubation", difficulty:"average", stem:"After extubation, a high-risk hypercapnic COPD patient should receive:", choices:["Prophylactic NIV immediately (with or alternating with HFNC)", "Room air", "Venturi 28% only", "Re-intubation"], answer:"A", explanation:"Reduces reintubation in high-risk patients.", reference:"Tier 9"},
 {id:"V9-q11", topic:"Extubation", difficulty:"average", stem:"Stridor 30 minutes after extubation, SpO₂ 94%, mild distress. First treatment:", choices:["Nebulized adrenaline (epinephrine) and steroids, prepared for reintubation", "Immediate tracheostomy", "Sedation", "Furosemide"], answer:"A", explanation:"Reduces laryngeal oedema.", reference:"Tier 9"},
 {id:"V9-q12", topic:"Extubation", difficulty:"average", stem:"Brain-injured patient, GCS 8 (E3 VT M5), passes SBT, strong cough, few secretions. Extubation:", choices:["Can be considered: GCS alone shouldn't block it if cough, swallow and secretions are good", "Never with GCS ≤ 8", "Only after tracheostomy", "Only if GCS 15"], answer:"A", explanation:"Airway protective factors matter more than the GCS number.", reference:"Tier 9"},
 {id:"V9-q13", topic:"Failure", difficulty:"average", stem:"Patient repeatedly fails SBTs with rising BP, wheeze and new crackles within 20 minutes; BNP rises. Most likely:", choices:["Weaning-induced pulmonary oedema", "Diaphragm paralysis", "Metabolic alkalosis", "Anxiety only"], answer:"A", explanation:"Loss of positive pressure raises preload and afterload.", reference:"Tier 9 · Failure to wean"},
 {id:"V9-q14", topic:"Failure", difficulty:"average", stem:"Which electrolyte abnormality commonly contributes to respiratory muscle weakness and weaning failure?", choices:["Hypophosphataemia", "Hypercalcaemia", "Hypernatraemia", "Hyperphosphataemia"], answer:"A", explanation:"Also low Mg and K.", reference:"Tier 9"},
 {id:"V9-q15", topic:"Failure", difficulty:"difficult", stem:"Diaphragm ultrasound during an SBT shows excursion 6 mm and thickening fraction 15%. Suggests:", choices:["Diaphragm dysfunction, predicting weaning failure", "Normal diaphragm", "Over-assistance", "Pneumothorax"], answer:"A", explanation:"Low excursion and thickening.", reference:"Tier 9"},
 {id:"V9-q16", topic:"Trach", difficulty:"average", stem:"Early (day 4) vs late (day 10) tracheostomy (TracMan):", choices:["No difference in mortality", "Early halved mortality", "Late reduced VAP", "Early increased mortality"], answer:"A", explanation:"No 30-day mortality difference.", reference:"Tier 9 · Trach and VAP"},
 {id:"V9-q17", topic:"Trach", difficulty:"easy", stem:"Before placing a one-way speaking valve on a tracheostomy:", choices:["Deflate the cuff fully", "Inflate the cuff to 30", "Increase PEEP", "Sedate the patient"], answer:"A", explanation:"Otherwise the patient can't exhale.", reference:"Tier 9"},
 {id:"V9-q18", topic:"VAP", difficulty:"easy", stem:"Which is part of the VAP prevention bundle?", choices:["Head of bed 30–45°", "Routine daily circuit change", "Cuff pressure 10 cmH₂O", "Deep sedation"], answer:"A", explanation:"Plus daily SAT/SBT, subglottic drainage, cuff 20–30.", reference:"Tier 9"},
 {id:"V9-q19", topic:"Screen", difficulty:"average", stem:"Weaning that needs more than 3 SBTs or more than 7 days is called:", choices:["Prolonged weaning", "Simple weaning", "Difficult weaning", "Failed extubation"], answer:"A", explanation:"Highest mortality group.", reference:"Tier 9"},
 {id:"V9-q20", topic:"SBT", difficulty:"average", stem:"The RSBI is better at predicting:", choices:["Failure (high values) than guaranteeing success", "Success with certainty", "Reintubation from stridor", "VAP"], answer:"A", explanation:"A low RSBI doesn't guarantee success (airway, secretions, heart).", reference:"Tier 9"},
 {id:"V9-q21", topic:"Trach", difficulty:"average", stem:"In prolonged weaning via tracheostomy, compared with PS reduction, daily trach-collar trials:", choices:["Shortened time to liberation", "Lengthened weaning", "Increased mortality", "Had no effect"], answer:"A", explanation:"Jubran 2013.", reference:"Tier 9"}
]
});
