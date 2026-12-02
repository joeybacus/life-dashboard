/* Mechanical Ventilation Path — Tier 10: Advanced and mastery. Format notes at the top of mv-L0.js.
   Questions with a fig:"name" show that graph above the stem (names from mv-svg.js). */
MECHVENT.addLevel({
id:"V10", title:"Advanced and mastery", mins:90,

objectives:[
 "Set up, adjust and wean APRV, and know its risks",
 "Use oesophageal pressure to separate lung from chest wall and set PEEP by transpulmonary pressure",
 "Individualize PEEP with the stress index, driving pressure, recruitability and EIT",
 "Measure respiratory drive and effort with P0.1 and the occlusion pressure, and protect the lung and the diaphragm",
 "Calculate mechanical power and the simpler 4ΔP + RR",
 "Describe NAVA, PAV+, closed-loop modes, ECCO₂R and the ventilator on VV-ECMO",
 "Name any waveform pattern on sight and manage integrated cases"
],

lessons:[
{h:"APRV (airway pressure release ventilation)", short:"APRV", blocks:[
 {svg:"aprv"},
 {p:"APRV is time-cycled pressure control with a very long inspiration and a very short release, in which the patient can breathe spontaneously at any time (an open-lung, inverse-ratio strategy)."},
 {tbl:{head:["Setting", "Typical start", "Notes"], rows:[
  ["P<sub>high</sub>", "≈ the previous plateau (20–30), ≤ 30–35", "Main determinant of mean airway pressure (oxygenation)"],
  ["P<sub>low</sub>", "0", "The short T<sub>low</sub> traps gas, so end-expiratory pressure stays well above 0"],
  ["T<sub>high</sub>", "4–6 s", ""],
  ["T<sub>low</sub>", "0.4–0.8 s (restrictive: shorter; obstructive: longer)", "Set so the release ends at ≈ 50–75% of peak expiratory flow"],
  ["Release volume", "Watch it: ≈ 4–8 mL/kg", "Grows as compliance improves"],
  ["Weaning", "‘Drop and stretch’: ↓ P<sub>high</sub> 1–2 cmH₂O and ↑ T<sub>high</sub> 0.5–2 s at a time", "Until CPAP ≈ 10–12 and then PS/extubation"]
 ]}},
 {ul:["<b>Oxygenation</b>: ↑ P<sub>high</sub> or T<sub>high</sub> (raises mean pressure). <b>CO₂</b>: ↑ release frequency (shorter T<sub>high</sub>), ↑ P<sub>high</sub> (bigger release volume), allow more spontaneous breathing, or lengthen T<sub>low</sub> slightly.", "Evidence: improves oxygenation; no consistent mortality benefit over low-V<sub>T</sub> ventilation. Use in experienced centres."]},
 {trap:"In APRV the tidal (release) volume and the patient's spontaneous breaths at P<sub>high</sub> are not limited: vigorous breathing on top of a high pressure can produce very large transpulmonary pressures. Auto-PEEP is intended but not measured on the screen."}
]},
{h:"Oesophageal manometry: lung vs chest wall", short:"Oesophageal pressure", blocks:[
 {svg:"pes"},
 {p:"An oesophageal balloon catheter measures oesophageal pressure (Pes), a surrogate for pleural pressure. Then:"},
 {tbl:{head:["Measure", "Formula", "Target (VERIFY against your protocol)"], rows:[
  ["Transpulmonary pressure (P<sub>L</sub>)", "P<sub>aw</sub> − Pes", ""],
  ["End-expiratory P<sub>L</sub>", "PEEP<sub>total</sub> − Pes<sub>end-exp</sub>", "0 to +5 cmH₂O (keep alveoli open)"],
  ["End-inspiratory P<sub>L</sub> (direct)", "Pplat − Pes<sub>end-insp</sub>", "< ≈ 15–20"],
  ["End-inspiratory P<sub>L</sub> (elastance-derived)", "Pplat × (E<sub>L</sub> ÷ E<sub>RS</sub>)", "< ≈ 20–25"],
  ["Lung elastance E<sub>L</sub>", "E<sub>RS</sub> − E<sub>CW</sub>; E<sub>CW</sub> = ΔPes ÷ V<sub>T</sub>", "Chest wall often 20–40% of total; more in obesity, abdominal hypertension"],
  ["Driving transpulmonary pressure", "ΔP<sub>L</sub> = ΔP<sub>aw</sub> − ΔPes", "< ≈ 10–12"]
 ]}},
 {ul:["Best use: obese patients, abdominal hypertension, chest wall disease, refractory hypoxaemia, and to measure patient effort (ΔPes swing).", "EPVent-2 (2019): Pes-guided PEEP did not reduce mortality overall versus a high-PEEP table; post-hoc analyses suggested benefit when end-expiratory P<sub>L</sub> stayed close to 0.", "Validate the position (occlusion test: ΔPes/ΔPaw ≈ 1 during an effort against a closed airway) and fill volume before trusting the numbers."]}
]},
{h:"Individualizing PEEP", short:"PEEP titration", blocks:[
 {svg:"stress"},
 {tbl:{head:["Method", "How", "What you aim for"], rows:[
  ["Stress index", "VC, square flow, passive: shape of pressure–time during inspiration (P = a·t<sup>b</sup> + c)", "b ≈ 0.9–1.1 (linear). b < 0.9 → recruitment: ↑ PEEP. b > 1.1 → overdistension: ↓ PEEP or V<sub>T</sub>"],
  ["Driving pressure / compliance", "Decremental PEEP trial (e.g. from 20 down by 2 every few min at fixed V<sub>T</sub>)", "PEEP with the best compliance (lowest ΔP), then a couple above"],
  ["Recruitment-to-inflation ratio (R/I)", "Single-breath PEEP drop (e.g. 15 → 5) measuring the volume released vs expected", "R/I ≥ 0.5 suggests recruitable lung: higher PEEP. < 0.5: lower PEEP"],
  ["Oesophageal pressure", "End-expiratory P<sub>L</sub>", "0 to +5"],
  ["Electrical impedance tomography (EIT)", "Bedside regional ventilation imaging during a PEEP trial", "PEEP near the crossing of collapse and overdistension curves"],
  ["PEEP/FiO₂ tables", "Tier 6", "Simple, protocolized"]
 ]}},
 {key:"No method has clearly beaten the others for survival. Use one consistently, and always check that raising PEEP lowered (or didn't raise) the driving pressure and didn't drop the blood pressure."}
]},
{h:"Drive and effort: protect the lung and the diaphragm", short:"P0.1, Pocc", blocks:[
 {svg:"pocc"},
 {p:"A patient breathing hard on a ventilator can injure their own lungs (patient self-inflicted lung injury, P-SILI) through large transpulmonary swings and pendelluft, and their diaphragm can be injured by both too little effort (disuse atrophy) and too much (load-induced injury). Measure it:"},
 {tbl:{head:["Measure", "How", "Reading (approximate; VERIFY)"], rows:[
  ["P0.1", "Airway pressure drop 100 ms into an effort against an occluded airway (many ventilators measure it automatically)", "≈ 1–3.5 cmH₂O typical; > 3.5–4 high drive (P-SILI risk, weaning failure); < 1 low drive (over-assisted/over-sedated)"],
  ["ΔPocc", "Largest drop in airway pressure during an end-expiratory hold", "Predicted Pmus ≈ 0.75 × |ΔPocc|; dynamic P<sub>L</sub> ≈ (Ppeak − PEEP) + 0.66 × |ΔPocc|"],
  ["Pmus target", "From ΔPocc or ΔPes", "Roughly 3–10 cmH₂O (enough to keep the diaphragm working, not so much as to injure)"],
  ["Pressure muscle index (PMI)", "Inspiratory hold on PS: Pplat − (PEEP + PS)", "Higher values mean more inspiratory effort"],
  ["ΔPes swing", "Oesophageal pressure swing during effort", "Large negative swings (> 10–15) = high effort"]
 ]}},
 {pearl:"High drive is a clinical clue in itself: in hypoxaemic patients on HFNC or NIV, a large oesophageal swing or a big V<sub>T</sub> predicts failure. On the ventilator, treat the drive (fever, acidosis, pain, anxiety, hypoxaemia) before adding sedation, and consider partial neuromuscular blockade only in specialist settings."}
]},
{h:"Mechanical power", short:"Mechanical power", blocks:[
 {p:"Mechanical power combines everything that delivers energy to the lung each minute: V<sub>T</sub>, rate, pressures and flow."},
 {tbl:{head:["Formula", "Notes"], rows:[
  ["MP (J/min) ≈ 0.098 × RR × V<sub>T</sub>(L) × (Ppeak − ½ × ΔP)", "Simplified Gattinoni equation for VC"],
  ["(4 × ΔP) + RR", "Simple bedside combination (Costa et al. 2021): ΔP counts four times as much as rate"],
  ["Threshold", "MP > ≈ 17 J/min associated with higher mortality in observational data (VERIFY); normalizing to lung size (per compliance or PBW) may be better"]
 ]}},
 {p:"<b>Example</b>: RR 25, V<sub>T</sub> 0.42 L, Ppeak 32, Pplat 26, PEEP 12 → ΔP 14. MP = 0.098 × 25 × 0.42 × (32 − 7) ≈ 25.7 J/min (high). 4 × 14 + 25 = 81. Options: lower the rate if CO₂ allows, lower ΔP (V<sub>T</sub>, PEEP that recruits), lower flow (Ppeak), prone, ECCO₂R."}
]},
{h:"Advanced and closed-loop modes, ECCO₂R and ECMO", short:"Advanced modes, ECMO", blocks:[
 {tbl:{head:["Mode", "Idea", "Notes"], rows:[
  ["NAVA (neurally adjusted ventilatory assist)", "A special NG tube reads the diaphragm's electrical activity (Edi); support = NAVA level × Edi, triggered and cycled by Edi", "Excellent synchrony; Edi also monitors drive (rising Edi = rising load)"],
  ["PAV+ (proportional assist)", "Measures R and C every few breaths; supports a set % of the patient's work in proportion to effort", "Typical 50–70% assist; synchrony and comfort; needs intact drive"],
  ["ASV / IntelliVent-ASV", "Target minute ventilation (% of predicted); the machine chooses V<sub>T</sub> and rate (Otis's least-work equation) and can adjust PEEP/FiO₂ from SpO₂/ETCO₂", "Automated; check the targets"],
  ["SmartCare/PS", "Automatically weans PS to keep rate, V<sub>T</sub> and ETCO₂ in a comfort zone and runs SBTs", "Helps where staff are stretched"]
 ]}},
 {h:"Extracorporeal support"},
 {tbl:{head:["", "Details"], rows:[
  ["ECCO₂R", "Low blood flow (≈ 0.3–1.5 L/min) removes CO₂ so V<sub>T</sub>/rate can be lowered. REST trial (2021): no benefit in ARDS"],
  ["VV-ECMO", "Oxygenation and CO₂ removal for severe ARDS. Blood flow (≈ 60–80 mL/kg/min) drives <b>oxygenation</b>; sweep gas flow drives <b>CO₂ removal</b>"],
  ["Lung rest on VV-ECMO", "Typical: Pplat ≤ 24–25, PEEP ≥ 10–15, rate 4–10 (EOLIA allowed up to 30), FiO₂ 0.3–0.5, V<sub>T</sub> as low as needed (often 2–4 mL/kg)"],
  ["VA-ECMO", "Cardiac (± respiratory) support. Watch differential hypoxaemia (Harlequin): with femoral return and native lung failure, the upper body gets poorly oxygenated blood from the heart. Check right-hand SpO₂ / ABG"]
 ]}}
]},
{h:"Name that waveform", short:"Waveform gallery", blocks:[
 {p:"Cover the answer and name each pattern, then say the fix. Tap ‘Name it’ to check."},
 {gallery:[
  {fig:"autopeep", name:"Auto-PEEP", why:"Expiratory flow never reaches zero; the hold shows total PEEP above set. ↓ rate, ↓ V<sub>T</sub>, ↑ flow, bronchodilators."},
  {fig:"ineff", name:"Ineffective triggering", why:"Humps on expiratory flow without breaths. ↓ auto-PEEP, external PEEP, ↓ PS, ↓ sedation."},
  {fig:"double", name:"Double triggering", why:"Two stacked breaths. ↑ T<sub>I</sub>, ↑ V<sub>T</sub> if safe, PC/PS."},
  {fig:"autotrig", name:"Auto-triggering", why:"Fast rate, no trigger dips, oscillations. Less sensitive trigger, fix leak/water."},
  {fig:"leak", name:"Leak", why:"Volume never back to zero. Cuff, tube position, BPF."},
  {fig:"secret", name:"Secretions / water in circuit", why:"Sawtooth on expiration. Suction, drain."},
  {fig:"reverse", name:"Reverse triggering", why:"Effort entrained a fixed delay after each machine breath. Adjust sedation, rate, T<sub>I</sub>."},
  {fig:"aprv", name:"APRV", why:"Long P<sub>high</sub>, brief releases, spontaneous breaths on top."},
  {fig:"holds", name:"Inspiratory and expiratory holds", why:"Peak vs plateau (resistance), and end-expiratory hold (total PEEP)."},
  {fig:"modes_prvc", name:"PRVC adapting", why:"Pressure stepping up breath by breath to the target V<sub>T</sub>."}
 ]}
]},
{h:"Integrated cases", short:"Cases", blocks:[
 {h:"Case 1: the crashing asthmatic"},
 {p:"28-year-old, intubated for status asthmaticus, bagged vigorously. On AC-VC 500 × 22, flow 50, PEEP 5. BP 70/40, Ppeak 55, Pplat 34, expiratory flow not reaching zero."},
 {key:"Dynamic hyperinflation. Disconnect for 20–30 s (BP rises). Then rate 10, flow 80–100, PEEP 0–5, check auto-PEEP and Pplat, continuous bronchodilators, steroids, magnesium, ketamine; accept PaCO₂ 70–90 if pH ≥ 7.15–7.20. If BP doesn't recover on disconnection: bilateral pneumothorax?"},
 {h:"Case 2: worsening ARDS"},
 {p:"Pneumonia, day 2. PBW 70 kg. AC-VC 560 × 20, PEEP 8, FiO₂ 0.8. PaO₂ 60, Pplat 33, pH 7.31, PaCO₂ 50."},
 {key:"V<sub>T</sub> is 8 mL/kg with Pplat 33: reduce to 420 (6 mL/kg), raise rate to ≈ 26–28 to hold the PaCO₂. P/F 75 (severe): higher PEEP per table (FiO₂ 0.8 → PEEP 14 lower table, or 20–22 higher table, watching ΔP and BP), prone ≥ 16 h, short NMB course if dyssynchronous; ECMO referral if P/F < 80 persists > 6 h."},
 {h:"Case 3: the sudden high-pressure alarm"},
 {p:"Day 5, VC: Ppeak 45 (was 28), Pplat 22 (was 21), SpO₂ 89%, coarse sounds, sawtooth on expiratory flow."},
 {key:"Resistance problem (gap 23): secretions/plug. Suction (consider saline, bronchoscopy), check for biting and kinks, change a wet HME. Not a pneumothorax (plateau unchanged)."},
 {h:"Case 4: the patient who ‘breathes’ at 34"},
 {p:"Post-cardiac-surgery, sedated, set rate 12, total 34, no trigger dips, hyperdynamic heart, flow trigger 0.5 L/min, pH 7.56."},
 {key:"Auto-triggering from cardiac oscillations: set the trigger to 2–3 L/min (and check for leaks/water)."},
 {h:"Case 5: the failing SBT"},
 {p:"COPD, day 6. PS 5/PEEP 5: after 15 min, RR 32, V<sub>T</sub> 260, BP 185/100, wheeze, crackles, SpO₂ 89%."},
 {key:"RSBI 123; failed SBT with features of weaning-induced pulmonary oedema. Return to full support; diuretics/nitrates, echo, BNP; plan extubation to NIV once a trial is passed."},
 {h:"Case 6: DKA intubation"},
 {p:"Before intubation: RR 38, pH 7.02, PaCO₂ 14, HCO₃⁻ 4. Set AC-VC 450 × 14. Post-intubation gas: pH 6.85, PaCO₂ 35. BP falling."},
 {key:"Loss of compensation: expected PaCO₂ 14 ± 2. Raise the rate to ≈ 30–35 and V<sub>T</sub> to ≈ 8 mL/kg; recheck in 20 min; bicarbonate may be considered; avoid intubation in such patients whenever possible."},
 {h:"Case 7: obese and hypoxaemic"},
 {p:"BMI 52, post-op. PEEP 5, FiO₂ 0.7, SpO₂ 89%, Pplat 28, basal atelectasis."},
 {key:"Too little PEEP for the chest-wall load. Sit up (reverse Trendelenburg), recruit gently, raise PEEP to 12–16 checking ΔP and BP; oesophageal pressure if available (target P<sub>L,exp</sub> 0 to +5)."},
 {h:"Case 8: APRV and rising PaCO₂"},
 {p:"APRV P<sub>high</sub> 28, T<sub>high</sub> 5.5, T<sub>low</sub> 0.5, heavily sedated, no spontaneous breaths. PaCO₂ 70."},
 {key:"APRV relies on releases and spontaneous breathing for CO₂ clearance. Lighten sedation to allow spontaneous breaths, increase the release rate (shorten T<sub>high</sub> to ≈ 4), and check that the release ends at ≈ 50–75% of peak expiratory flow (lengthen T<sub>low</sub> slightly if trapping excessively)."}
]}
],

numbers:[
 {h:"APRV", head:["Setting", "Start"], rows:[["P<sub>high</sub>", "≈ previous Pplat, ≤ 30–35"], ["P<sub>low</sub>", "0"], ["T<sub>high</sub>", "4–6 s"], ["T<sub>low</sub>", "0.4–0.8 s"], ["Release end", "≈ 50–75% of peak expiratory flow"], ["Wean", "↓ P<sub>high</sub> 1–2, ↑ T<sub>high</sub> 0.5–2 s (drop and stretch)"]]},
 {h:"Oesophageal pressure (VERIFY)", head:["Measure", "Target"], rows:[["P<sub>L</sub> end-expiration", "0 to +5"], ["P<sub>L</sub> end-inspiration (direct)", "< ≈ 15–20"], ["P<sub>L</sub> end-insp (elastance-derived)", "< ≈ 20–25"], ["ΔP<sub>L</sub>", "< ≈ 10–12"], ["Occlusion test", "ΔPes/ΔPaw ≈ 0.8–1.2"]]},
 {h:"Drive and effort (VERIFY)", head:["Measure", "Range"], rows:[["P0.1", "≈ 1–3.5 typical; > 3.5–4 high; < 1 low"], ["Pmus (predicted)", "≈ 0.75 × |ΔPocc|; aim ≈ 3–10"], ["Dynamic P<sub>L</sub>", "(Ppeak − PEEP) + 0.66 × |ΔPocc|"], ["Stress index", "0.9–1.1 ideal"], ["R/I ratio", "≥ 0.5 recruitable"]]},
 {h:"Mechanical power", head:["Formula / value", "Note"], rows:[["0.098 × RR × V<sub>T</sub> × (Ppeak − ½ΔP)", "J/min, VC"], ["> ≈ 17 J/min", "Associated with harm"], ["4ΔP + RR", "ΔP weighs 4× rate"]]},
 {h:"ECMO", head:["Item", "Value"], rows:[["VV blood flow", "≈ 60–80 mL/kg/min (oxygenation)"], ["Sweep gas", "CO₂ removal"], ["Rest settings", "Pplat ≤ 24–25, PEEP 10–15, RR 4–10, FiO₂ 0.3–0.5"], ["EOLIA criteria", "P/F < 50 (3 h), < 80 (6 h), pH < 7.25 + PaCO₂ ≥ 60 (6 h)"]]}
],

cards:[
 {id:"V10-c01", topic:"APRV", front:"APRV starting settings", back:"P<sub>high</sub> ≈ prior Pplat (≤ 30–35), P<sub>low</sub> 0, T<sub>high</sub> 4–6 s, T<sub>low</sub> 0.4–0.8 s (release ends at 50–75% of peak expiratory flow)."},
 {id:"V10-c02", topic:"APRV", front:"APRV weaning", back:"Drop and stretch: ↓ P<sub>high</sub> 1–2 and ↑ T<sub>high</sub> 0.5–2 s until CPAP."},
 {id:"V10-c03", topic:"APRV", front:"APRV: to lower PaCO₂", back:"More releases (shorter T<sub>high</sub>), higher P<sub>high</sub>, more spontaneous breathing (less sedation), slightly longer T<sub>low</sub>."},
 {id:"V10-c04", topic:"Pes", front:"Transpulmonary pressure", back:"P<sub>L</sub> = P<sub>aw</sub> − P<sub>es</sub>; end-expiratory target 0 to +5."},
 {id:"V10-c05", topic:"Pes", front:"When is oesophageal pressure most useful?", back:"Obesity, abdominal hypertension, chest wall disease, refractory hypoxaemia, measuring effort."},
 {id:"V10-c06", topic:"PEEP", front:"Stress index interpretation", back:"b < 0.9 tidal recruitment (↑ PEEP); b ≈ 1 fine; b > 1.1 overdistension (↓ PEEP/V<sub>T</sub>)."},
 {id:"V10-c07", topic:"PEEP", front:"R/I ratio meaning", back:"Recruitment-to-inflation ≥ 0.5 = recruitable lung, favour higher PEEP."},
 {id:"V10-c08", topic:"Drive", front:"P0.1 interpretation", back:"≈ 1–3.5 usual; > 3.5–4 high drive; < 1 over-assist/over-sedation."},
 {id:"V10-c09", topic:"Drive", front:"Pmus from an occlusion", back:"Predicted Pmus ≈ 0.75 × |ΔPocc|."},
 {id:"V10-c10", topic:"Drive", front:"P-SILI", back:"Patient self-inflicted lung injury: vigorous effort → large transpulmonary swings, pendelluft, oedema."},
 {id:"V10-c11", topic:"Power", front:"Mechanical power formula (VC)", back:"0.098 × RR × V<sub>T</sub>(L) × (Ppeak − ½ΔP) J/min; > ≈ 17 associated with harm."},
 {id:"V10-c12", topic:"Modes", front:"NAVA in one line", back:"Diaphragm electrical activity (Edi) triggers, scales and cycles the support."},
 {id:"V10-c13", topic:"Modes", front:"PAV+ in one line", back:"Support proportional to patient effort, as a % of work, using measured R and C."},
 {id:"V10-c14", topic:"ECMO", front:"VV-ECMO: what controls oxygenation and CO₂?", back:"Blood flow → oxygenation; sweep gas → CO₂ removal."},
 {id:"V10-c15", topic:"ECMO", front:"Harlequin syndrome", back:"VA-ECMO (femoral) with poor native lungs: upper body gets deoxygenated blood from the heart. Check right-hand SpO₂/ABG."}
],

questions:[
 {id:"V10-q01", topic:"Patterns", difficulty:"average", fig:"autopeep", stem:"Name the main abnormality:", choices:["Auto-PEEP", "Leak", "Double triggering", "Flow starvation"], answer:"A", explanation:"Expiratory flow doesn't return to zero; total PEEP above set on the hold.", reference:"Tier 10 · Gallery"},
 {id:"V10-q02", topic:"Patterns", difficulty:"average", fig:"ineff", stem:"Name the asynchrony:", choices:["Ineffective triggering", "Auto-triggering", "Reverse triggering", "Premature cycling"], answer:"A", explanation:"Expiratory flow humps without delivered breaths.", reference:"Tier 10"},
 {id:"V10-q03", topic:"Patterns", difficulty:"average", fig:"double", stem:"Name the asynchrony:", choices:["Double triggering", "Auto-PEEP only", "Leak", "Ineffective triggering"], answer:"A", explanation:"Two breaths stacked without exhalation between.", reference:"Tier 10"},
 {id:"V10-q04", topic:"Patterns", difficulty:"average", fig:"autotrig", stem:"Set rate 10, deeply sedated patient. Name it:", choices:["Auto-triggering", "Patient tachypnoea", "Double triggering", "Normal"], answer:"A", explanation:"Fast rate without trigger efforts.", reference:"Tier 10"},
 {id:"V10-q05", topic:"Patterns", difficulty:"easy", fig:"leak", stem:"Name the problem:", choices:["Leak", "Auto-PEEP", "Bronchospasm", "Flow starvation"], answer:"A", explanation:"Volume doesn't return to zero.", reference:"Tier 10"},
 {id:"V10-q06", topic:"Patterns", difficulty:"average", fig:"reverse", stem:"Deeply sedated early ARDS on VC. Name it:", choices:["Reverse triggering", "Auto-triggering", "Leak", "Delayed cycling"], answer:"A", explanation:"Effort follows each machine breath at a fixed delay.", reference:"Tier 10"},
 {id:"V10-q07", topic:"Patterns", difficulty:"average", fig:"starve", stem:"Right panel compared with left. Name the problem:", choices:["Flow starvation", "Overdistension", "Leak", "Auto-PEEP"], answer:"A", explanation:"Scooped inspiratory pressure in VC.", reference:"Tier 10"},
 {id:"V10-q08", topic:"APRV", difficulty:"average", stem:"APRV: the release ends when expiratory flow has fallen to 10% of its peak. Effect and fix:", choices:["Too much derecruitment; shorten T<sub>low</sub> so release ends at ≈ 50–75%", "Ideal", "Too much trapping; lengthen T<sub>low</sub>", "Raise P<sub>low</sub> to 15"], answer:"A", explanation:"The lung empties too far, alveoli collapse.", reference:"Tier 10 · APRV"},
 {id:"V10-q09", topic:"APRV", difficulty:"average", stem:"APRV: PaO₂ low; P<sub>high</sub> 26, T<sub>high</sub> 4.5. To improve oxygenation:", choices:["Increase P<sub>high</sub> or T<sub>high</sub> (raise mean airway pressure)", "Lengthen T<sub>low</sub> to 2 s", "Lower P<sub>high</sub>", "Increase sedation"], answer:"A", explanation:"Mean pressure drives oxygenation.", reference:"Tier 10"},
 {id:"V10-q10", topic:"Pes", difficulty:"difficult", stem:"PEEP 12, Pes end-expiration 17. End-expiratory transpulmonary pressure and action:", choices:["−5: alveoli likely collapsing; raise PEEP toward ≈ 17–20", "+5: lower PEEP", "29: overdistension", "0: ideal"], answer:"A", explanation:"P<sub>L,exp</sub> = 12 − 17 = −5.", reference:"Tier 10 · Oesophageal pressure"},
 {id:"V10-q11", topic:"Pes", difficulty:"difficult", stem:"Pplat 32, E<sub>RS</sub> 40, E<sub>CW</sub> 15 cmH₂O/L. Elastance-derived end-inspiratory P<sub>L</sub>:", choices:["20", "32", "12", "8"], answer:"A", explanation:"E<sub>L</sub> = 25; 32 × 25/40 = 20: acceptable despite Pplat 32.", reference:"Tier 10"},
 {id:"V10-q12", topic:"PEEP", difficulty:"average", fig:"stress", stem:"Which panel suggests the PEEP should be raised?", choices:["The left (concave down, b < 0.9)", "The middle (linear)", "The right (concave up, b > 1.1)", "None"], answer:"A", explanation:"Compliance improving during the breath = tidal recruitment.", reference:"Tier 10 · PEEP titration"},
 {id:"V10-q13", topic:"PEEP", difficulty:"average", stem:"A recruitment-to-inflation ratio of 0.3 suggests:", choices:["Poorly recruitable lung: favour lower PEEP", "Highly recruitable: high PEEP", "Pneumothorax", "Nothing"], answer:"A", explanation:"R/I < 0.5.", reference:"Tier 10"},
 {id:"V10-q14", topic:"Drive", difficulty:"average", stem:"On PS 10, P0.1 is 6 cmH₂O. Interpretation:", choices:["High respiratory drive: risk of P-SILI or failure; look for causes", "Over-assistance", "Normal", "Apnoea"], answer:"A", explanation:"> 3.5–4 is high.", reference:"Tier 10 · P0.1, Pocc"},
 {id:"V10-q15", topic:"Drive", difficulty:"difficult", stem:"ΔPocc −20 cmH₂O on PS 8 / PEEP 8 (Ppeak 16). Predicted Pmus and dynamic P<sub>L</sub>:", choices:["≈ 15 and ≈ 21: high effort", "≈ 5 and ≈ 8", "≈ 20 and ≈ 36", "≈ 0 and ≈ 8"], answer:"A", explanation:"Pmus ≈ 0.75 × 20 = 15; P<sub>L,dyn</sub> ≈ (16 − 8) + 0.66 × 20 ≈ 21.", reference:"Tier 10"},
 {id:"V10-q16", topic:"Power", difficulty:"average", stem:"RR 20, V<sub>T</sub> 0.5 L, Ppeak 30, Pplat 25, PEEP 10. Mechanical power:", choices:["≈ 22 J/min", "≈ 12 J/min", "≈ 5 J/min", "≈ 50 J/min"], answer:"A", explanation:"0.098 × 20 × 0.5 × (30 − 7.5) ≈ 22.", reference:"Tier 10 · Mechanical power"},
 {id:"V10-q17", topic:"Power", difficulty:"average", stem:"In the 4ΔP + RR rule, reducing ΔP by 2 is equivalent to reducing RR by:", choices:["8", "2", "4", "1"], answer:"A", explanation:"ΔP counts four times.", reference:"Tier 10"},
 {id:"V10-q18", topic:"Modes", difficulty:"average", stem:"NAVA triggers the ventilator using:", choices:["Diaphragm electrical activity (Edi)", "Airway pressure drop", "Flow", "Time"], answer:"A", explanation:"An NG catheter with electrodes.", reference:"Tier 10"},
 {id:"V10-q19", topic:"ECMO", difficulty:"average", stem:"On VV-ECMO the PaCO₂ is 60. The first ECMO change is to:", choices:["Increase the sweep gas flow", "Increase blood flow", "Increase ventilator rate to 35", "Increase FiO₂ on the ventilator"], answer:"A", explanation:"Sweep removes CO₂.", reference:"Tier 10"},
 {id:"V10-q20", topic:"ECMO", difficulty:"difficult", stem:"Femoral VA-ECMO for cardiogenic shock with pulmonary oedema; the heart is recovering. Right radial SpO₂ 82%, left foot 100%. Explanation:", choices:["Differential hypoxaemia (Harlequin): native output with poorly oxygenated blood perfuses the upper body", "Probe error", "Oxygenator failure", "Normal"], answer:"A", explanation:"Fix lungs/ventilator, raise ECMO flow, or convert to V-AV.", reference:"Tier 10"},
 {id:"V10-q21", topic:"Cases", difficulty:"difficult", stem:"Intubated asthmatic: BP 65/30 and Ppeak 60. After disconnection for 30 s the BP rises to 110/60. Most likely cause:", choices:["Dynamic hyperinflation (auto-PEEP)", "Tension pneumothorax", "Anaphylaxis", "Hypovolaemia only"], answer:"A", explanation:"Response to disconnection confirms gas trapping.", reference:"Tier 10 · Cases"},
 {id:"V10-q22", topic:"Cases", difficulty:"difficult", stem:"APRV patient heavily sedated with no spontaneous breaths; PaCO₂ 70. Best first change:", choices:["Lighten sedation to allow spontaneous breathing and increase the release frequency", "Increase P<sub>low</sub> to 10", "Lengthen T<sub>high</sub> to 8 s", "Paralyse"], answer:"A", explanation:"APRV clears CO₂ through releases and spontaneous breaths.", reference:"Tier 10"},
 {id:"V10-q23", topic:"ECMO", difficulty:"average", stem:"Typical ventilator ‘rest’ settings on VV-ECMO include:", choices:["Pplat ≤ 24–25, PEEP 10–15, low rate, FiO₂ 0.3–0.5", "Pplat 35, PEEP 5, rate 30", "V<sub>T</sub> 10 mL/kg", "Disconnected ventilator"], answer:"A", explanation:"Minimize VILI while ECMO does the gas exchange.", reference:"Tier 10"}
]
});
