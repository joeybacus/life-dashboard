/* Mechanical Ventilation Path — Tier 5: Waveforms and loops. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V5", title:"Waveforms and loops", mins:55,

objectives:[
 "Read the three scalars (pressure, flow and volume against time) with a fixed routine",
 "Tell a machine-triggered from a patient-triggered breath on the pressure trace",
 "Compare square and decelerating flow in volume control, and read flow in pressure modes",
 "Use the flow trace to judge whether inspiration and expiration are long enough",
 "Read pressure–volume loops: compliance, hysteresis, overdistension",
 "Read flow–volume loops: obstruction, bronchodilator response, leak and secretions"
],

lessons:[
{h:"The three scalars and a routine for reading them", short:"Scalars", blocks:[
 {p:"Most ventilators show three traces against time. Conventions: pressure up; flow <b>positive (above zero) = inspiration</b>, negative = expiration; volume rises during inspiration and falls back during expiration."},
 {svg:"vc_basic"},
 {ol:[
  "<b>Who started the breath?</b> A small negative dip in pressure (and a flicker of inspiratory flow) just before the breath = patient-triggered. No dip = machine (time) triggered.",
  "<b>What is controlled?</b> Square flow and a ramp-shaped pressure = volume control. Square pressure and decelerating flow = pressure control or support.",
  "<b>Is the pressure curve the right shape?</b> Smooth and convex in VC. Scooped (concave) = the patient is pulling: flow starvation. A spike at the end = active expiration.",
  "<b>Does inspiratory flow reach zero?</b> (PC/PS) If not, a longer T<sub>I</sub> would give more volume; if it reaches zero early and stays there, T<sub>I</sub> is longer than needed.",
  "<b>Does expiratory flow reach zero before the next breath?</b> If not: auto-PEEP.",
  "<b>Does volume return to zero?</b> If not: a leak (or the patient exhaling actively into a different baseline).",
  "<b>Anything extra?</b> Sawtooth (secretions, water), cardiac oscillations, extra breaths, missed efforts."
 ]},
 {key:"Read the flow trace first. Most of the useful information (auto-PEEP, asynchrony, inadequate T<sub>I</sub>, secretions, leaks) shows up there."}
]},
{h:"Volume control: square and decelerating flow", short:"VC shapes", blocks:[
 {svg:"square_ramp"},
 {tbl:{head:["", "Square (constant)", "Decelerating ramp"], rows:[
  ["T<sub>I</sub> for the same V<sub>T</sub> and peak flow", "Shorter", "About double"],
  ["Peak pressure", "Higher", "Lower"],
  ["Mean airway pressure", "Lower", "Higher (may help oxygenation)"],
  ["Best for", "Measuring resistance, plateau and stress index; obstructive disease (short T<sub>I</sub>)", "Comfort, more even gas distribution"]
 ]}},
 {pearl:"When you switch from square to ramp, check the I:E: the longer inspiration eats into expiratory time and can create auto-PEEP in an obstructed patient."}
]},
{h:"Pressure control and pressure support", short:"PC and PS shapes", blocks:[
 {svg:"modes_ps"},
 {ul:[
  "In PC and PS, the pressure is square (after the rise time) and the flow decelerates. The flow pattern is set by the patient's R and C, and by their own effort.",
  "<b>Flow reaching zero before the end of T<sub>I</sub></b> (PC): a zero-flow pause at the end. Lengthening T<sub>I</sub> adds no volume (but raises mean airway pressure).",
  "<b>Flow still high at the end of T<sub>I</sub></b>: the lung hasn't filled; a longer T<sub>I</sub> adds volume. In COPD this is expected and you may accept it to protect expiratory time.",
  "In PS, the breath ends at the ETS (e.g. 25% of peak flow). A slow decline (high resistance) makes breaths long; a fast decline (stiff lungs) makes them short.",
  "<b>Overshoot</b> at the start of the pressure square = rise time too fast. A slow sloping rise = rise time too slow."
 ]}
]},
{h:"Pressure–volume loops", short:"P–V loops", blocks:[
 {svg:"pv_loops"},
 {ul:[
  "Pressure on the x-axis, volume on the y-axis. In a passive breath, inspiration goes up the right-hand side and expiration comes down the left (counter-clockwise). A patient-triggered breath starts with a small loop to the left of PEEP (the trigger effort).",
  "The line joining the start and the top of the loop is the <b>dynamic compliance</b>: flatter (more to the right) = stiffer.",
  "The loop's width (hysteresis) is mostly resistive pressure: wider = more resistance or higher flow.",
  "<b>Beak</b> at the top right: pressure rising with little added volume = overdistension. Lower V<sub>T</sub> (or PEEP).",
  "A loop shifted entirely to the right without changing shape: higher PEEP or auto-PEEP."
 ]},
 {trap:"Dynamic loops include resistance, so they cannot show the true static inflection points. Lower and upper inflection points are measured with a slow (low-flow, < 10 L/min) inflation in a passive patient (Tier 8)."}
]},
{h:"Flow–volume loops", short:"F–V loops", blocks:[
 {svg:"fv_loops"},
 {ul:[
  "Volume on the x-axis, flow on the y-axis (here inspiration up; some ventilators draw it the other way, so check the axis).",
  "<b>Obstruction</b>: low, scooped expiratory limb. After a bronchodilator: a higher peak expiratory flow and a straighter limb (document the change).",
  "<b>Expiratory limb doesn't reach zero flow</b> before the loop closes: auto-PEEP.",
  "<b>Loop doesn't close</b> (expired volume < inspired): leak.",
  "<b>Sawtooth</b> on the expiratory limb: secretions or condensate."
 ]}
]},
{h:"Patterns you can spot at a glance", short:"Spot patterns", blocks:[
 {svg:"leak"},
 {svg:"secret"},
 {tbl:{head:["What you see", "Where", "Meaning"], rows:[
  ["Expiratory flow not back to zero", "Flow", "Auto-PEEP"],
  ["Volume not back to zero, drops vertically", "Volume", "Leak"],
  ["Scooped inspiratory pressure in VC", "Pressure", "Flow starvation (patient pulling)"],
  ["Hump on expiratory flow without a breath", "Flow", "Ineffective (missed) effort"],
  ["Two breaths back to back, no exhalation between", "All", "Double triggering"],
  ["Breaths with no trigger dip, faster than set", "All", "Auto-triggering"],
  ["Spike at the end of inspiration (PS)", "Pressure", "Delayed cycling: patient blowing out"],
  ["Sawtooth during expiration", "Flow/pressure", "Secretions or water in circuit"],
  ["Small ripples in time with the heart", "Flow", "Cardiac oscillations (can auto-trigger)"],
  ["Pressure spike, then breath ends abruptly", "Pressure", "High-pressure limit reached: cough, bite, kink"]
 ]}},
 {p:"Each of these is drawn and treated in Tier 7. Try making them yourself in the Simulator: raise the rate in the COPD patient, give the air-hungry patient a low flow, or set the flow trigger to 0.5 L/min."}
]}
],

numbers:[
 {h:"Reading the scalars", head:["Check", "Normal"], rows:[["Trigger dip", "Present only on patient-triggered breaths; small (≈ 1–2 cmH₂O)"], ["VC pressure upstroke", "Smooth, convex"], ["End-expiratory flow", "Reaches zero before the next breath"], ["Volume", "Returns to zero every breath"], ["Peak − plateau at 60 L/min", "≈ 5–10 cmH₂O"]]},
 {h:"Square vs ramp (same V<sub>T</sub> and peak flow)", head:["", "Square", "Ramp"], rows:[["T<sub>I</sub>", "V<sub>T</sub>/flow", "≈ 2 × V<sub>T</sub>/flow"], ["Ppeak", "Higher", "Lower"], ["Pmean", "Lower", "Higher"]]},
 {h:"Loops", head:["Finding", "Meaning"], rows:[["P–V beak", "Overdistension"], ["P–V flatter", "Lower compliance"], ["P–V wider", "More resistance/flow"], ["F–V scooped expiration", "Obstruction"], ["F–V not closing", "Leak"]]}
],

cards:[
 {id:"V5-c01", topic:"Scalars", front:"Patient-triggered vs time-triggered breath on the pressure trace", back:"Patient: small negative dip before the breath. Time: no dip."},
 {id:"V5-c02", topic:"Scalars", front:"Square flow + rising pressure ramp = which mode type?", back:"Volume control."},
 {id:"V5-c03", topic:"Scalars", front:"Square pressure + decelerating flow = which mode type?", back:"Pressure control or pressure support."},
 {id:"V5-c04", topic:"Scalars", front:"Expiratory flow not reaching zero", back:"Auto-PEEP."},
 {id:"V5-c05", topic:"Scalars", front:"Volume trace not returning to zero", back:"Leak."},
 {id:"V5-c06", topic:"Scalars", front:"Scooped (concave) pressure in VC inspiration", back:"Flow starvation: patient demand > set flow."},
 {id:"V5-c07", topic:"PC", front:"PC: flow reaches zero early and stays there", back:"T<sub>I</sub> is longer than needed: more T<sub>I</sub> won't add volume."},
 {id:"V5-c08", topic:"VC", front:"Effect of switching square → ramp (same peak flow)", back:"T<sub>I</sub> roughly doubles, peak pressure falls, mean airway pressure rises."},
 {id:"V5-c09", topic:"Loops", front:"Beak on the P–V loop", back:"Overdistension: lower V<sub>T</sub> or PEEP."},
 {id:"V5-c10", topic:"Loops", front:"P–V loop flatter (rotated toward the pressure axis)", back:"Lower compliance."},
 {id:"V5-c11", topic:"Loops", front:"Scooped expiratory limb on the F–V loop", back:"Airflow obstruction (asthma, COPD)."},
 {id:"V5-c12", topic:"Loops", front:"Sawtooth on the expiratory flow", back:"Secretions or water in the circuit: suction, drain."},
 {id:"V5-c13", topic:"Scalars", front:"The single most informative trace", back:"Flow against time."}
],

questions:[
 {id:"V5-q01", topic:"Scalars", difficulty:"easy", stem:"A small negative pressure deflection just before each breath means the breath was:", choices:["Patient-triggered", "Time-triggered", "Leaking", "Volume-cycled"], answer:"A", explanation:"The patient's effort drops the airway pressure to trigger.", reference:"Tier 5 · Scalars"},
 {id:"V5-q02", topic:"Scalars", difficulty:"easy", stem:"Square inspiratory flow with a ramp-shaped rising pressure indicates:", choices:["Volume control", "Pressure control", "Pressure support", "CPAP"], answer:"A", explanation:"Constant flow, pressure rises as the lung fills.", reference:"Tier 5"},
 {id:"V5-q03", topic:"Scalars", difficulty:"average", stem:"Expiratory flow is still −20 L/min when the next breath starts. This means:", choices:["Auto-PEEP / air trapping", "A leak", "Normal ventilation", "Secretions"], answer:"A", explanation:"Exhalation is incomplete.", reference:"Tier 5"},
 {id:"V5-q04", topic:"Scalars", difficulty:"average", stem:"The volume trace rises to 500 mL and falls only to 150 mL before dropping vertically to zero at the next breath. This is:", choices:["A leak of ≈ 150 mL", "Auto-PEEP", "Double triggering", "Normal"], answer:"A", explanation:"Exhaled volume less than inspired; the ventilator resets the trace.", reference:"Tier 5"},
 {id:"V5-q05", topic:"Scalars", difficulty:"average", stem:"In VC, the inspiratory pressure curve is concave (scooped) and dips toward PEEP. Most likely:", choices:["Patient demand exceeds the set flow (flow starvation)", "Overdistension", "Bronchospasm", "Leak"], answer:"A", explanation:"The patient's effort pulls pressure down; raise flow or change mode.", reference:"Tier 5"},
 {id:"V5-q06", topic:"PC", difficulty:"average", stem:"In PC with T<sub>I</sub> 1.5 s, flow reaches zero at 0.7 s and stays at zero. Shortening T<sub>I</sub> to 0.9 s will:", choices:["Keep V<sub>T</sub> about the same and lengthen expiration", "Halve V<sub>T</sub>", "Raise the peak pressure", "Cause auto-PEEP"], answer:"A", explanation:"The extra 0.8 s added nothing but a pause.", reference:"Tier 5 · PC and PS shapes"},
 {id:"V5-q07", topic:"PC", difficulty:"average", stem:"In PC, inspiratory flow is still high when T<sub>I</sub> ends. To increase V<sub>T</sub> without raising pressure:", choices:["Lengthen T<sub>I</sub>", "Shorten T<sub>I</sub>", "Lower PEEP", "Increase the rise time"], answer:"A", explanation:"More time lets the lung fill toward the set pressure.", reference:"Tier 5"},
 {id:"V5-q08", topic:"VC", difficulty:"average", stem:"Switching VC from square to decelerating flow at the same peak flow and V<sub>T</sub> will:", choices:["Lengthen T<sub>I</sub> and lower peak pressure", "Shorten T<sub>I</sub>", "Raise peak pressure", "Lower mean airway pressure"], answer:"A", explanation:"Ramp delivers the same volume more slowly at the end.", reference:"Tier 5 · VC shapes"},
 {id:"V5-q09", topic:"Loops", difficulty:"easy", stem:"A ‘beak’ at the top of the pressure–volume loop indicates:", choices:["Overdistension", "Recruitment", "Leak", "Auto-PEEP"], answer:"A", explanation:"Pressure rises without matching volume.", reference:"Tier 5 · P–V loops"},
 {id:"V5-q10", topic:"Loops", difficulty:"average", stem:"Over a day, the P–V loop rotates toward the pressure axis (flatter) at the same V<sub>T</sub>. This means:", choices:["Compliance has fallen", "Compliance has improved", "Resistance has fallen", "A leak"], answer:"A", explanation:"More pressure is needed for the same volume.", reference:"Tier 5"},
 {id:"V5-q11", topic:"Loops", difficulty:"average", stem:"The P–V loop becomes much wider without changing its slope. Most likely:", choices:["Increased airway resistance or higher flow", "Lower compliance", "Overdistension", "Lower PEEP"], answer:"A", explanation:"Hysteresis reflects resistive pressure.", reference:"Tier 5"},
 {id:"V5-q12", topic:"Loops", difficulty:"average", stem:"Before and after salbutamol, the F–V loop's expiratory limb becomes taller and less scooped. This shows:", choices:["A bronchodilator response", "A new leak", "Overdistension", "Worsening obstruction"], answer:"A", explanation:"Higher peak expiratory flow, less flow limitation.", reference:"Tier 5 · F–V loops"},
 {id:"V5-q13", topic:"Loops", difficulty:"average", stem:"The F–V loop doesn't close: the expiratory limb ends at a lower volume than the start. This means:", choices:["A leak", "Bronchospasm", "Normal", "Auto-triggering"], answer:"A", explanation:"Less comes out than went in.", reference:"Tier 5"},
 {id:"V5-q14", topic:"Scalars", difficulty:"easy", stem:"A coarse sawtooth on the expiratory flow trace suggests:", choices:["Secretions or water in the circuit", "Auto-PEEP", "Leak", "Overdistension"], answer:"A", explanation:"Suction and drain the tubing.", reference:"Tier 5"},
 {id:"V5-q15", topic:"Scalars", difficulty:"average", stem:"A pressure overshoot spike at the start of each PS breath suggests:", choices:["Rise time too fast", "Rise time too slow", "ETS too high", "Leak"], answer:"A", explanation:"Slow the rise a little.", reference:"Tier 5"},
 {id:"V5-q16", topic:"Scalars", difficulty:"average", stem:"Which trace is most useful for detecting most asynchronies?", choices:["Flow–time", "Volume–time", "Pressure–volume loop", "SpO₂"], answer:"A", explanation:"Flow shows efforts, auto-PEEP, cycling and triggering.", reference:"Tier 5"},
 {id:"V5-q17", topic:"Loops", difficulty:"difficult", stem:"Why can't a routine dynamic P–V loop show the true lower inflection point?", choices:["Resistive pressure from flow distorts it; a slow (< 10 L/min) passive inflation is needed", "Ventilators can't display loops", "The PEEP hides it", "The x-axis is volume"], answer:"A", explanation:"Static or quasi-static curves remove flow-related pressure.", reference:"Tier 5"},
 {id:"V5-q18", topic:"Scalars", difficulty:"average", stem:"Small regular ripples on the flow trace, at about 90/min, in a still patient. Most likely:", choices:["Cardiac oscillations", "Secretions", "Leak", "Hiccups"], answer:"A", explanation:"The heart beating against the lungs; can cause auto-triggering if the trigger is very sensitive.", reference:"Tier 5"},
 {id:"V5-q19", topic:"VC", difficulty:"average", stem:"Which flow pattern is needed to measure airway resistance accurately?", choices:["Constant (square) flow in VC", "Decelerating flow", "Pressure support", "Any"], answer:"A", explanation:"Resistance = ΔP/flow needs a known, constant flow.", reference:"Tier 5"},
 {id:"V5-q20", topic:"Scalars", difficulty:"difficult", stem:"In PS, the patient's breaths cycle off very early and inspiratory effort continues into ‘expiration’. Likely cause:", choices:["ETS set too high (premature cycling)", "ETS too low", "Auto-PEEP", "Leak"], answer:"A", explanation:"Lower the ETS (e.g. to 10–15%) or raise PS (Tier 7).", reference:"Tier 5"}
]
});
