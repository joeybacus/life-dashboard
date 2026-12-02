/* Mechanical Ventilation Path — Tier 2: The core settings. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V2", title:"The core settings", mins:60,

objectives:[
 "Calculate predicted body weight from height and sex, and set tidal volume at 6–8 mL/kg PBW",
 "Choose a starting rate from the patient's minute-ventilation needs",
 "Start and wean FiO₂ to the right SpO₂ target for the patient",
 "Choose a starting PEEP and know its benefits and dangers",
 "Work out T<sub>I</sub>, T<sub>E</sub> and I:E from flow, V<sub>T</sub> and rate, and change them on purpose",
 "Set the trigger, rise time and cycle-off sensibly",
 "Write a complete set of initial ventilator orders for common scenarios"
],

lessons:[
{h:"Tidal volume and predicted body weight", short:"V<sub>T</sub> and PBW", blocks:[
 {p:"Lung size follows <b>height and sex</b>, not weight: a 150 kg patient does not have bigger lungs than a 70 kg patient of the same height. So tidal volume is set per kilogram of <b>predicted (ideal) body weight</b>:"},
 {tbl:{head:["", "Formula (height in cm)"], rows:[["Men", "PBW = 50 + 0.91 × (height − 152.4)"], ["Women", "PBW = 45.5 + 0.91 × (height − 152.4)"]]}},
 {tbl:{head:["Height", "PBW man / woman (kg)", "6 mL/kg (M / W)", "8 mL/kg (M / W)"], rows:[
  ["150 cm", "47.8 / 43.3", "287 / 260", "382 / 346"],
  ["160 cm", "56.9 / 52.4", "341 / 314", "455 / 419"],
  ["170 cm", "66.0 / 61.5", "396 / 369", "528 / 492"],
  ["180 cm", "75.1 / 70.6", "451 / 424", "601 / 565"],
  ["190 cm", "84.2 / 79.7", "505 / 478", "674 / 638"]
 ]}},
 {ul:["<b>Everyone</b>: 6–8 mL/kg PBW. Lower V<sub>T</sub> is protective even in patients without ARDS (less VILI, fewer pulmonary complications).", "<b>ARDS</b>: 6 mL/kg (range 4–8) and plateau ≤ 30 cmH₂O (Tier 8).", "Never above 8 mL/kg PBW as a routine; never base it on actual weight."]},
 {trap:"Short women and obese patients are the ones most often given injurious tidal volumes, because the nurse's eye (or a weight-based order) overestimates their lungs. Measure the height; don't guess it from the body."}
]},
{h:"Rate and minute ventilation", short:"Rate", blocks:[
 {p:"Choose the rate from the minute ventilation the patient needs: about <b>100 mL/kg PBW/min</b> (≈ 6–8 L/min) for a normal metabolic rate and acid–base."},
 {tbl:{head:["Situation", "Starting rate", "Why"], rows:[
  ["Normal lungs, airway protection", "14–18", "Normal V̇E"],
  ["ARDS (small V<sub>T</sub>)", "18–30 (up to 35)", "Small breaths need more of them to clear CO₂"],
  ["Severe metabolic acidosis (DKA, salicylate, sepsis)", "24–35, aiming to match the pre-intubation V̇E", "Must keep the compensatory low PaCO₂"],
  ["Asthma / COPD", "8–12", "Long expiratory time to avoid air trapping"],
  ["Raised ICP", "To PaCO₂ 35–40 (35–45)", "Avoid both high CO₂ (vasodilatation) and routine hyperventilation"]
 ]}},
 {pearl:"Watch the rate the patient actually breathes, not just the set rate. In AC every patient-triggered breath is a full breath: a set rate of 14 with a total of 28 means a minute ventilation twice what you planned."}
]},
{h:"FiO₂ and oxygen targets", short:"FiO₂", blocks:[
 {ul:[
  "<b>Start at 1.0</b> right after intubation, then <b>wean within 30–60 minutes</b> to the lowest FiO₂ that keeps the target SpO₂.",
  "<b>Targets</b>: most ICU patients SpO₂ 92–96% (PaO₂ ≈ 60–100); ARDS 88–95% (PaO₂ 55–80); hypercapnic COPD 88–92%.",
  "Aim for FiO₂ ≤ 0.6: higher concentrations for long periods risk oxygen toxicity and absorption atelectasis. If you need more than 0.6, use PEEP (mean airway pressure) to recruit instead.",
  "Avoid hyperoxia (PaO₂ > ≈ 150) except in specific situations (CO poisoning, pneumothorax resolution, briefly before procedures)."
 ]},
 {key:"Wean FiO₂ first, PEEP second. FiO₂ toxicity is the bigger risk at high values, and a lung recruited by PEEP derecruits quickly if PEEP is cut too soon."}
]},
{h:"PEEP", short:"PEEP", blocks:[
 {p:"Positive end-expiratory pressure keeps the airway pressure above zero at the end of expiration. <b>5 cmH₂O</b> is a physiological starting point for almost everyone (it replaces the small natural PEEP the closed glottis provided)."},
 {tbl:{head:["Effect", "Good", "Bad"], rows:[
  ["Lungs", "Recruits collapsed alveoli, raises FRC, reduces shunt and atelectrauma, improves compliance", "Overdistends normal or already-open lung; raises dead space; can worsen a bronchopleural fistula"],
  ["Heart", "Reduces LV afterload and preload: helps cardiogenic pulmonary oedema", "Reduces venous return: hypotension in hypovolaemia; raises RV afterload at high levels"],
  ["Oxygenation", "Raises mean airway pressure", ""],
  ["Obstruction", "Small external PEEP helps a COPD patient trigger against auto-PEEP", "Adds to air trapping if set above the auto-PEEP"]
 ]}},
 {ul:["Normal lungs: 5.", "Obese: 8–10 or more (heavy chest wall and abdomen collapse the bases).", "Hypoxaemic / ARDS: use the PEEP/FiO₂ table (Tier 6) or individualize (Tier 10).", "Cardiogenic oedema: 8–10 helps.", "Unilateral lung disease, BPF, hypovolaemic shock: be cautious."]}
]},
{h:"Flow, inspiratory time and I:E", short:"T<sub>I</sub> and I:E", blocks:[
 {svg:"vc_basic"},
 {p:"Each breath cycle lasts 60 ÷ rate seconds. Inspiration takes part of it; the rest is for expiration. Do this arithmetic at the bedside:"},
 {tbl:{head:["Quantity", "Formula", "Example: V<sub>T</sub> 500 mL, rate 15, flow 60 L/min (square)"], rows:[
  ["Total cycle time", "60 ÷ rate", "4 s"],
  ["Inspiratory time", "V<sub>T</sub> ÷ flow (flow in L/s = L/min ÷ 60)", "0.5 L ÷ 1 L/s = 0.5 s"],
  ["Expiratory time", "Cycle − T<sub>I</sub>", "3.5 s"],
  ["I:E", "T<sub>I</sub> : T<sub>E</sub>", "1 : 7"]
 ]}},
 {ul:[
  "<b>Usual I:E is 1:2 to 1:4</b>; T<sub>I</sub> about 0.8–1.2 s in pressure control.",
  "<b>Flow 40–60 L/min</b> in most adults (60 is a common default); <b>60–100 L/min</b> in asthma/COPD (shorter T<sub>I</sub> = longer T<sub>E</sub>) and in air-hungry patients.",
  "Higher flow → shorter T<sub>I</sub> → longer T<sub>E</sub> but a higher peak pressure (more resistive pressure).",
  "A <b>decelerating</b> flow pattern lengthens T<sub>I</sub> for the same peak flow, lowers the peak pressure and raises mean airway pressure.",
  "An <b>inspiratory pause</b> (0.2–0.5 s) adds to T<sub>I</sub> and lets you read the plateau."
 ]},
 {trap:"Inverse ratio (I:E 1:1 or 2:1) shortens expiration: unless done deliberately (APRV, refractory hypoxaemia), it causes auto-PEEP and hypotension."}
]},
{h:"Trigger, rise time and cycle-off", short:"Trigger and cycle", blocks:[
 {tbl:{head:["Setting", "Typical", "Too sensitive / low", "Too insensitive / high"], rows:[
  ["Flow trigger", "1–3 L/min", "Auto-triggering (leak, cardiac oscillation, water)", "Missed efforts, extra work of breathing"],
  ["Pressure trigger", "−1 to −2 cmH₂O", "Auto-triggering", "Patient must suck harder to start a breath"],
  ["Rise time (PC/PS)", "≈ 0.1–0.2 s", "Fast rise: pressure overshoot, discomfort", "Slow rise: flow starvation in air-hungry patients"],
  ["Cycle-off / ETS (PS)", "25% of peak flow", "Low % (5–10): long breaths, delayed cycling in COPD", "High % (> 40–50): short breaths, premature cycling in stiff lungs"]
 ]}},
 {pearl:"For COPD on pressure support, raise the ETS to 40–50% so the breath ends earlier and the patient has time to exhale. For stiff, restrictive lungs, lower it to 10–15% so breaths last longer."}
]},
{h:"Initial settings: putting it together", short:"Initial orders", blocks:[
 {tbl:{head:["Scenario", "Mode", "V<sub>T</sub>", "Rate", "PEEP", "FiO₂ / target", "Other"], rows:[
  ["Normal lungs (overdose, surgery, airway protection)", "AC-VC", "6–8 mL/kg", "14–18", "5", "Wean to SpO₂ 92–96%", "Flow 60"],
  ["ARDS / hypoxaemic", "AC-VC", "6 mL/kg", "18–30", "Per PEEP/FiO₂ table (often 10–14)", "SpO₂ 88–95%", "Pplat ≤ 30, ΔP ≤ 15"],
  ["Asthma / COPD", "AC-VC", "6–8 mL/kg", "8–12", "5 (or ≤ 80% of auto-PEEP)", "SpO₂ 88–92% (COPD)", "Flow 60–100, I:E ≥ 1:4, permissive hypercapnia"],
  ["Severe metabolic acidosis", "AC-VC", "8 mL/kg", "24–35", "5", "SpO₂ 92–96%", "Match pre-intubation V̇E; ABG in 20–30 min"],
  ["Obesity", "AC-VC", "6–8 mL/kg <b>PBW</b>", "14–20", "8–12+", "SpO₂ 92–96%", "Head up; recruit after intubation"],
  ["Brain injury / raised ICP", "AC-VC", "6–8 mL/kg", "To PaCO₂ 35–40", "5–8", "SpO₂ ≥ 94%, avoid hypoxaemia", "Head up 30°, avoid hyper- and hypocapnia"]
 ]}},
 {key:"Then check: Pplat with an inspiratory hold, auto-PEEP with an expiratory hold, blood pressure, and a blood gas in 20–30 minutes. Initial settings are a guess; the measurements tell you what to do next."}
]}
],

numbers:[
 {h:"Starting settings", head:["Setting", "Usual start", "Range"], rows:[["V<sub>T</sub>", "6–8 mL/kg PBW", "4–8 (ARDS 6)"], ["Rate", "14–18", "8–35"], ["FiO₂", "1.0 then wean", "Lowest for target"], ["PEEP", "5", "5–24"], ["Flow (VC)", "60 L/min", "40–100"], ["T<sub>I</sub> (PC)", "0.8–1.2 s", ""], ["I:E", "1:2 to 1:4", ""], ["Flow trigger", "1–3 L/min", ""], ["Pressure trigger", "−1 to −2 cmH₂O", ""], ["Rise time", "0.1–0.2 s", ""], ["ETS (PS)", "25%", "COPD 40–50; restrictive 10–15"]]},
 {h:"Targets", head:["Value", "Target"], rows:[["SpO₂ (most)", "92–96%"], ["SpO₂ (ARDS)", "88–95% (PaO₂ 55–80)"], ["SpO₂ (hypercapnic COPD)", "88–92%"], ["FiO₂", "≤ 0.6 if possible"], ["Pplat", "≤ 30 cmH₂O"], ["Driving pressure", "≤ 15 cmH₂O"], ["pH (permissive hypercapnia)", "≥ 7.20 (7.15–7.20 tolerated in severe asthma)"]]},
 {h:"Formulas", head:["Formula", "Note"], rows:[["PBW (M) = 50 + 0.91 × (cm − 152.4)", ""], ["PBW (F) = 45.5 + 0.91 × (cm − 152.4)", ""], ["Cycle time = 60 ÷ rate", ""], ["T<sub>I</sub> = V<sub>T</sub> ÷ flow", "Square flow; L and L/s"], ["V̇E = V<sub>T</sub> × rate", "≈ 100 mL/kg/min"]]}
],

cards:[
 {id:"V2-c01", topic:"PBW", front:"PBW formula, men", back:"50 + 0.91 × (height cm − 152.4)."},
 {id:"V2-c02", topic:"PBW", front:"PBW formula, women", back:"45.5 + 0.91 × (height cm − 152.4)."},
 {id:"V2-c03", topic:"PBW", front:"Why use predicted, not actual, body weight?", back:"Lung size depends on height and sex, not weight."},
 {id:"V2-c04", topic:"V<sub>T</sub>", front:"Standard tidal volume", back:"6–8 mL/kg PBW; ARDS 6 (4–8) with Pplat ≤ 30."},
 {id:"V2-c05", topic:"FiO₂", front:"Default SpO₂ target and ARDS target", back:"92–96% most; ARDS 88–95%; hypercapnic COPD 88–92%."},
 {id:"V2-c06", topic:"PEEP", front:"Starting PEEP for normal lungs; for obesity", back:"5; obese 8–10+."},
 {id:"V2-c07", topic:"PEEP", front:"Main haemodynamic effect of PEEP", back:"Reduces venous return (preload): hypotension if hypovolaemic. Also reduces LV afterload (helps heart failure)."},
 {id:"V2-c08", topic:"Timing", front:"V<sub>T</sub> 600 mL at 60 L/min square flow: T<sub>I</sub>?", back:"0.6 L ÷ 1 L/s = 0.6 s."},
 {id:"V2-c09", topic:"Timing", front:"Rate 20, T<sub>I</sub> 1 s: I:E?", back:"Cycle 3 s, T<sub>E</sub> 2 s: I:E 1:2."},
 {id:"V2-c10", topic:"Timing", front:"Three ways to lengthen expiratory time in VC", back:"Lower the rate, raise the inspiratory flow (shorter T<sub>I</sub>), lower V<sub>T</sub>. (And remove any inspiratory pause.)"},
 {id:"V2-c11", topic:"Trigger", front:"Usual flow and pressure trigger", back:"Flow 1–3 L/min; pressure −1 to −2 cmH₂O."},
 {id:"V2-c12", topic:"Trigger", front:"ETS change for COPD on PS", back:"Raise it to 40–50% so the breath cycles off sooner and expiration is longer."},
 {id:"V2-c13", topic:"Scenario", front:"Initial rate for intubated DKA", back:"High (often 24–35) to match the pre-intubation minute ventilation and keep the compensatory low PaCO₂."},
 {id:"V2-c14", topic:"Scenario", front:"Initial settings for status asthmaticus", back:"V<sub>T</sub> 6–8, rate 8–12, flow 60–100 L/min, I:E ≥ 1:4, PEEP 5, accept high PaCO₂ (pH ≥ 7.15–7.20)."}
],

questions:[
 {id:"V2-q01", topic:"PBW", difficulty:"easy", stem:"A man 175 cm tall weighs 120 kg. His PBW is about:", choices:["70.6 kg", "120 kg", "62 kg", "95 kg"], answer:"A", explanation:"50 + 0.91 × (175 − 152.4) = 50 + 20.6 = 70.6 kg.", reference:"Tier 2 · PBW"},
 {id:"V2-q02", topic:"PBW", difficulty:"average", stem:"A woman 160 cm tall (PBW ≈ 52 kg) with ARDS. Appropriate initial V<sub>T</sub>:", choices:["≈ 315 mL", "≈ 520 mL", "≈ 600 mL", "≈ 200 mL"], answer:"A", explanation:"6 × 52.4 ≈ 314 mL.", reference:"Tier 2"},
 {id:"V2-q03", topic:"PBW", difficulty:"easy", stem:"Tidal volume should be calculated from:", choices:["Predicted body weight from height and sex", "Actual body weight", "Body surface area", "Lean body mass by bioimpedance"], answer:"A", explanation:"Lung size scales with height and sex.", reference:"Tier 2"},
 {id:"V2-q04", topic:"Timing", difficulty:"average", stem:"VC: V<sub>T</sub> 500 mL, flow 30 L/min (square), rate 20. What is I:E?", choices:["1:2", "1:4", "1:1", "2:1"], answer:"A", explanation:"Flow 0.5 L/s → T<sub>I</sub> 1 s. Cycle 3 s → T<sub>E</sub> 2 s. I:E 1:2.", reference:"Tier 2 · T<sub>I</sub> and I:E"},
 {id:"V2-q05", topic:"Timing", difficulty:"average", stem:"To lengthen expiratory time in VC without changing minute ventilation, the best single change is:", choices:["Increase the inspiratory flow", "Add an inspiratory pause", "Increase the rate", "Switch to a decelerating ramp at the same peak flow"], answer:"A", explanation:"Higher flow shortens T<sub>I</sub>; the other options lengthen inspiration or shorten the cycle.", reference:"Tier 2"},
 {id:"V2-q06", topic:"Timing", difficulty:"difficult", stem:"Rate 30, V<sub>T</sub> 400 mL, flow 40 L/min square plus a 0.3 s pause. What is T<sub>E</sub>?", choices:["≈ 1.1 s", "≈ 1.7 s", "≈ 0.6 s", "≈ 2 s"], answer:"A", explanation:"Cycle 2 s. T<sub>I</sub> = 0.4 ÷ 0.667 = 0.6 s + 0.3 pause = 0.9 s. T<sub>E</sub> = 1.1 s.", reference:"Tier 2"},
 {id:"V2-q07", topic:"FiO₂", difficulty:"easy", stem:"After intubation, SpO₂ 100% on FiO₂ 1.0. Next:", choices:["Wean FiO₂ toward the lowest that keeps SpO₂ 92–96%", "Keep FiO₂ 1.0 for 24 hours", "Increase PEEP to 15", "Leave FiO₂ but lower the rate"], answer:"A", explanation:"Avoid hyperoxia and oxygen toxicity; wean promptly.", reference:"Tier 2 · FiO₂"},
 {id:"V2-q08", topic:"FiO₂", difficulty:"average", stem:"Target SpO₂ for a patient with ARDS per ARDSNet:", choices:["88–95%", "98–100%", "80–85%", "> 96%"], answer:"A", explanation:"PaO₂ 55–80 mmHg or SpO₂ 88–95%.", reference:"Tier 2"},
 {id:"V2-q09", topic:"PEEP", difficulty:"average", stem:"Which patient most needs PEEP above 5 from the start?", choices:["BMI 48 with basal atelectasis", "Young overdose with normal lungs", "Severe asthma with auto-PEEP 12", "Hypovolaemic trauma patient, normal lungs"], answer:"A", explanation:"Obesity collapses dependent lung; higher PEEP keeps it open. Asthma and hypovolaemia call for caution.", reference:"Tier 2 · PEEP"},
 {id:"V2-q10", topic:"PEEP", difficulty:"average", stem:"Adding PEEP in a hypovolaemic patient most likely causes:", choices:["Hypotension from reduced venous return", "Hypertension", "Bradycardia from vagal stimulation", "Improved cardiac output"], answer:"A", explanation:"Raised intrathoracic pressure reduces preload.", reference:"Tier 2"},
 {id:"V2-q11", topic:"Trigger", difficulty:"average", stem:"A flow trigger set at 0.5 L/min with a small cuff leak is likely to cause:", choices:["Auto-triggering", "Missed efforts", "Delayed cycling", "Flow starvation"], answer:"A", explanation:"The leak's flow reaches the very sensitive threshold and fires breaths.", reference:"Tier 2 · Trigger"},
 {id:"V2-q12", topic:"Trigger", difficulty:"average", stem:"A COPD patient on PS shows a pressure spike at the end of each breath and is fighting. Best change:", choices:["Raise the ETS (cycle-off) to 40–50%", "Lower the ETS to 5%", "Increase PS", "Increase the rise time to 0.4 s"], answer:"A", explanation:"Delayed cycling: end the breath sooner.", reference:"Tier 2"},
 {id:"V2-q13", topic:"Scenario", difficulty:"difficult", stem:"Salicylate overdose, pre-intubation RR 40 with an estimated V̇E 20 L/min, pH 7.38, PaCO₂ 18. Safest initial ventilator plan:", choices:["High minute ventilation (e.g. V<sub>T</sub> 8 mL/kg, rate 30+) matched to the pre-intubation value, ABG in 20 min, nephrology for dialysis", "Rate 14, V<sub>T</sub> 500", "Rate 10 to avoid auto-PEEP", "Pressure support 5"], answer:"A", explanation:"Losing the compensatory hyperventilation causes acidaemia, more salicylate enters the brain, and the patient can die. Avoid intubation if possible.", reference:"Tier 2 · Initial orders"},
 {id:"V2-q14", topic:"Scenario", difficulty:"average", stem:"Initial settings for status asthmaticus should emphasize:", choices:["Low rate, high inspiratory flow, long expiratory time", "High rate and high PEEP", "Inverse ratio ventilation", "V<sub>T</sub> 10 mL/kg"], answer:"A", explanation:"Let the trapped gas out; accept hypercapnia.", reference:"Tier 2"},
 {id:"V2-q15", topic:"Rate", difficulty:"average", stem:"Normal minute ventilation needs for an adult with PBW 70 kg:", choices:["≈ 7 L/min", "≈ 2 L/min", "≈ 15 L/min", "≈ 25 L/min"], answer:"A", explanation:"≈ 100 mL/kg/min.", reference:"Tier 2 · Rate"},
 {id:"V2-q16", topic:"Rate", difficulty:"average", stem:"In AC-VC set at rate 14, the patient triggers 30 breaths per minute. Minute ventilation is:", choices:["About twice what was planned, since each triggered breath gets the full V<sub>T</sub>", "Unchanged, since the set rate is 14", "Lower, since triggered breaths are smaller", "Zero, since the mode is controlled"], answer:"A", explanation:"In AC, every triggered breath receives the set V<sub>T</sub>.", reference:"Tier 2"},
 {id:"V2-q17", topic:"Timing", difficulty:"easy", stem:"Typical I:E ratio in adults:", choices:["1:2 to 1:4", "2:1", "1:1", "1:10"], answer:"A", explanation:"Expiration longer than inspiration, as in normal breathing.", reference:"Tier 2"},
 {id:"V2-q18", topic:"FiO₂", difficulty:"average", stem:"FiO₂ 0.8 is needed to keep SpO₂ 90%. Rather than raising FiO₂ further, the preferred next step is:", choices:["Increase PEEP (mean airway pressure) to recruit lung", "Increase the rate", "Increase V<sub>T</sub> to 10 mL/kg", "Lower the flow trigger"], answer:"A", explanation:"Shunt responds to recruitment, not FiO₂.", reference:"Tier 2"},
 {id:"V2-q19", topic:"Trigger", difficulty:"average", stem:"Slow rise time in PC/PS in an air-hungry patient causes:", choices:["Flow starvation and extra work of breathing", "Pressure overshoot", "Auto-triggering", "Leak"], answer:"A", explanation:"The pressure arrives too slowly for the patient's demand.", reference:"Tier 2"},
 {id:"V2-q20", topic:"Scenario", difficulty:"average", stem:"Severe TBI patient intubated. PaCO₂ target in the absence of herniation:", choices:["35–40 (normocapnia)", "25–30", "50–55", "45–50"], answer:"A", explanation:"Avoid hypercapnia (cerebral vasodilatation, raised ICP) and routine hyperventilation (ischaemia).", reference:"Tier 2"},
 {id:"V2-q21", topic:"V<sub>T</sub>", difficulty:"difficult", stem:"Which group benefits from low tidal volumes (6–8 mL/kg PBW) even without ARDS?", choices:["Most ventilated patients, including surgical patients", "Only ARDS", "Only children", "None: non-ARDS patients should get 10–12 mL/kg"], answer:"A", explanation:"Evidence supports protective V<sub>T</sub> broadly; 10–12 mL/kg is outdated.", reference:"Tier 2"}
]
});
