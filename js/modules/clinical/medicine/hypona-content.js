/* Hyponatremia guide — the reading pages (algorithm, SIADH/CSW/DI, treatment, safety, causes, evidence) and the
   practice cases. Plain HTML strings; hypona-app.js puts them on the page and runs the interactive parts.
   Doses and thresholds follow the sources listed on the Evidence page (checked December 2026). */
(function () {
"use strict";

const call = (kind, title, body) => `<div class="call ${kind}"><b class="cl">${title}</b>${body}</div>`;
const table = (head, rows, cls = "") => `<div class="tblw"><table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const jump = items => `<div class="jump">${items.map(([id, t]) => `<button type="button" data-jump="${id}">${t}</button>`).join("")}</div>`;

/* ======================================================================================== ALGORITHM */
const algorithm = () => `
<div class="vhead"><h2>The algorithm</h2>
<p>Five questions, always in this order. The first two are about safety and cannot wait for the lab; the last three find the cause. Send the tests in the box below <b>before</b> you give fluids, salt or diuretics, or the urine results become hard to read.</p></div>
${call("key", "Send these together, before treatment", `<ul>
<li><b>Blood:</b> sodium (repeat it if unexpected, and not from the drip arm), glucose, measured serum osmolality, urea/BUN, creatinine, potassium, uric acid. TSH and a cortisol (morning if stable; random if unwell) — needed before you can call it SIADH.</li>
<li><b>Urine (one spot sample is enough):</b> osmolality, sodium, potassium, creatinine (and uric acid if on diuretics or if SIADH vs salt wasting is the question; chloride if vomiting).</li>
<li><b>Bedside:</b> symptoms, when it started, volume status, fluid balance and weight, urine output, every drug the patient takes.</li></ul>`)}

<div class="flow" aria-label="Diagnostic flowchart">
  <div class="fq start"><span class="fs">!</span><div><b>Serum sodium &lt; 135 mmol/L</b><p>Mild 130–134 · moderate 125–129 · profound &lt; 125 (European grading)</p></div></div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">0</span><div><b>Is it really hypotonic?</b><p>Measured serum osmolality, and sodium corrected for glucose: Na + 2.4 × (glucose mg/dL − 100) ÷ 100.</p></div></div>
  <div class="fbr">
    <div class="fb stop"><span class="fc">Osmolality 275–295</span><b>Pseudo- or isotonic</b>Very high triglycerides or protein (myeloma, IVIG) on the lab's indirect electrode; glycine, sorbitol or mannitol irrigation. Recheck Na on a blood gas analyser (direct electrode). Don't treat the number.</div>
    <div class="fb stop"><span class="fc">Osmolality &gt; 295</span><b>Hypertonic</b>Hyperglycemia (look at corrected Na), mannitol, hypertonic contrast. Treat the cause, not the sodium.</div>
    <div class="fb go">Osmolality &lt; 275 → hypotonic → go on ↓</div>
  </div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">1</span><div><b>Severe or moderately severe symptoms?</b><p>Severe: vomiting, seizure, deep somnolence or coma (GCS ≤ 8), cardiorespiratory arrest/distress. Moderately severe: nausea without vomiting, confusion, headache.</p></div></div>
  <div class="fbr">
    <div class="fb red"><span class="fc">Yes — whatever the cause or duration</span><b>3% NaCl bolus now</b>150 mL (or 2 mL/kg) over 20 minutes; repeat up to 3 times for severe symptoms until Na is up 5. Diagnose in parallel. See Treatment → Emergency.</div>
    <div class="fb go">No (or mild: unsteady, inattentive) → go on ↓</div>
  </div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">2</span><div><b>Urine osmolality</b><p>&gt; 100 mOsm/kg means vasopressin (ADH) is acting — appropriately or not.</p></div></div>
  <div class="fbr">
    <div class="fb stop"><span class="fc">≤ 100 mOsm/kg</span><b>Water in &gt; solute out</b>Primary polydipsia; low solute intake (beer potomania, "tea and toast"). The kidney is already making dilute urine — expect a fast rise (overcorrection risk).</div>
    <div class="fb go">&gt; 100 → go on ↓</div>
  </div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">3</span><div><b>Urine sodium</b><p>Spot urine Na, ideally before any saline or diuretic.</p></div></div>
  <div class="fbr">
    <div class="fb stop"><span class="fc">≤ 30 mmol/L</span><b>Low effective arterial volume</b>ECF expanded: heart failure, cirrhosis, nephrotic syndrome. ECF reduced: diarrhea, vomiting (later), third spacing, burns, diuretics stopped some time ago.</div>
    <div class="fb go">&gt; 30 → go on ↓</div>
  </div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">4</span><div><b>Diuretics or kidney disease?</b><p>Both make urine Na high whatever the volume, so the urine Na can't be read on its own.</p></div></div>
  <div class="fbr">
    <div class="fb stop"><span class="fc">Yes</span><b>Diuretic- or kidney-related</b>Thiazides above all. SIADH can still be present: fractional excretion of urate &gt; 12% points to SIADH even on a diuretic.</div>
    <div class="fb go">No → go on ↓</div>
  </div>
  <div class="fdown"></div>

  <div class="fq"><span class="fs">5</span><div><b>Extracellular volume</b><p>History, examination, trends (weight, fluid balance, urea, hematocrit), ultrasound of the IVC if you use it.</p></div></div>
  <div class="fbr">
    <div class="fb stop"><span class="fc">Reduced</span><b>The kidney is losing salt</b>Vomiting (bicarbonate drags Na into urine — urine chloride is low), primary adrenal insufficiency, <b>cerebral salt wasting</b>, renal salt wasting (cisplatin), occult diuretics.</div>
    <div class="fb stop"><span class="fc">Normal</span><b>SIADH — after exclusions</b>Exclude secondary adrenal insufficiency, severe hypothyroidism, desmopressin and occult diuretics. Reset osmostat if the Na is stable at 125–135.</div>
  </div>
</div>

<h3 class="mod">Why the order matters</h3>
<ul>
<li><b>Urine sodium comes before the volume examination</b> because bedside volume assessment is wrong about half the time. A urine Na ≤ 30 reliably says "the kidney is trying to keep sodium" — the body thinks it is volume-depleted.</li>
<li><b>A high urine Na does not prove SIADH.</b> Diuretics, cerebral salt wasting, adrenal insufficiency and vomiting all give urine Na &gt; 30 with a low volume.</li>
<li><b>SIADH is a diagnosis of exclusion.</b> Cortisol deficiency looks exactly like SIADH (cortisol normally restrains ADH). In a neuro patient think of it after pituitary surgery or disease, after a dexamethasone taper, and with checkpoint inhibitors (hypophysitis).</li>
<li><b>Hypothyroidism</b> causes hyponatremia only when it is severe (myxedema). A mildly high TSH is not the explanation.</li>
</ul>

<h3 class="mod" id="a-siad">SIADH: diagnostic criteria</h3>
<p>European guideline (2014), adapted from Schwartz and Bartter. All the essential criteria must be met.</p>
${table(["Essential", "Supportive"], [
  ["Effective serum osmolality &lt; 275 mOsm/kg", "Serum uric acid &lt; 4 mg/dL (&lt; 0.24 mmol/L)"],
  ["Urine osmolality &gt; 100 mOsm/kg (at some point while hypotonic)", "Serum urea &lt; 3.6 mmol/L (BUN &lt; 10 mg/dL)"],
  ["Clinically euvolemic", "No rise (or a fall) in Na after 0.9% saline"],
  ["Urine Na &gt; 30 mmol/L on normal salt and water intake", "Fractional excretion of sodium &gt; 0.5%"],
  ["No adrenal, thyroid, pituitary or kidney failure", "Fractional excretion of urea &gt; 55%"],
  ["No recent diuretic use", "Fractional excretion of urate &gt; 12%"],
  ["", "Na corrects with fluid restriction"],
], "plain")}

<h3 class="mod" id="a-vol">Judging volume at the bedside</h3>
${table(["Points to LOW volume", "Points to HIGH volume", "Points to NORMAL volume"], [
  ["Losses in the history (vomiting, diarrhea, polyuria, diuretics, drains)", "Edema, ascites, anasarca", "None of the left or middle columns"],
  ["Thirst, dry axillae and mucosa, poor skin turgor", "Raised JVP, S3, crackles", "Weight stable; fluid balance even"],
  ["Postural drop in BP or rise in pulse (&gt; 30/min)", "Known heart failure, cirrhosis, nephrotic syndrome", "Urea low (&lt; 3.6 mmol/L), uric acid low"],
  ["Negative fluid balance, falling weight", "BNP high; pleural effusions", ""],
  ["Rising urea (BUN:creatinine &gt; 20), hematocrit or albumin", "", ""],
  ["Collapsing IVC on ultrasound (&gt; 50%)", "Plethoric IVC", ""],
], "plain")}
${call("pearl", "If you really can't tell", `<p>Outside SAH and heart failure, a cautious <b>saline challenge</b> settles it: 0.9% NaCl at 0.5–1 mL/kg/h (about 1 L over 12–24 h), Na rechecked at 6 h. Na rises → the patient was volume-depleted. Na falls or doesn't move while urine Na climbs → SIADH; stop the saline. Do not try this when urine Na + K is already above 154 mmol/L — saline will lower the sodium in SIADH ("desalination").</p>`)}
`;

/* ======================================================================================== TRIAD */
const triad = () => `
<div class="vhead"><h2>SIADH, cerebral salt wasting, or diabetes insipidus?</h2>
<p>Three ways the brain upsets sodium. SIADH and cerebral salt wasting (CSW) both give a low sodium with concentrated, salty urine — the lab can't separate them; <b>volume and urine output</b> can, and the treatments are opposite. Diabetes insipidus (DI) gives a <b>high</b> sodium with large volumes of dilute urine, but it enters the hyponatremia story through desmopressin, the triphasic response after pituitary surgery, and hidden cortisol deficiency.</p></div>
${jump([["t-table", "Side by side"], ["t-sorter", "Quick sorter"], ["t-neuro", "Neuro situations"], ["t-di", "DI and hyponatremia"], ["t-traps", "Traps"]])}

<h3 class="mod" id="t-table">Side by side</h3>
${table(["", "SIADH", "Cerebral salt wasting", "Diabetes insipidus (AVP deficiency)"], [
  ["What goes wrong", "Too much ADH → water kept", "Kidney loses salt and water after brain injury; ADH rises appropriately", "Too little ADH → water lost"],
  ["Serum Na", "Low", "Low", "<b>High</b> (normal if drinking freely)"],
  ["Volume (ECF)", "Normal (or slightly up)", "<b>Low</b>", "Normal to low (dehydrated if not drinking)"],
  ["Urine output", "Normal or low", "<b>High</b>", "<b>Very high</b>: &gt; 3 L/day, or &gt; 250 mL/h for 2 h after surgery"],
  ["Urine osmolality", "&gt; 100 (usually &gt; 300)", "&gt; 100 (usually &gt; 300)", "<b>Low</b>: &lt; 300, often &lt; 200; SG ≤ 1.005"],
  ["Urine Na", "&gt; 30", "&gt; 30, often &gt; 100", "Low (dilute urine)"],
  ["Fluid balance, weight", "Even or positive; weight stable or up", "<b>Negative; weight falling</b>", "Negative if not replaced"],
  ["Urea, hematocrit, albumin", "Low or normal", "<b>Rising</b> (hemoconcentration)", "Rising if dehydrated"],
  ["Uric acid / FE urate", "Low / high (&gt; 12%) — <b>normalizes</b> once Na is corrected", "Low / high — <b>stays &gt; 10–11%</b> after Na is corrected", "Normal"],
  ["Typical timing", "Any time; days 5–10 after pituitary surgery", "First 1–2 weeks after SAH, TBI, meningitis (TB), craniotomy", "Days 0–2 after pituitary surgery or TBI; brain death"],
  ["Treatment", "Fluid restriction (<b>not in SAH</b>), solute (urea, salt + loop), SGLT2 inhibitor, vaptan", "Replace salt and water: 0.9% or 3% NaCl, salt tablets, fludrocortisone. <b>Never restrict fluid.</b>", "Desmopressin + water by thirst or IV; replace losses"],
  ["The error that hurts", "Giving 0.9% saline when urine Na + K &gt; 154 → Na falls further", "Fluid restriction → hypovolemia → cerebral ischemia (vasospasm in SAH)", "Fixed-schedule desmopressin with free fluids → water intoxication"],
])}

<h3 class="mod" id="t-sorter">Quick sorter</h3>
<p>Pick what you know; the answer updates. The full workup with doses is on <a href="#manage">Manage a patient</a>.</p>
<div id="sorter" class="panel" style="padding:14px 16px"></div>

<h3 class="mod" id="t-neuro">Neuro situations</h3>
<div class="cards">
<div class="panel card"><span class="lab">Aneurysmal SAH</span><h4>Common, mixed, and never fluid-restricted</h4><ul>
<li>Hyponatremia in roughly a third to a half of patients, mostly in the first 2 weeks — the vasospasm window. Both SIADH and CSW occur; often you can't tell.</li>
<li><b>Do not restrict fluids</b> — hypovolemia is linked to delayed cerebral ischemia. Aim for euvolemia and a normal sodium.</li>
<li>Treat with isotonic fluid to euvolemia, salt tablets, and 3% NaCl if Na keeps falling or the neuro exam changes.</li>
<li><b>Fludrocortisone</b> 0.1–0.2 mg once or twice daily limits natriuresis. AHA/ASA 2023: mineralocorticoids are reasonable (class 2a); NCS 2023: not enough evidence to use them for prevention or outcome, but they may be used to treat hyponatremia/hypovolemia.</li>
<li>Daily Na (twice daily if falling), strict input/output, daily weight.</li></ul></div>
<div class="panel card"><span class="lab">Traumatic brain injury</span><h4>Keep the sodium up</h4><ul>
<li>Hyponatremia worsens cerebral edema. Avoid hypotonic fluids entirely; use 0.9% NaCl or balanced crystalloid for maintenance.</li>
<li>Most neuro-ICUs keep Na ≥ 135 (higher, 145–155, if treating raised ICP with hypertonic saline). Follow your unit's target.</li>
<li>SIADH and CSW both occur; DI in severe TBI is a bad sign (and a feature of brain death).</li></ul></div>
<div class="panel card"><span class="lab">Pituitary surgery</span><h4>Triphasic: DI → SIADH → DI</h4><ul>
<li><b>Days 1–2:</b> DI from injured ADH neurons — polyuria, dilute urine, rising Na. Desmopressin <b>as needed</b> (when polyuria and Na rise), not on a schedule.</li>
<li><b>Days 5–10 (peak ~day 7):</b> delayed hyponatremia as damaged neurons leak ADH — up to 1 in 4–5 patients, the main cause of readmission. Often after discharge.</li>
<li><b>Later:</b> permanent DI if most ADH neurons are lost.</li>
<li>Prevention: fluid restriction (about 1–1.5 L/day) from day 3 to about day 14 reduced delayed hyponatremia and readmission in a 2025 randomized trial; check Na around day 5–7.</li>
<li>Check cortisol: post-operative ACTH deficiency mimics SIADH and needs hydrocortisone.</li></ul></div>
<div class="panel card"><span class="lab">Meningitis and encephalitis</span><h4>Think of the cause behind the Na</h4><ul>
<li>Bacterial meningitis: SIADH is common, but don't fluid-restrict a septic patient — keep them euvolemic with isotonic fluid.</li>
<li>Tuberculous meningitis: hyponatremia is frequent and CSW is classic — measure volume and urine output.</li>
<li><b>LGI1 encephalitis:</b> hyponatremia in most patients (SIADH). Hyponatremia + faciobrachial dystonic seizures + memory loss → send LGI1 antibodies.</li></ul></div>
<div class="panel card"><span class="lab">Guillain–Barré, IVIG, tumors, epilepsy</span><h4>Drugs and artefacts</h4><ul>
<li>GBS causes SIADH. After <b>IVIG</b>, the high protein causes pseudohyponatremia on the lab analyser — recheck on a blood gas (direct electrode) and measure osmolality before treating.</li>
<li>Brain tumors: SIADH from the tumor or drugs (carbamazepine, oxcarbazepine, cyclophosphamide, vincristine, cisplatin). A <b>dexamethasone taper</b> can unmask adrenal insufficiency.</li>
<li>Mannitol: hypertonic hyponatremia with an osmolar gap — the sodium is low because mannitol pulls water out of cells. Don't give hypertonic saline for it.</li>
<li>Epilepsy: oxcarbazepine &gt; carbamazepine &gt; eslicarbazepine cause SIADH-like hyponatremia, dose-related, worse in the elderly and with diuretics.</li></ul></div>
</div>

<h3 class="mod" id="t-di">Where DI meets hyponatremia</h3>
<p>DI itself raises the sodium. When a patient with DI (or after pituitary surgery) has a <b>low</b> sodium, it is one of these:</p>
<ol>
<li><b>Desmopressin + water.</b> On desmopressin the kidney can't excrete water; IV fluids or drinking out of habit dilute the sodium. Hold the next dose until polyuria returns ("breakthrough"), restrict fluid, and expect a fast rise when the drug wears off. People with chronic DI should have a daily or weekly breakthrough.</li>
<li><b>The second (SIADH) phase of the triphasic response</b>, days 5–10 after pituitary surgery or stalk injury. Stop scheduled desmopressin; fluid-restrict; watch for the third (DI) phase.</li>
<li><b>Masked DI.</b> Cortisol deficiency reduces free-water excretion and hides DI. Starting hydrocortisone unmasks it: suddenly large volumes of dilute urine and a rising Na.</li>
<li><b>Polyuria with dilute urine and a LOW Na is not DI.</b> It is the kidney excreting excess water (primary polydipsia, recovery after hypovolemia, stopping a thiazide, cortisol replacement). The danger is overcorrection — check Na now.</li>
</ol>
${call("key", "Names changed in 2022", `<p>Central DI is now <b>arginine vasopressin deficiency (AVP-D)</b>; nephrogenic DI is <b>arginine vasopressin resistance (AVP-R)</b> — to stop confusion with diabetes mellitus. Both names will appear in notes for some years.</p>`)}
${call("pearl", "Confirming DI at the bedside (when the Na is high)", `<p>Urine output &gt; 250–300 mL/h for 2 hours (or &gt; 3 L/day), urine osmolality &lt; 300 (lower than serum), serum Na &gt; 145 and rising. A dose of desmopressin 1–2 µg IV/SC that raises urine osmolality by &gt; 50% confirms central DI. Exclude osmotic diuresis first (mannitol, glucose, urea), where urine osmolality is high.</p>`)}

<h3 class="mod" id="t-traps">Traps</h3>
${call("trap", "Treating CSW as SIADH", `<p>Fluid restriction in a salt-wasting patient deepens hypovolemia. In SAH this precipitates delayed cerebral ischemia. <b>If unsure in a brain-injured patient, treat as salt wasting</b> (salt and volume) — it's the safer error.</p>`)}
${call("trap", "Using the urine Na to separate SIADH from CSW", `<p>Both have urine Na &gt; 30 and low uric acid. The difference is volume (clinical signs, weight, fluid balance, rising urea/hematocrit) and urine output. Fractional urate excretion only separates them <b>after</b> the sodium has been corrected (stays high in CSW, normalizes in SIADH).</p>`)}
${call("trap", "Giving 0.9% saline to SIADH", `<p>If urine (Na + K) is higher than 154 mmol/L, every litre of normal saline is excreted in less water than it came in, and the retained water lowers the sodium further. Use 3% NaCl or solute (urea, salt tablets + loop diuretic) instead.</p>`)}
${call("trap", "Scheduled desmopressin after pituitary surgery", `<p>The DI of days 1–2 often ends abruptly and the SIADH phase follows. A fixed desmopressin schedule then causes severe hyponatremia. Dose it to symptoms and numbers.</p>`)}
`;

/* ======================================================================================== TREATMENT */
const treat = () => `
<div class="vhead"><h2>Treatment</h2>
<p>Two decisions: <b>how fast</b> (decided by symptoms, not by the number) and <b>by what route</b> (decided by the cause). Severe symptoms are treated the same way whatever the cause; everything else follows the diagnosis.</p></div>
${jump([["tr-emerg", "Emergency"], ["tr-mod", "Moderate symptoms"], ["tr-acute", "Acute"], ["tr-chronic", "Chronic, no symptoms"], ["tr-cause", "By cause"], ["tr-siad", "SIADH ladder"], ["tr-csw", "Salt wasting"], ["tr-doses", "Doses"]])}

<h3 class="mod" id="tr-emerg">Emergency: severe symptoms</h3>
<p>Vomiting, seizure, deep somnolence or coma (GCS ≤ 8), or cardiorespiratory distress — <b>whether the hyponatremia is acute or chronic</b>. A rise of 4–6 mmol/L is enough to reverse brain swelling.</p>
${call("now", "Do this now", `<ol class="steps-ol">
<li>Call for help. Move to a monitored bed (HDU/ICU). Secure the airway; treat a seizure with a benzodiazepine.</li>
<li><b>3% NaCl 150 mL IV over 20 minutes</b> (or 2 mL/kg, up to 150 mL). A peripheral line is acceptable.</li>
<li>Check Na at 20 minutes while giving a <b>second 150 mL</b> over the next 20 minutes.</li>
<li>Repeat up to <b>3 boluses in total</b>, until Na has risen by 5 mmol/L or the symptoms improve.</li>
<li>When Na is up 5 or symptoms improve: <b>stop the 3%</b>, keep the line open with the smallest volume of 0.9% NaCl, and start the cause-specific treatment.</li>
<li>If symptoms persist after +5: continue 3% NaCl at about 1 mL/kg/h (aim +1 mmol/L per hour); stop when symptoms improve, Na is up 10 (8 if high risk) or Na reaches 130. Na every 2 hours meanwhile.</li>
<li>Then: Na at 6 and 12 hours, then daily. Limit: +10 mmol/L (8 if high risk) in the first 24 h, +8 in every 24 h after that, until Na is 130.</li>
<li>No better after a rise of 10? The symptoms probably have another cause — post-ictal state, the brain lesion itself, stroke, hypoglycemia, drugs.</li>
</ol>`)}
${call("ev", "Why boluses", `<p>In the SALSA randomized trial (178 patients), rapid intermittent boluses were no more likely to overcorrect than a slow continuous infusion (17% vs 24%), reached the target faster, and needed relowering less often (41% vs 57%).</p>`)}

<h3 class="mod" id="tr-mod">Moderately severe symptoms</h3>
<p>Nausea without vomiting, confusion, headache.</p>
<ul>
<li><b>One</b> 150 mL bolus of 3% NaCl over 20 minutes (or 2 mL/kg).</li>
<li>Aim for +5 mmol/L in 24 hours; same limits (10, or 8 if high risk, in 24 h).</li>
<li>Na at 1, 6 and 12 hours. Start the diagnostic workup at once and stop drugs that could be contributing.</li></ul>

<h3 class="mod" id="tr-acute">Acute (documented &lt; 48 hours) without severe symptoms</h3>
<ul>
<li>Typical settings: post-operative hypotonic fluids, marathon or endurance events, MDMA, colonoscopy preparation, sudden heavy water drinking.</li>
<li>Stop all hypotonic fluids. If Na fell by more than 10 mmol/L: one 150 mL bolus of 3% NaCl over 20 minutes. Na after 4 hours.</li>
<li>Acute hyponatremia carries little risk of osmotic demyelination (the brain hasn't adapted yet) — the danger is brain edema. But <b>only treat it as acute if you are sure</b>; if unsure, it is chronic.</li></ul>

<h3 class="mod" id="tr-chronic">Chronic, no or mild symptoms</h3>
<ul>
<li><b>No hypertonic saline.</b> Find and treat the cause; stop the drugs that could be responsible.</li>
<li>Na &lt; 125, or anything that can make it rise fast (saline for hypovolemia, stopping a thiazide, steroids for adrenal insufficiency, feeding a low-solute patient): Na every 4–6 h and hourly urine output for the first 24–48 h.</li>
<li>Mild symptoms still matter in the long run — falls, fractures, attention and gait problems — so treat it rather than "watch it".</li>
<li>Brain-injured patients are the exception: a falling Na in SAH, TBI or cerebral edema is treated actively (salt and volume, 3% if needed), never left alone.</li></ul>

<h3 class="mod" id="tr-cause">Treatment by cause</h3>
<div class="cards">
<div class="panel card"><span class="lab">Hypovolemic (GI loss, over-diuresis)</span><h4>Give volume</h4><ul>
<li>0.9% NaCl or a balanced crystalloid at 0.5–1 mL/kg/h; boluses if shocked.</li>
<li>Replace potassium (KCl raises Na just as NaCl does — count it).</li>
<li><b>Warning:</b> once volume is restored, ADH switches off and the kidney pours out water. If urine output passes 100 mL/h, check Na at once — this is where overcorrection happens.</li></ul></div>
<div class="panel card"><span class="lab">Thiazide-induced</span><h4>Stop it for good</h4><ul>
<li>Stop the thiazide (and indapamide) permanently and record it as an adverse reaction; it recurs on rechallenge.</li>
<li>Volume-depleted: 0.9% NaCl. Euvolemic, SIADH-like: fluid restriction.</li>
<li>Correct K and Mg. High overcorrection risk as the drug wears off over 1–3 days — hourly urine output.</li></ul></div>
<div class="panel card"><span class="lab">Heart failure</span><h4>Remove water, not add salt</h4><ul>
<li>Fluid restriction 1–1.5 L/day; loop diuretic (makes urine less concentrated); optimize heart failure therapy; stop thiazides.</li>
<li>No 0.9% saline. Hypertonic saline (with a loop) only for severe symptoms.</li>
<li>Tolvaptan short-term is an option through cardiology/IM.</li></ul></div>
<div class="panel card"><span class="lab">Cirrhosis</span><h4>Stop diuretics, think albumin</h4><ul>
<li>Na &lt; 125: stop diuretics; restrict fluid (1–1.5 L/day); avoid saline unless truly hypovolemic (bleed, over-diuresis).</li>
<li>IV albumin is commonly used and can raise Na; involve hepatology.</li>
<li>Avoid tolvaptan (liver injury). High ODS risk (liver disease, malnutrition, alcohol): limit 8 mmol/L per 24 h.</li></ul></div>
<div class="panel card"><span class="lab">Kidney failure</span><h4>Urine tests are unreliable</h4><ul>
<li>Fluid restriction; treat volume overload with loop diuretics.</li>
<li>Dialysis corrects Na fast: with Na &lt; 125, ask for a low-sodium bath or CRRT with a set sodium to stay within the limits.</li></ul></div>
<div class="panel card"><span class="lab">Beer potomania, "tea and toast"</span><h4>The overcorrection trap</h4><ul>
<li>Too little solute to excrete water: urine osmolality often &lt; 100.</li>
<li>Thiamine 100 mg (higher if Wernicke's is possible) before glucose; replace K, Mg, phosphate; watch for refeeding.</li>
<li>Fluid restriction and gradual feeding. Avoid saline unless volume-depleted or symptomatic.</li>
<li>As soon as solute arrives the kidney excretes litres of water. All the ODS risk factors are usually present: limit 8 (many aim for 6). Hourly urine output; Na every 2–4 h; desmopressin early if urine output rises (see Safety).</li></ul></div>
<div class="panel card"><span class="lab">Primary polydipsia</span><h4>Restrict water</h4><ul>
<li>Fluid restriction; treat the psychiatric illness; review drugs that cause dry mouth.</li>
<li>Dilute urine means fast self-correction: watch urine output and Na as for low solute.</li></ul></div>
<div class="panel card"><span class="lab">Adrenal insufficiency</span><h4>Steroids — then expect a water diuresis</h4><ul>
<li>Primary (Addison): hypovolemic, high K. Secondary (pituitary, steroid withdrawal, checkpoint inhibitors): euvolemic, normal K — looks like SIADH.</li>
<li>Unwell or hypotensive: draw cortisol (and ACTH), then <b>hydrocortisone 100 mg IV</b>, then 200 mg/24 h (50 mg every 6 h), with 0.9% NaCl if hypovolemic. Don't wait for the result.</li>
<li>Stable: morning cortisol ± ACTH (cosyntropin) stimulation test; physiological replacement.</li>
<li>Cortisol switches ADH off within hours → water diuresis → overcorrection. Na every 2–4 h.</li></ul></div>
<div class="panel card"><span class="lab">Desmopressin-induced</span><h4>Hold the dose</h4><ul>
<li>Hold desmopressin; restrict fluid; 3% NaCl only for symptoms.</li>
<li>When it wears off, urine output rises sharply: check Na often; a small re-dose of desmopressin may be needed to slow the rise.</li>
<li>Restart at a lower dose with a regular breakthrough period.</li></ul></div>
<div class="panel card"><span class="lab">Hypothyroidism</span><h4>Only when severe</h4><ul>
<li>Only myxedema causes hyponatremia. Replace thyroid hormone — and give hydrocortisone first if adrenal insufficiency hasn't been excluded.</li></ul></div>
<div class="panel card"><span class="lab">Exercise-associated, MDMA, post-operative</span><h4>Acute water excess</h4><ul>
<li>Symptomatic: 3% NaCl 100 mL over 10 minutes, up to three times (exercise-associated consensus) — or 150 mL over 20 minutes as above.</li>
<li>No hypotonic fluids. Mild and asymptomatic: restrict fluid until they pass urine.</li>
<li>Prevention in hospital: isotonic maintenance fluids for post-operative and brain-injured patients.</li></ul></div>
<div class="panel card"><span class="lab">Pseudo- and hypertonic hyponatremia</span><h4>Don't treat the number</h4><ul>
<li>Pseudohyponatremia (lipids, paraprotein, IVIG): confirm with a blood gas sodium and a normal osmolality — no treatment.</li>
<li>Hyperglycemia: treat the glucose; use the corrected Na to choose fluids.</li>
<li>Mannitol: stop it; check the osmolar gap; dialysis if the kidneys can't clear it.</li></ul></div>
<div class="panel card"><span class="lab">Reset osmostat</span><h4>Leave it</h4><ul>
<li>Stable Na around 125–135, asymptomatic, able to dilute urine after a water load (seen in pregnancy, chronic illness, TB). No treatment needed.</li></ul></div>
</div>

<h3 class="mod" id="tr-siad">SIADH: the treatment ladder</h3>
<ol class="steps-ol calm">
<li><b>Treat the cause.</b> Stop or swap culprit drugs (SSRIs, oxcarbazepine/carbamazepine…); treat pain, nausea, pneumonia; stop hypotonic IV fluids.</li>
<li><b>Fluid restriction</b> — all fluids, including IV drugs and soup, about 500 mL below the daily urine output. Use the urine-to-serum electrolyte ratio (Furst): (urine Na + urine K) ÷ serum Na
  <ul><li>&lt; 0.5 → restrict to about 1 L/day</li><li>0.5–1 → about 500 mL/day</li><li>&gt; 1 → restriction alone will fail; go to step 3 now</li></ul>
  Expect a rise of 1–2 mmol/L/day. Failure: &lt; 2 mmol/L rise in 24–48 h on ≤ 1 L/day, urine osmolality &gt; 500, or urine output &lt; 1.5 L/day. <b>Never in SAH or salt wasting.</b></li>
<li><b>Add solute.</b> <b>Urea</b> 15 g once daily, up to 30 g/day (0.25–0.5 g/kg/day), in juice — effective, little overcorrection, bitter. Or <b>NaCl tablets</b> 1–2 g three times daily (1 g = 17 mmol Na) with <b>furosemide</b> 20–40 mg daily.</li>
<li><b>SGLT2 inhibitor:</b> empagliflozin 25 mg once daily (off-label). Added to 1 L/day restriction it raised Na 10 vs 7 mmol/L in hospitalized SIADH, and by about 4 mmol/L over 4 weeks in chronic SIADH. Avoid when volume-depleted or at risk of ketoacidosis.</li>
<li><b>Tolvaptan</b> (with IM/endocrinology): start in hospital at 7.5–15 mg once daily, <b>no fluid restriction</b> for the first 24–48 h, Na 6–8 hours after the dose and every 6–8 h for 24–48 h. Max 30 days; avoid in liver disease; many drug interactions (CYP3A). Not for hypovolemia or emergencies. Lower starting doses overcorrect less.</li>
</ol>
<p class="note">Not recommended: demeclocycline (nephrotoxic), lithium. Chronic SIADH patients do better with a normal-to-high protein and salt intake (more solute to carry water out).</p>

<h3 class="mod" id="tr-csw">Cerebral salt wasting</h3>
<ul>
<li><b>Replace what the kidney loses — salt and water.</b> 0.9% NaCl to euvolemia, then match ongoing urine output (for example, replace urine output every 4–6 h with 0.9% NaCl).</li>
<li>Urine Na is often above 154, so 0.9% NaCl may not keep up: add <b>salt tablets</b> 1–2 g three or four times daily, and <b>3% NaCl</b> (about 0.5–1 mL/kg/h) if Na keeps falling or the patient is symptomatic.</li>
<li><b>Fludrocortisone</b> 0.1–0.2 mg once or twice daily reduces the natriuresis. Watch K, blood pressure, glucose and the lungs.</li>
<li><b>Never restrict fluid.</b> Strict input/output, daily weight, Na every 6–12 h, daily urine Na.</li>
<li>It usually settles within 2–4 weeks; taper salt and fludrocortisone as the urine output and urine Na fall.</li></ul>

<h3 class="mod" id="tr-doses">Doses at a glance</h3>
${table(["Drug or fluid", "Dose", "Notes"], [
  ["3% NaCl (513 mmol/L)", "Bolus 150 mL (or 2 mL/kg) over 20 min, up to 3×. Infusion 0.5–1 mL/kg/h", "1 mL/kg raises Na about 1 mmol/L. Peripheral line acceptable. High-alert drug"],
  ["0.9% NaCl (154 mmol/L)", "0.5–1 mL/kg/h for hypovolemia; boluses for shock", "Makes SIADH worse when urine Na + K &gt; 154"],
  ["NaCl tablets", "1–2 g three times daily", "1 g = 17 mmol Na. Pair with a loop diuretic in SIADH"],
  ["Furosemide", "20–40 mg PO daily", "With salt tablets in SIADH"],
  ["Urea", "15–30 g/day PO (start 15 g)", "0.25–0.5 g/kg/day; max about 60 g/day"],
  ["Empagliflozin", "25 mg PO daily", "Off-label for SIADH"],
  ["Tolvaptan", "7.5–15 mg PO daily; titrate to 30–60 mg", "Start in hospital; ≤ 30 days; avoid liver disease; no restriction first 24–48 h"],
  ["Fludrocortisone", "0.1–0.2 mg PO once or twice daily", "CSW, SAH, primary adrenal insufficiency"],
  ["Hydrocortisone", "100 mg IV, then 50 mg every 6 h (crisis)", "Draw cortisol first; watch for water diuresis"],
  ["Desmopressin (rescue)", "2 µg IV/SC; repeat no sooner than 6–8 h", "To stop or reverse an overcorrection"],
  ["Dextrose 5% (rescue)", "3 mL/kg/h IV (or 10 mL/kg over 1 h)", "Lowers Na about 1 mmol/L/h; check glucose"],
  ["Thiamine", "100 mg IV/PO daily (more if Wernicke's suspected)", "Before glucose in alcohol use and malnutrition"],
])}
`;

/* ======================================================================================== SAFETY */
const safety = () => `
<div class="vhead"><h2>Safety and monitoring</h2>
<p>Under-correcting leaves the brain swollen; over-correcting a chronic hyponatremia can cause osmotic demyelination (ODS). Set the ceiling before you start, measure often, and watch the urine output — it warns you hours before the sodium does.</p></div>
${jump([["s-limits", "Limits"], ["s-risk", "ODS risk"], ["s-mon", "Monitoring"], ["s-urine", "Urine output"], ["s-rescue", "Overcorrection rescue"], ["s-ddavp", "Desmopressin strategies"], ["s-ods", "Recognizing ODS"], ["s-call", "When to call"], ["s-dc", "Discharge"]])}

<h3 class="mod" id="s-limits">Correction goals and limits (chronic or unknown duration)</h3>
${table(["", "Goal", "Limit — standard risk", "Limit — high ODS risk"], [
  ["First 24 h", "+4 to +6 mmol/L", "≤ +10", "≤ +8"],
  ["First 48 h", "—", "≤ +18", "≤ +16"],
  ["Each later 24 h", "Until Na ≥ 130", "≤ +8", "≤ +8"],
])}
<ul>
<li>Count the rise from the <b>first</b> sodium, in a rolling 24-hour window, not per calendar day. The <a href="#tracker">Na tracker</a> does this for you.</li>
<li>The European guideline uses 10 for the first 24 h and 8 for each day after; the US panel allows 10–12 in 24 h and 18 in 48 h, and 8 for high risk. This guide uses the stricter of the two.</li>
<li>Documented acute hyponatremia (&lt; 48 h): little ODS risk — correct promptly; the limits matter less. If you are not sure it is acute, it is chronic.</li></ul>
${call("ev", "Don't under-treat either (2023–2025 evidence)", `<p>In 3,274 patients with Na &lt; 120 (Seethapathy, NEJM Evidence 2023), correcting less than 6 mmol/L in 24 h was linked to higher in-hospital mortality than 6–10, and ODS was rare (7 cases, almost all with alcohol use, malnutrition, low K or low phosphate). A 2025 meta-analysis (Ayus, JAMA Intern Med) found the same pattern. These are observational — sicker patients may simply correct more slowly — and another 2024 meta-analysis linked fast correction to more ODS. <b>Practical reading:</b> aim for a real rise of at least 4–6 mmol/L per day, and keep the ceilings, especially in high-risk patients.</p>`)}

<h3 class="mod" id="s-risk">Who is at high risk of ODS</h3>
<ul>
<li>Serum Na ≤ 105 mmol/L</li>
<li>Hypokalemia</li>
<li>Alcohol use disorder</li>
<li>Malnutrition</li>
<li>Advanced liver disease</li></ul>
<p class="note">Also seen in reported cases: hypophosphatemia, thiazide use, low-solute intake, liver transplant. Any one high-risk factor → limit 8 mmol/L per 24 h.</p>

<h3 class="mod" id="s-mon">Monitoring schedule</h3>
${table(["Situation", "Sodium", "Also"], [
  ["3% NaCl boluses", "20 min after each bolus", "Neuro checks, airway"],
  ["3% NaCl infusion", "Every 2 h", "Hourly urine output"],
  ["After the bolus phase (severe symptoms)", "At 6 and 12 h, then daily until stable", ""],
  ["Moderately severe symptoms (single bolus)", "At 1, 6 and 12 h", ""],
  ["Chronic Na &lt; 125, high ODS risk, or a fast-rise situation*", "Every 4 h (2–4 h) for 24–48 h", "Hourly urine output; K, glucose"],
  ["Chronic Na 125–134 on fluid restriction or solute", "Every 12–24 h, then daily", "Daily weight, input/output"],
  ["Tolvaptan", "6–8 h after the first dose, then every 6–8 h for 24–48 h", "Free access to water"],
  ["Overcorrection rescue", "Every 1–2 h", "Glucose (D5W), urine output"],
])}
<p class="note">* Saline for hypovolemia, stopping a thiazide or SIADH drug, steroids for adrenal insufficiency, feeding a low-solute patient, desmopressin wearing off.</p>

<h3 class="mod" id="s-urine">The warning sign: urine output</h3>
${call("trap", "Aquaresis = the sodium is about to jump", `<p>When the reason for ADH goes away (volume restored, thiazide stopped, cortisol given, nausea and pain treated, desmopressin worn off, a low-solute patient fed), the kidney suddenly excretes large volumes of dilute urine. Sodium can rise 2 mmol/L per hour.</p>
<ul><li>Urine output <b>&gt; 100 mL/h</b> (or &gt; 2 mL/kg/h), urine going pale, urine osmolality &lt; 200 or SG ≤ 1.005 → <b>check Na now</b>.</li>
<li>If the rise is already near the limit: stop sodium-raising fluids and give desmopressin 2 µg IV/SC (reactive strategy), with D5W if needed.</li></ul>`)}

<h3 class="mod" id="s-rescue">Overcorrection: the rescue</h3>
${call("now", "Rise above the limit, or about to pass it", `<ol class="steps-ol">
<li>Stop all sodium-raising treatment: 3% and 0.9% NaCl, salt tablets, urea, tolvaptan.</li>
<li><b>Desmopressin 2 µg IV or SC</b> to stop the water loss. May repeat every 6–8 h while relowering.</li>
<li><b>D5W 3 mL/kg/h IV</b> (lowers Na about 1 mmol/L/h), or 10 mL/kg over 1 hour, then reassess.</li>
<li>Na every 1–2 hours. Aim to bring Na back under the ceiling (first Na + 10, or + 8 if high risk, at 24 h).</li>
<li>Check glucose; watch fluid status and urine output.</li>
<li>Involve IM/nephrology/ICU. Relower as soon as it's noticed — case reports describe benefit even once early ODS symptoms have begun.</li></ol>`)}

<h3 class="mod" id="s-ddavp">Desmopressin strategies</h3>
${table(["Strategy", "When", "How", "Comment"], [
  ["Reactive", "Urine output rises or Na rising too fast", "Desmopressin 1–2 µg IV/SC once, repeat if needed", "The usual approach; simple"],
  ["Proactive (\"clamp\")", "Very high risk (Na ≤ 110 chronic, alcohol, malnutrition, hypokalemia) — specialist only", "Desmopressin 1–2 µg every 6–8 h from the start + slow 3% NaCl; strict fluid restriction", "Predictable rise; risk of worsening hyponatremia if fluids are given freely"],
  ["Rescue", "Limit already exceeded", "Desmopressin + D5W (above)", "Relowers the Na"],
])}
<p class="note">Evidence is mostly retrospective; a small 2025 randomized trial found no significant difference in overcorrection between proactive and reactive use (17% vs 28%). Use the clamp only with a team that has done it before.</p>

<h3 class="mod" id="s-ods">Recognizing osmotic demyelination</h3>
<ul>
<li><b>Timing:</b> typically 2–6 days after the rapid rise, often after an initial improvement ("biphasic").</li>
<li><b>Signs:</b> dysarthria, dysphagia, para- or quadriparesis (pseudobulbar palsy), behavioural change, lethargy, ophthalmoparesis, locked-in syndrome; extrapontine forms with parkinsonism, dystonia, other movement disorders and seizures.</li>
<li><b>MRI</b> may be normal for up to 2 weeks; diffusion-weighted imaging changes first. Pons ("trident" shape), basal ganglia, thalamus.</li>
<li><b>Treatment:</b> relower the Na if the rise was recent; supportive care. Outcome is better than once thought — many patients improve substantially.</li></ul>

<h3 class="mod" id="s-call">When to call for help (IM, nephrology, ICU)</h3>
<ul>
<li>Severe symptoms, or any patient needing 3% NaCl; Na &lt; 120 (monitored bed).</li>
<li>Na falling despite treatment, or not rising after 24–48 h.</li>
<li>Overcorrection, or a sudden water diuresis you can't control.</li>
<li>Heart failure, cirrhosis, advanced kidney disease or dialysis.</li>
<li>Tolvaptan, urea or a desmopressin clamp being considered.</li>
<li>Suspected adrenal crisis or ODS. Diagnosis still unclear after the full workup.</li></ul>

<h3 class="mod" id="s-dc">Discharge checklist</h3>
<ul>
<li>Na ≥ 130 (or stable and rising on an oral plan) and no symptoms.</li>
<li>Cause found and treated; culprit drug stopped and recorded as an adverse reaction.</li>
<li>Written plan: fluid limit, salt tablets or urea doses, which drugs to avoid (thiazides, SSRIs, oxcarbazepine…).</li>
<li>Na recheck in 2–7 days (sooner if Na &lt; 130 or a new drug was started). After pituitary surgery: Na around day 5–7 and at 1–2 weeks.</li>
<li>Tell the patient to come back with headache, nausea, vomiting, confusion, unsteadiness or a fall.</li></ul>
`;

/* ======================================================================================== CAUSES */
const causes = () => `
<div class="vhead"><h2>Causes and culprit drugs</h2>
<p>Always read the medication chart. In neurology, the antiepileptics and antidepressants are the commonest reversible causes.</p></div>
${jump([["c-drugs", "Drugs"], ["c-siad", "Causes of SIADH"], ["c-neuro", "Neurological causes"], ["c-other", "Other groups"]])}

<h3 class="mod" id="c-drugs">Drugs</h3>
${table(["Group", "Drugs", "Mechanism / note"], [
  ["Antiepileptics", "<b>Oxcarbazepine</b>, <b>carbamazepine</b>, eslicarbazepine; less often valproate, lamotrigine, levetiracetam", "SIADH-like; dose-related; elderly and diuretic users at most risk"],
  ["Antidepressants", "<b>SSRIs</b> (all), SNRIs (venlafaxine, duloxetine), tricyclics, MAOIs; mirtazapine less", "SIADH; highest risk in the first 2–4 weeks, the elderly, women, low weight"],
  ["Antipsychotics", "Haloperidol, phenothiazines, atypicals", "SIADH and polydipsia"],
  ["Diuretics", "<b>Thiazides</b>, indapamide; loop diuretics less often; amiloride, spironolactone", "Renal Na loss + impaired dilution; thiazides the worst"],
  ["Chemotherapy", "Cyclophosphamide (IV), vincristine, vinblastine, ifosfamide, cisplatin (renal salt wasting), platinum, melphalan", "Also nausea and hydration protocols"],
  ["Analgesics", "Opioids, NSAIDs (potentiate ADH)", "Pain and nausea also drive ADH"],
  ["ADH analogues", "Desmopressin, vasopressin, terlipressin, oxytocin", "Direct antidiuresis"],
  ["Others", "PPIs, trimethoprim (high dose), amiodarone, chlorpropamide, MDMA (ecstasy), nicotine", "Various"],
])}

<h3 class="mod" id="c-siad">Causes of SIADH</h3>
${table(["Group", "Examples"], [
  ["CNS disease", "Subarachnoid hemorrhage, subdural hematoma, stroke, TBI, tumors, meningitis, encephalitis (LGI1), brain abscess, hydrocephalus, Guillain–Barré syndrome, MS, pituitary surgery (days 5–10), delirium tremens, acute intermittent porphyria"],
  ["Lung disease", "Pneumonia (bacterial, viral, TB), asthma, acute respiratory failure, positive-pressure ventilation"],
  ["Cancer", "Small-cell lung cancer (ectopic ADH), head and neck, GI, GU, lymphoma, olfactory neuroblastoma"],
  ["Drugs", "See the table above"],
  ["Other", "Pain, nausea, post-operative state, stress, HIV, exercise, idiopathic in the elderly, hereditary (nephrogenic SIAD — gain-of-function V2 receptor)"],
], "plain")}

<h3 class="mod" id="c-neuro">Neurological causes at a glance</h3>
${table(["Condition", "Usual mechanism", "Clue"], [
  ["Aneurysmal SAH", "SIADH and/or CSW", "Days 2–14; polyuria and negative balance in CSW"],
  ["Traumatic brain injury", "SIADH, CSW; DI in severe injury", "Edema risk — keep Na up"],
  ["Pituitary surgery or lesion", "DI (days 1–2) → SIADH (days 5–10) → DI; ACTH deficiency", "Triphasic; check cortisol"],
  ["Meningitis (TB, bacterial)", "SIADH, CSW", "TB meningitis: CSW classic"],
  ["LGI1 encephalitis", "SIADH", "Faciobrachial dystonic seizures + memory loss"],
  ["Guillain–Barré syndrome", "SIADH; pseudohyponatremia after IVIG", "Recheck on blood gas after IVIG"],
  ["Brain tumor", "SIADH (tumor, drugs); steroid withdrawal", "Dexamethasone taper"],
  ["Epilepsy", "Oxcarbazepine, carbamazepine", "Also seizures caused by low Na"],
  ["Mannitol therapy", "Hypertonic hyponatremia", "High osmolality, osmolar gap"],
  ["Hypopituitarism", "Secondary adrenal insufficiency; severe hypothyroidism", "Euvolemic, SIADH look-alike"],
])}

<h3 class="mod" id="c-other">The other groups</h3>
<div class="cards">
<div class="panel card"><span class="lab">Hypovolemic</span><ul><li>GI: vomiting, diarrhea, fistulas, drains</li><li>Third space: pancreatitis, burns, bowel obstruction</li><li>Renal: diuretics, primary adrenal insufficiency, salt-losing nephropathy, cerebral salt wasting, osmotic diuresis</li></ul></div>
<div class="panel card"><span class="lab">Hypervolemic</span><ul><li>Heart failure</li><li>Cirrhosis</li><li>Nephrotic syndrome</li><li>Advanced kidney disease (AKI, CKD)</li></ul></div>
<div class="panel card"><span class="lab">Not hypotonic</span><ul><li>Pseudo: triglycerides, paraprotein, IVIG, obstructive jaundice (lipoprotein X)</li><li>Isotonic: glycine/sorbitol irrigation (TURP, hysteroscopy)</li><li>Hypertonic: hyperglycemia, mannitol, hypertonic contrast</li></ul></div>
<div class="panel card"><span class="lab">Water and solute</span><ul><li>Primary polydipsia (psychiatric, hypothalamic lesions)</li><li>Beer potomania, "tea and toast"</li><li>Exercise-associated (endurance events)</li><li>Hypotonic IV fluids in hospital</li></ul></div>
</div>
`;

/* ======================================================================================== EVIDENCE */
const evidence = () => `
<div class="vhead"><h2>Evidence and what changed</h2>
<p>Literature checked in December 2026. What is settled, what changed since the guidelines, and how this guide handles the disagreements.</p></div>

<h3 class="mod">Guidelines</h3>
<ul>
<li><b>The European clinical practice guideline (ESE, ESICM, ERBP; Spasovski, 2014)</b> is still the main guideline: symptom-driven 3% NaCl boluses, the urine-first diagnostic algorithm, limits of 10 then 8 mmol/L per 24 h. No formal update was found; a 2025 European survey still describes practice against it.</li>
<li><b>US expert panel (Verbalis, 2013):</b> same principles; limits 10–12/24 h and 18/48 h (8/24 h for high risk); supports vaptans more than the European guideline does.</li>
<li><b>Society for Endocrinology emergency guidance (2016):</b> 150 mL 3% NaCl over 20 minutes, up to three times.</li>
<li><b>Subarachnoid hemorrhage (AHA/ASA 2023; Neurocritical Care Society 2023):</b> keep euvolemia, no fluid restriction; mineralocorticoids reasonable (AHA/ASA) vs insufficient evidence for prevention (NCS).</li></ul>

<h3 class="mod">What newer studies add</h3>
${table(["Question", "Evidence", "How this guide uses it"], [
  ["Bolus or infusion of 3%?", "SALSA RCT (Baek, JAMA Intern Med 2021; 178 patients): boluses overcorrected no more than infusion (17% vs 24%), reached target faster, needed less relowering.", "Boluses for symptoms."],
  ["Is slow correction safe?", "Seethapathy (NEJM Evid 2023; 3,274 patients with Na &lt; 120): &lt; 6 mmol/L/24 h linked to higher mortality; 7 ODS cases. Ayus meta-analysis (JAMA Intern Med 2025): slower correction linked to higher mortality and longer stay, ODS uncommon. Counterpoints: a 2024 meta-analysis (J Crit Care Med) linked fast correction to more ODS; a 2026 Brazilian cohort found no causal link with death. All observational.", "Aim for at least 4–6 mmol/L per day; keep the standard ceilings, 8 for high risk."],
  ["Desmopressin: proactive or reactive?", "Retrospective series; a small 2025 RCT found no significant difference in overcorrection (17% vs 28%). Kidney360 commentary (2025) urges caution.", "Reactive and rescue by default; clamp only with specialists."],
  ["SGLT2 inhibitors for SIADH", "Refardt (JASN 2020; 88 inpatients): empagliflozin + 1 L restriction raised Na 10 vs 7 mmol/L. Crossover RCT in chronic SIADH (2023): +4.1 mmol/L over 4 weeks.", "Listed as an off-label step after solute."],
  ["Urea", "As effective as vaptans in long-term SIADH (Soupart, CJASN 2012); well tolerated; RCTs ongoing.", "First solute option."],
  ["Tolvaptan", "FDA: start in hospital, ≤ 30 days, avoid in liver disease. Lower starting dose (7.5 mg) overcorrects less (retrospective).", "Specialist step; 7.5–15 mg start."],
  ["CSW vs SIADH", "Fractional urate excretion stays high after correction in salt wasting (Maesaka); the volume approach remains standard but imperfect.", "Volume + urine output first; FE urate as support."],
  ["Pituitary surgery", "Fluid restriction from day 3 to day 14 reduced delayed hyponatremia and readmission in the first RCT (Neuro-Oncology 2025); earlier cohort 12.3% → 0% (Winograd, Neurosurgery 2020).", "Prevention advice + Na check day 5–7."],
  ["DI nomenclature", "2022 international position statement: AVP deficiency / AVP resistance.", "Both names used."],
])}

<h3 class="mod">References</h3>
<ol class="refs panel">
<li>Spasovski G, Vanholder R, Allolio B, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. <i>Eur J Endocrinol</i> 2014;170(3):G1–G47.</li>
<li>Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. <i>Am J Med</i> 2013;126(10 Suppl 1):S1–S42.</li>
<li>Ball S, Barth J, Levy M. Society for Endocrinology endocrine emergency guidance: emergency management of severe symptomatic hyponatraemia in adult patients. <i>Endocr Connect</i> 2016;5(5):G4–G6.</li>
<li>Baek SH, Jo YH, Ahn S, et al. Risk of overcorrection in rapid intermittent bolus vs slow continuous infusion therapies of hypertonic saline for patients with symptomatic hyponatremia: the SALSA randomized clinical trial. <i>JAMA Intern Med</i> 2021;181(1):81–92.</li>
<li>Seethapathy H, Zhao S, Ouyang T, et al. Severe hyponatremia correction, mortality, and central pontine myelinolysis. <i>NEJM Evid</i> 2023;2(10).</li>
<li>Ayus JC, Moritz ML, Fuentes NA, et al. Correction rates and clinical outcomes in hospitalized adults with severe hyponatremia: a systematic review and meta-analysis. <i>JAMA Intern Med</i> 2025;185(1):38–51.</li>
<li>Rate of sodium correction and osmotic demyelination syndrome in severe hyponatremia: a meta-analysis. <i>J Crit Care Med</i> 2024.</li>
<li>Use of the desmopressin clamp in hyponatremia: smooth sailing or turbulent waters? <i>Kidney360</i> 2025.</li>
<li>Adrogué HJ, Tucker BM, Madias NE. Diagnosis and management of hyponatremia: a review. <i>JAMA</i> 2022;328(3):280–291.</li>
<li>Sterns RH. Disorders of plasma sodium — causes, consequences, and correction. <i>N Engl J Med</i> 2015;372(1):55–65.</li>
<li>Refardt J, Imber C, Sailer CO, et al. A randomized trial of empagliflozin to increase plasma sodium levels in patients with the syndrome of inappropriate antidiuresis. <i>J Am Soc Nephrol</i> 2020;31(3):615–624.</li>
<li>Refardt J, et al. Treatment effect of the SGLT2 inhibitor empagliflozin on chronic syndrome of inappropriate antidiuresis: randomized, double-blind, placebo-controlled crossover trial. <i>J Am Soc Nephrol</i> 2023.</li>
<li>Soupart A, Coffernils M, Couturier B, et al. Efficacy and tolerance of urea compared with vaptans for long-term treatment of patients with SIADH. <i>Clin J Am Soc Nephrol</i> 2012;7(5):742–747.</li>
<li>Furst H, Hallows KR, Post J, et al. The urine/plasma electrolyte ratio: a predictive guide to water restriction. <i>Am J Med Sci</i> 2000;319(4):240–244.</li>
<li>Fenske W, Störk S, Koschker AC, et al. Value of fractional uric acid excretion in differential diagnosis of hyponatremic patients on diuretics. <i>J Clin Endocrinol Metab</i> 2008;93(8):2991–2997.</li>
<li>Maesaka JK, Imbriano LJ, Miyawaki N. Determining fractional urate excretion rates in hyponatremic conditions and improved methods to distinguish cerebral/renal salt wasting from SIADH. <i>Front Med</i> 2018;5:319.</li>
<li>Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the management of patients with aneurysmal subarachnoid hemorrhage. <i>Stroke</i> 2023;54(7):e314–e370.</li>
<li>Treggiari MM, Rabinstein AA, Busl KM, et al. Guidelines for the neurocritical care management of aneurysmal subarachnoid hemorrhage. <i>Neurocrit Care</i> 2023;39(1):1–28.</li>
<li>Busl KM, Rabinstein AA. Prevention and correction of dysnatremia after aneurysmal subarachnoid hemorrhage. <i>Neurocrit Care</i> 2023;39(1):70–80.</li>
<li>Rahman M, Friedman WA. Hyponatremia in neurosurgical patients: clinical guidelines development. <i>Neurosurgery</i> 2009;65(5):925–935.</li>
<li>Kim, Silverstein, et al. Postoperative fluid restriction to prevent delayed hyponatremia after endoscopic transsphenoidal surgery (randomized trial, NCT03636568). <i>Neuro-Oncology</i> 2025.</li>
<li>Winograd D, et al. Fluid restriction to prevent delayed hyponatremia after transsphenoidal surgery. <i>Neurosurgery</i> 2020.</li>
<li>Arima H, Cheetham T, Christ-Crain M, et al. Changing the name of diabetes insipidus: a position statement of the Working Group for Renaming Diabetes Insipidus. 2022 (published jointly in several endocrine journals).</li>
<li>Hillier TA, Abbott RD, Barrett EJ. Hyponatremia: evaluating the correction factor for hyperglycemia. <i>Am J Med</i> 1999;106(4):399–403.</li>
<li>Sterns RH, Hix JK, Silver S. Treating profound hyponatremia: a strategy for controlled correction. <i>Am J Kidney Dis</i> 2010;56(4):774–779.</li>
<li>Hew-Butler T, Rosner MH, Fowkes-Godek S, et al. Statement of the Third International Exercise-Associated Hyponatremia Consensus Development Conference. <i>Clin J Sport Med</i> 2015;25(4):303–320.</li>
<li>US Food and Drug Administration. Samsca (tolvaptan) prescribing information and Drug Safety Communication on liver injury (2013; label 2021).</li>
</ol>
`;

/* ======================================================================================== CASES */
const CASES = [
{ id: "ssri", title: "The confused grandmother", tag: "Thiazide + SSRI · overcorrection",
  stem: "A 79-year-old woman (48 kg) is brought in confused and nauseated after a fall. She takes hydrochlorothiazide for hypertension and started sertraline 3 weeks ago. Na 116, K 2.9, glucose normal. She has not vomited. BP 128/70 without a postural drop; mucosa moist; no edema.",
  steps: [
    { h: "How urgent?", a: "<p>Confusion and nausea without vomiting = <b>moderately severe symptoms</b>. Chronic (unknown duration, recent drug start). Give <b>one 3% NaCl bolus</b> — 2 mL/kg ≈ 100 mL (or 150 mL) over 20 minutes — after sending urine osmolality, Na and K.</p>" },
    { h: "What is her ceiling?", a: "<p>K 2.9 makes her <b>high ODS risk</b>: limit 8 in 24 h → Na must stay <b>≤ 124</b> at 24 h and ≤ 132 at 48 h. Goal 120–122 at 24 h.</p><p>Potassium replacement raises Na too — count the KCl.</p>" },
    { h: "Urine: osm 410, Na 48, K 32. Cause?", a: "<p>Urine osm &gt; 100, urine Na &gt; 30 — but she takes a <b>thiazide</b>, so urine Na can't be read alone. Thiazide plus SSRI (SIADH) is the classic pairing. Stop the thiazide for good; stop or swap sertraline (discuss with whoever prescribed it). Check TSH and cortisol.</p>" },
    { h: "Six hours later: urine output 220 mL/h, pale urine. Na 123.", a: "<p>Aquaresis: the thiazide is wearing off. A rise of 7 in 6 h — she will pass 124 within hours. <b>Stop sodium-raising fluids, give desmopressin 2 µg IV/SC</b>, and if Na passes the ceiling give D5W 3 mL/kg/h (≈ 145 mL/h). Na every 1–2 h.</p>" },
  ],
  teach: ["Thiazide + SSRI in an elderly woman is the commonest drug story.", "Hypokalemia makes her high risk — and KCl raises sodium.", "Urine output rising after the cause is removed is the warning sign."] },

{ id: "postop", title: "Seizure on the ward", tag: "Acute · severe symptoms",
  stem: "A 46-year-old man (80 kg), day 1 after lumbar fusion, on IV morphine and 3 L of 0.45% saline/D5 since surgery. He has a generalized seizure. Yesterday's Na 139, now 121.",
  steps: [
    { h: "How urgent, and acute or chronic?", a: "<p>Seizure = <b>severe symptoms</b>. A drop of 18 in &lt; 24 h = <b>documented acute</b>. Post-operative ADH (pain, opioids, nausea) + hypotonic fluids.</p>" },
    { h: "Orders?", a: "<ul><li>Lorazepam for the seizure; airway; call for help; monitored bed.</li><li><b>3% NaCl 150 mL over 20 min</b>, Na at 20 min, second bolus meanwhile; up to 3 until Na ≥ 126 or he wakes up.</li><li>Stop all hypotonic fluids.</li></ul>" },
    { h: "Do the usual limits apply?", a: "<p>Acute hyponatremia carries little ODS risk because the brain hasn't adapted; returning toward 135 promptly is reasonable. Keep the 10/24 h limit only if you are not sure it was acute.</p>" },
  ],
  teach: ["Hypotonic maintenance fluids after surgery cause acute hyponatremia — use isotonic fluids.", "Severe symptoms: boluses first, diagnosis later."] },

{ id: "sah", title: "SAH day 6", tag: "Cerebral salt wasting",
  stem: "A 52-year-old woman (60 kg) with aneurysmal SAH (coiled day 1). Day 6: Na 128 (138 on day 3). Urine output 4.2 L/day, fluid balance −1.6 L over 48 h, weight down 2 kg, hematocrit and urea rising. Urine osm 620, Na 168. Alert, no new deficit.",
  steps: [
    { h: "SIADH or CSW?", a: "<p>High urine Na in both — but <b>polyuria, negative balance, weight loss and hemoconcentration</b> say volume depletion → <b>cerebral salt wasting</b>.</p>" },
    { h: "What must you NOT do?", a: "<p><b>Fluid restriction.</b> Hypovolemia in the vasospasm window risks delayed cerebral ischemia.</p>" },
    { h: "Orders?", a: "<ul><li>0.9% NaCl to euvolemia, then replace urine output.</li><li>Urine Na 168 &gt; 154: saline alone won't keep up → <b>salt tablets 2 g three times daily</b> and <b>3% NaCl</b> (0.5 mL/kg/h ≈ 30 mL/h) if Na keeps falling.</li><li><b>Fludrocortisone 0.1–0.2 mg twice daily</b>; watch K and BP.</li><li>Na every 6–12 h, daily weight, strict input/output, vasospasm surveillance.</li></ul>" },
  ],
  teach: ["Volume and urine output separate CSW from SIADH, not the urine Na.", "In SAH, treat as salt wasting when unsure."] },

{ id: "pit", title: "Day 7 after pituitary surgery", tag: "Triphasic · delayed SIADH",
  stem: "A 40-year-old man had a macroadenoma removed transsphenoidally. Days 1–2: polyuria and Na 147, one dose of desmopressin. Discharged day 3. Day 7: headache, nausea, Na 122. Euvolemic. Urine osm 590, Na 76, K 28. On no regular desmopressin.",
  steps: [
    { h: "What is happening?", a: "<p>The second phase of the <b>triphasic response</b>: degenerating posterior pituitary neurons leak ADH → <b>delayed SIADH</b> (days 5–10).</p>" },
    { h: "What else must be excluded?", a: "<p><b>Secondary adrenal insufficiency</b> (ACTH deficiency after surgery) looks identical. Check cortisol; if low or he's unwell, give hydrocortisone — then expect a water diuresis.</p>" },
    { h: "Treatment?", a: "<ul><li>Nausea + headache = moderately severe → one 3% bolus (150 mL over 20 min).</li><li>Furst ratio (76 + 28) ÷ 122 = 0.85 → restriction alone will struggle: restrict to about 500–800 mL/day and add urea 15 g/day (or salt tablets + furosemide).</li><li>No desmopressin. Watch for the third (DI) phase: polyuria and a rising Na.</li></ul>" },
    { h: "Could it have been prevented?", a: "<p>Fluid restriction from about day 3 to day 14 reduced delayed hyponatremia and readmissions in a 2025 randomized trial. Na check around day 5–7 after discharge.</p>" },
  ],
  teach: ["DI → SIADH → DI: dose desmopressin to need, never by schedule early on.", "Always check cortisol in post-pituitary hyponatremia."] },

{ id: "beer", title: "Beer potomania", tag: "Low solute · high ODS risk",
  stem: "A 55-year-old man (62 kg) who drinks 10–12 beers a day and eats little. Unsteady and slow but oriented. Na 104, K 2.7, phosphate low. Urine osm 72, urine Na &lt; 10.",
  steps: [
    { h: "Mechanism?", a: "<p>Urine osm &lt; 100: the kidney is already making maximally dilute urine, but with so little solute it can only excrete a small volume. <b>Low solute intake.</b></p>" },
    { h: "Risk?", a: "<p>Every ODS risk factor: Na ≤ 105, hypokalemia, alcohol, malnutrition. <b>Limit 8 in 24 h</b> (many aim for 6): Na ≤ 112 at 24 h.</p>" },
    { h: "Orders?", a: "<ul><li>No 3% (no moderately severe/severe symptoms). Monitored bed.</li><li>Thiamine first; replace K, Mg, phosphate (K raises Na).</li><li>Fluid restriction; cautious feeding.</li><li>Hourly urine output; Na every 2–4 h. As soon as urine output passes 100 mL/h → desmopressin 2 µg. With the team, consider a proactive desmopressin strategy from the start.</li></ul>" },
  ],
  teach: ["Dilute urine + profound hyponatremia = the patient most likely to overcorrect.", "Feeding and saline unleash a water diuresis."] },

{ id: "oxc", title: "Oxcarbazepine", tag: "Drug-induced SIADH · chronic",
  stem: "A 34-year-old woman with focal epilepsy on oxcarbazepine 2,400 mg/day has a routine Na of 126. No symptoms. Euvolemic. Urine osm 520, Na 62, K 40. TSH and cortisol normal.",
  steps: [
    { h: "How urgent?", a: "<p>Chronic, asymptomatic, moderate → <b>no hypertonic saline</b>. Outpatient or ward management.</p>" },
    { h: "Treatment?", a: "<ul><li>Review the drug with her neurologist: reduce the dose, or switch (levetiracetam, lamotrigine, lacosamide).</li><li>Furst ratio (62 + 40)/126 = 0.81 → restriction ~500 mL/day is hard to keep → urea 15 g/day or salt tablets + furosemide while the switch happens.</li><li>Na in a few days, then weekly.</li></ul>" },
  ],
  teach: ["Oxcarbazepine hyponatremia is dose-related and common.", "Furst ratio > 0.5 predicts that fluid restriction alone will struggle."] },

{ id: "dex", title: "Brain tumor and a steroid taper", tag: "Secondary adrenal insufficiency",
  stem: "A 61-year-old man with glioblastoma finished a dexamethasone taper a week ago. Fatigue, nausea, BP 98/60. Na 124, K 4.3, glucose 3.9 mmol/L. Urine osm 430, Na 55. Looks euvolemic.",
  steps: [
    { h: "It looks like SIADH — what else?", a: "<p>Euvolemic hyponatremia with concentrated urine after stopping steroids = <b>secondary adrenal insufficiency</b> until proven otherwise. Low-ish glucose and BP support it. Normal K (aldosterone is intact).</p>" },
    { h: "Orders?", a: "<ul><li>Draw cortisol, then <b>hydrocortisone 100 mg IV</b> and 50 mg every 6 h; 0.9% NaCl for the BP.</li><li>Na every 2–4 h, hourly urine output: cortisol switches ADH off and a water diuresis follows within hours.</li><li>Nausea = moderately severe: a single 3% bolus is reasonable, but be ready for the rise.</li></ul>" },
  ],
  teach: ["SIADH can't be diagnosed until cortisol is known.", "Steroid replacement causes a brisk aquaresis."] },

{ id: "tbi", title: "Polyuria after TBI — then the opposite", tag: "DI vs desmopressin-induced",
  stem: "A 25-year-old man (70 kg) with severe TBI. Day 2: urine output 380 mL/h for 3 h, urine osm 110, Na 152. Desmopressin 2 µg IV every 8 h is charted, with D5W at 150 mL/h. Day 5: Na 127, urine output 40 mL/h, urine osm 640.",
  steps: [
    { h: "What was day 2?", a: "<p>Polyuria, dilute urine, high and rising Na = <b>DI (AVP deficiency)</b>. Desmopressin was right.</p>" },
    { h: "What is day 5?", a: "<p><b>Desmopressin-induced hyponatremia</b>: antidiuresis on a fixed schedule plus free water (D5W). Not SIADH, not CSW.</p>" },
    { h: "Orders?", a: "<ul><li>Stop D5W; use isotonic fluids (brain-injured patient). Hold desmopressin until polyuria returns, then dose as needed.</li><li>TBI: don't leave Na at 127 — raise it within limits (3% NaCl if falling or neuro change; follow the ICU target).</li><li>When desmopressin wears off, the water diuresis returns — Na every 2–4 h.</li></ul>" },
  ],
  teach: ["DI causes hypernatremia; hyponatremia in DI means the treatment plus water.", "Dose desmopressin to urine output and Na."] },

{ id: "cirr", title: "Cirrhosis on diuretics", tag: "Hypervolemic",
  stem: "A 58-year-old man with alcohol-related cirrhosis and ascites on spironolactone 200 mg and furosemide 80 mg. Na 119, K 3.3, no confusion beyond his baseline mild asterixis.",
  steps: [
    { h: "Category and risk?", a: "<p>Hypervolemic (low effective arterial volume). High ODS risk (liver disease, alcohol, hypokalemia): <b>limit 8</b>.</p>" },
    { h: "Orders?", a: "<ul><li>Stop diuretics (Na &lt; 125). Restrict fluid 1–1.5 L/day. No saline unless truly hypovolemic.</li><li>Replace K carefully (it raises Na).</li><li>Involve hepatology: albumin; transplant assessment. <b>No tolvaptan</b> (liver injury).</li><li>Na every 6–12 h; 3% only for severe symptoms.</li></ul>" },
  ],
  teach: ["Hyponatremia in cirrhosis marks advanced disease.", "Liver disease = high ODS risk."] },
];

window.HNC = { algorithm, triad, treat, safety, causes, evidence, CASES };
})();
