/* Mechanical Ventilation Path — Tier 6: Adjusting to the blood gas. Format notes at the top of mv-L0.js. */
MECHVENT.addLevel({
id:"V6", title:"Adjusting to the blood gas", mins:60,

objectives:[
 "Change one thing at a time and know how long to wait before rechecking",
 "Calculate the new rate (or V<sub>T</sub>) to reach a target PaCO₂",
 "Apply the ARDSNet pH and plateau rules, and know when permissive hypercapnia is not allowed",
 "Raise and wean oxygenation with FiO₂ and PEEP, using the ARDSNet PEEP/FiO₂ tables",
 "Calculate and interpret the P/F ratio, S/F ratio and oxygenation index",
 "Recognize post-hypercapnic and contraction alkalosis on the ventilator and ventilate to the patient's own baseline"
],

lessons:[
{h:"How to adjust: one dial, then wait", short:"Approach", blocks:[
 {ol:[
  "<b>Name the problem</b>: oxygenation (PaO₂/SpO₂), ventilation (PaCO₂/pH), or both? Is the acid–base disturbance respiratory or metabolic (Tier 0)?",
  "<b>Pick the dial</b>: oxygenation → FiO₂ and PEEP (mean airway pressure). Ventilation → rate and V<sub>T</sub>.",
  "<b>Check the limits before you change</b>: Pplat ≤ 30, ΔP ≤ 15, V<sub>T</sub> 4–8 mL/kg, no auto-PEEP, blood pressure.",
  "<b>Change one thing</b>, by a sensible step.",
  "<b>Recheck</b>: PaCO₂ settles within ≈ 10–20 minutes, so an ABG at 20–30 min is fine. The full effect of a PEEP change on oxygenation can take longer (recruitment over 30–60 minutes); SpO₂ tells you sooner.",
  "<b>Trend</b> ETCO₂ and SpO₂ between gases."
 ]},
 {key:"PaO₂ goes with FiO₂ and PEEP. PaCO₂ goes with rate × V<sub>T</sub>. Keep those two pairs separate in your head and most adjustments become obvious."}
]},
{h:"Fixing the PaCO₂", short:"PaCO₂", blocks:[
 {p:"Because PaCO₂ × V̇A is constant (if CO₂ production and dead space don't change):"},
 {tbl:{head:["Formula", "Use"], rows:[
  ["<b>New rate = current rate × current PaCO₂ ÷ target PaCO₂</b>", "First choice: V<sub>T</sub> is usually already where you want it"],
  ["New V<sub>T</sub> = current V<sub>T</sub> × current PaCO₂ ÷ target PaCO₂", "Only if V<sub>T</sub> is below 6–8 mL/kg and Pplat/ΔP allow"]
 ]}},
 {p:"<b>Example</b>: rate 16, V<sub>T</sub> 450, PaCO₂ 55, target 40. New rate = 16 × 55 ÷ 40 = 22. Recheck the gas in 20–30 minutes and look at the flow trace for auto-PEEP at the higher rate."},
 {ul:[
  "The formula overestimates the benefit when V<sub>T</sub> is small (dead space is a bigger share of each breath) and when the rate becomes so high that expiration is cut short.",
  "Ventilator dead space (HME, long tubing) counts: removing 50–100 mL can lower the PaCO₂ without changing any setting.",
  "If the patient is breathing above the set rate, raising the set rate may change nothing: they are already there. Look at the total rate."
 ]},
 {h:"ARDSNet pH rules (goal pH 7.30–7.45)"},
 {tbl:{head:["pH", "Action"], rows:[
  ["> 7.45", "Lower the set rate if possible"],
  ["7.30–7.45", "No change"],
  ["7.15–7.30", "Raise the rate until pH > 7.30 or PaCO₂ < 25 (maximum rate 35)"],
  ["< 7.15", "Rate to 35. If still < 7.15, V<sub>T</sub> may be raised in 1 mL/kg steps (Pplat target may be exceeded); consider sodium bicarbonate"]
 ]}},
 {h:"Permissive hypercapnia"},
 {p:"Accepting a high PaCO₂ (pH down to ≈ 7.20, sometimes 7.15) to keep V<sub>T</sub> and pressures safe. Usually well tolerated. <b>Avoid or limit it</b> in raised intracranial pressure, severe pulmonary hypertension or right-ventricular failure (acidosis and CO₂ raise pulmonary vascular resistance), severe metabolic acidosis already present, uncontrolled arrhythmias or severe hyperkalaemia, and pregnancy (fetal acidosis)."},
 {trap:"Don't chase a normal PaCO₂ in a chronic CO₂ retainer. Their kidneys have built up bicarbonate; ventilating them to 40 causes a severe alkalaemia (pH 7.55+), arrhythmias and seizures, and makes weaning harder because they lose the retained bicarbonate. Target their usual PaCO₂ and a normal pH."}
]},
{h:"Fixing the oxygenation", short:"Oxygenation", blocks:[
 {ul:[
  "<b>Too high (PaO₂ > 100, SpO₂ 99–100%)</b>: lower FiO₂ first. Rough estimate: new FiO₂ = current FiO₂ × target PaO₂ ÷ current PaO₂ (works for V/Q problems, overestimates the fall when shunt is large).",
  "<b>Too low</b>: check the patient and the tube first (DOPES, Tier 7), then raise FiO₂ and/or PEEP. Suction, change position, treat bronchospasm, drain effusions, diurese oedema.",
  "<b>FiO₂ > 0.6 needed</b>: the problem is shunt. Raise PEEP (recruit), consider proning (P/F < 150), neuromuscular blockade for severe dyssynchrony (Tier 8)."
 ]},
 {h:"ARDSNet PEEP/FiO₂ tables (move one column at a time)"},
 {tbl:{head:["Lower PEEP / higher FiO₂", "", "", "", "", "", "", "", "", "", "", "", "", ""], rows:[
  ["FiO₂", "0.3", "0.4", "0.4", "0.5", "0.5", "0.6", "0.7", "0.7", "0.7", "0.8", "0.9", "0.9", "0.9 → 1.0"],
  ["PEEP", "5", "5", "8", "8", "10", "10", "10", "12", "14", "14", "14", "16", "18 → 18–24"]
 ]}},
 {tbl:{head:["Higher PEEP / lower FiO₂", "", "", "", "", "", "", "", "", "", "", "", "", ""], rows:[
  ["FiO₂", "0.3", "0.3", "0.3", "0.3", "0.3", "0.4", "0.4", "0.5", "0.5", "0.5–0.8", "0.8", "0.9", "1.0"],
  ["PEEP", "5", "8", "10", "12", "14", "14", "16", "16", "18", "20", "22", "22", "22–24"]
 ]}},
 {p:"The higher-PEEP table is often preferred in moderate–severe ARDS (P/F < 200) when the lung recruits (driving pressure falls with PEEP). Trials of higher vs lower PEEP overall showed no clear mortality difference, so individualize: watch ΔP, compliance, blood pressure (Tiers 8 and 10). VERIFY the exact table columns against your unit's copy."},
 {h:"Indices of oxygenation"},
 {tbl:{head:["Index", "Formula", "Interpretation"], rows:[
  ["P/F ratio", "PaO₂ ÷ FiO₂ (fraction)", "> 400 normal; ARDS (with PEEP ≥ 5): 200–300 mild, 100–200 moderate, ≤ 100 severe"],
  ["S/F ratio", "SpO₂ ÷ FiO₂ (when SpO₂ ≤ 97%)", "S/F 235 ≈ P/F 200; S/F 315 ≈ P/F 300"],
  ["Oxygenation index (OI)", "FiO₂ × Pmean × 100 ÷ PaO₂", "Accounts for pressure used; > 16 severe; > 25–40 consider rescue/ECMO (VERIFY thresholds)"],
  ["A–a gradient", "PAO₂ − PaO₂", "Normal ≈ age/4 + 4 on room air; rises with FiO₂"]
 ]}},
 {pearl:"P/F ratio depends on FiO₂ and PEEP: the same lung can look ‘moderate’ on PEEP 5 and ‘mild’ on PEEP 15. Always quote P/F with the PEEP it was measured on."}
]},
{h:"Weaning oxygen and PEEP", short:"Weaning settings", blocks:[
 {ol:["Wean <b>FiO₂</b> first, to ≤ 0.4–0.5, keeping the SpO₂ target.", "Then wean <b>PEEP</b> by 2 cmH₂O at a time, every few hours (or once or twice a day in ARDS), keeping SpO₂ on target. If SpO₂ falls after a PEEP drop, go back up: the lung has derecruited and needs time.", "Aim for FiO₂ ≤ 0.4–0.5 and PEEP ≤ 5–8 before a spontaneous breathing trial (Tier 9)."]},
 {trap:"Dropping PEEP from 14 to 8 in one step because ‘the FiO₂ is only 0.4’: the lung derecruits within minutes and it can take hours of higher PEEP to win it back."}
]},
{h:"Acid–base on the ventilator", short:"Acid–base", blocks:[
 {tbl:{head:["Problem", "Cause on the ICU", "Ventilator angle"], rows:[
  ["Metabolic acidosis", "Shock, lactate, DKA, renal failure, toxins", "Match the compensation (Winter's); a ‘normal’ PaCO₂ is too high. Treat the cause."],
  ["Metabolic alkalosis", "NG suction, diuretics (contraction), steroids, post-hypercapnia", "Causes hypoventilation and can delay weaning. Replace Cl⁻/K⁺, consider acetazolamide."],
  ["Post-hypercapnic alkalosis", "COPD ventilated to a normal PaCO₂", "Lower minute ventilation to the patient's baseline PaCO₂; target the pH, not the PaCO₂."],
  ["Respiratory alkalosis", "Over-ventilation, pain, anxiety, sepsis, auto-triggering", "Lower the set rate/V<sub>T</sub> if machine-driven; treat the drive if patient-driven; check the trigger."],
  ["Respiratory acidosis", "Under-ventilation, dead space, CO₂ production, auto-PEEP", "Rate × V<sub>T</sub>; remove dead space; treat fever; look for auto-PEEP."]
 ]}},
 {h:"Worked examples"},
 {tbl:{head:["Situation", "Gas", "Change"], rows:[
  ["AC-VC 450 × 16, PEEP 5, FiO₂ 0.4", "pH 7.26, PaCO₂ 56, PaO₂ 88", "Rate 16 × 56/40 ≈ 22. Oxygenation fine."],
  ["AC-VC 500 × 20 (total rate 20), FiO₂ 0.4", "pH 7.50, PaCO₂ 29, PaO₂ 95", "Rate 20 × 29/40 ≈ 15."],
  ["ARDS, FiO₂ 0.5, PEEP 8 (lower table)", "PaO₂ 52, SpO₂ 86%", "Next column: FiO₂ 0.5 / PEEP 10; check Pplat and ΔP."],
  ["FiO₂ 0.6, PEEP 10", "PaO₂ 140", "FiO₂ ≈ 0.6 × 90/140 ≈ 0.4."],
  ["COPD, AC 500 × 18", "pH 7.54, PaCO₂ 38, HCO₃⁻ 32", "Post-hypercapnic alkalosis: lower rate (e.g. 12) aiming PaCO₂ ≈ 50–55, pH 7.38–7.42."],
  ["ARDS, V<sub>T</sub> 6 mL/kg, rate 35", "pH 7.12, PaCO₂ 78", "Below 7.15 at max rate: reduce dead space (heated humidifier), consider V<sub>T</sub> +1 mL/kg if Pplat allows, bicarbonate, proning; check for auto-PEEP."],
  ["Septic shock, AC 450 × 14", "pH 7.14, PaCO₂ 42, HCO₃⁻ 14", "Expected PaCO₂ 29 ± 2: raise rate to ≈ 20 (14 × 42/29); treat shock."]
 ]}}
]}
],

numbers:[
 {h:"Formulas", head:["Formula", "Use"], rows:[["New RR = RR × PaCO₂ / target", "Ventilation"], ["New V<sub>T</sub> = V<sub>T</sub> × PaCO₂ / target", "Ventilation (if V<sub>T</sub> allows)"], ["New FiO₂ ≈ FiO₂ × target PaO₂ / PaO₂", "Weaning O₂ (no big shunt)"], ["P/F = PaO₂ / FiO₂", "Oxygenation"], ["OI = FiO₂ × Pmean × 100 / PaO₂", "Oxygenation vs pressure"], ["Expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2", "Metabolic acidosis"]]},
 {h:"ARDSNet targets", head:["Target", "Value"], rows:[["pH", "7.30–7.45"], ["Maximum rate", "35"], ["PaO₂ / SpO₂", "55–80 / 88–95%"], ["Pplat", "≤ 30"], ["V<sub>T</sub>", "6 mL/kg (4–8)"], ["Plateau rules", "> 30: ↓ V<sub>T</sub> 1 mL/kg (to 4). < 25 and V<sub>T</sub> < 6: ↑ V<sub>T</sub> 1 mL/kg"]]},
 {h:"ARDS severity (Berlin, PEEP ≥ 5)", head:["P/F", "Severity"], rows:[["200–300", "Mild"], ["100–200", "Moderate"], ["≤ 100", "Severe"]]},
 {h:"Timing", head:["Change", "Recheck"], rows:[["Rate / V<sub>T</sub>", "ABG at 20–30 min"], ["FiO₂", "SpO₂ within minutes"], ["PEEP", "SpO₂ in minutes; full effect 30–60 min"], ["PEEP wean", "2 cmH₂O at a time, hours apart"]]}
],

cards:[
 {id:"V6-c01", topic:"PaCO₂", front:"Rate formula for a target PaCO₂", back:"New RR = current RR × current PaCO₂ ÷ target PaCO₂."},
 {id:"V6-c02", topic:"PaCO₂", front:"ARDSNet pH goal and max rate", back:"pH 7.30–7.45; rate up to 35."},
 {id:"V6-c03", topic:"PaCO₂", front:"pH < 7.15 at rate 35 in ARDS: options", back:"V<sub>T</sub> +1 mL/kg steps (Pplat may exceed 30), bicarbonate, remove dead space, proning; check auto-PEEP."},
 {id:"V6-c04", topic:"PaCO₂", front:"Contraindications to permissive hypercapnia", back:"Raised ICP, severe pulmonary hypertension/RV failure, severe metabolic acidosis, pregnancy, dangerous arrhythmia/hyperkalaemia."},
 {id:"V6-c05", topic:"Oxygenation", front:"FiO₂ weaning estimate", back:"New FiO₂ ≈ current FiO₂ × target PaO₂ ÷ current PaO₂ (less reliable with shunt)."},
 {id:"V6-c06", topic:"Oxygenation", front:"Which do you wean first: FiO₂ or PEEP?", back:"FiO₂ (to ≤ 0.4–0.5), then PEEP by 2 at a time."},
 {id:"V6-c07", topic:"Oxygenation", front:"Lower PEEP table: FiO₂ 0.5 → which PEEPs?", back:"8 then 10."},
 {id:"V6-c08", topic:"Oxygenation", front:"Lower PEEP table: FiO₂ 0.7 → which PEEPs?", back:"10, 12, 14."},
 {id:"V6-c09", topic:"Indices", front:"P/F cut-offs for ARDS severity", back:"Mild 200–300, moderate 100–200, severe ≤ 100 (on PEEP ≥ 5)."},
 {id:"V6-c10", topic:"Indices", front:"Oxygenation index formula", back:"FiO₂ × mean airway pressure × 100 ÷ PaO₂."},
 {id:"V6-c11", topic:"Indices", front:"S/F equivalent of P/F 300", back:"≈ 315 (with SpO₂ ≤ 97%)."},
 {id:"V6-c12", topic:"Acid–base", front:"COPD ventilated to PaCO₂ 38: pH 7.55. What's wrong?", back:"Post-hypercapnic alkalosis: their kidneys retained HCO₃⁻. Lower V̇E toward their baseline PaCO₂."},
 {id:"V6-c13", topic:"Acid–base", front:"Septic: pH 7.14, PaCO₂ 42, HCO₃⁻ 14. Ventilator problem?", back:"PaCO₂ too high for the acidosis (expected 29 ± 2): increase minute ventilation."},
 {id:"V6-c14", topic:"Approach", front:"How long after a rate change to check the ABG?", back:"≈ 20–30 minutes."}
],

questions:[
 {id:"V6-q01", topic:"PaCO₂", difficulty:"easy", stem:"Rate 14, PaCO₂ 56. To reach PaCO₂ 40, set the rate to about:", choices:["20", "10", "28", "14"], answer:"A", explanation:"14 × 56/40 = 19.6.", reference:"Tier 6 · PaCO₂"},
 {id:"V6-q02", topic:"PaCO₂", difficulty:"easy", stem:"Rate 24, PaCO₂ 30, pH 7.50. To reach PaCO₂ 40:", choices:["Rate 18", "Rate 32", "Rate 24", "Rate 12"], answer:"A", explanation:"24 × 30/40 = 18.", reference:"Tier 6"},
 {id:"V6-q03", topic:"PaCO₂", difficulty:"average", stem:"ARDS on 6 mL/kg: pH 7.24, PaCO₂ 58, rate 24, Pplat 27. Per ARDSNet:", choices:["Increase the rate (toward pH > 7.30, max 35)", "Increase V<sub>T</sub> to 10 mL/kg", "Give bicarbonate first", "No change"], answer:"A", explanation:"pH 7.15–7.30: raise the rate.", reference:"Tier 6"},
 {id:"V6-q04", topic:"PaCO₂", difficulty:"difficult", stem:"ARDS: rate 35, V<sub>T</sub> 6 mL/kg, Pplat 26, pH 7.11, PaCO₂ 82, an HME in the circuit, no auto-PEEP. Best next steps:", choices:["Replace the HME with a heated humidifier and raise V<sub>T</sub> by 1 mL/kg (Pplat allows), consider bicarbonate", "Raise the rate to 45", "Lower PEEP to 5", "Accept and do nothing"], answer:"A", explanation:"pH < 7.15 at max rate: cut dead space, step V<sub>T</sub> up, bicarbonate optional; consider proning.", reference:"Tier 6"},
 {id:"V6-q05", topic:"PaCO₂", difficulty:"average", stem:"Permissive hypercapnia is most dangerous in:", choices:["Traumatic brain injury with raised ICP", "Status asthmaticus", "ARDS", "COPD"], answer:"A", explanation:"CO₂ dilates cerebral vessels and raises ICP.", reference:"Tier 6"},
 {id:"V6-q06", topic:"PaCO₂", difficulty:"average", stem:"Set rate 14, total rate 28 (patient-triggered). PaCO₂ 30. Lowering the set rate to 10 will most likely:", choices:["Change little, because the patient is driving the rate", "Raise the PaCO₂ to 42", "Cause apnoea", "Worsen oxygenation"], answer:"A", explanation:"Treat the drive (pain, anxiety, acidosis, fever) or adjust sedation.", reference:"Tier 6"},
 {id:"V6-q07", topic:"Oxygenation", difficulty:"easy", stem:"FiO₂ 0.6, PaO₂ 150. FiO₂ needed for PaO₂ ≈ 75:", choices:["≈ 0.3", "≈ 0.5", "≈ 0.6", "≈ 0.2"], answer:"A", explanation:"0.6 × 75/150 = 0.3.", reference:"Tier 6 · Oxygenation"},
 {id:"V6-q08", topic:"Oxygenation", difficulty:"average", stem:"ARDS on the lower-PEEP table at FiO₂ 0.6 / PEEP 10: SpO₂ 86%. Next step:", choices:["FiO₂ 0.7 / PEEP 10", "FiO₂ 0.6 / PEEP 5", "FiO₂ 1.0 / PEEP 5", "FiO₂ 0.5 / PEEP 8"], answer:"A", explanation:"Move one column right.", reference:"Tier 6"},
 {id:"V6-q09", topic:"Oxygenation", difficulty:"average", stem:"PaO₂ 80 on FiO₂ 0.5 and PEEP 10. P/F ratio and severity:", choices:["160: moderate", "40: severe", "250: mild", "400: normal"], answer:"A", explanation:"80 ÷ 0.5 = 160.", reference:"Tier 6"},
 {id:"V6-q10", topic:"Indices", difficulty:"average", stem:"FiO₂ 0.8, Pmean 20, PaO₂ 64. Oxygenation index:", choices:["25", "12.8", "64", "8"], answer:"A", explanation:"0.8 × 20 × 100 ÷ 64 = 25.", reference:"Tier 6"},
 {id:"V6-q11", topic:"Oxygenation", difficulty:"average", stem:"Stable patient: FiO₂ 0.4, PEEP 14, SpO₂ 96%. Best weaning step:", choices:["PEEP 14 → 12, then reassess", "PEEP 14 → 5 at once", "FiO₂ 0.4 → 0.21", "No change for 7 days"], answer:"A", explanation:"FiO₂ is already low; wean PEEP gradually.", reference:"Tier 6 · Weaning settings"},
 {id:"V6-q12", topic:"Acid–base", difficulty:"average", stem:"COPD intubated 2 days ago: pH 7.56, PaCO₂ 36, HCO₃⁻ 32. Best change:", choices:["Lower minute ventilation toward the patient's usual PaCO₂", "Raise the rate", "Give bicarbonate", "Increase PEEP"], answer:"A", explanation:"Post-hypercapnic alkalosis from over-ventilation.", reference:"Tier 6 · Acid–base"},
 {id:"V6-q13", topic:"Acid–base", difficulty:"difficult", stem:"Septic shock on AC 450 × 14: pH 7.15, PaCO₂ 40, HCO₃⁻ 13. Interpretation:", choices:["Metabolic acidosis with relative respiratory acidosis: raise the minute ventilation", "Appropriately compensated", "Primary respiratory acidosis only", "Respiratory alkalosis"], answer:"A", explanation:"Expected PaCO₂ 1.5 × 13 + 8 = 27.5 ± 2.", reference:"Tier 6"},
 {id:"V6-q14", topic:"Acid–base", difficulty:"average", stem:"Ventilated patient with metabolic alkalosis (HCO₃⁻ 36) after diuresis and NG suction. Effect on the ventilator and treatment:", choices:["Hypoventilation that can delay weaning; replace Cl⁻/K⁺ and consider acetazolamide", "Hyperventilation; give bicarbonate", "No effect", "Raise the rate"], answer:"A", explanation:"The respiratory centre compensates by retaining CO₂.", reference:"Tier 6"},
 {id:"V6-q15", topic:"Approach", difficulty:"easy", stem:"After changing the rate, when is a repeat ABG reasonable?", choices:["20–30 minutes", "2 minutes", "6 hours", "24 hours"], answer:"A", explanation:"PaCO₂ equilibrates within about 10–20 minutes.", reference:"Tier 6"},
 {id:"V6-q16", topic:"Oxygenation", difficulty:"average", stem:"Why may the FiO₂ formula overestimate the improvement from raising FiO₂ in ARDS?", choices:["Shunted blood doesn't respond to FiO₂", "ARDS lungs absorb oxygen", "The formula ignores PEEP", "FiO₂ doesn't affect PaO₂"], answer:"A", explanation:"The formula assumes V/Q mismatch, not shunt.", reference:"Tier 6"},
 {id:"V6-q17", topic:"Oxygenation", difficulty:"average", stem:"In ARDSNet, if Pplat > 30, you should:", choices:["Lower V<sub>T</sub> by 1 mL/kg steps (minimum 4)", "Raise PEEP", "Raise the rate", "Accept it"], answer:"A", explanation:"Plateau rule.", reference:"Tier 6"},
 {id:"V6-q18", topic:"Indices", difficulty:"average", stem:"SpO₂ 92% on FiO₂ 0.4. S/F ratio:", choices:["230", "92", "368", "37"], answer:"A", explanation:"92 ÷ 0.4 = 230 (≈ P/F 200: moderate range).", reference:"Tier 6"},
 {id:"V6-q19", topic:"PaCO₂", difficulty:"difficult", stem:"Why does raising the rate from 30 to 40 often lower PaCO₂ less than the formula predicts in ARDS?", choices:["Short expiratory time causes auto-PEEP, and dead space stays a large fraction of small breaths", "PaCO₂ is independent of rate", "CO₂ production falls", "PEEP rises"], answer:"A", explanation:"The formula assumes fixed dead space fraction and full exhalation.", reference:"Tier 6"},
 {id:"V6-q20", topic:"Oxygenation", difficulty:"average", stem:"P/F ratio of 180 measured on PEEP 5 in a patient with bilateral infiltrates. Its value on PEEP 15 would likely be:", choices:["Higher, if the lung recruits", "Exactly the same", "Lower always", "Unmeasurable"], answer:"A", explanation:"Quote P/F with the PEEP.", reference:"Tier 6"},
 {id:"V6-q21", topic:"PaCO₂", difficulty:"average", stem:"ARDS: rate 26, V<sub>T</sub> 380 (5 mL/kg), Pplat 22. PaCO₂ 60, pH 7.26. Reasonable options include:", choices:["Increase V<sub>T</sub> to 6 mL/kg (Pplat < 25 and V<sub>T</sub> < 6) or raise the rate", "Lower the rate", "Lower V<sub>T</sub> to 4 mL/kg", "Remove PEEP"], answer:"A", explanation:"ARDSNet allows V<sub>T</sub> back up when Pplat < 25 and V<sub>T</sub> < 6 mL/kg.", reference:"Tier 6"}
]
});
