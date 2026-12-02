/* Mechanical Ventilation Path — Tier 0: Why ventilate.
   ───────────────────────────────────────────────────────────────────────────────────────────────
   HOW TO EDIT A TIER FILE (no code knowledge needed; keep the commas and quotes as they are)
     id, title           Leave these alone ("V0" … "V10").
     objectives          A list of sentences.
     lessons             Each lesson: {h:"Heading", short:"chip text", blocks:[ … ]}. Block types:
                           {p:"paragraph"}  {h:"small heading"}  {ul:["…","…"]}  {ol:[…]}
                           {tbl:{head:["…"], rows:[["…","…"], …]}}  {svg:"name"} (a graph from mv-svg.js)
                           {pearl:"Clinical Pearl"}  {trap:"Pitfall"}  {key:"Key point"}
     numbers             Numbers to Know tables: {h:"title", head:[…], rows:[[…]], note:"…"}.
     cards               Flashcards: {id:"V0-c01", topic:"…", front:"…", back:"…"}.
     questions           {id:"V0-q01", topic:"…", difficulty:"easy" | "average" | "difficult",
                          stem:"…", choices:["…","…","…","…"], answer:"A" (letter of the right choice, as written),
                          explanation:"…", reference:"…"}
                         Choices are shuffled on screen, so write them in any order. Ids must be unique.
     VERIFY              Write the word VERIFY (capitals) anywhere, or add verify:true to a card or question, to flag
                         something for checking. Every flag is listed on the Progress tab. Delete it once checked.
   Plain HTML is allowed inside text: <b>bold</b>, <i>italic</i>, PaCO<sub>2</sub>, cmH<sub>2</sub>O.
   ─────────────────────────────────────────────────────────────────────────────────────────────── */
MECHVENT.addLevel({
id:"V0", title:"Why ventilate", mins:50,

objectives:[
 "Say what a ventilator does and does not do, and why positive-pressure breathing is the reverse of normal breathing",
 "Define tidal volume, FRC, compliance, resistance, dead space and alveolar ventilation, with normal values",
 "Separate oxygenation (FiO₂ and mean airway pressure) from ventilation (rate × tidal volume) and know which knob moves which",
 "Name the five causes of hypoxaemia and use the A–a gradient and the response to oxygen to tell them apart",
 "Read a blood gas in five steps and check the compensation",
 "List the indications for intubation and mechanical ventilation, and when non-invasive support should come first"
],

lessons:[
{h:"What a ventilator does", short:"The machine's job", blocks:[
 {p:"A mechanical ventilator moves gas in and out of the lungs. It does two jobs: <b>oxygenation</b> (getting O₂ into blood) and <b>ventilation</b> (getting CO₂ out). It also takes over the <b>work of breathing</b>, which in shock or severe lung disease can consume a large share of the cardiac output. It treats nothing: it buys time while the pneumonia, sepsis, overdose or surgery is dealt with, and every hour on it carries risk."},
 {svg:"spont"},
 {p:"Normal breathing is <b>negative pressure</b>: the diaphragm drops, pleural pressure falls, air is sucked in. A ventilator is <b>positive pressure</b>: it pushes. That reversal explains most of the trouble ventilators cause:"},
 {ul:[
  "<b>Haemodynamics</b>: positive intrathoracic pressure reduces venous return (preload) and can raise right-ventricular afterload. Hypotension after intubation is common, especially in the hypovolaemic or septic patient.",
  "<b>Ventilator-induced lung injury (VILI)</b>: too much volume (volutrauma), too much pressure (barotrauma: pneumothorax), repeated opening and closing of alveoli (atelectrauma), and inflammation released from stretched lung (biotrauma).",
  "<b>Infection</b>: the tube bypasses the upper airway; ventilator-associated pneumonia (VAP).",
  "<b>Sedation, delirium and weakness</b>: the diaphragm wastes within days of disuse (ventilator-induced diaphragm dysfunction).",
  "<b>Oxygen toxicity</b> and absorption atelectasis at high FiO₂."
 ]},
 {key:"The ventilator's three goals, in order: adequate gas exchange, rest for the breathing muscles, and doing as little harm as possible to the lung while you wait for the underlying problem to improve."}
]},
{h:"Respiratory physiology you need", short:"Physiology", blocks:[
 {svg:"volumes"},
 {tbl:{head:["Term", "Meaning", "Normal (adult)"], rows:[
  ["Tidal volume (V<sub>T</sub>)", "Volume of one breath", "About 6–7 mL/kg ideal weight (≈ 400–500 mL)"],
  ["Respiratory rate", "Breaths per minute", "12–20"],
  ["Minute ventilation (V̇E)", "V<sub>T</sub> × rate", "5–8 L/min (≈ 100 mL/kg/min)"],
  ["Anatomical dead space (V<sub>D</sub>)", "Conducting airways: ventilated, no gas exchange", "≈ 2 mL/kg (≈ 150 mL)"],
  ["Alveolar ventilation (V̇A)", "(V<sub>T</sub> − V<sub>D</sub>) × rate", "≈ 4–5 L/min"],
  ["FRC", "Volume left at the end of a quiet breath", "≈ 2.4 L (falls supine, obese, anaesthetized)"],
  ["Compliance (C)", "ΔVolume ÷ ΔPressure: stretchiness", "Lungs + chest wall ≈ 100 mL/cmH₂O; ventilated ≈ 50–80"],
  ["Resistance (R)", "ΔPressure ÷ flow: how hard the airways are to push through", "≈ 1–3 cmH₂O/L/s; intubated ≈ 5–10"]
 ]}},
 {p:"<b>Dead space matters.</b> A patient breathing 30 times a minute with V<sub>T</sub> 200 mL has a minute ventilation of 6 L, which looks fine, but alveolar ventilation is only (200 − 150) × 30 = 1.5 L/min: the CO₂ climbs. Rapid shallow breathing is inefficient. The same arithmetic means that on a ventilator, tubing dead space added between the Y-piece and the patient (HME, long catheter mount) eats into each small breath."},
 {h:"The five causes of hypoxaemia"},
 {tbl:{head:["Cause", "A–a gradient", "Corrects with O₂?", "Examples"], rows:[
  ["Low inspired O₂", "Normal", "Yes", "Altitude"],
  ["Hypoventilation", "Normal", "Yes", "Opioids, neuromuscular weakness, obesity hypoventilation"],
  ["V/Q mismatch", "Raised", "Yes", "COPD, asthma, pneumonia, PE"],
  ["Shunt", "Raised", "<b>Poorly</b> (barely, once shunt > 30%)", "ARDS, lobar collapse, pulmonary oedema, intracardiac shunt"],
  ["Diffusion limitation", "Raised", "Yes", "Interstitial lung disease, especially on exertion"]
 ]}},
 {pearl:"Shunt is why PEEP exists. Blood passing collapsed or flooded alveoli never meets the oxygen, so turning up the FiO₂ does little; opening those alveoli (PEEP, recruitment, proning) is what fixes it."}
]},
{h:"Oxygenation vs. ventilation: two separate dials", short:"Two dials", blocks:[
 {tbl:{head:["", "Oxygenation (PaO₂, SpO₂)", "Ventilation (PaCO₂, pH)"], rows:[
  ["Main levers", "<b>FiO₂</b> and <b>mean airway pressure</b> (PEEP, inspiratory time, inspiratory pressure)", "<b>Minute ventilation</b>: rate and tidal volume"],
  ["Want it higher", "↑ FiO₂, ↑ PEEP, longer T<sub>I</sub>, recruit, prone", "To lower PaCO₂: ↑ rate, ↑ V<sub>T</sub> (within protective limits)"],
  ["Want it lower", "↓ FiO₂ first (toxicity), then ↓ PEEP", "To raise PaCO₂: ↓ rate, ↓ V<sub>T</sub>"],
  ["Measured by", "SpO₂, PaO₂, P/F ratio", "PaCO₂, pH, ETCO₂"]
 ]}},
 {svg:"co2_va"},
 {p:"PaCO₂ is inversely proportional to alveolar ventilation: <b>PaCO₂ = 0.863 × V̇CO₂ ÷ V̇A</b>. Double the alveolar ventilation and the PaCO₂ halves. This is the basis of the rate-adjustment formula you will use in Tier 6."},
 {trap:"Raising the rate to fix hypoxaemia, or raising FiO₂ to fix a high CO₂. Oxygen does not blow off CO₂, and more breaths per minute do little for a shunt. Match the dial to the problem."}
]},
{h:"Blood gases in five steps", short:"ABG", blocks:[
 {tbl:{head:["Value", "Normal", "Notes"], rows:[
  ["pH", "7.35–7.45", "< 7.35 acidaemia, > 7.45 alkalaemia"],
  ["PaCO₂", "35–45 mmHg (4.7–6.0 kPa)", "The respiratory component"],
  ["HCO₃⁻", "22–26 mmol/L", "The metabolic component"],
  ["PaO₂", "80–100 mmHg on room air", "Falls with age; ≈ 5 × FiO₂(%) is a rough expected value in healthy lungs"],
  ["SaO₂", "95–100%", "Pulse oximetry error widens below about 88% and in dark skin"],
  ["Base excess", "−2 to +2", "Negative = metabolic acidosis"],
  ["Lactate", "< 2 mmol/L", ""]
 ]}},
 {ol:[
  "<b>pH</b>: acidaemia or alkalaemia?",
  "<b>Primary process</b>: does the PaCO₂ or the HCO₃⁻ explain the pH?",
  "<b>Compensation</b>: is it the expected amount (table below)? If not, there is a second disorder.",
  "<b>Anion gap</b> if acidotic: Na − (Cl + HCO₃⁻), normal ≈ 8–12; correct for albumin (+2.5 per 1 g/dL below 4).",
  "<b>Oxygenation</b>: PaO₂, P/F ratio and A–a gradient."
 ]},
 {tbl:{head:["Primary disorder", "Expected compensation"], rows:[
  ["Metabolic acidosis", "PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2) (Winter's formula)"],
  ["Metabolic alkalosis", "PaCO₂ rises ≈ 0.7 per 1 mmol/L rise in HCO₃⁻"],
  ["Acute respiratory acidosis", "HCO₃⁻ rises 1 per 10 mmHg PaCO₂; pH falls ≈ 0.08 per 10"],
  ["Chronic respiratory acidosis", "HCO₃⁻ rises 3.5–4 per 10 mmHg PaCO₂; pH falls ≈ 0.03 per 10"],
  ["Acute respiratory alkalosis", "HCO₃⁻ falls 2 per 10 mmHg PaCO₂"],
  ["Chronic respiratory alkalosis", "HCO₃⁻ falls 4–5 per 10 mmHg PaCO₂"]
 ]}},
 {pearl:"On a ventilator, the PaCO₂ is a setting you chose. In a patient with metabolic acidosis, a “normal” PaCO₂ of 40 is a disaster: they need the low PaCO₂ that Winter's formula predicts. Before intubating a patient with DKA or salicylate toxicity, note their minute ventilation and match it."},
 {h:"SpO₂ and PaO₂ (the oxyhaemoglobin curve)"},
 {tbl:{head:["SpO₂", "≈ PaO₂ (mmHg)"], rows:[["97–98%", "90–100"], ["94%", "≈ 70"], ["90%", "≈ 60 (the shoulder: below here saturation falls fast)"], ["88%", "≈ 55"], ["75%", "≈ 40 (mixed venous)"], ["50%", "≈ 27 (P50)"]]}}
]},
{h:"When to intubate and ventilate", short:"Indications", blocks:[
 {p:"The decision is clinical and is about the <b>trajectory</b>, not a single number. Four broad indications:"},
 {ol:[
  "<b>Failure to oxygenate</b>: SpO₂ < 88–90% despite high-flow oxygen or non-invasive ventilation (NIV).",
  "<b>Failure to ventilate</b>: rising PaCO₂ with falling pH (for example pH < 7.25) despite NIV, or tiring.",
  "<b>Failure to protect the airway</b>: depressed consciousness (GCS ≤ 8 is a rule of thumb, not a law), no gag or cough, pooling secretions, vomiting risk, airway burns or swelling.",
  "<b>Anticipated course</b>: shock with high work of breathing, expected deterioration, procedures, transport, need for deep sedation or paralysis."
 ]},
 {h:"Red flags at the bedside"},
 {ul:["Respiratory rate > 35, or a falling rate in a tiring patient", "Accessory muscle use, tracheal tug, abdominal paradox", "Unable to speak in sentences; agitation or new drowsiness", "SpO₂ < 90% on FiO₂ ≥ 0.6 or high-flow nasal cannula", "Rising PaCO₂ with acidosis; rising lactate", "ROX index below threshold on high-flow (see Calculators)"]},
 {h:"Try non-invasive support first when"},
 {tbl:{head:["Condition", "Best first-line", "Notes"], rows:[
  ["COPD exacerbation with pH < 7.35 and PaCO₂ > 45", "NIV (BiPAP)", "Strongest evidence: reduces intubation and death"],
  ["Cardiogenic pulmonary oedema", "CPAP or NIV", "Works within an hour as preload and afterload fall"],
  ["Hypoxaemic respiratory failure (pneumonia, early ARDS)", "High-flow nasal cannula", "NIV can mask deterioration; set a time limit"],
  ["Immunocompromised, post-extubation high risk", "HFNC or NIV", "See Tier 9"]
 ]}},
 {trap:"NIV contraindications: cannot protect the airway, vomiting or upper GI bleeding, facial trauma or surgery, untreated pneumothorax, haemodynamic instability, uncooperative patient, copious secretions. Delaying intubation in a patient failing NIV or high flow is associated with worse outcomes."},
 {h:"Around the intubation"},
 {ul:[
  "<b>Preoxygenate</b> for about 3 minutes (or 8 vital-capacity breaths) with a tight-fitting mask, NIV or high flow; keep apnoeic oxygenation by nasal cannula at 15 L/min or more during the attempt.",
  "<b>Resuscitate first</b>: fluids and a vasopressor ready (or running). Induction drugs plus positive pressure can drop the blood pressure sharply.",
  "<b>Plan the settings before the tube goes in</b>: a patient with severe metabolic acidosis needs a high minute ventilation from the first breath; a patient with asthma needs a low rate and time to exhale."
 ]}
]}
],

numbers:[
 {h:"Normal values", head:["Value", "Normal"], rows:[["pH", "7.35–7.45"], ["PaCO₂", "35–45 mmHg"], ["HCO₃⁻", "22–26 mmol/L"], ["PaO₂ (room air)", "80–100 mmHg"], ["A–a gradient (room air)", "≈ age/4 + 4 mmHg"], ["Anion gap", "8–12 (correct for albumin)"], ["Minute ventilation", "5–8 L/min"], ["Dead space", "≈ 2 mL/kg; V<sub>D</sub>/V<sub>T</sub> 0.2–0.35"]]},
 {h:"Compensation", head:["Disorder", "Rule"], rows:[["Metabolic acidosis", "PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2"], ["Metabolic alkalosis", "PaCO₂ ↑ 0.7 per HCO₃⁻ ↑ 1"], ["Acute resp. acidosis", "HCO₃⁻ ↑ 1 per PaCO₂ ↑ 10"], ["Chronic resp. acidosis", "HCO₃⁻ ↑ 3.5–4 per PaCO₂ ↑ 10"], ["Acute resp. alkalosis", "HCO₃⁻ ↓ 2 per PaCO₂ ↓ 10"], ["Chronic resp. alkalosis", "HCO₃⁻ ↓ 4–5 per PaCO₂ ↓ 10"]]},
 {h:"Oxygen devices (approximate FiO₂)", head:["Device", "Flow", "FiO₂"], rows:[["Nasal cannula", "1–6 L/min", "≈ 0.24–0.44 (+≈ 0.04 per L)"], ["Simple face mask", "5–10 L/min", "≈ 0.35–0.55"], ["Venturi mask", "Per valve", "0.24–0.60, fixed"], ["Non-rebreather", "10–15 L/min", "≈ 0.60–0.90"], ["High-flow nasal cannula", "30–60 L/min", "0.21–1.0, plus ≈ 2–5 cmH₂O of PEEP effect"]], note:"Fixed-performance devices (Venturi, high flow) deliver a known FiO₂; low-flow devices vary with the patient's own breathing."},
 {h:"Key formulas", head:["Formula", "Use"], rows:[["V̇A = (V<sub>T</sub> − V<sub>D</sub>) × RR", "Alveolar ventilation"], ["PaCO₂ = 0.863 × V̇CO₂ / V̇A", "Why PaCO₂ halves when V̇A doubles"], ["PAO₂ = FiO₂ × (760 − 47) − PaCO₂/0.8", "Alveolar gas equation (sea level)"], ["P/F = PaO₂ / FiO₂", "Oxygenation; normal > 400"], ["CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂", "Oxygen content"]]}
],

cards:[
 {id:"V0-c01", topic:"Basics", front:"The two jobs of a ventilator, and the dial for each", back:"Oxygenation: FiO₂ and mean airway pressure (PEEP, T<sub>I</sub>). Ventilation (CO₂): minute ventilation = rate × V<sub>T</sub>."},
 {id:"V0-c02", topic:"Basics", front:"Why does a patient often become hypotensive after intubation?", back:"Positive pressure raises intrathoracic pressure and cuts venous return; induction drugs vasodilate and blunt sympathetic tone; plus hypovolaemia, auto-PEEP or tension pneumothorax."},
 {id:"V0-c03", topic:"Physiology", front:"Alveolar ventilation formula", back:"V̇A = (V<sub>T</sub> − V<sub>D</sub>) × RR. Dead space ≈ 2 mL/kg (≈ 150 mL)."},
 {id:"V0-c04", topic:"Physiology", front:"Normal minute ventilation", back:"5–8 L/min (about 100 mL/kg/min)."},
 {id:"V0-c05", topic:"Physiology", front:"Which cause of hypoxaemia responds poorly to oxygen?", back:"Shunt (ARDS, collapse, oedema): blood passes unventilated alveoli. Needs PEEP/recruitment, not just FiO₂."},
 {id:"V0-c06", topic:"Physiology", front:"Two causes of hypoxaemia with a NORMAL A–a gradient", back:"Hypoventilation and low inspired O₂ (altitude)."},
 {id:"V0-c07", topic:"ABG", front:"Winter's formula", back:"Expected PaCO₂ in metabolic acidosis = 1.5 × HCO₃⁻ + 8 ± 2."},
 {id:"V0-c08", topic:"ABG", front:"Acute vs chronic respiratory acidosis: HCO₃⁻ rise per 10 mmHg PaCO₂", back:"Acute +1; chronic +3.5 to 4."},
 {id:"V0-c09", topic:"ABG", front:"SpO₂ 90% ≈ PaO₂ ?", back:"≈ 60 mmHg: the shoulder of the curve."},
 {id:"V0-c10", topic:"ABG", front:"Alveolar gas equation (sea level)", back:"PAO₂ = FiO₂ × 713 − PaCO₂/0.8. Room air, PaCO₂ 40: ≈ 100."},
 {id:"V0-c11", topic:"Indications", front:"Four broad indications for intubation", back:"Failure to oxygenate; failure to ventilate; failure to protect the airway; anticipated course (shock, deterioration, procedures, transport)."},
 {id:"V0-c12", topic:"Indications", front:"Where does NIV have the strongest evidence?", back:"COPD exacerbation with hypercapnic acidosis (pH < 7.35, PaCO₂ > 45) and cardiogenic pulmonary oedema."},
 {id:"V0-c13", topic:"Indications", front:"Contraindications to NIV", back:"Can't protect the airway, vomiting/GI bleed, facial trauma, untreated pneumothorax, haemodynamic instability, uncooperative, heavy secretions."},
 {id:"V0-c14", topic:"VILI", front:"Four mechanisms of ventilator-induced lung injury", back:"Volutrauma (overstretch), barotrauma (pressure, air leak), atelectrauma (cyclic opening and closing), biotrauma (inflammation)."}
],

questions:[
 {id:"V0-q01", topic:"Basics", difficulty:"easy", stem:"Which ventilator change most directly lowers the PaCO₂?", choices:["Increasing the respiratory rate", "Increasing FiO₂", "Increasing PEEP", "Lengthening the inspiratory time"], answer:"A", explanation:"CO₂ removal depends on minute (alveolar) ventilation: rate × V<sub>T</sub>. FiO₂, PEEP and T<sub>I</sub> are oxygenation levers.", reference:"Tier 0 · Two dials"},
 {id:"V0-q02", topic:"Basics", difficulty:"easy", stem:"Which pair of settings mainly controls oxygenation?", choices:["FiO₂ and PEEP", "Rate and tidal volume", "Trigger sensitivity and rise time", "Flow pattern and alarm limits"], answer:"A", explanation:"Oxygenation depends on FiO₂ and mean airway pressure, of which PEEP is the main component.", reference:"Tier 0"},
 {id:"V0-q03", topic:"Physiology", difficulty:"average", stem:"A patient breathes 30/min with V<sub>T</sub> 200 mL; dead space is 150 mL. What is the alveolar ventilation?", choices:["1.5 L/min", "6 L/min", "4.5 L/min", "10.5 L/min"], answer:"A", explanation:"(200 − 150) × 30 = 1,500 mL/min. Minute ventilation (6 L) looks normal, but most of each breath is dead space.", reference:"Tier 0 · Physiology"},
 {id:"V0-q04", topic:"Physiology", difficulty:"average", stem:"Hypoxaemia that barely improves when FiO₂ goes from 0.6 to 1.0 suggests mainly:", choices:["Shunt", "Hypoventilation", "Low inspired O₂", "Mild V/Q mismatch"], answer:"A", explanation:"Shunted blood never meets alveolar gas, so extra O₂ helps little. Recruit the lung (PEEP, proning).", reference:"Tier 0"},
 {id:"V0-q05", topic:"Physiology", difficulty:"easy", stem:"Hypoxaemia with a normal A–a gradient in a patient after opioids is due to:", choices:["Hypoventilation", "Shunt", "Diffusion limitation", "V/Q mismatch"], answer:"A", explanation:"Hypoventilation raises PaCO₂, which lowers PAO₂; the lungs themselves exchange normally, so the gradient is normal.", reference:"Tier 0"},
 {id:"V0-q06", topic:"ABG", difficulty:"average", stem:"pH 7.22, PaCO₂ 60, HCO₃⁻ 25. Best description:", choices:["Acute respiratory acidosis", "Chronic respiratory acidosis", "Metabolic acidosis with respiratory compensation", "Mixed metabolic and respiratory alkalosis"], answer:"A", explanation:"PaCO₂ up 20 → acute rule predicts HCO₃⁻ +2 (≈ 26) and pH down ≈ 0.16 (≈ 7.24). Fits acute. Chronic would show HCO₃⁻ ≈ 31–32.", reference:"Tier 0 · ABG"},
 {id:"V0-q07", topic:"ABG", difficulty:"average", stem:"DKA: HCO₃⁻ 8. Using Winter's formula, the expected PaCO₂ is:", choices:["18–22", "28–32", "38–42", "10–14"], answer:"A", explanation:"1.5 × 8 + 8 = 20 ± 2. If this patient is intubated, the ventilator must reproduce that hyperventilation.", reference:"Tier 0"},
 {id:"V0-q08", topic:"ABG", difficulty:"difficult", stem:"COPD patient: pH 7.34, PaCO₂ 70, HCO₃⁻ 36. Most likely:", choices:["Chronic respiratory acidosis (compensated)", "Acute respiratory acidosis", "Acute-on-chronic with superimposed metabolic acidosis", "Primary metabolic alkalosis"], answer:"A", explanation:"PaCO₂ up 30: chronic rule predicts HCO₃⁻ +10.5–12 (≈ 35–36), pH ≈ 7.31. Matches chronic compensation. Ventilate this patient to their baseline PaCO₂, not to 40.", reference:"Tier 0"},
 {id:"V0-q09", topic:"ABG", difficulty:"easy", stem:"An SpO₂ of 90% corresponds roughly to a PaO₂ of:", choices:["60 mmHg", "40 mmHg", "80 mmHg", "100 mmHg"], answer:"A", explanation:"90% / 60 mmHg is the shoulder of the oxyhaemoglobin curve; below it saturation drops steeply.", reference:"Tier 0"},
 {id:"V0-q10", topic:"ABG", difficulty:"average", stem:"At sea level on FiO₂ 0.21 with PaCO₂ 40, the alveolar PO₂ is about:", choices:["100 mmHg", "150 mmHg", "713 mmHg", "60 mmHg"], answer:"A", explanation:"0.21 × 713 − 40/0.8 = 150 − 50 = 100 mmHg.", reference:"Tier 0"},
 {id:"V0-q11", topic:"Indications", difficulty:"easy", stem:"Which is NOT a contraindication to NIV?", choices:["Hypercapnic COPD exacerbation in an alert patient", "Active vomiting", "Unable to protect the airway", "Recent facial trauma"], answer:"A", explanation:"Hypercapnic COPD with an alert patient is the best indication for NIV.", reference:"Tier 0 · Indications"},
 {id:"V0-q12", topic:"Indications", difficulty:"average", stem:"First-line support for cardiogenic pulmonary oedema with hypoxaemia, alert patient:", choices:["CPAP or NIV", "Immediate intubation", "Nasal cannula 2 L/min", "Heliox"], answer:"A", explanation:"CPAP/NIV reduces preload and afterload and improves oxygenation quickly, reducing intubation.", reference:"Tier 0"},
 {id:"V0-q13", topic:"Indications", difficulty:"average", stem:"Which finding most suggests impending respiratory arrest in a tiring asthmatic?", choices:["Falling respiratory rate with drowsiness and a rising PaCO₂", "Respiratory rate 28 with wheeze", "SpO₂ 95% on 2 L", "Peak flow 60% predicted"], answer:"A", explanation:"A ‘normal’ or rising PaCO₂ and a slowing rate in severe asthma mean exhaustion.", reference:"Tier 0"},
 {id:"V0-q14", topic:"Basics", difficulty:"average", stem:"Ventilator-induced lung injury caused by repeated opening and collapse of alveoli is called:", choices:["Atelectrauma", "Volutrauma", "Barotrauma", "Biotrauma"], answer:"A", explanation:"Atelectrauma is prevented by adequate PEEP.", reference:"Tier 0"},
 {id:"V0-q15", topic:"Basics", difficulty:"easy", stem:"During a passive positive-pressure breath, airway pressure in inspiration:", choices:["Rises above baseline", "Falls below baseline", "Stays exactly at zero", "Is always negative"], answer:"A", explanation:"The ventilator pushes gas in, so airway pressure rises; spontaneous breathing lowers it.", reference:"Tier 0"},
 {id:"V0-q16", topic:"Physiology", difficulty:"average", stem:"If alveolar ventilation halves (CO₂ production unchanged), a PaCO₂ of 40 becomes about:", choices:["80", "60", "50", "20"], answer:"A", explanation:"PaCO₂ is inversely proportional to V̇A.", reference:"Tier 0"},
 {id:"V0-q17", topic:"Physiology", difficulty:"easy", stem:"Normal minute ventilation in an adult is about:", choices:["5–8 L/min", "1–2 L/min", "15–20 L/min", "30 L/min"], answer:"A", explanation:"Roughly 100 mL/kg/min.", reference:"Tier 0"},
 {id:"V0-q18", topic:"ABG", difficulty:"difficult", stem:"Intubated septic patient: pH 7.12, PaCO₂ 40, HCO₃⁻ 12. What does this show?", choices:["Metabolic acidosis with an inappropriately high PaCO₂ (relative respiratory acidosis): increase minute ventilation", "Fully compensated metabolic acidosis", "Primary respiratory alkalosis", "Normal acid–base on a ventilator"], answer:"A", explanation:"Expected PaCO₂ = 1.5 × 12 + 8 = 26 ± 2. A PaCO₂ of 40 is too high for this HCO₃⁻: the ventilator is under-ventilating.", reference:"Tier 0 · ABG"},
 {id:"V0-q19", topic:"Indications", difficulty:"average", stem:"Best first-line support for hypoxaemic pneumonia, alert, SpO₂ 89% on a non-rebreather:", choices:["High-flow nasal cannula with close reassessment", "Nasal cannula 4 L/min", "No change", "Heliox"], answer:"A", explanation:"HFNC is first-line for de novo hypoxaemic failure; set a time limit and watch ROX and work of breathing.", reference:"Tier 0"},
 {id:"V0-q20", topic:"Physiology", difficulty:"average", stem:"FRC falls in all of these EXCEPT:", choices:["Emphysema", "Supine position", "Obesity", "General anaesthesia"], answer:"A", explanation:"Emphysema increases FRC (hyperinflation); supine, obesity and anaesthesia reduce it, promoting atelectasis.", reference:"Tier 0"},
 {id:"V0-q21", topic:"ABG", difficulty:"average", stem:"Oxygen content is determined mainly by:", choices:["Haemoglobin and saturation", "Dissolved oxygen (PaO₂)", "PaCO₂", "FiO₂ alone"], answer:"A", explanation:"CaO₂ = 1.34 × Hb × SaO₂ + 0.003 × PaO₂; the dissolved part is tiny.", reference:"Tier 0"}
]
});
