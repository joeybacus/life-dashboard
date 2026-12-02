/* Mechanical Ventilation Path — Tier 8: Disease-specific ventilation. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V8", title:"Disease-specific ventilation", mins:80,

objectives:[
 "Diagnose and grade ARDS (Berlin and the 2023 global definition) and apply the full lung-protective bundle",
 "Know the evidence for proning, neuromuscular blockade, recruitment manoeuvres, steroids, inhaled vasodilators, HFOV and ECMO",
 "Ventilate status asthmaticus and COPD without causing dynamic hyperinflation",
 "Set CO₂ and oxygen targets in brain injury, and recognize neuromuscular respiratory failure early",
 "Ventilate severe metabolic acidosis, heart failure, right-ventricular failure, obesity, pregnancy, bronchopleural fistula and unilateral lung disease"
],

lessons:[
{h:"ARDS: definition and the protective bundle", short:"ARDS", blocks:[
 {tbl:{head:["Berlin definition (2012)", ""], rows:[
  ["Timing", "Within 1 week of a known insult or new/worsening respiratory symptoms"],
  ["Imaging", "Bilateral opacities not fully explained by effusions, collapse or nodules"],
  ["Origin", "Not fully explained by cardiac failure or fluid overload (echo if no risk factor)"],
  ["Oxygenation (PEEP/CPAP ≥ 5)", "Mild: P/F 200–300 · Moderate: 100–200 · Severe: ≤ 100"]
 ]}},
 {p:"The <b>2023 global definition</b> broadens this: it includes patients on high-flow nasal oxygen (≥ 30 L/min), allows SpO₂/FiO₂ ≤ 315 (with SpO₂ ≤ 97%) instead of an arterial gas, accepts lung ultrasound as imaging, and has a modified version for settings without these resources. VERIFY details against the published statement."},
 {svg:"ards_pv"},
 {p:"ARDS lungs are not uniformly stiff: they are <b>small</b> (the ‘baby lung’). The normally aerated part may be only 20–30% of the lung, so a ‘normal’ V<sub>T</sub> overstretches it. Hence:"},
 {tbl:{head:["Element", "Target / evidence"], rows:[
  ["Tidal volume", "<b>6 mL/kg PBW</b> (4–8). ARMA trial (ARDSNet 2000): 6 vs 12 mL/kg cut mortality from ≈ 40% to ≈ 31%"],
  ["Plateau", "<b>≤ 30 cmH₂O</b>"],
  ["Driving pressure", "<b>≤ 15 cmH₂O</b> (Amato 2015)"],
  ["PEEP", "PEEP/FiO₂ table (higher table often for moderate–severe), or individualized (ΔP, compliance, oesophageal pressure, Tier 10)"],
  ["Oxygen", "SpO₂ 88–95%, PaO₂ 55–80"],
  ["pH", "≥ 7.30 goal; permissive hypercapnia to ≈ 7.20"],
  ["Fluids", "Conservative once shock resolved (FACTT: more ventilator-free days)"],
  ["Prone positioning", "<b>P/F < 150</b> on FiO₂ ≥ 0.6 and PEEP ≥ 5: prone ≥ 16 h/day early. PROSEVA (2013): 28-day mortality 32.8% → 16.0%"],
  ["Neuromuscular blockade", "Consider a short course (≤ 48 h) in early severe ARDS with dyssynchrony or high pressures. ACURASYS (2010) benefit; ROSE (2019) no mortality benefit with lighter sedation controls"],
  ["Corticosteroids", "Conditionally recommended in recent guidelines (dexamethasone/methylprednisolone regimens), clearly in COVID-19; VERIFY current local guidance"]
 ]}},
 {h:"Rescue therapies for refractory hypoxaemia"},
 {tbl:{head:["Therapy", "Status"], rows:[
  ["Recruitment manoeuvres", "Brief sustained inflation (e.g. 30–40 cmH₂O for 30–40 s) can improve oxygenation; prolonged high-pressure staircase recruitment increased mortality (ART 2017). Not routine; watch the BP"],
  ["Inhaled pulmonary vasodilators (iNO, epoprostenol)", "Improve oxygenation transiently; no mortality benefit. Bridge only"],
  ["HFOV", "Harm or no benefit in adults (OSCILLATE, OSCAR 2013). Not recommended"],
  ["APRV", "Alternative in experienced hands (Tier 10)"],
  ["VV-ECMO", "Severe ARDS despite optimal care. EOLIA (2018) criteria: P/F < 50 for > 3 h, or < 80 for > 6 h, or pH < 7.25 with PaCO₂ ≥ 60 for > 6 h (with RR 35 and Pplat ≤ 32). Refer early to an ECMO centre"]
 ]}},
 {key:"Order of escalation in moderate–severe ARDS: protective V<sub>T</sub> and Pplat → optimize PEEP → prone early → short paralysis if dyssynchronous → rescue (vasodilators, recruitment) → ECMO referral. Prone positioning is the intervention with the biggest mortality benefit after low V<sub>T</sub>."}
]},
{h:"Status asthmaticus and COPD", short:"Obstructive disease", blocks:[
 {svg:"autopeep"},
 {p:"The danger is <b>dynamic hyperinflation</b>: the airways are narrowed, the time constant is long, and every breath leaves gas behind. Pressure builds up (auto-PEEP), venous return falls, and the patient becomes hypotensive or arrests, or the lung ruptures."},
 {tbl:{head:["Setting", "Asthma", "COPD"], rows:[
  ["Mode", "AC-VC (easiest to measure Pplat and auto-PEEP)", "AC-VC; NIV first if possible"],
  ["V<sub>T</sub>", "6–8 mL/kg PBW", "6–8 mL/kg PBW"],
  ["Rate", "8–12 (start low)", "10–14"],
  ["Inspiratory flow", "60–100 L/min, square", "60–80 L/min"],
  ["I:E", "≥ 1:4 (T<sub>E</sub> 4+ s)", "≥ 1:3"],
  ["PEEP", "0–5 (passive)", "5, or ≈ 80% of auto-PEEP if triggering"],
  ["Targets", "Pplat < 30, auto-PEEP < 10, pH ≥ 7.15–7.20 (permissive hypercapnia)", "pH ≥ 7.25–7.30, the patient's baseline PaCO₂, SpO₂ 88–92%"]
 ]}},
 {ul:["Measure Pplat and auto-PEEP (expiratory hold) regularly; trend them after each change.", "Treat the obstruction aggressively: inhaled β-agonist and ipratropium (in-line, high dose), systemic steroids, IV magnesium; consider ketamine (bronchodilating sedative), heliox in selected cases, inhalational anaesthetics or ECCO₂R/ECMO when refractory.", "Deep sedation (and sometimes short paralysis) helps match the patient to the low rate.", "Hypotension after intubation: think auto-PEEP and pneumothorax first. Disconnect."]},
 {trap:"Bagging an asthmatic fast after intubation, or ‘fixing’ a high PaCO₂ by raising the rate. A PaCO₂ of 80 with a pH of 7.18 in severe asthma is acceptable; a rate of 24 that causes 20 cmH₂O of auto-PEEP and cardiac arrest is not."}
]},
{h:"Brain injury and neuromuscular failure", short:"Neuro", blocks:[
 {tbl:{head:["Target", "Brain injury / raised ICP"], rows:[
  ["PaCO₂", "35–45 (normocapnia). Avoid PaCO₂ < 25 (vasoconstriction, ischaemia) and avoid prophylactic hyperventilation, especially in the first 24 h"],
  ["Hyperventilation", "Only as a brief bridge for signs of herniation or ICP crisis: PaCO₂ 30–35, with ETCO₂ monitoring, while definitive treatment is arranged"],
  ["Oxygen", "Avoid hypoxaemia (SpO₂ ≥ 94%, PaO₂ ≥ 60–80); avoid sustained hyperoxia"],
  ["PEEP", "Usually safe if the patient is euvolaemic and the lung is stiff; check ICP/CPP when raising it substantially"],
  ["Position", "Head up 30°, neck neutral, tube ties not compressing the jugular veins"],
  ["Tidal volume", "Still lung-protective (6–8 mL/kg); balance with CO₂ targets"]
 ]}},
 {h:"Neuromuscular respiratory failure (GBS, myasthenia, ALS)"},
 {p:"These patients fail from <b>weakness</b>: their blood gas stays normal until very late, then collapses. Monitor bedside function: the <b>20/30/40 rule</b> for considering intubation: vital capacity < 20 mL/kg, maximal inspiratory pressure weaker than −30 cmH₂O (i.e. less negative), maximal expiratory pressure < 40 cmH₂O. Also: rapid decline (> 30% fall in VC), bulbar weakness with aspiration, weak cough, paradoxical breathing, inability to count to 20 in one breath."},
 {pearl:"NIV can tide over a myasthenic crisis without bulbar failure, but in Guillain–Barré it often only delays an inevitable intubation. Single-breath count < ≈ 10 (normal ≥ 50) is a rough bedside warning."}
]},
{h:"Metabolic acidosis, heart failure and right-ventricular failure", short:"Acidosis, heart", blocks:[
 {h:"Severe metabolic acidosis (DKA, salicylates, toxic alcohols, lactic acidosis)"},
 {ul:["Avoid intubation if at all possible: the patient's own hyperventilation is life-saving.", "If you must intubate: preoxygenate, keep apnoea short, and set a minute ventilation that <b>matches or exceeds</b> the pre-intubation value (often rate 25–35, V<sub>T</sub> 8 mL/kg). Measure V̇E on NIV or estimate it beforehand.", "ABG within 20–30 minutes; target the PaCO₂ predicted by Winter's formula.", "Salicylates: acidaemia drives salicylate into the brain; consider bicarbonate and urgent dialysis."]},
 {h:"Cardiogenic pulmonary oedema / left heart failure"},
 {p:"Positive pressure helps the failing left ventricle: it reduces preload and LV afterload (transmural pressure). CPAP/NIV first; on the ventilator, PEEP 8–10 helps oedema. Weaning can unmask heart failure (weaning-induced pulmonary oedema): when the support is removed, venous return and afterload rise abruptly."},
 {h:"Right-ventricular failure, pulmonary hypertension, massive PE"},
 {ul:["Positive pressure and high lung volumes <b>raise</b> pulmonary vascular resistance: keep Pplat and PEEP as low as oxygenation allows.", "Avoid hypoxaemia, hypercapnia and acidosis (all raise PVR): this is where permissive hypercapnia is unsafe.", "Intubation can precipitate arrest: support the RV (noradrenaline/vasopressin, inhaled pulmonary vasodilators) and avoid large fluid boluses."]}
]},
{h:"Obesity, pregnancy and other special cases", short:"Special cases", blocks:[
 {tbl:{head:["Situation", "Key points"], rows:[
  ["Obesity", "V<sub>T</sub> by PBW; PEEP often 10–15+ to counter the weight of the chest wall and abdomen; head-up / reverse Trendelenburg; Pplat above 30 may be acceptable if oesophageal pressure shows low transpulmonary pressure; recruit after intubation"],
  ["Pregnancy", "Normal PaCO₂ in pregnancy is ≈ 30–32 mmHg: target that, avoid hypercapnia (fetal acidosis) and hypocapnia < 28 (uterine vasoconstriction); keep SpO₂ ≥ 95% (PaO₂ ≥ 70); left lateral tilt; FRC is reduced, so desaturation is fast"],
  ["Bronchopleural fistula", "Lowest V<sub>T</sub>, PEEP, T<sub>I</sub> and rate that maintain gas exchange (reduce flow across the leak); minimal chest-drain suction; spontaneous modes help; options: endobronchial valves, independent lung ventilation, surgery"],
  ["Unilateral lung disease", "Position the <b>good lung down</b> to improve V/Q (blood goes to the dependent, ventilated lung). Exceptions: massive haemoptysis or abscess, where the <b>bad lung goes down</b> to protect the good one. Severe cases: double-lumen tube and independent lung ventilation"],
  ["Massive haemoptysis", "Bleeding side down; selective intubation of the good side or a double-lumen tube; bronchoscopy, interventional radiology"],
  ["Chest trauma / flail chest", "Pain control; positive pressure as ‘internal splint’ if failing; watch for pneumothorax (chest drains before positive pressure if one is suspected)"],
  ["Abdominal compartment syndrome", "Low compliance from the chest wall; measure bladder pressure (> 20 mmHg with organ failure); decompress"]
 ]}}
]}
],

numbers:[
 {h:"ARDS", head:["Item", "Value"], rows:[["Berlin severity (P/F, PEEP ≥ 5)", "Mild 200–300; moderate 100–200; severe ≤ 100"], ["Global 2023", "S/F ≤ 315 (SpO₂ ≤ 97%); HFNC ≥ 30 L/min counts"], ["V<sub>T</sub>", "6 mL/kg PBW (4–8)"], ["Pplat", "≤ 30"], ["Driving pressure", "≤ 15"], ["Prone", "P/F < 150, FiO₂ ≥ 0.6: ≥ 16 h/day"], ["PROSEVA mortality", "32.8% → 16.0% (28-day)"], ["ARMA mortality", "≈ 40% → 31%"], ["Paralysis", "≤ 48 h, early severe"], ["EOLIA ECMO", "P/F < 50 for 3 h; < 80 for 6 h; pH < 7.25 + PaCO₂ ≥ 60 for 6 h"]]},
 {h:"Obstructive", head:["Setting", "Value"], rows:[["Rate", "8–12 (asthma), 10–14 (COPD)"], ["Flow", "60–100 L/min"], ["I:E", "≥ 1:4"], ["Pplat", "< 30"], ["Auto-PEEP", "< 10 (lower is better)"], ["pH tolerated", "≥ 7.15–7.20"], ["Ext. PEEP (triggering)", "≈ 80% of auto-PEEP"]]},
 {h:"Neuro", head:["Item", "Value"], rows:[["Target PaCO₂ (ICP)", "35–45"], ["Rescue hyperventilation", "30–35, brief"], ["Avoid", "PaCO₂ < 25; hypoxaemia"], ["20/30/40 rule", "VC < 20 mL/kg; MIP weaker than −30; MEP < 40"]]},
 {h:"Special populations", head:["Group", "Target"], rows:[["Pregnancy PaCO₂", "≈ 30–32"], ["Pregnancy SpO₂", "≥ 95%"], ["Metabolic acidosis", "Match pre-intubation V̇E; Winter's PaCO₂"], ["Obesity PEEP", "Often 10–15+"], ["RV failure", "Low Pplat/PEEP; avoid hypercapnia, hypoxaemia"]]}
],

cards:[
 {id:"V8-c01", topic:"ARDS", front:"Berlin ARDS: four criteria", back:"Within 1 week; bilateral opacities; not fully cardiac/fluid; P/F ≤ 300 on PEEP ≥ 5 (mild 200–300, moderate 100–200, severe ≤ 100)."},
 {id:"V8-c02", topic:"ARDS", front:"Lung-protective core", back:"V<sub>T</sub> 6 mL/kg PBW, Pplat ≤ 30, ΔP ≤ 15, adequate PEEP, SpO₂ 88–95%."},
 {id:"V8-c03", topic:"ARDS", front:"Prone positioning: who and how long?", back:"P/F < 150 on FiO₂ ≥ 0.6, PEEP ≥ 5; ≥ 16 h/day, early (PROSEVA)."},
 {id:"V8-c04", topic:"ARDS", front:"PROSEVA mortality result", back:"28-day mortality 32.8% supine → 16.0% prone."},
 {id:"V8-c05", topic:"ARDS", front:"Neuromuscular blockade in ARDS: evidence", back:"ACURASYS benefit; ROSE no benefit. Short course for severe dyssynchrony/early severe ARDS."},
 {id:"V8-c06", topic:"ARDS", front:"EOLIA ECMO criteria", back:"P/F < 50 for > 3 h; P/F < 80 for > 6 h; or pH < 7.25 with PaCO₂ ≥ 60 for > 6 h despite optimal care."},
 {id:"V8-c07", topic:"ARDS", front:"HFOV in adult ARDS?", back:"No: OSCILLATE (harm) and OSCAR (no benefit)."},
 {id:"V8-c08", topic:"ARDS", front:"Inhaled NO in ARDS", back:"Improves oxygenation transiently; no mortality benefit. Rescue bridge only."},
 {id:"V8-c09", topic:"Obstructive", front:"Asthma ventilator settings", back:"V<sub>T</sub> 6–8, rate 8–12, flow 60–100, I:E ≥ 1:4, PEEP 0–5; Pplat < 30; permissive hypercapnia."},
 {id:"V8-c10", topic:"Neuro", front:"PaCO₂ target in raised ICP", back:"35–45. Brief 30–35 only for herniation; avoid < 25."},
 {id:"V8-c11", topic:"Neuro", front:"20/30/40 rule", back:"VC < 20 mL/kg, MIP weaker than −30 cmH₂O, MEP < 40 cmH₂O → consider intubation (GBS, MG)."},
 {id:"V8-c12", topic:"Acidosis", front:"Intubating severe DKA: key ventilator point", back:"Match the pre-intubation minute ventilation (high rate); ABG in 20–30 min."},
 {id:"V8-c13", topic:"Heart", front:"Effect of positive pressure on the failing LV vs RV", back:"LV: helps (↓ preload and afterload). RV: can hurt (↑ PVR at high volume/PEEP; hypercapnia worsens)."},
 {id:"V8-c14", topic:"Special", front:"Unilateral pneumonia: which side down?", back:"Good lung down (better V/Q). Exception: haemoptysis/abscess → bad lung down."},
 {id:"V8-c15", topic:"Special", front:"Target PaCO₂ in pregnancy", back:"≈ 30–32 mmHg (normal for pregnancy)."},
 {id:"V8-c16", topic:"Special", front:"Bronchopleural fistula: ventilator strategy", back:"Lowest V<sub>T</sub>, PEEP, T<sub>I</sub> and rate possible; minimal chest drain suction; spontaneous modes; consider valves/ILV/surgery."}
],

questions:[
 {id:"V8-q01", topic:"ARDS", difficulty:"easy", stem:"P/F 140 on PEEP 8 with bilateral infiltrates 3 days after pancreatitis, normal echo. Berlin severity:", choices:["Moderate", "Mild", "Severe", "Not ARDS"], answer:"A", explanation:"100–200 on PEEP ≥ 5 = moderate.", reference:"Tier 8 · ARDS"},
 {id:"V8-q02", topic:"ARDS", difficulty:"average", stem:"Same patient: P/F 120 on FiO₂ 0.7 and PEEP 12 after 12 hours of optimized ventilation. Next intervention with mortality benefit:", choices:["Prone positioning ≥ 16 h/day", "Inhaled nitric oxide", "HFOV", "Routine staircase recruitment"], answer:"A", explanation:"PROSEVA: P/F < 150 on FiO₂ ≥ 0.6.", reference:"Tier 8"},
 {id:"V8-q03", topic:"ARDS", difficulty:"average", stem:"Which ARDS therapy has shown HARM in adult trials?", choices:["High-frequency oscillatory ventilation", "Prone positioning", "Low tidal volume", "Conservative fluids"], answer:"A", explanation:"OSCILLATE stopped early for harm.", reference:"Tier 8"},
 {id:"V8-q04", topic:"ARDS", difficulty:"difficult", stem:"Severe ARDS, prone, paralysed, PEEP optimized: P/F 65 for 4 hours, pH 7.28, PaCO₂ 55, Pplat 30. Best next step:", choices:["Discuss with an ECMO centre now (meets an EOLIA criterion)", "Wait 24 hours", "HFOV", "Increase V<sub>T</sub> to 8 mL/kg"], answer:"A", explanation:"P/F < 80 for > 6 h or < 50 for > 3 h; early referral is better than late.", reference:"Tier 8"},
 {id:"V8-q05", topic:"ARDS", difficulty:"average", stem:"A routine prolonged ‘staircase’ recruitment manoeuvre in moderate–severe ARDS (ART trial):", choices:["Increased mortality", "Halved mortality", "Had no effect on anything", "Improved long-term lung function"], answer:"A", explanation:"ART 2017: higher 28-day mortality, more barotrauma.", reference:"Tier 8"},
 {id:"V8-q06", topic:"ARDS", difficulty:"average", stem:"Inhaled nitric oxide in ARDS:", choices:["Improves oxygenation transiently without a mortality benefit", "Reduces mortality", "Is first-line", "Worsens oxygenation"], answer:"A", explanation:"Rescue bridge only.", reference:"Tier 8"},
 {id:"V8-q07", topic:"ARDS", difficulty:"average", stem:"The ‘baby lung’ concept explains why:", choices:["Normal-sized tidal volumes overstretch the small aerated part of an ARDS lung", "ARDS only affects children", "PEEP is harmful", "Compliance is normal in ARDS"], answer:"A", explanation:"The functional lung may be 20–30% of normal size.", reference:"Tier 8"},
 {id:"V8-q08", topic:"Obstructive", difficulty:"average", stem:"Intubated asthmatic: rate 20, V<sub>T</sub> 500, flow 50, PaCO₂ 75, pH 7.20, auto-PEEP 16, BP 85/50. Best change:", choices:["Lower the rate to 10 and raise flow to 80–100", "Raise the rate to 30 to lower PaCO₂", "Raise PEEP to 16", "Increase V<sub>T</sub>"], answer:"A", explanation:"Reduce hyperinflation; accept the hypercapnia.", reference:"Tier 8 · Obstructive"},
 {id:"V8-q09", topic:"Obstructive", difficulty:"average", stem:"Acceptable pH in a severe asthmatic using permissive hypercapnia:", choices:["≥ ≈ 7.15–7.20", "Must be ≥ 7.35", "≥ 6.9", "Any"], answer:"A", explanation:"Usually tolerated; avoid if raised ICP etc.", reference:"Tier 8"},
 {id:"V8-q10", topic:"Obstructive", difficulty:"average", stem:"Which sedative is attractive in intubated status asthmaticus because it bronchodilates?", choices:["Ketamine", "Morphine", "Midazolam", "Dexmedetomidine"], answer:"A", explanation:"Ketamine has bronchodilating properties.", reference:"Tier 8"},
 {id:"V8-q11", topic:"Neuro", difficulty:"average", stem:"TBI with a blown pupil while awaiting theatre. Appropriate temporary ventilation target:", choices:["PaCO₂ 30–35 briefly, with ETCO₂ monitoring", "PaCO₂ 20", "PaCO₂ 50", "No change"], answer:"A", explanation:"Brief hyperventilation as a bridge for herniation only.", reference:"Tier 8 · Neuro"},
 {id:"V8-q12", topic:"Neuro", difficulty:"average", stem:"Guillain–Barré patient: VC 15 mL/kg (falling), MIP −22 cmH₂O, normal ABG. Best action:", choices:["Elective intubation now", "Wait for hypercapnia", "Start NIV and wait", "Repeat in 24 h"], answer:"A", explanation:"Meets the 20/30/40 triggers; gases stay normal until late.", reference:"Tier 8"},
 {id:"V8-q13", topic:"Neuro", difficulty:"easy", stem:"In severe TBI, prophylactic hyperventilation to PaCO₂ 25:", choices:["Should be avoided", "Is recommended for 48 h", "Improves outcome", "Is required for all"], answer:"A", explanation:"Causes cerebral ischaemia.", reference:"Tier 8"},
 {id:"V8-q14", topic:"Acidosis", difficulty:"average", stem:"DKA patient must be intubated. Pre-intubation RR 36, pH 7.08, PaCO₂ 15. Initial ventilator setting most likely to prevent deterioration:", choices:["Rate ≈ 30–35 with V<sub>T</sub> ≈ 8 mL/kg", "Rate 12", "Rate 16 with PEEP 15", "PS 5"], answer:"A", explanation:"Match the compensatory minute ventilation.", reference:"Tier 8 · Acidosis, heart"},
 {id:"V8-q15", topic:"Heart", difficulty:"average", stem:"In a patient with acute RV failure from massive PE who needs intubation, avoid:", choices:["High PEEP, hypercapnia and hypoxaemia", "Vasopressors", "Low tidal volume", "Inhaled pulmonary vasodilators"], answer:"A", explanation:"All raise PVR.", reference:"Tier 8"},
 {id:"V8-q16", topic:"Heart", difficulty:"average", stem:"Positive pressure ventilation in acute cardiogenic pulmonary oedema helps mainly by:", choices:["Reducing LV preload and afterload and recruiting flooded alveoli", "Raising heart rate", "Increasing venous return", "Lowering PaCO₂ only"], answer:"A", explanation:"Hence CPAP/NIV works quickly.", reference:"Tier 8"},
 {id:"V8-q17", topic:"Special", difficulty:"average", stem:"Right lower lobe pneumonia, hypoxaemic. To improve oxygenation by positioning:", choices:["Left side down (good lung dependent)", "Right side down", "Supine flat", "Trendelenburg"], answer:"A", explanation:"Blood flows to the dependent, well-ventilated lung.", reference:"Tier 8 · Special cases"},
 {id:"V8-q18", topic:"Special", difficulty:"average", stem:"Massive haemoptysis from the right lung. Position:", choices:["Right side down (bleeding lung dependent)", "Left side down", "Prone", "Head down"], answer:"A", explanation:"Protects the good lung from blood.", reference:"Tier 8"},
 {id:"V8-q19", topic:"Special", difficulty:"average", stem:"Ventilated pregnant patient at 30 weeks: PaCO₂ 42. Interpretation:", choices:["Relative hypercapnia for pregnancy (normal ≈ 30–32)", "Normal", "Hypocapnia", "Ignore"], answer:"A", explanation:"Pregnancy causes chronic respiratory alkalosis.", reference:"Tier 8"},
 {id:"V8-q20", topic:"Special", difficulty:"average", stem:"Large persistent air leak through a chest drain (bronchopleural fistula). Ventilator goal:", choices:["Minimize airway pressures, V<sub>T</sub>, T<sub>I</sub> and PEEP", "Maximize PEEP", "Prolong T<sub>I</sub>", "Use inverse ratio"], answer:"A", explanation:"Less pressure → less flow through the fistula.", reference:"Tier 8"},
 {id:"V8-q21", topic:"Special", difficulty:"difficult", stem:"BMI 55, Pplat 34, PEEP 14, ΔP 14, oesophageal pressure at end-expiration 18. Interpretation:", choices:["Much of the Pplat is chest wall; end-expiratory transpulmonary pressure is negative (14 − 18), so PEEP may need to go UP", "Lungs are overdistended: lower PEEP", "ARDS is severe", "Measurement is wrong"], answer:"A", explanation:"Heavy chest wall; P<sub>L,exp</sub> −4 → collapse (Tier 10).", reference:"Tier 8"},
 {id:"V8-q22", topic:"ARDS", difficulty:"average", stem:"In ARDS, conservative fluid management after shock resolves (FACTT):", choices:["Increased ventilator-free days", "Increased mortality", "Increased dialysis", "Had no effect at all"], answer:"A", explanation:"More ventilator-free days without more organ failure.", reference:"Tier 8"}
]
});
