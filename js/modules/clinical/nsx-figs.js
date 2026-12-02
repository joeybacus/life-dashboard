/* Neurosurgery Essentials: diagrams drawn for this guide (schematic, not to scale). Colours come from the page's
   classes (.bone, .brain, .csf, .blood, .dura, .cv, .arw …) so they follow light and dark mode.
   Used from the level files as {fig:"key"}. */
(function () {
"use strict";
const arrowDef = (id, cls = "") => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(${cls || "--lesion"})"/></marker></defs>`;
const F = {};

/* ---- scalp to cortex: the layers and where each bleed sits ---- */
(function () {
  const rows = [
    ["Skin", "box", 24], ["Connective tissue", "box", 24], ["Aponeurosis (galea)", "box", 24], ["Loose areolar tissue", "box", 24], ["Pericranium", "box", 20],
    ["Outer table", "bone", 24], ["Diploë", "bone dip", 30], ["Inner table", "bone", 24],
    ["Epidural space (potential)", "pot", 18], ["Dura", "dura2", 26], ["Subdural space (potential)", "pot", 18],
    ["Arachnoid", "arach", 18], ["Subarachnoid space", "csf", 34], ["Pia", "pia", 10], ["Cortex", "brain", 50]
  ];
  let y = 14; const ys = [];
  const bands = rows.map(([name, cls, h]) => {
    ys.push([y, h]);
    let shape;
    if (cls === "pot") shape = `<rect x="290" y="${y}" width="140" height="${h}" style="fill:none;stroke:var(--muted);stroke-dasharray:4 3"/>`;
    else if (cls === "dura2") shape = `<rect x="290" y="${y}" width="140" height="${h}" style="fill:var(--accent-weak);stroke:var(--accent);stroke-width:2"/><text class="m mid" x="360" y="${y + h / 2 + 4}">periosteal + meningeal</text>`;
    else if (cls === "arach") shape = `<rect x="290" y="${y}" width="140" height="${h}" style="fill:var(--panel);stroke:var(--accent)"/>`;
    else if (cls === "pia") shape = `<rect x="290" y="${y}" width="140" height="${h}" style="fill:var(--accent);opacity:.55"/>`;
    else if (cls === "csf") shape = `<rect class="csf" x="290" y="${y}" width="140" height="${h}"/><text class="m mid" x="360" y="${y + h / 2 + 4}">CSF, arteries, veins</text>`;
    else if (cls === "bone dip") shape = `<rect class="bone" x="290" y="${y}" width="140" height="${h}" style="fill-opacity:.5"/>`;
    else shape = `<rect class="${cls}" x="290" y="${y}" width="140" height="${h}"/>`;
    const out = `${shape}<text class="end" x="280" y="${y + h / 2 + 4}">${name}</text>`;
    y += h; return out;
  }).join("");
  const mid = i => ys[i][0] + ys[i][1] / 2;
  const grp = (a, b, label) => { const y0 = ys[a][0], y1 = ys[b][0] + ys[b][1];
    return `<path class="ln" d="M96,${y0 + 2} L90,${y0 + 2} L90,${y1 - 2} L96,${y1 - 2}"/><text class="b m" x="82" y="${(y0 + y1) / 2 + 4}" style="text-anchor:end">${label}</text>`; };
  const tag = (i, t1, t2) => { const yy = mid(i);
    return `<path class="arw" d="M432,${yy} L452,${yy}"/><circle class="dot" cx="436" cy="${yy}" r="3.5"/><text class="r" x="458" y="${yy - 2}">${t1}</text><text class="m" x="458" y="${yy + 13}">${t2}</text>`; };
  F.layers = {title:"Scalp to cortex: the layers, and where blood collects",
    svg:`<svg viewBox="0 0 640 397" role="img" aria-label="Layers from skin to cortex with the site of subgaleal, epidural, subdural and subarachnoid blood">
    ${bands}${grp(0, 4, "Scalp")}${grp(5, 7, "Skull")}${grp(9, 13, "Meninges")}
    ${tag(3, "Subgaleal hematoma", "crosses sutures")}${tag(8, "Epidural hematoma", "stops at sutures")}
    ${tag(10, "Subdural hematoma", "crosses sutures, stops at falx")}${tag(12, "Subarachnoid blood", "fills cisterns and sulci")}</svg>`,
    cap:"The scalp layers spell SCALP. The dura is fused to the inner table at the sutures, so an epidural collection cannot spread past them; the subdural space has no such barrier over the convexity but is closed at the falx and tentorium. Bridging veins cross the subdural space from cortex to sinus (subdural hematoma); the middle meningeal artery runs in a groove on the inner table under the pterion (epidural hematoma)."};
})();

/* ---- EDH lens vs SDH crescent, axial ---- */
F.edhsdh = {title:"Epidural versus subdural on an axial CT (schematic)",
  svg:`<svg viewBox="0 0 600 345" role="img" aria-label="Lens-shaped epidural hematoma limited by sutures, and crescent-shaped subdural hematoma crossing sutures">
  <ellipse class="bone" cx="150" cy="160" rx="112" ry="137"/><ellipse class="brain" cx="150" cy="160" rx="100" ry="125"/>
  <path class="dura" d="M150,35 L150,285"/>
  <path class="blood" d="M231.9,88.3 A100,125 0 0 1 231.9,231.7 Q188,160 231.9,88.3 Z"/>
  <path class="cv g" style="stroke-width:3" d="M228,90.5 L246,78.5 M228,229.5 L246,241.5"/>
  <text class="g" x="250" y="74">suture</text><text class="g" x="250" y="256">suture</text>
  <text class="b mid" x="150" y="318">Epidural: lens (biconvex)</text><text class="m mid" x="150" y="335">stops at sutures; may cross the midline</text>
  <ellipse class="bone" cx="450" cy="160" rx="112" ry="137"/><ellipse class="brain" cx="450" cy="160" rx="100" ry="125"/>
  <path class="dura" d="M450,35 L450,285"/>
  <path class="blood" d="M392.6,57.6 A100,125 0 0 0 392.6,262.4 Q370,160 392.6,57.6 Z"/>
  <path class="cv g" style="stroke-width:3" d="M371,90.5 L353,78.5 M371,229.5 L353,241.5"/>
  <text class="b mid" x="450" y="318">Subdural: crescent</text><text class="m mid" x="450" y="335">crosses sutures; stops at the falx</text>
  <text class="a" x="160" y="28">falx</text><text class="a" x="460" y="28">falx</text>
  </svg>`,
  cap:"Front of the head at the top. Gold ticks mark sutures, where the dura is fused to bone. Real scans add mass effect, midline shift and often a fracture over an epidural hematoma; add your own de-identified examples below."};

/* ---- CSF pathway ---- */
(function () {
  const items = [
    ["Choroid plexus makes CSF", "mostly in the lateral ventricles"],
    ["Lateral ventricles", "one in each hemisphere"],
    ["Foramina of Monro", "interventricular foramina"],
    ["Third ventricle", "between the thalami"],
    ["Cerebral aqueduct", "of Sylvius, through the midbrain"],
    ["Fourth ventricle", "behind pons and medulla"],
    ["Foramina of Luschka and Magendie", "two lateral, one midline outlet"],
    ["Subarachnoid space and cisterns", "around brain and spinal cord"],
    ["Arachnoid granulations", "into the dural venous sinuses"]
  ];
  const Y = i => 12 + i * 64;
  const boxes = items.map(([t, s], i) => `<rect class="box${i === 0 || i === 8 ? " k" : ""}" x="20" y="${Y(i)}" width="300" height="46" rx="8"/><text class="b" x="34" y="${Y(i) + 20}">${t}</text><text class="m" x="34" y="${Y(i) + 37}">${s}</text>`).join("");
  const arrows = items.slice(0, -1).map((_, i) => `<path class="ln" style="stroke-width:2" marker-end="url(#ah-csf)" d="M170,${Y(i) + 46} L170,${Y(i + 1) - 2}"/>`).join("");
  const br = (a, b, cls) => `<path class="cv ${cls}" style="stroke-width:2.5" d="M332,${Y(a) + 4} L342,${Y(a) + 4} L342,${Y(b) + 42} L332,${Y(b) + 42}"/>`;
  const tx = (y, cls, lines) => lines.map((l, k) => `<text class="${k ? "m" : cls}" x="354" y="${y + k * 16}">${l}</text>`).join("");
  F.csf = {title:"Where CSF goes, and where it gets blocked", narrow:false,
    svg:`<svg viewBox="0 0 570 592" role="img" aria-label="CSF pathway from choroid plexus to arachnoid granulations, with obstructive and communicating sites">${arrowDef("ah-csf", "--muted")}
    ${boxes}${arrows}${br(2, 6, "r")}${br(7, 8, "g")}
    ${tx(Y(3) + 4, "r", ["Blocked inside the ventricles:", "obstructive (non-communicating)", "hydrocephalus. Ventricles before", "the block enlarge, those after", "do not. Common sites: foramen of", "Monro (colloid cyst), aqueduct,", "fourth ventricle (posterior fossa", "mass, cerebellar bleed or stroke)."])}
    ${tx(Y(7) + 4, "g", ["Blocked at the exits or", "granulations: communicating", "hydrocephalus. All four ventricles", "enlarge (after SAH, meningitis)."])}</svg>`,
    cap:"Adults make about 0.35 mL of CSF a minute (roughly 500 mL a day) and hold about 150 mL at any time, so it turns over several times a day. Reabsorption through the granulations is the classic route; perivascular and lymphatic routes also contribute. Hydrocephalus is acute when the block is sudden: that is when neurosurgery drains it (Level 2)."};
})();

/* ---- pressure–volume curve ---- */
F.pv = {title:"The pressure–volume curve (Monro–Kellie in one picture)",
  svg:`<svg viewBox="0 0 560 345" role="img" aria-label="Intracranial pressure stays flat as volume is added, then rises steeply once compensation is used up">
  <rect class="band" x="60" y="232" width="460" height="45"/>
  <path class="ax" d="M60,30 L60,300 L525,300"/>
  <path class="ln d" d="M60,201 L520,201"/>
  <path class="cv" d="M70,258 C260,255 340,240 390,200 S455,70 470,35"/>
  <circle class="dot" cx="282" cy="243" r="5"/><circle class="dot" cx="443" cy="116" r="5"/>
  <text class="b" x="276" y="230">A</text><text class="b" x="452" y="122">B</text>
  <text class="r" x="70" y="194">22 mmHg: BTF treatment threshold</text>
  <text class="m end" x="515" y="270">5–15 mmHg: normal (adult, lying)</text>
  <text class="m" x="70" y="292">Compensation: CSF and venous blood are pushed out</text>
  <text class="b" x="160" y="70">Compliance used up:</text><text class="m" x="160" y="87">the same small volume now</text><text class="m" x="160" y="103">raises pressure steeply (B vs A)</text>
  <text class="m mid" x="292" y="325">Volume added (mass, blood, oedema, CSF) →</text>
  <text class="m mid" transform="translate(30 165) rotate(-90)">ICP →</text></svg>`,
  cap:"The skull is a closed box: brain (about 80%), blood (about 10%) and CSF (about 10%). A growing mass is first offset by pushing CSF into the spinal sac and venous blood out of the head. When those are used up, pressure climbs fast, cerebral perfusion falls and brain shifts (herniation). A patient at point B can crash with one more millilitre: a little sedation-related CO₂ rise, a cough or a lying-flat position."};

/* ---- autoregulation ---- */
F.autoreg = {title:"Cerebral autoregulation",
  svg:`<svg viewBox="0 0 560 345" role="img" aria-label="Cerebral blood flow stays constant across a range of mean arterial pressure; it shifts right in chronic hypertension and becomes pressure-passive after injury">
  <path class="ax" d="M60,25 L60,300 L525,300"/>
  <path class="ln d" d="M60,236 L520,236"/>
  <path class="ln" d="M160,300 L160,306 M260,300 L260,306 M360,300 L360,306 M460,300 L460,306"/>
  <text class="m mid" x="160" y="320">50</text><text class="m mid" x="260" y="320">100</text><text class="m mid" x="360" y="320">150</text><text class="m mid" x="460" y="320">200</text>
  <path class="cv r d" d="M90,280 L480,40"/>
  <path class="cv g d" d="M130,262 L220,140 L420,140 L460,72"/>
  <path class="cv" d="M90,262 L160,140 L360,140 L410,60"/>
  <text class="a mid" x="262" y="130">≈55 mL/100 g/min</text>
  <text class="m end" x="518" y="230">23 mL/100 g/min: function fails</text>
  <path class="ln d" d="M60,268 L520,268"/><text class="r end" x="518" y="284">below 10–12: infarction</text>
  <path class="cv" style="stroke-width:3" d="M75,36 L100,36"/><text x="108" y="40">Normal: flat from about 50 to 150 mmHg</text>
  <path class="cv g d" style="stroke-width:3" d="M75,56 L100,56"/><text x="108" y="60">Chronic hypertension: shifted right</text>
  <path class="cv r d" style="stroke-width:3" d="M75,76 L100,76"/><text x="108" y="80">Injured brain: flow follows pressure</text>
  <text class="m mid" x="292" y="338">Mean arterial pressure (mmHg)</text>
  <text class="m mid" transform="translate(30 165) rotate(-90)">Cerebral blood flow</text></svg>`,
  cap:"The 50–150 mmHg plateau is the classic textbook figure; in real patients the range is narrower and varies from person to person. In injured brain the plateau shrinks or is lost, so low blood pressure means ischemia and high pressure means more blood volume and higher ICP. CO₂ acts on the vessels separately: low CO₂ constricts them (lower ICP, but less flow)."};

/* ---- herniation, coronal ---- */
F.hern = {title:"Herniation routes (coronal section, schematic)",
  svg:`<svg viewBox="0 0 640 540" role="img" aria-label="Coronal section with a right convexity subdural hematoma and six herniation routes: subfalcine, uncal, central, tonsillar, transcalvarial and upward, with the ACA, third nerve, PCA, midbrain and medulla">${arrowDef("ah-hern")}
  <ellipse class="bone" cx="280" cy="260" rx="228" ry="238"/>
  <ellipse cx="280" cy="260" rx="214" ry="224" style="fill:var(--panel-2);stroke:var(--muted);stroke-width:1"/>
  <rect x="42" y="180" width="26" height="40" style="fill:var(--panel)"/>
  <rect x="246" y="482" width="68" height="30" style="fill:var(--panel)"/>
  <!-- right convexity subdural hematoma (the mass) -->
  <path class="blood" d="M387,66 A214,224 0 0 1 490.7,298.9 Q404,196 387,66 Z"/>
  <!-- brainstem first, so the herniating uncus is drawn over the midbrain -->
  <path d="M252,300 L308,300 L306,420 Q306,436 296,446 L294,512 L266,512 L264,446 Q254,436 254,420 Z" style="fill:var(--brain);stroke:var(--muted);stroke-width:1.2"/>
  <!-- hemispheres: left normal, right pushed across under the falx and over the tentorial edge -->
  <path class="brain" d="M262,50 C190,40 92,92 74,210 C66,272 84,318 124,322 C172,326 212,316 236,306 C248,280 252,240 254,206 L258,62 Z"/>
  <path class="brain" d="M278,50 C320,44 360,54 384,74 Q404,196 482,298 C456,318 400,324 342,318 C320,315 304,320 294,330 C284,312 286,272 290,242 C280,216 260,196 252,180 C262,164 272,124 276,62 Z"/>
  <path class="ln" style="opacity:.55" d="M120,140 q30,10 34,40 M96,230 q40,-6 60,22 M170,92 q16,26 6,50 M206,250 q-26,10 -36,34 M340,96 q-14,24 0,46 M330,226 q30,-10 54,14 M400,262 q-26,12 -30,36"/>
  <!-- ventricles: left normal-sized, right squeezed; third ventricle pushed across -->
  <path class="csf" d="M230,168 C212,176 208,204 226,214 C240,206 248,186 244,166 Z"/>
  <path class="csf" d="M284,192 C294,196 302,206 298,216 C290,212 285,202 284,192 Z"/>
  <rect class="csf" x="256" y="236" width="6" height="34" rx="3"/>
  <!-- falx and tentorium -->
  <path class="dura" d="M270,38 L268,166"/>
  <path class="dura" d="M66,330 Q160,298 238,310 M494,330 Q400,298 322,310"/>
  <!-- brainstem, cerebellum, tonsils -->
  <ellipse class="brain" cx="164" cy="392" rx="90" ry="62"/><ellipse class="brain" cx="396" cy="392" rx="90" ry="62"/>
  <path class="ln" style="opacity:.55" d="M96,380 q68,-26 136,0 M92,404 q72,-24 144,2 M104,428 q60,-18 120,4 M328,380 q68,-26 136,0 M324,404 q72,-24 144,2 M336,428 q60,-18 120,4"/>
  <ellipse class="brain" cx="236" cy="452" rx="18" ry="24"/><ellipse class="brain" cx="326" cy="466" rx="18" ry="28"/>
  <!-- the structures that get compressed -->
  <circle cx="256" cy="182" r="5" style="fill:var(--lesion)"/>
  <circle cx="316" cy="318" r="5" style="fill:var(--gold)"/><circle cx="304" cy="334" r="5" style="fill:var(--lesion)"/>
  <!-- herniation arrows -->
  <path class="arw" marker-end="url(#ah-hern)" d="M318,170 Q290,170 258,190"/>
  <path class="arw" marker-end="url(#ah-hern)" d="M352,286 Q320,292 300,322"/>
  <path class="arw" marker-end="url(#ah-hern)" d="M280,206 L280,296"/>
  <path class="arw" marker-end="url(#ah-hern)" d="M346,420 Q340,470 318,506"/>
  <path class="arw" marker-end="url(#ah-hern)" d="M112,200 L26,200"/>
  <path class="arw" marker-end="url(#ah-hern)" d="M176,362 Q214,334 246,312"/>
  ${[[332,160,1],[364,276,2],[294,214,3],[362,424,4],[124,186,5],[166,370,6]].map(([x, y, n]) => `<circle class="num" cx="${x}" cy="${y}" r="10"/><text class="numt" x="${x}" y="${y}">${n}</text>`).join("")}
  <!-- labels -->
  <text class="a" x="276" y="34">falx</text>
  <text class="a" x="84" y="316">tentorium</text>
  <text class="m" x="132" y="468">cerebellum</text>
  <text class="m" x="230" y="532">foramen magnum</text>
  <path class="ln" d="M520,120 L436,120"/><text class="b" x="526" y="118">Subdural</text><text class="m" x="526" y="134">hematoma</text>
  <path class="ln" d="M520,186 L262,183"/><text class="r" x="526" y="190">ACA</text>
  <path class="ln" d="M520,300 L322,316"/><text class="g" x="526" y="296">CN III</text>
  <path class="ln" d="M520,340 L310,334"/><text class="r" x="526" y="344">PCA</text>
  <path class="ln" d="M520,262 L306,302"/><text class="b" x="526" y="258">Midbrain</text>
  <path class="ln" d="M520,494 L296,494"/><text class="b" x="526" y="498">Medulla</text></svg>`,
  cap:"A convexity subdural hematoma pushing the brain across and down. 1 subfalcine: cingulate gyrus under the falx, squeezing the ACA. 2 uncal: medial temporal lobe over the tentorial edge, squeezing CN III and the PCA. 3 central: diencephalon and midbrain pushed down through the notch. 4 tonsillar: tonsils through the foramen magnum onto the medulla. 5 transcalvarial: brain out through a skull defect. 6 upward: cerebellum up through the notch onto the midbrain (from a posterior fossa mass). The table below gives the bedside sign and what each one compresses."};

/* ---- Canadian C-spine Rule (Level 2): one narrow column so it stays readable on a phone ---- */
(function () {
  const W = 360, X = 10, BW = 340;
  let y = 8, out = "";
  const steps = [
    ["1 · Any high-risk factor?", ["Age 65 or over", "Dangerous mechanism", "Tingling or numbness in arms or legs"], "Yes → image (CT)", "No"],
    ["2 · Any low-risk factor that makes it", ["safe to test movement?", "Simple rear-end car crash", "Sitting up in the ED", "Walking at any time since the injury", "Neck pain came on later", "No midline neck tenderness"], "None → image (CT)", "Yes"],
    ["3 · Can the patient actively turn the", ["neck 45° to the left and to the right?"], "No → image (CT)", "Yes"]
  ];
  steps.forEach(([q, lines, img, go], i) => {
    const bold = i === 0 ? 1 : 2, all = [q].concat(lines), h = 18 + all.length * 19 + 30;
    out += `<rect class="box k" x="${X}" y="${y}" width="${BW}" height="${h}" rx="8"/>` +
      all.map((l, k) => `<text class="${k < bold ? "b" : "m"}" x="${X + 14}" y="${y + 24 + k * 19}">${k >= bold && i < 2 ? "· " : ""}${l}</text>`).join("") +
      `<rect class="box r" x="${X + 10}" y="${y + h - 34}" width="${BW - 20}" height="26" rx="6"/><text class="r" x="${X + 22}" y="${y + h - 16}">${img}</text>`;
    y += h;
    out += `<path class="ln" style="stroke-width:2" marker-end="url(#ah-ccrk)" d="M180,${y} L180,${y + 36}"/><text class="b" x="192" y="${y + 23}">${go}</text>`;
    y += 40;
  });
  out += `<rect class="box" x="${X}" y="${y}" width="${BW}" height="62" rx="8" style="fill:var(--ok-weak);stroke:var(--ok)"/>
    <text class="b" x="${X + 14}" y="${y + 26}" style="fill:var(--ok)">No imaging needed</text><text class="m" x="${X + 14}" y="${y + 46}">Remove the collar; document the rule</text>`;
  y += 70;
  F.ccr = {title:"Canadian C-spine Rule (alert, stable adults)", narrow:true,
    svg:`<svg viewBox="0 0 ${W} ${y}" role="img" aria-label="Canadian C-spine Rule flowchart: high-risk factor, low-risk factor, active neck rotation">
    <defs><marker id="ah-ccrk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>${out}</svg>`,
    cap:"For alert (GCS 15), stable adult trauma patients with neck pain or a mechanism that worries you. Dangerous mechanism: fall from 3 feet (about 1 m) or 5 stairs or more, axial load to the head (diving), high-speed crash, rollover or ejection, motorized recreational vehicle, bicycle collision. It does not apply to under-16s, GCS under 15, unstable vital signs, known spine disease, acute paralysis or penetrating trauma. When imaging is needed in adults, CT replaces plain films."};
})();

/* ---- incomplete cord syndromes (Level 2) ---- */
(function () {
  const cord = (cx, id, overlay, name, l1, l2) => `
    <defs><clipPath id="cl-${id}"><ellipse cx="${cx}" cy="95" rx="70" ry="52"/></clipPath></defs>
    <ellipse class="brain" cx="${cx}" cy="95" rx="70" ry="52"/>
    <g clip-path="url(#cl-${id})">${overlay}</g>
    <path class="ln" d="M${cx - 18},60 Q${cx},86 ${cx + 18},60 M${cx},62 L${cx},86"/>
    <ellipse class="ln" cx="${cx - 44}" cy="88" rx="15" ry="13"/><ellipse class="ln" cx="${cx + 44}" cy="88" rx="15" ry="13"/>
    <ellipse class="ln d" cx="${cx - 46}" cy="118" rx="13" ry="11"/><ellipse class="ln d" cx="${cx + 46}" cy="118" rx="13" ry="11"/>
    <circle cx="${cx}" cy="98" r="3" style="fill:var(--muted)"/>
    <text class="b mid" x="${cx}" y="172">${name}</text><text class="m mid" x="${cx}" y="190">${l1}</text><text class="m mid" x="${cx}" y="206">${l2}</text>`;
  const red = 'style="fill:var(--lesion);fill-opacity:.5"';
  F.cord = {title:"Incomplete spinal cord syndromes (cord in cross-section)",
    svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Central cord, anterior cord and Brown-Séquard syndromes shaded on cord cross-sections">
    ${cord(100, "cc", `<ellipse cx="100" cy="98" rx="30" ry="26" ${red}/>`, "Central cord", "Arms weaker than legs", "Older neck, hyperextension")}
    ${cord(300, "ac", `<rect x="220" y="80" width="160" height="80" ${red}/>`, "Anterior cord", "Motor, pain and temperature lost", "Vibration and position kept")}
    ${cord(500, "bs", `<rect x="500" y="30" width="80" height="130" ${red}/>`, "Brown-Séquard (right)", "Right: weak, no vibration", "Left: no pain or temperature")}
    <text class="m" x="20" y="26">back</text><text class="m" x="20" y="150">front</text>
    <text class="a mid" x="330" y="20" style="font-size:11.5px">dorsal columns (top) · corticospinal (solid) · spinothalamic (dashed)</text>
    <text class="m mid" x="300" y="244">Each drawing: back of the cord at the top, front at the bottom.</text></svg>`,
    cap:"Central cord syndrome is the most common incomplete injury, usually a fall onto the face in an older person with a narrow, spondylotic canal; arm fibres lie closest to the centre. Anterior cord syndrome (often anterior spinal artery territory) has the worst outlook for walking; Brown-Séquard the best. Conus and cauda equina lesions give a lower motor neuron picture with early bladder and saddle involvement."};
})();

/* ---- aneurysmal SAH: what happens when (Level 3) ---- */
(function () {
  const X = d => 168 + d * 19, rows = [
    ["Rebleeding", [[0, 1, 1], [1, 14, .3]], "r"],
    ["Acute hydrocephalus", [[0, 3, .8], [3, 14, .25]], "k"],
    ["Seizures", [[0, 1, .8]], "k"],
    ["Delayed cerebral ischemia", [[3, 7, .35], [7, 11, .9], [11, 14, .35]], "r"],
    ["Low sodium", [[3, 14, .55]], "g"],
    ["Nimodipine", [[0, 21, .6]], "k"]
  ];
  const col = {r:"--lesion", k:"--accent", g:"--gold"};
  const bars = rows.map(([name, segs, c], i) => { const y = 34 + i * 34;
    return `<text class="end" x="158" y="${y + 15}">${name}</text>` + segs.map(([a, b, o]) => `<rect x="${X(a)}" y="${y + 2}" width="${X(b) - X(a)}" height="18" rx="4" style="fill:var(${col[c]});fill-opacity:${o}"/>`).join(""); }).join("");
  const ticks = [0, 3, 7, 10, 14, 21].map(d => `<path class="ln" d="M${X(d)},244 L${X(d)},250"/><text class="m mid" x="${X(d)}" y="266">${d}</text>`).join("");
  F.sahtime = {title:"Aneurysmal SAH: what to expect, day by day",
    svg:`<svg viewBox="0 0 600 290" role="img" aria-label="Timeline of rebleeding, hydrocephalus, seizures, delayed cerebral ischemia, low sodium and nimodipine over 21 days after aneurysmal SAH">
    <path class="ln d" d="M${X(1)},22 L${X(1)},240"/><text class="a" x="${X(1) + 6}" y="20">secure the aneurysm early</text>
    ${bars}<path class="ax" d="M${X(0)},244 L${X(21)},244"/>${ticks}<text class="m mid" x="${X(10.5)}" y="284">Days after the bleed</text></svg>`,
    cap:"Darker means more likely. Rebleeding risk is highest in the first hours to day, which is why the aneurysm is secured early. Delayed cerebral ischemia usually appears between days 3 and 14, most often around days 7–10. Nimodipine runs for 21 days. Hydrocephalus can be early (blood blocking CSF flow) or late (needing a shunt)."};
})();

/* ---- a ventriculoperitoneal shunt and where it fails (Level 4) ---- */
F.shunt = {title:"A ventriculoperitoneal shunt, and where it fails", narrow:true,
  svg:`<svg viewBox="0 0 360 430" role="img" aria-label="Ventriculoperitoneal shunt from lateral ventricle through a valve behind the ear to the peritoneal cavity">
  <ellipse class="bone" cx="110" cy="100" rx="92" ry="86"/><ellipse class="brain" cx="110" cy="100" rx="82" ry="76"/>
  <path class="csf" d="M78,84 Q100,66 134,80 Q140,96 124,104 Q104,98 88,108 Q72,104 78,84 Z"/>
  <rect class="box" x="70" y="200" width="80" height="150" rx="30" style="fill:var(--panel-2)"/>
  <rect class="box" x="40" y="330" width="140" height="90" rx="20" style="fill:var(--panel-2)"/>
  <path class="cv" d="M112,86 L150,70 Q182,92 178,140 Q176,190 140,230 Q120,260 118,300 Q116,350 100,388"/>
  <circle cx="178" cy="140" r="11" style="fill:var(--panel);stroke:var(--accent);stroke-width:3"/>
  <circle cx="160" cy="70" r="7" style="fill:var(--panel);stroke:var(--accent);stroke-width:2.5"/>
  ${[[112, 86, 1], [178, 140, 2], [148, 222, 3], [100, 388, 4]].map(([x, y, n]) => `<circle class="num" cx="${x - 14}" cy="${y + 10}" r="10"/><text class="numt" x="${x - 14}" y="${y + 10}">${n}</text>`).join("")}
  <text class="b" x="208" y="60">1 Ventricular catheter</text><text class="m" x="208" y="76">blocked by choroid plexus,</text><text class="m" x="208" y="92">debris or blood (commonest)</text>
  <text class="b" x="208" y="136">2 Reservoir and valve</text><text class="m" x="208" y="152">programmable valves can be</text><text class="m" x="208" y="168">reset by MRI magnets</text>
  <text class="b" x="208" y="222">3 Distal tubing</text><text class="m" x="208" y="238">fracture or disconnection</text><text class="m" x="208" y="254">(check the shunt X-ray)</text>
  <text class="b" x="208" y="372">4 Peritoneal end</text><text class="m" x="208" y="388">pseudocyst, adhesions,</text><text class="m" x="208" y="404">infection</text></svg>`,
  cap:"Infection (usually in the first months, often skin organisms) and over-drainage (headache on standing, subdural collections, slit ventricles) are the other ways a shunt fails. Ventricles may not enlarge in a failing shunt, so compare with old scans and ask neurosurgery to assess."};

/* ---- ICP waveform and plateau waves (Level 5) ---- */
(function () {
  const beat = (x, p1, p2, p3) => `${x},120 ${x + 8},96 ${x + 18},${p1} ${x + 28},${(p1 + p2) / 2 + 8} ${x + 40},${p2} ${x + 50},${p3 + 6} ${x + 60},${p3} ${x + 78},106 ${x + 100},120`;
  const trace = (x0, p1, p2, p3) => `<polyline class="cv" style="stroke-width:2.5" points="${[0, 1, 2].map(i => beat(x0 + i * 92, p1, p2, p3)).join(" ")}"/>`;
  const lab = (x, p1, p2, p3) => `<text class="b mid" x="${x + 18}" y="${p1 - 8}">P1</text><text class="b mid" x="${x + 40}" y="${p2 - 8}">P2</text><text class="b mid" x="${x + 62}" y="${p3 - 8}">P3</text>`;
  F.icpwave = {title:"Reading the ICP waveform",
    svg:`<svg viewBox="0 0 620 360" role="img" aria-label="Normal ICP pulse with P1 tallest, low-compliance pulse with P2 above P1, and a Lundberg A plateau wave">
    <text class="b" x="20" y="22">Normal compliance: P1 &gt; P2 &gt; P3</text>${trace(20, 50, 66, 84)}${lab(20, 50, 66, 84)}
    <text class="b" x="330" y="22">Poor compliance: P2 rises above P1</text>${trace(330, 74, 44, 82)}${lab(330, 74, 44, 82)}
    <text class="m" x="20" y="146">P1 percussion wave: arterial pulse · P2 tidal wave: brain compliance · P3: dicrotic notch</text>
    <path class="ax" d="M50,330 L590,330 M50,330 L50,160"/>
    <path class="cv r" d="M60,300 L180,298 Q200,296 210,230 L220,212 L330,208 Q345,210 352,260 L362,296 L580,300"/>
    <path class="ln d" d="M50,284 L590,284"/><text class="m" x="440" y="278">22 mmHg</text>
    <text class="r" x="226" y="176">Lundberg A (plateau) wave</text><text class="m" x="226" y="194">ICP 50 mmHg or more for 5–20 minutes</text>
    <text class="m mid" x="320" y="350">Minutes →</text><text class="m mid" transform="translate(36 255) rotate(-90)">ICP</text></svg>`,
    cap:"A rising P2 means the brain can no longer absorb each pulse of blood: compliance is low even if the mean ICP still looks acceptable. A dampened, flat trace is usually technical (a blocked catheter, air in the line, or the drain left open), not a sign of improvement. Plateau (A) waves are an emergency; B waves (slow oscillations, 0.5–2 a minute) suggest reduced compliance; C waves are normal and follow the blood pressure."};
})();

window.NSXFIGS = F;
})();
