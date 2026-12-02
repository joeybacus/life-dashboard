/* Mechanical Ventilation Path — Tier 3: Modes. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V3", title:"Modes", mins:60,

objectives:[
 "Describe every breath by its trigger, its target (limit) and its cycle",
 "Explain AC-VC and AC-PC, what each guarantees and what varies",
 "Explain dual-control modes (PRVC, VC+, Autoflow) and their main pitfall",
 "Explain SIMV, pressure support and CPAP, and why SIMV has fallen out of favour",
 "Set up NIV (IPAP/EPAP) and high-flow nasal cannula, and know when they are failing",
 "Choose a mode for common situations, and translate brand names"
],

lessons:[
{h:"The anatomy of a breath", short:"Trigger, target, cycle", blocks:[
 {p:"Every breath, in every mode, is described by three things:"},
 {tbl:{head:["Phase", "Question", "Options"], rows:[
  ["<b>Trigger</b>", "What starts inspiration?", "Time (machine-triggered, at the set rate) or the patient (pressure drop, flow, or diaphragm electrical activity in NAVA)"],
  ["<b>Target / limit</b>", "What is controlled during inspiration?", "Flow and volume (volume control) or pressure (pressure control, pressure support)"],
  ["<b>Cycle</b>", "What ends inspiration?", "Volume delivered or time (VC), time (PC), flow falling to a % of its peak (PS)"]
 ]}},
 {p:"<b>Mandatory</b> breaths are cycled by the machine (time or volume). <b>Spontaneous</b> breaths are triggered and cycled by the patient (PS, CPAP). Modes are just rules for mixing them:"},
 {tbl:{head:["Breath sequence", "Meaning", "Examples"], rows:[
  ["Continuous mandatory (CMV, “AC”)", "Every breath is mandatory, whether time- or patient-triggered", "AC-VC, AC-PC, PRVC"],
  ["Intermittent mandatory (IMV)", "Mandatory breaths at a set rate; spontaneous breaths between them", "SIMV, APRV/BiLevel"],
  ["Continuous spontaneous (CSV)", "Every breath spontaneous", "PS, CPAP, NAVA, PAV"]
 ]}},
 {key:"Volume control fixes the flow and volume, so <b>pressure is the dependent variable</b> (watch the peak and plateau). Pressure control fixes the pressure, so <b>volume is the dependent variable</b> (watch the exhaled tidal volume). Every alarm strategy follows from this."}
]},
{h:"Assist-control volume control (AC-VC)", short:"AC-VC", blocks:[
 {svg:"modes_vc_pc"},
 {tbl:{head:["You set", "Guaranteed", "Varies"], rows:[["V<sub>T</sub>, rate, flow (and pattern), PEEP, FiO₂, trigger", "V<sub>T</sub> and minimum V̇E", "Airway pressures (with compliance, resistance, effort)"]]}},
 {ul:[
  "<b>Pros</b>: guaranteed volume, easy to keep V<sub>T</sub> protective, plateau and resistance can be measured, the default for ARDS trials.",
  "<b>Cons</b>: fixed flow can't follow a hungry patient (flow starvation, Tier 7); every triggered breath gets the full V<sub>T</sub>, so a tachypnoeic patient can hyperventilate and trap air.",
  "<b>Alarm focus</b>: high pressure."
 ]}
]},
{h:"Assist-control pressure control (AC-PC)", short:"AC-PC", blocks:[
 {tbl:{head:["You set", "Guaranteed", "Varies"], rows:[["Inspiratory pressure, T<sub>I</sub>, rate, PEEP, FiO₂, trigger, rise time", "Peak airway pressure", "V<sub>T</sub> and V̇E (with compliance, resistance, effort and T<sub>I</sub>)"]]}},
 {ul:[
  "Flow is <b>decelerating</b>: high at first, falling as the lung fills. The patient can draw more flow if they want it: often more comfortable.",
  "If the lung gets stiffer (oedema, mainstem, pneumothorax) or the tube blocks, V<sub>T</sub> <b>falls silently</b>. Set the low V<sub>TE</sub> / low V̇E alarms carefully.",
  "If the patient pulls hard, V<sub>T</sub> rises above what you intended: the pressure is capped, the transpulmonary pressure is not.",
  "If T<sub>I</sub> is long enough for flow to reach zero, the peak pressure equals the plateau. If flow is still running at the end of T<sub>I</sub>, a longer T<sub>I</sub> gives more volume."
 ]},
 {trap:"Brand differences: some ventilators set inspiratory pressure <b>above PEEP</b> (“P<sub>insp</sub> 15” with PEEP 5 → peak 20), others set it as the <b>total</b> peak (“P<sub>high</sub> 20”). Always check which one you are looking at before changing PEEP: on an ‘above PEEP’ machine, raising PEEP raises the peak too; on a ‘total’ machine, raising PEEP shrinks the driving pressure and the V<sub>T</sub>."}
]},
{h:"Dual control: PRVC, VC+, Autoflow", short:"PRVC", blocks:[
 {svg:"modes_prvc"},
 {p:"Pressure-regulated volume control (Maquet, Hamilton APVcmv; VC+ on Medtronic/Puritan Bennett; Autoflow on Dräger) is pressure control with a <b>volume target</b>. The ventilator delivers a test breath, calculates compliance, and adjusts the inspiratory pressure breath by breath (by up to about 3 cmH₂O at a time) to hit the target V<sub>T</sub> with the lowest pressure."},
 {ul:["<b>Pros</b>: decelerating flow, comfort, a volume guarantee on average.", "<b>Cons</b>: when a patient with high drive pulls harder, V<sub>T</sub> rises and the ventilator <b>reduces</b> the pressure, so the patient works harder still: the support falls exactly when it's needed. A big leak also confuses it."]},
 {pearl:"If a PRVC patient's peak pressure looks reassuringly low but they look exhausted, check the delivered inspiratory pressure: it may be near PEEP because the patient is doing all the work."}
]},
{h:"SIMV", short:"SIMV", blocks:[
 {svg:"modes_simv"},
 {p:"Synchronized intermittent mandatory ventilation delivers a set number of mandatory breaths (VC or PC), synchronized to patient effort when possible. Breaths in between are spontaneous, usually with pressure support. Originally a weaning mode: you turned the rate down over days."},
 {ul:["Weaning with SIMV is <b>slower</b> than with daily spontaneous breathing trials or pressure-support reduction (two large trials in the 1990s).", "The patient never knows which kind of breath is coming, so the respiratory centre can't adapt: work of breathing stays high even on the mandatory breaths.", "Still useful: it gives a minimum V̇E while allowing spontaneous breathing, and some units use it out of habit."]}
]},
{h:"Pressure support and CPAP", short:"PS and CPAP", blocks:[
 {svg:"modes_ps"},
 {tbl:{head:["", "Pressure support (PS, CPAP + PS, “spont”)", "CPAP"], rows:[
  ["Trigger", "Patient", "Patient"],
  ["Target", "Set pressure above PEEP", "None beyond PEEP"],
  ["Cycle", "Flow falls to the ETS % (usually 25% of peak)", "Patient"],
  ["Rate, T<sub>I</sub>, V<sub>T</sub>", "All set by the patient", "All set by the patient"],
  ["Uses", "Comfortable support of a breathing patient; weaning; SBT (PS 5–8 / PEEP 5)", "SBT; NIV for OSA, cardiogenic oedema"]
 ]}},
 {ul:["<b>Titrating PS</b>: aim for a comfortable rate (< ≈ 25–30) and V<sub>T</sub> 6–8 mL/kg PBW, no accessory muscle use. Too little: rapid shallow breathing, distress. Too much: large V<sub>T</sub>, low rate, ineffective efforts, apnoea alarms at night.", "<b>No breaths = no ventilation</b>: an apnoea backup (switches to a set mode after ≈ 20 s) is essential. Sedation, sleep or a neurological event can stop the patient breathing."]},
 {trap:"PS is not a ‘weaning’ mode in itself. A patient comfortable on PS 15 / PEEP 10 is not ready for extubation; one comfortable on PS 5 / PEEP 5 might be."}
]},
{h:"Non-invasive ventilation and high-flow nasal cannula", short:"NIV and HFNC", blocks:[
 {h:"NIV (BiPAP)"},
 {tbl:{head:["Setting", "Start", "Titrate", "Notes"], rows:[
  ["IPAP", "10–12 cmH₂O", "↑ by 2–3 every few minutes to 15–20 (rarely > 20–25)", "IPAP − EPAP = the pressure support; raise it to lower PaCO₂"],
  ["EPAP", "4–5 cmH₂O", "↑ to 8–10 for hypoxaemia, obesity, OSA", "EPAP is the PEEP: raise it for oxygenation"],
  ["FiO₂", "To SpO₂ 88–92% (COPD) or 92–96%", "", ""],
  ["Backup rate", "≈ 10–12", "", "For apnoea"]
 ]}},
 {ul:["<b>Interfaces</b>: oronasal (full-face) mask first in acute failure; total face mask or helmet for comfort or facial pressure injury; nasal mask for chronic use.", "<b>Reassess at 1–2 hours</b> with an ABG: pH and PaCO₂ should be improving, the rate falling. No improvement → intubate rather than wait.", "Exhaled V<sub>T</sub> on NIV above ≈ 9–9.5 mL/kg in hypoxaemic failure predicts NIV failure (big transpulmonary swings)."]},
 {h:"High-flow nasal cannula (HFNC)"},
 {ul:["Flow 30–60 L/min of heated, humidified gas; FiO₂ 0.21–1.0.", "Provides a fairly reliable FiO₂, washes out nasopharyngeal dead space (lowers PaCO₂ a little and the work of breathing), and a small PEEP effect (≈ 1 cmH₂O per 10 L/min with the mouth closed).", "<b>ROX index</b> = (SpO₂/FiO₂) ÷ RR. ≥ 4.88 at 2, 6 or 12 h predicts success; below ≈ 2.85 (2 h), 3.47 (6 h), 3.85 (12 h) predicts failure."]},
 {trap:"Failing HFNC or NIV is not a reason to wait. Delayed intubation (for example after more than 48 hours on HFNC) is associated with higher mortality. Set the failure criteria before starting."}
]},
{h:"Choosing a mode, and the names on the box", short:"Choosing", blocks:[
 {tbl:{head:["Situation", "Reasonable mode", "Why"], rows:[
  ["Just intubated, sedated", "AC-VC (or AC-PC)", "Full support, easy protective V<sub>T</sub>, measurable mechanics"],
  ["ARDS", "AC-VC", "Volume and plateau control; the trial evidence"],
  ["Air hunger / asynchrony in VC", "AC-PC or PRVC", "Flow follows demand"],
  ["Recovering, breathing well", "PS", "Comfort, muscle use, weaning"],
  ["Daily readiness test", "PS 5–8 / PEEP 5 or T-piece", "Spontaneous breathing trial"],
  ["Refractory hypoxaemia (experienced units)", "APRV, high PEEP, proning", "Tier 8 and 10"]
 ]}},
 {tbl:{head:["Concept", "Common names"], rows:[
  ["Volume control", "AC/VC, CMV, VC-AC, (S)CMV, A/C volume"],
  ["Pressure control", "PC-AC, A/C pressure, PCV, PC-CMV"],
  ["Dual control (adaptive)", "PRVC (Maquet), VC+ (PB/Medtronic), Autoflow (Dräger), APVcmv (Hamilton)"],
  ["Pressure support", "PS, PSV, CPAP/PS, Spont, SPONT"],
  ["APRV / BiLevel", "APRV, BiLevel (PB), BIPAP (Dräger, not the same as non-invasive BiPAP), DuoPAP"],
  ["Automated weaning / closed loop", "SmartCare (Dräger), IntelliVent-ASV (Hamilton), ASV"]
 ]}}
]}
],

numbers:[
 {h:"Mode summary", head:["Mode", "Trigger", "Target", "Cycle", "Set", "Varies"], rows:[
  ["AC-VC", "Time / patient", "Flow", "Volume (or time)", "V<sub>T</sub>, rate, flow", "Pressure"],
  ["AC-PC", "Time / patient", "Pressure", "Time", "P<sub>insp</sub>, T<sub>I</sub>, rate", "V<sub>T</sub>"],
  ["PRVC / VC+", "Time / patient", "Pressure, adapted", "Time", "Target V<sub>T</sub>, T<sub>I</sub>, rate", "Pressure (±3/breath)"],
  ["SIMV", "Time / patient", "Flow or pressure (mandatory); PS (spont.)", "Volume/time; flow", "Rate, V<sub>T</sub>/P, PS", "Spontaneous V<sub>T</sub>"],
  ["PS", "Patient", "Pressure", "Flow (ETS %)", "PS, PEEP, ETS", "Rate, V<sub>T</sub>, T<sub>I</sub>"],
  ["CPAP", "Patient", "PEEP only", "Patient", "PEEP", "Everything else"]]},
 {h:"NIV and HFNC", head:["Setting", "Value"], rows:[["IPAP start", "10–12 cmH₂O (to 15–20)"], ["EPAP start", "4–5 cmH₂O (to 8–10)"], ["Reassess", "ABG at 1–2 h"], ["HFNC flow", "30–60 L/min"], ["HFNC FiO₂", "0.21–1.0"], ["ROX success", "≥ 4.88"], ["ROX failure", "< 2.85 (2 h), < 3.47 (6 h), < 3.85 (12 h)"], ["NIV V<sub>T</sub> warning (hypoxaemic)", "> ≈ 9–9.5 mL/kg PBW"]]},
 {h:"PS titration", head:["Item", "Target"], rows:[["Rate", "< ≈ 25–30"], ["V<sub>T</sub>", "6–8 mL/kg PBW"], ["SBT level", "PS 5–8, PEEP 5 (or T-piece)"], ["Apnoea backup", "≈ 20 s"]]}
],

cards:[
 {id:"V3-c01", topic:"Breath", front:"The three phase variables of a breath", back:"Trigger (what starts it), target/limit (what's controlled), cycle (what ends it)."},
 {id:"V3-c02", topic:"VC/PC", front:"In VC, what is the dependent variable?", back:"Pressure. Watch peak and plateau; set the high-pressure alarm."},
 {id:"V3-c03", topic:"VC/PC", front:"In PC, what is the dependent variable?", back:"Tidal volume. Watch exhaled V<sub>T</sub>; set low V<sub>TE</sub>/V̇E alarms."},
 {id:"V3-c04", topic:"VC/PC", front:"Flow shape in PC", back:"Decelerating: high at the start, falling as the lung fills."},
 {id:"V3-c05", topic:"VC/PC", front:"In PC, compliance halves (e.g. mainstem). What happens?", back:"V<sub>T</sub> roughly halves; peak pressure is unchanged. No high-pressure alarm."},
 {id:"V3-c06", topic:"PRVC", front:"Main pitfall of PRVC/VC+", back:"When the patient pulls harder, V<sub>T</sub> rises and the machine lowers the pressure: support falls as demand rises."},
 {id:"V3-c07", topic:"SIMV", front:"Why has SIMV weaning fallen out of favour?", back:"Trials showed slower weaning than SBTs or PS reduction; work of breathing stays high."},
 {id:"V3-c08", topic:"PS", front:"How does a PS breath end?", back:"When inspiratory flow falls to the ETS % of its peak (usually 25%)."},
 {id:"V3-c09", topic:"PS", front:"Signs that PS is too high", back:"Large V<sub>T</sub>, low rate, ineffective efforts, apnoea alarms, alkalosis."},
 {id:"V3-c10", topic:"NIV", front:"In BiPAP, which setting lowers the PaCO₂ and which improves oxygenation?", back:"PaCO₂: raise IPAP (the IPAP−EPAP gap = support). Oxygenation: raise EPAP (and FiO₂)."},
 {id:"V3-c11", topic:"NIV", front:"Starting BiPAP for hypercapnic COPD", back:"IPAP 10–12, EPAP 4–5, titrate IPAP up by 2–3 to 15–20; ABG at 1–2 h."},
 {id:"V3-c12", topic:"HFNC", front:"ROX index formula and good value", back:"(SpO₂/FiO₂) ÷ RR; ≥ 4.88 predicts HFNC success."},
 {id:"V3-c13", topic:"Names", front:"Other names for PRVC", back:"VC+ (PB/Medtronic), Autoflow (Dräger), APVcmv (Hamilton)."},
 {id:"V3-c14", topic:"VC/PC", front:"Brand trap with PC pressure", back:"Some machines set pressure above PEEP, others the total peak. Check before changing PEEP."}
],

questions:[
 {id:"V3-q01", topic:"Breath", difficulty:"easy", stem:"In pressure support, inspiration ends when:", choices:["Inspiratory flow falls to a set percentage of its peak", "A set time is reached", "A set volume is delivered", "The patient's pressure reaches PEEP"], answer:"A", explanation:"PS is flow-cycled (the ETS, usually 25%).", reference:"Tier 3 · PS"},
 {id:"V3-q02", topic:"Breath", difficulty:"easy", stem:"In AC-PC, a breath is cycled by:", choices:["Time", "Volume", "Flow", "The patient"], answer:"A", explanation:"PC is time-cycled at the set T<sub>I</sub>.", reference:"Tier 3"},
 {id:"V3-q03", topic:"VC/PC", difficulty:"average", stem:"A patient on AC-PC develops a right mainstem intubation. Expect:", choices:["Falling exhaled V<sub>T</sub> with an unchanged peak pressure", "A high-pressure alarm with unchanged V<sub>T</sub>", "Rising V<sub>T</sub>", "No change"], answer:"A", explanation:"In PC the pressure is fixed, so lower compliance means smaller V<sub>T</sub>.", reference:"Tier 3 · AC-PC"},
 {id:"V3-q04", topic:"VC/PC", difficulty:"average", stem:"The same event on AC-VC would show:", choices:["A rise in peak and plateau pressures with V<sub>T</sub> maintained", "Falling V<sub>T</sub>", "Falling pressures", "A low-pressure alarm"], answer:"A", explanation:"VC delivers the volume whatever pressure it takes.", reference:"Tier 3 · AC-VC"},
 {id:"V3-q05", topic:"VC/PC", difficulty:"average", stem:"Most important alarm to set carefully in pressure control:", choices:["Low exhaled tidal volume / low minute ventilation", "High pressure", "Low PEEP", "High FiO₂"], answer:"A", explanation:"Volume is the dependent variable in PC.", reference:"Tier 3"},
 {id:"V3-q06", topic:"VC/PC", difficulty:"average", stem:"AC-VC patient with air hunger: scooped pressure waveform and distress. A mode change that helps is:", choices:["Switch to AC-PC or PRVC so flow can follow demand", "Switch to SIMV with no PS", "Lower the flow", "Raise the trigger to −5 cmH₂O"], answer:"A", explanation:"Pressure-targeted breaths deliver whatever flow the patient draws (also raise flow, treat the drive).", reference:"Tier 3"},
 {id:"V3-q07", topic:"PRVC", difficulty:"difficult", stem:"On PRVC (target 450), an agitated, acidotic patient pulls hard; V<sub>T</sub> is 650 and the delivered inspiratory pressure has fallen to 4 above PEEP. What is happening?", choices:["The ventilator is reducing support because the volume target is exceeded; the patient is doing most of the work", "The lungs have become more compliant", "There is a leak", "Auto-PEEP is falling"], answer:"A", explanation:"The dual-control algorithm withdraws pressure when V<sub>T</sub> exceeds the target. Treat the drive or change mode.", reference:"Tier 3 · PRVC"},
 {id:"V3-q08", topic:"PRVC", difficulty:"average", stem:"PRVC adjusts the inspiratory pressure:", choices:["Breath by breath, by a few cmH₂O at a time, toward the target V<sub>T</sub>", "Only when you press a button", "Within a single breath like volume control", "Never; it is plain pressure control"], answer:"A", explanation:"Adaptive targeting, about ±3 cmH₂O per breath.", reference:"Tier 3"},
 {id:"V3-q09", topic:"SIMV", difficulty:"average", stem:"Compared with SBTs or PS weaning, SIMV weaning:", choices:["Is slower", "Is faster", "Is the same", "Has never been studied"], answer:"A", explanation:"Brochard 1994 and Esteban 1995 found SIMV slowest.", reference:"Tier 3 · SIMV"},
 {id:"V3-q10", topic:"SIMV", difficulty:"average", stem:"In SIMV rate 10 with VC 500 and no PS, a patient breathes 25/min. The 15 extra breaths:", choices:["Are spontaneous, with V<sub>T</sub> set by the patient's own effort", "Each receive 500 mL", "Are blocked", "Receive pressure control"], answer:"A", explanation:"Unlike AC, extra breaths are spontaneous (supported only if PS is set).", reference:"Tier 3"},
 {id:"V3-q11", topic:"PS", difficulty:"average", stem:"Patient on PS 18 / PEEP 5: rate 8, V<sub>T</sub> 900 mL, pH 7.50, ineffective efforts. Best change:", choices:["Reduce PS", "Increase PS", "Switch to SIMV", "Increase the rate"], answer:"A", explanation:"Over-assistance: huge breaths, alkalosis, missed efforts.", reference:"Tier 3 · PS"},
 {id:"V3-q12", topic:"PS", difficulty:"average", stem:"Patient on PS 5 / PEEP 5: rate 36, V<sub>T</sub> 220 mL, sweating. Best response:", choices:["Increase support (PS or return to AC) and look for the cause", "Extubate", "Reduce PS to 0", "Lower FiO₂"], answer:"A", explanation:"Rapid shallow breathing: failing. Rest the patient and find out why.", reference:"Tier 3"},
 {id:"V3-q13", topic:"PS", difficulty:"easy", stem:"Why does PS need an apnoea backup?", choices:["There is no set rate; if the patient stops breathing nothing is delivered", "To limit pressure", "To improve oxygenation", "It doesn't"], answer:"A", explanation:"Spontaneous modes depend entirely on the patient's drive.", reference:"Tier 3"},
 {id:"V3-q14", topic:"NIV", difficulty:"average", stem:"COPD patient on BiPAP 12/5: pH 7.28, PaCO₂ 72 after 1 hour, alert. Next step:", choices:["Increase IPAP to 15–16", "Increase EPAP to 10", "Lower IPAP", "Switch to HFNC"], answer:"A", explanation:"More pressure support (IPAP − EPAP) increases V<sub>T</sub> and lowers PaCO₂. Recheck in 1–2 h; intubate if not improving.", reference:"Tier 3 · NIV"},
 {id:"V3-q15", topic:"NIV", difficulty:"average", stem:"Obese patient with OSA on BiPAP 14/5: SpO₂ 86%, obstructive apnoeas on the trace. Best change:", choices:["Increase EPAP", "Increase IPAP only", "Lower FiO₂", "Remove the mask"], answer:"A", explanation:"EPAP splints the upper airway and raises end-expiratory volume; raise IPAP with it to keep the support.", reference:"Tier 3"},
 {id:"V3-q16", topic:"HFNC", difficulty:"average", stem:"On HFNC: SpO₂ 90%, FiO₂ 0.7, RR 32 at 6 h. ROX index is about:", choices:["4.0, in the grey zone: reassess closely", "6.5, low risk", "1.5, intubate now", "12"], answer:"A", explanation:"(90/0.7)/32 = 128.6/32 ≈ 4.0. Above the 6-h failure threshold (3.47) but below 4.88.", reference:"Tier 3 · HFNC"},
 {id:"V3-q17", topic:"HFNC", difficulty:"easy", stem:"Usual HFNC flow for acute hypoxaemic failure:", choices:["30–60 L/min", "2–6 L/min", "100–150 L/min", "10 L/min"], answer:"A", explanation:"High flow meets the patient's inspiratory demand.", reference:"Tier 3"},
 {id:"V3-q18", topic:"Names", difficulty:"average", stem:"Dräger's ‘BIPAP’ mode on an intubated patient is closest to:", choices:["Pressure control that allows spontaneous breathing at both pressure levels (BiLevel)", "Non-invasive BiPAP", "Volume control", "CPAP alone"], answer:"A", explanation:"Same letters, different thing.", reference:"Tier 3 · Choosing"},
 {id:"V3-q19", topic:"VC/PC", difficulty:"difficult", stem:"In AC-PC with T<sub>I</sub> 0.6 s, flow is still well above zero at the end of inspiration. Lengthening T<sub>I</sub> to 1.0 s will:", choices:["Increase V<sub>T</sub>", "Decrease V<sub>T</sub>", "Not change V<sub>T</sub>", "Raise the set pressure"], answer:"A", explanation:"Flow still running means the lung hasn't equilibrated with the set pressure; more time = more volume.", reference:"Tier 3 · AC-PC"},
 {id:"V3-q20", topic:"Breath", difficulty:"average", stem:"Which is a spontaneous breath type?", choices:["Pressure support", "Pressure control", "Volume control", "A PRVC breath"], answer:"A", explanation:"Patient-triggered and patient-cycled.", reference:"Tier 3"},
 {id:"V3-q21", topic:"NIV", difficulty:"difficult", stem:"Hypoxaemic pneumonia on NIV: exhaled V<sub>T</sub> 12 mL/kg PBW, RR 30. This suggests:", choices:["High risk of NIV failure and possible self-inflicted lung injury; consider intubation", "Excellent response", "Hypoventilation", "A leak only"], answer:"A", explanation:"Large V<sub>T</sub> on NIV in hypoxaemic failure (> ≈ 9–9.5 mL/kg) predicts failure.", reference:"Tier 3"}
]
});
