/* Mechanical Ventilation Path — Tier 4: Pressures and mechanics. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V4", title:"Pressures and mechanics", mins:60,

objectives:[
 "Write the equation of motion and say which term each airway pressure reflects",
 "Measure the plateau with an inspiratory hold and auto-PEEP with an expiratory hold, and know when the readings are invalid",
 "Calculate static compliance, dynamic compliance and airway resistance at the bedside",
 "Tell a resistance problem from a compliance problem using the peak–plateau gap",
 "Explain driving pressure and why ≤ 15 cmH₂O matters",
 "Recognize, measure and treat auto-PEEP using the time constant",
 "Explain mean airway pressure and its link to oxygenation"
],

lessons:[
{h:"The equation of motion", short:"Equation of motion", blocks:[
 {p:"Every pressure on the screen comes from one equation. The pressure the ventilator applies (plus whatever the patient's muscles add) must overcome three things:"},
 {tbl:{head:["Term", "Formula", "Depends on", "Shows up as"], rows:[
  ["Baseline", "PEEP<sub>total</sub> (set PEEP + auto-PEEP)", "Settings, air trapping", "The pressure at the start of the breath"],
  ["Elastic", "V<sub>T</sub> ÷ compliance", "Volume delivered, stiffness of lungs + chest wall", "The plateau (above PEEP)"],
  ["Resistive", "Resistance × flow", "Tube, airways, flow rate", "The gap between peak and plateau"]
 ]}},
 {key:"P<sub>aw</sub> + P<sub>mus</sub> = PEEP<sub>total</sub> + V/C + R × flow. At the end of an inspiratory hold, flow = 0, so the resistive term vanishes and what's left (the plateau) is PEEP<sub>total</sub> + V<sub>T</sub>/C: the pressure inside the alveoli."},
 {p:"All the graphs in this guide are drawn from exactly this equation (Simulator tab). Change R, and the peak moves but not the plateau. Change C, and both move."}
]},
{h:"Peak and plateau: the inspiratory hold", short:"Peak and plateau", blocks:[
 {svg:"holds"},
 {ul:[
  "<b>Peak inspiratory pressure (PIP, Ppeak)</b>: the highest pressure in the breath. Includes resistance. Matters mainly for alarms and for the tube; it is not what stretches the alveoli.",
  "<b>Plateau pressure (Pplat)</b>: measured with a 0.5–1 s inspiratory hold. The alveolar pressure at end-inspiration: the main safety number. Keep <b>≤ 30 cmH₂O</b>.",
  "<b>Peak − plateau</b> = resistance × flow. At 60 L/min (1 L/s) in an intubated adult this is normally ≈ 5–10 cmH₂O."
 ]},
 {trap:"A plateau is only valid in a <b>passive</b> patient (no effort during the hold) and should be read in VC with constant flow. A patient pushing during the hold makes it falsely high; a patient pulling, falsely low; a leak makes it drift down. In PC, if flow reaches zero before the end of T<sub>I</sub>, the peak equals the plateau."}
]},
{h:"Compliance and resistance", short:"C and R", blocks:[
 {tbl:{head:["Measure", "Formula", "Normal (ventilated adult)", "Abnormal"], rows:[
  ["Static compliance (Cstat, Crs)", "V<sub>T</sub> ÷ (Pplat − PEEP<sub>total</sub>)", "50–100 mL/cmH₂O", "< 40 low; ARDS often 20–40; severe < 20"],
  ["Dynamic compliance (Cdyn)", "V<sub>T</sub> ÷ (Ppeak − PEEP<sub>total</sub>)", "≈ 10–20% below Cstat", "Falls with resistance OR stiffness"],
  ["Airway resistance (Raw)", "(Ppeak − Pplat) ÷ flow (L/s)", "5–10 cmH₂O/L/s (with an ETT)", "> 15–20 high"]
 ]}},
 {p:"<b>Worked example</b>: VC, V<sub>T</sub> 500 mL, flow 60 L/min (1 L/s), PEEP 5, Ppeak 35, Pplat 25. Cstat = 500 ÷ (25 − 5) = 25 mL/cmH₂O (stiff). Raw = (35 − 25) ÷ 1 = 10 cmH₂O/L/s (normal). A compliance problem."},
 {svg:"res_vs_comp"},
 {tbl:{head:["Peak ↑, plateau normal (gap ↑): RESISTANCE", "Peak ↑ AND plateau ↑ (gap normal): COMPLIANCE"], rows:[
  ["Kinked or bitten tube (bite block)", "Mainstem intubation"],
  ["Secretions, mucus plug in the tube or large airway", "Pneumothorax (tension)"],
  ["Bronchospasm", "Pulmonary oedema, ARDS, pneumonia progression"],
  ["Small ETT; wet or clogged HME/filter", "Atelectasis, lobar collapse"],
  ["High inspiratory flow", "Abdominal distension, compartment syndrome, obesity, chest wall burns/eschar"],
  ["Water in the circuit", "Auto-PEEP (raises plateau via total PEEP); patient fighting (active expiration)"]
 ]}},
 {pearl:"Static compliance also includes the chest wall. A low Crs from a tense abdomen or morbid obesity is not the same as stiff lungs, and those patients often tolerate (and need) higher PEEP and plateau. Oesophageal pressure separates the two (Tier 10)."}
]},
{h:"Driving pressure", short:"Driving pressure", blocks:[
 {p:"<b>Driving pressure (ΔP) = Pplat − PEEP<sub>total</sub> = V<sub>T</sub> ÷ Crs.</b> It is the tidal volume scaled to how much lung is actually available to receive it (the ‘baby lung’ in ARDS). In a large re-analysis of ARDS trials (Amato, NEJM 2015), ΔP was the ventilation variable most strongly associated with survival; risk rose above ≈ 15 cmH₂O."},
 {ul:["Target <b>ΔP ≤ 15</b> (lower is better; ≤ 13–14 in some protocols).", "To lower ΔP: lower V<sub>T</sub>; or, if a PEEP increase recruits lung (Crs improves), ΔP falls at the same V<sub>T</sub>.", "If raising PEEP <b>raises</b> ΔP, the extra PEEP is overdistending: go back down."]},
 {key:"Pplat tells you the end-inspiratory stretch; ΔP tells you the cyclic stretch. You want both low: Pplat ≤ 30, ΔP ≤ 15."}
]},
{h:"Auto-PEEP (intrinsic PEEP)", short:"Auto-PEEP", blocks:[
 {svg:"autopeep"},
 {p:"If the next breath arrives before the lung has finished emptying, gas is trapped and alveolar pressure at end-expiration stays above the set PEEP. That extra pressure is <b>auto-PEEP</b> (intrinsic PEEP, PEEPi)."},
 {h:"Time constant"},
 {p:"Passive exhalation empties exponentially with a time constant <b>τ = R × C</b> (cmH₂O/L/s × L/cmH₂O = seconds). In 1τ 63% has emptied, 3τ 95%, 5τ 99%. Normal: R 10 × C 0.05 L/cmH₂O = 0.5 s, so 1.5–2.5 s is plenty. COPD: R 25 × C 0.08 = 2 s, needing 6+ s. That's why asthma/COPD need low rates."},
 {tbl:{head:["", "Details"], rows:[
  ["Causes", "High V̇E (rate, V<sub>T</sub>), short T<sub>E</sub> (long T<sub>I</sub>, low flow, pause, inverse ratio), high expiratory resistance (bronchospasm, COPD, small or kinked tube, secretions), high compliance (emphysema)"],
  ["Detect", "Expiratory flow doesn't reach zero before the next breath; expiratory hold shows total PEEP > set PEEP; ineffective triggering; rising plateau; hypotension when RR is raised"],
  ["Harm", "Hypotension (↓ venous return), barotrauma/pneumothorax, missed triggers and extra work of breathing, misleading pressures (PEEP<sub>total</sub> must be used in compliance and ΔP)"],
  ["Treat", "↓ rate (most effective), ↓ V<sub>T</sub>, ↑ inspiratory flow (shorter T<sub>I</sub>), remove the pause, bronchodilators/steroids, suction, larger tube, sedation for tachypnoea. Crisis (hypotension, PEA): <b>disconnect the tube for 20–30 s</b> and let the gas out."],
  ["External PEEP", "In a <b>spontaneously triggering</b> COPD patient, set PEEP to ≈ 75–85% of the measured auto-PEEP: it lowers the effort needed to trigger without adding air trapping."]
 ]}},
 {trap:"The expiratory hold only measures auto-PEEP in a passive patient. A patient actively breathing or exhaling with abdominal muscles gives false readings. Also, auto-PEEP from very obstructed, non-communicating units can be underestimated by the hold."}
]},
{h:"Mean airway pressure", short:"Mean airway pressure", blocks:[
 {p:"The average pressure over the whole breath cycle. It drives oxygenation (with FiO₂) and also the haemodynamic effects of ventilation."},
 {tbl:{head:["Waveform", "Approximation"], rows:[["Pressure control (square)", "Pmean ≈ (P<sub>peak</sub> − PEEP) × (T<sub>I</sub>/T<sub>total</sub>) + PEEP"], ["Volume control (square flow, ramp pressure)", "Pmean ≈ ½ × (P<sub>peak</sub> − PEEP) × (T<sub>I</sub>/T<sub>total</sub>) + PEEP"]]}},
 {ul:["Normal ≈ 5–10 cmH₂O; ARDS commonly 15–25.", "Raised by PEEP (the biggest lever), longer T<sub>I</sub>, inverse ratio, APRV, higher inspiratory pressure.", "Oxygenation index (OI) = FiO₂ × Pmean × 100 ÷ PaO₂ uses it to show how much pressure it takes to oxygenate (Tier 6)."]}
]}
],

numbers:[
 {h:"Pressures", head:["Value", "Normal / target"], rows:[["Ppeak", "Usually < 35–40 (alarm, tube, resistance)"], ["Pplat", "≤ 30 cmH₂O"], ["Driving pressure", "≤ 15 cmH₂O"], ["Peak − plateau at 60 L/min", "≈ 5–10 cmH₂O"], ["Auto-PEEP", "0 (≥ 2–5 clinically important)"], ["Mean airway pressure", "5–10 normal; 15–25 ARDS"], ["Hold length", "Inspiratory 0.5–1 s; expiratory 1–3 s"]]},
 {h:"Mechanics", head:["Value", "Formula", "Normal"], rows:[["Cstat", "V<sub>T</sub> / (Pplat − PEEP<sub>tot</sub>)", "50–100 mL/cmH₂O"], ["Cdyn", "V<sub>T</sub> / (Ppeak − PEEP<sub>tot</sub>)", "Slightly below Cstat"], ["Raw", "(Ppeak − Pplat) / flow (L/s)", "5–10 (intubated)"], ["τ", "R × C", "≈ 0.5 s normal; 1.5–2+ s COPD"], ["Lung emptying", "3τ = 95%; 5τ = 99%", ""]]},
 {h:"Auto-PEEP fixes, in order of power", head:["Change", "Why"], rows:[["↓ Rate", "Lengthens T<sub>E</sub> the most"], ["↓ V<sub>T</sub>", "Less to exhale"], ["↑ Inspiratory flow / no pause", "Shorter T<sub>I</sub> → longer T<sub>E</sub>"], ["Bronchodilators, suction", "↓ Resistance → shorter τ"], ["Disconnect 20–30 s", "Crisis only"]]}
],

cards:[
 {id:"V4-c01", topic:"Equation", front:"Equation of motion", back:"P<sub>aw</sub> + P<sub>mus</sub> = PEEP<sub>tot</sub> + V/C + R × flow."},
 {id:"V4-c02", topic:"Pressures", front:"What does the plateau pressure represent?", back:"End-inspiratory alveolar pressure (with zero flow): PEEP<sub>tot</sub> + V<sub>T</sub>/C. Keep ≤ 30."},
 {id:"V4-c03", topic:"Pressures", front:"Peak − plateau represents…", back:"Resistance × flow (airways + tube)."},
 {id:"V4-c04", topic:"Mechanics", front:"Static compliance formula", back:"V<sub>T</sub> ÷ (Pplat − PEEP<sub>total</sub>). Normal 50–100 mL/cmH₂O ventilated."},
 {id:"V4-c05", topic:"Mechanics", front:"Resistance formula", back:"(Ppeak − Pplat) ÷ flow in L/s. Normal intubated 5–10 cmH₂O/L/s."},
 {id:"V4-c06", topic:"Troubleshoot", front:"Peak up, plateau unchanged: causes", back:"Resistance: kink, biting, secretions, mucus plug, bronchospasm, small tube, wet HME, high flow."},
 {id:"V4-c07", topic:"Troubleshoot", front:"Peak and plateau both up: causes", back:"Compliance: mainstem, pneumothorax, oedema/ARDS, atelectasis, abdominal distension, auto-PEEP."},
 {id:"V4-c08", topic:"Driving pressure", front:"Driving pressure: formula and target", back:"Pplat − PEEP<sub>tot</sub> (= V<sub>T</sub>/Crs); ≤ 15 cmH₂O."},
 {id:"V4-c09", topic:"Auto-PEEP", front:"How to see auto-PEEP on the waveform", back:"Expiratory flow doesn't return to zero before the next breath."},
 {id:"V4-c10", topic:"Auto-PEEP", front:"How to measure auto-PEEP", back:"End-expiratory hold in a passive patient: total PEEP − set PEEP."},
 {id:"V4-c11", topic:"Auto-PEEP", front:"Time constant and how long to empty", back:"τ = R × C; 3τ = 95% emptied, 5τ ≈ 99%."},
 {id:"V4-c12", topic:"Auto-PEEP", front:"Hypotension from severe auto-PEEP: immediate fix", back:"Disconnect the ventilator for 20–30 s (let the trapped gas out), then lower rate/V<sub>T</sub>."},
 {id:"V4-c13", topic:"Auto-PEEP", front:"External PEEP in a triggering COPD patient", back:"≈ 75–85% of measured auto-PEEP: eases triggering without more trapping."},
 {id:"V4-c14", topic:"Pmean", front:"Mean airway pressure in PC (formula)", back:"(Ppeak − PEEP) × T<sub>I</sub>/T<sub>tot</sub> + PEEP."}
],

questions:[
 {id:"V4-q01", topic:"Mechanics", difficulty:"average", stem:"VC: V<sub>T</sub> 450 mL, PEEP 10, Pplat 28, Ppeak 34, flow 60 L/min. Static compliance is:", choices:["25 mL/cmH₂O", "18.75 mL/cmH₂O", "45 mL/cmH₂O", "13 mL/cmH₂O"], answer:"A", explanation:"450 ÷ (28 − 10) = 25.", reference:"Tier 4 · C and R"},
 {id:"V4-q02", topic:"Mechanics", difficulty:"average", stem:"Same patient: airway resistance is:", choices:["6 cmH₂O/L/s", "34 cmH₂O/L/s", "0.1 cmH₂O/L/s", "60 cmH₂O/L/s"], answer:"A", explanation:"(34 − 28) ÷ 1 L/s = 6.", reference:"Tier 4"},
 {id:"V4-q03", topic:"Mechanics", difficulty:"average", stem:"Same patient: driving pressure is:", choices:["18 cmH₂O", "24 cmH₂O", "28 cmH₂O", "6 cmH₂O"], answer:"A", explanation:"28 − 10 = 18 (above 15: reduce V<sub>T</sub> or see if PEEP recruits).", reference:"Tier 4 · Driving pressure"},
 {id:"V4-q04", topic:"Troubleshoot", difficulty:"easy", stem:"High-pressure alarm: Ppeak 48 (was 28), Pplat 20 (was 19). Most likely:", choices:["Secretions, biting or a kinked tube", "Pneumothorax", "Pulmonary oedema", "Right mainstem intubation"], answer:"A", explanation:"Large peak–plateau gap = resistance problem.", reference:"Tier 4"},
 {id:"V4-q05", topic:"Troubleshoot", difficulty:"easy", stem:"Ppeak 42 (was 30), Pplat 36 (was 24). Which is NOT a likely cause?", choices:["Mucus plug in the ETT", "Tension pneumothorax", "Right mainstem intubation", "Abdominal compartment syndrome"], answer:"A", explanation:"Both rose: compliance. A plug in the tube raises the peak, not the plateau.", reference:"Tier 4"},
 {id:"V4-q06", topic:"Pressures", difficulty:"average", stem:"During an inspiratory hold the patient makes a vigorous inspiratory effort. The measured plateau will be:", choices:["Falsely low", "Falsely high", "Accurate", "Equal to PEEP"], answer:"A", explanation:"The effort lowers airway pressure. Pushing out (active expiration) makes it falsely high.", reference:"Tier 4 · Peak and plateau"},
 {id:"V4-q07", topic:"Auto-PEEP", difficulty:"average", stem:"COPD patient: R 25 cmH₂O/L/s, C 80 mL/cmH₂O. Time constant and time for 95% emptying:", choices:["2 s; 6 s", "0.5 s; 1.5 s", "20 s; 60 s", "0.2 s; 0.6 s"], answer:"A", explanation:"τ = 25 × 0.08 = 2 s; 3τ = 6 s.", reference:"Tier 4 · Auto-PEEP"},
 {id:"V4-q08", topic:"Auto-PEEP", difficulty:"average", stem:"Most effective single change to reduce auto-PEEP in VC:", choices:["Lower the respiratory rate", "Increase PEEP", "Add an inspiratory pause", "Lower the inspiratory flow"], answer:"A", explanation:"Lowering the rate lengthens expiration the most.", reference:"Tier 4"},
 {id:"V4-q09", topic:"Auto-PEEP", difficulty:"difficult", stem:"Asthmatic, just intubated, bagged at 30/min: BP 60/30, PEA on the monitor, very high peak pressures. Most immediate action:", choices:["Disconnect from the bag/ventilator and let the chest deflate for 20–30 s (with chest compression if needed)", "Increase the bagging rate", "Increase PEEP", "Give a fluid bolus first and keep bagging"], answer:"A", explanation:"Dynamic hyperinflation causing obstructive shock. Then consider bilateral pneumothorax if no response.", reference:"Tier 4"},
 {id:"V4-q10", topic:"Auto-PEEP", difficulty:"average", stem:"A spontaneously breathing COPD patient on PS has auto-PEEP of 10 and many missed efforts. Reasonable external PEEP:", choices:["About 8", "15", "0", "20"], answer:"A", explanation:"≈ 75–85% of auto-PEEP narrows the gap the patient must overcome to trigger.", reference:"Tier 4"},
 {id:"V4-q11", topic:"Auto-PEEP", difficulty:"average", stem:"Which waveform finding indicates auto-PEEP?", choices:["Expiratory flow does not return to zero before the next breath", "Square inspiratory flow", "Flat plateau on pressure", "Volume returns to zero"], answer:"A", explanation:"The breath starts while gas is still leaving.", reference:"Tier 4"},
 {id:"V4-q12", topic:"Driving pressure", difficulty:"average", stem:"ARDS on V<sub>T</sub> 400: PEEP raised 10 → 14, Pplat 28 → 30. Driving pressure:", choices:["Fell from 18 to 16: the PEEP recruited lung", "Rose", "Unchanged", "Cannot tell"], answer:"A", explanation:"ΔP 28 − 10 = 18 → 30 − 14 = 16; Crs improved from 22 to 25.", reference:"Tier 4 · Driving pressure"},
 {id:"V4-q13", topic:"Driving pressure", difficulty:"difficult", stem:"ARDS on V<sub>T</sub> 400: PEEP raised 10 → 14, Pplat 26 → 34. Interpretation:", choices:["ΔP rose 16 → 20: overdistension, go back to the lower PEEP", "Recruitment", "No effect", "Auto-PEEP resolved"], answer:"A", explanation:"Same V<sub>T</sub> with a larger ΔP means compliance fell.", reference:"Tier 4"},
 {id:"V4-q14", topic:"Pressures", difficulty:"easy", stem:"Upper limit for plateau pressure in lung-protective ventilation:", choices:["30 cmH₂O", "40 cmH₂O", "20 cmH₂O", "50 cmH₂O"], answer:"A", explanation:"ARDSNet: Pplat ≤ 30.", reference:"Tier 4"},
 {id:"V4-q15", topic:"Mechanics", difficulty:"average", stem:"Static compliance calculated without including auto-PEEP will be:", choices:["Falsely low", "Falsely high", "Correct", "Zero"], answer:"A", explanation:"The denominator (Pplat − set PEEP) is too big; use total PEEP.", reference:"Tier 4"},
 {id:"V4-q16", topic:"Pmean", difficulty:"average", stem:"PC: peak 30, PEEP 10, T<sub>I</sub> 1 s, rate 20. Mean airway pressure is about:", choices:["16.7", "20", "30", "10"], answer:"A", explanation:"(30 − 10) × (1/3) + 10 ≈ 16.7.", reference:"Tier 4 · Mean airway pressure"},
 {id:"V4-q17", topic:"Pmean", difficulty:"easy", stem:"The biggest contributor to mean airway pressure is usually:", choices:["PEEP", "Rate", "Trigger", "FiO₂"], answer:"A", explanation:"PEEP is present throughout the cycle.", reference:"Tier 4"},
 {id:"V4-q18", topic:"Troubleshoot", difficulty:"average", stem:"Ppeak 38, Pplat 22, flow 60 L/min. The resistance is:", choices:["16 cmH₂O/L/s: high", "38: high", "6: normal", "22: normal"], answer:"A", explanation:"(38 − 22) ÷ 1 = 16; above the 5–10 of a normal intubated adult. Suction, bronchodilator, check the tube.", reference:"Tier 4"},
 {id:"V4-q19", topic:"Mechanics", difficulty:"difficult", stem:"Morbidly obese patient: Crs 25, Pplat 33, PEEP 12. Before reducing V<sub>T</sub> further, the most informative test is:", choices:["Oesophageal pressure to separate chest wall from lung stiffness", "Repeat CXR", "Increase FiO₂", "Measure resistance"], answer:"A", explanation:"A heavy chest wall raises Pplat without lung overstretch; transpulmonary pressure tells you (Tier 10).", reference:"Tier 4"},
 {id:"V4-q20", topic:"Pressures", difficulty:"average", stem:"In AC-PC, when does the peak pressure equal the plateau?", choices:["When inspiratory flow reaches zero before the end of T<sub>I</sub>", "Always", "Never", "Only with a leak"], answer:"A", explanation:"Zero flow = no resistive pressure: airway and alveolar pressures equalize.", reference:"Tier 4"},
 {id:"V4-q21", topic:"Auto-PEEP", difficulty:"average", stem:"Which does NOT promote auto-PEEP?", choices:["Higher inspiratory flow", "High respiratory rate", "Bronchospasm", "Long inspiratory pause"], answer:"A", explanation:"Higher flow shortens T<sub>I</sub>, leaving more time to exhale.", reference:"Tier 4"}
]
});
