/* Neurosurgery Essentials: diagrams drawn for this guide (schematic, not to scale). Colours come from the page's
   classes (.bone, .brain, .csf, .blood, .dura, .cv, .arw …) so they follow light and dark mode.
   Used from the level files as {fig:"key"}. */
(function () {
"use strict";
const arrowDef = (id, cls = "") => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(${cls || "--lesion"})"/></marker></defs>`;
const F = {};

/* ---- scalp to cortex: an exploded stack of illustrated layers and where each bleed sits ---- */
(function () {
  const X0 = 210, X1 = 520, XM = (X0 + X1) / 2, DX = 22, DY = -12, B = 10;
  const cy = (x, t) => { const u = (x - X0) / (X1 - X0); return t + B - 4 * B * u * (1 - u); };
  const cur = t => `${X0},${t + B} Q${XM},${t - B} ${X1},${t + B}`;
  const curR = t => `${X1},${t + B} Q${XM},${t - B} ${X0},${t + B}`;
  const front = (t, h) => `M${cur(t)} L${curR(t + h)} Z`;
  const top = t => `M${cur(t)} L${X1 + DX},${t + B + DY} Q${XM + DX},${t - B + DY} ${X0 + DX},${t + B + DY} Z`;
  const side = (t, h) => `M${X1},${t + B} L${X1 + DX},${t + B + DY} L${X1 + DX},${t + h + B + DY} L${X1},${t + h + B} Z`;
  const xs = (step, a = X0, z = X1) => { const o = []; for (let x = a; x <= z; x += step) o.push(x); return o; };
  const ED = "stroke:rgba(0,0,0,.28);stroke-width:.8";
  /* [name(s), height, gap before, [front, top, side], texture] */
  const L = [
    {n: [["Skin", 11]], h: 22, g: 0, c: ["#d98c7a", "#eab0a0", "#b9705f"],
      tex: t => `<path d="M${cur(t + 5)}" style="fill:none;stroke:#b4604f;stroke-width:1.2"/>` + xs(14, X0 + 6).map((x, i) => `<circle cx="${x}" cy="${cy(x, t) + 12 + (i % 2) * 4}" r="1.3" style="fill:#b4604f"/>`).join("")},
    {n: [["Connective tissue", 13]], h: 26, g: 14, c: ["#efbf4e", "#f7d77f", "#c99a30"],
      tex: t => xs(17, X0 + 4).map((x, i) => `<ellipse cx="${x}" cy="${cy(x, t) + 8 + (i % 2) * 10}" rx="7.5" ry="5.5" style="fill:#f7d36a;stroke:#cf972a;stroke-width:.8"/>`).join("") + [262, 392, 470].map(x => `<circle cx="${x}" cy="${cy(x, t) + 14}" r="2.6" style="fill:#c8283f"/>`).join("")},
    {n: [["Galea aponeurotica", 7]], h: 14, g: 14, c: ["#cfd0de", "#e6e7f1", "#a9aabd"],
      tex: t => [4, 7.5, 11].map(d => `<path d="M${cur(t + d)}" style="fill:none;stroke:#9496b2;stroke-width:.8"/>`).join("")},
    {n: [["Loose areolar tissue", 9]], h: 18, g: 14, c: ["#ecc6cf", "#f6dde3", "#c99aa6"],
      tex: t => xs(22, X0 + 2).map((x, i) => `<path d="M${x},${cy(x, t) + 6 + (i % 2) * 6} c4,-5 7,5 11,0 s7,-5 11,0" style="fill:none;stroke:#c48896;stroke-width:1"/>`).join("")},
    {n: [["Pericranium", 5]], h: 10, g: 14, c: ["#dfb8a2", "#eed3c3", "#b8917c"], tex: () => ""},
    {n: [["Outer table", 6], ["Diploë", 23], ["Inner table", 40]], h: 46, g: 14, c: ["#efe2c4", "#f8efdc", "#c9b78f"],
      tex: t => `<path d="${front(t + 12, 22)}" style="fill:#dcbd88"/>` + xs(15, X0 + 5).map((x, i) => `<ellipse cx="${x}" cy="${cy(x, t) + 17 + (i % 3) * 6}" rx="4.2" ry="2.8" style="fill:#b8955c"/>`).join("")},
    {n: [["Dura (periosteal + meningeal)", 11]], h: 22, g: 22, pot: "Epidural space (potential)", c: ["#a3abd2", "#bfc5e3", "#6e77a5"],
      tex: t => `<path d="${front(t + 11, 11)}" style="fill:#8089ba"/>` + xs(26, X0 + 8).map(x => `<path d="M${x},${cy(x, t) + 6} l14,-1 M${x + 6},${cy(x, t) + 16} l14,1" style="stroke:#5f6898;stroke-width:.8"/>`).join("")},
    {n: [["Arachnoid", 4]], h: 8, g: 22, pot: "Subdural space (potential)", c: ["#c7bfe6", "#ddd8f2", "#a49bc7"], tex: () => ""},
    {n: [["Subarachnoid space", 15]], h: 30, g: 14, c: ["#a9d8ee", "#cdebf7", "#84b8d1"],
      tex: t => xs(24, X0 + 10).map(x => `<path d="M${x},${cy(x, t)} q5,15 0,30" style="fill:none;stroke:#f2fbff;stroke-width:1.2;opacity:.85"/>`).join("") +
        `<circle cx="322" cy="${cy(322, t) + 14}" r="7" style="fill:#4a63b8;stroke:#2c3d7a"/><circle cx="347" cy="${cy(347, t) + 16}" r="5.5" style="fill:#d23c4a;stroke:#8d1d2a"/><circle cx="494" cy="${cy(494, t) + 16}" r="4" style="fill:#d23c4a;stroke:#8d1d2a"/>`},
    {n: [["Pia", 3]], h: 6, g: 14, c: ["#e07c8e", "#eea2b0", "#b85a6c"], tex: () => ""},
    {n: [["Cortex (grey matter)", 13], ["White matter", 38]], h: 50, g: 14, c: ["#d99aa0", "#e9b7bb", "#b87479"],
      tex: t => `<path d="${front(t + 27, 23)}" style="fill:#f1dcd6"/>` + xs(38, X0 + 16).map(x => `<path d="M${x},${cy(x, t) - 1} l5,22 l5,-22 Z" style="fill:#c07a81;stroke:#a8646a;stroke-width:.8"/>`).join("")}
  ];
  let t = 80; L.forEach(l => { t += l.g; l.t = t; t += l.h; });
  const at = (i, d = 0) => L[i].t + B + d;                       /* y at a slab's left and right edge */
  const gapY = i => L[i].t + B - L[i].g / 2;                     /* middle of the gap above slab i, at the edges */
  let defs = "", slabs = "";
  L.forEach((l, i) => {
    defs += `<clipPath id="lyr${i}"><path d="${front(l.t, l.h)}"/></clipPath>`;
    slabs = `<g><path d="${side(l.t, l.h)}" style="fill:${l.c[2]};${ED}"/><path d="${top(l.t)}" style="fill:${l.c[1]};${ED}"/>` +
      `<path d="${front(l.t, l.h)}" style="fill:${l.c[0]}"/><g clip-path="url(#lyr${i})">${l.tex(l.t)}</g><path d="${front(l.t, l.h)}" style="fill:none;${ED}"/></g>` + slabs;
  });
  /* hair on the skin */
  const hair = xs(7, X0 + 26, X1 + 14).map((x, i) => { const y = cy(Math.min(x, X1), L[0].t) - 3 - (i % 3) * 3, s = Math.sin(i * 1.7);
    return `<path d="M${x},${y} q${3 + s * 3},-14 ${1 + s * 6},-${24 + (i % 4) * 3}" style="fill:none;stroke:#4a3428;stroke-width:1.5;stroke-linecap:round"/>`; }).join("");
  /* potential spaces, bleeds and the vessels that cause them */
  const pots = L.map((l, i) => l.pot ? `<path d="M${cur(l.t - l.g / 2 - 2)}" style="fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4"/>` : "").join("");
  const BL = "fill:#c41c3a;stroke:#7d0f22;stroke-width:.8";
  const bleeds = `<ellipse cx="258" cy="${cy(258, L[3].t) + 9}" rx="30" ry="5" style="${BL};opacity:.9"/>` +
    `<path d="M236,${cy(236, L[6].t) - 2} Q266,${cy(266, L[6].t) - 22} 296,${cy(296, L[6].t) - 4} Q266,${cy(266, L[6].t) + 2} 236,${cy(236, L[6].t) - 2} Z" style="${BL}"/>` +
    `<path d="M228,${cy(228, L[7].t) - 7} Q280,${cy(280, L[7].t) - 15} 332,${cy(332, L[7].t) - 7} Q280,${cy(280, L[7].t) - 9} 228,${cy(228, L[7].t) - 7} Z" style="${BL}"/>` +
    [232, 246, 262].map((x, k) => `<path d="M${x},${cy(x, L[8].t) + 4} q6,${8 + k * 3} 1,${20 - k * 2}" style="fill:none;stroke:#c41c3a;stroke-width:3;stroke-linecap:round;opacity:.85"/>`).join("");
  const vx = 292;
  const vein = `<path d="M${vx},${cy(vx, L[10].t)} C${vx - 4},${cy(vx, L[8].t) + 20} ${vx + 10},${cy(vx, L[7].t)} ${vx + 4},${cy(vx, L[6].t) + 14}" style="fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;opacity:.7"/>` +
    `<path d="M${vx},${cy(vx, L[10].t)} C${vx - 4},${cy(vx, L[8].t) + 20} ${vx + 10},${cy(vx, L[7].t)} ${vx + 4},${cy(vx, L[6].t) + 14}" style="fill:none;stroke:#4a63b8;stroke-width:3.5;stroke-linecap:round"/>` +
    `<text x="${vx + 12}" y="${cy(vx + 40, L[6].t) + 19}" style="fill:#fff;font-size:11px">bridging vein</text>`;
  const mx = 472;
  const mma = `<circle cx="${mx}" cy="${cy(mx, L[5].t) + 44}" r="6" style="fill:#d23c4a;stroke:#7d0f22"/><text x="${mx - 10}" y="${cy(mx - 50, L[5].t) + 44}" style="fill:#7a5a30;font-size:10.5px;text-anchor:end">middle meningeal a.</text>`;
  const csfTxt = `<text x="366" y="${cy(410, L[8].t) + 19}" style="fill:#1d4a63;font-size:11.5px">CSF, arteries, veins</text>`;
  /* labels, groups and bleed tags */
  const lab = (y, name) => `<path d="M${X1 + DX + 4},${y} L${X1 + DX + 18},${y}" style="stroke:var(--muted);stroke-width:1"/><text x="${X1 + DX + 23}" y="${y + 4}">${name}</text>`;
  const labels = L.map(l => l.n.map(([nm, d]) => lab(l.t + B + d - 6, nm)).join("") +
    (l.pot ? `<text class="m" x="${X1 + DX + 23}" y="${l.t + B - l.g / 2 - 2}" style="font-style:italic">${l.pot}</text>` : "")).join("");
  const grp = (a, b, label) => { const y0 = L[a].t + B - 14, y1 = L[b].t + L[b].h + B - 4, ym = (y0 + y1) / 2;
    return `<path class="ln" d="M742,${y0} L748,${y0} L748,${y1} L742,${y1}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/><text class="b m mid" transform="translate(762,${ym}) rotate(90)">${label}</text>`; };
  const tag = (y, t1, t2) => `<path class="arw" d="M178,${y} L202,${y}"/><circle class="dot" cx="202" cy="${y}" r="3.5"/><text class="r end" x="172" y="${y - 2}">${t1}</text><text class="m end" x="172" y="${y + 13}">${t2}</text>`;
  F.layers = {title:"Scalp to cortex: the layers, and where blood collects",
    svg:`<svg viewBox="0 0 775 ${t + B + 12}" role="img" aria-label="Exploded illustration of the layers from scalp to cortex, with subgaleal, epidural, subdural and subarachnoid blood marked where each collects">
    <defs>${defs}</defs>${hair}${slabs}${pots}${bleeds}${vein}${mma}${csfTxt}${labels}
    ${grp(0, 4, "Scalp")}${grp(5, 5, "Skull")}${grp(6, 9, "Meninges")}
    ${tag(at(3, 9), "Subgaleal hematoma", "crosses sutures")}${tag(gapY(6), "Epidural hematoma", "stops at sutures")}
    ${tag(gapY(7), "Subdural hematoma", "crosses sutures, stops at falx")}${tag(at(8, 15), "Subarachnoid blood", "fills cisterns and sulci")}</svg>`,
    cap:"Layers pulled apart for clarity; the dashed lines are potential spaces that exist only when blood or fluid opens them. The scalp layers spell SCALP. The dura is fused to the inner table at the sutures, so an epidural collection cannot spread past them; the subdural space has no such barrier over the convexity but is closed at the falx and tentorium. Bridging veins cross the subdural space from cortex to sinus (subdural hematoma); the middle meningeal artery runs in a groove on the inner table under the pterion (epidural hematoma)."};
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

/* ---- the ventricular system, side view: an illustrated cast inside a see-through brain ---- */
(function () {
  const CER = "M95,255 C80,140 175,60 305,55 C445,50 545,135 545,240 C545,290 530,318 505,322 C470,328 430,318 395,318 C370,318 350,330 330,338 C300,348 250,352 205,340 C185,334 172,322 168,312 C160,300 150,296 130,298 C110,300 98,285 95,255 Z";
  const STEM = "M282,262 C300,280 305,300 300,322 C292,345 292,375 312,395 C318,410 322,440 324,500 L352,500 C352,440 356,410 360,392 C364,365 352,330 338,300 C330,282 318,270 310,258 Z";
  const CBL = `<ellipse cx="447" cy="366" rx="80" ry="45"`;
  const CSF = "#bfe3f2", VEN = "#6fb6e0", VST = "#2f7fb0", FLOW = "#16406e", CP = "#c23b55", INK = "#5a4650";
  const LATV = "M170,190 C168,158 200,140 250,137 C310,133 362,140 392,165 C420,186 452,206 466,226 C450,230 425,224 408,226 C412,258 382,292 330,302 C290,309 254,302 230,292 C240,284 282,284 320,274 C360,262 374,236 360,216 C340,196 300,193 262,197 C222,201 196,216 176,206 Z";
  const THIRD = "M213,212 C240,206 292,206 316,216 L322,252 C308,262 292,262 282,258 L258,280 L244,264 C228,252 214,236 213,212 Z";
  const FOURTH = "M341,300 L402,336 L367,382 C360,360 352,330 341,300 Z";
  const sq = (x, y, n) => { let d = `M${x},${y}`; for (let i = 0; i < n; i++) d += ` q5,${i % 2 ? 6 : -6} 10,0`; return d; };
  const cp = d => `<path d="${d}" style="fill:none;stroke:${CP};stroke-width:2.6;stroke-linecap:round"/>`;
  const arrow = d => `<path d="${d}" style="fill:none;stroke:${FLOW};stroke-width:2.2;stroke-linecap:round" marker-end="url(#ah-vs)"/>`;
  const badge = (n, x, y) => `<circle cx="${x}" cy="${y}" r="9.5" style="fill:#3b3896;stroke:#fff;stroke-width:1.5"/><text x="${x}" y="${y + 4}" style="fill:#fff;font-size:11.5px;font-weight:700;text-anchor:middle">${n}</text>`;
  const block = (x, y, col) => `<g style="stroke:${col};stroke-width:3.2;stroke-linecap:round"><path d="M${x - 6},${y - 6} L${x + 6},${y + 6} M${x + 6},${y - 6} L${x - 6},${y + 6}"/></g>`;
  const R = "#d6264f", G = "#d99a12";
  const anat = `
    <path d="${CER}" style="fill:none;stroke:#e2d6bd;stroke-width:46"/>
    <path d="M175,72 C222,42 262,34 305,34 C444,30 540,108 560,192" style="fill:none;stroke:#4a63b8;stroke-width:10;stroke-linecap:round;opacity:.9"/>
    <path d="${CER}" style="fill:none;stroke:${CSF};stroke-width:24"/>
    ${CBL} style="fill:none;stroke:${CSF};stroke-width:22"/>
    <path d="${STEM}" style="fill:none;stroke:${CSF};stroke-width:20"/>
    <ellipse cx="398" cy="420" rx="34" ry="16" style="fill:${CSF}"/>
    <rect x="310" y="470" width="56" height="50" style="fill:${CSF}"/>
    ${[[252, 56], [338, 52], [425, 64]].map(([x, y]) => `<path d="M${x},${y} L${x},${y - 12}" style="stroke:${CSF};stroke-width:5"/><circle cx="${x}" cy="${y - 15}" r="5" style="fill:${CSF};stroke:${VST};stroke-width:1"/>`).join("")}
    <path d="${CER}" style="fill:#f3d9da;stroke:#c99aa0;stroke-width:1.2"/>
    <path d="M168,312 C200,300 245,290 290,282" style="fill:none;stroke:#d7adb2;stroke-width:1.4"/>
    ${[["M150,130 c20,10 30,-5 50,4", ""], ["M240,92 c15,14 35,4 48,14", ""], ["M380,100 c-10,18 10,28 0,44", ""], ["M470,150 c-20,8 -20,26 -40,30", ""], ["M500,250 c-24,-4 -30,14 -50,12", ""], ["M130,230 c18,-6 26,10 44,2", ""]].map(([d]) => `<path d="${d}" style="fill:none;stroke:#dcb3b7;stroke-width:1.4;stroke-linecap:round"/>`).join("")}
    ${CBL} style="fill:#e8bfc2;stroke:#c08f95;stroke-width:1.2"/>
    ${[-28, -14, 0, 14, 28].map(d => `<path d="M${380 + Math.abs(d) / 2},${366 + d} Q447,${352 + d} ${514 - Math.abs(d) / 2},${366 + d}" style="fill:none;stroke:#c99aa0;stroke-width:1"/>`).join("")}
    <path d="${STEM}" style="fill:#e3b0b5;stroke:#b98289;stroke-width:1.2"/>
    <rect x="324" y="470" width="28" height="50" style="fill:#e3b0b5;stroke:#b98289;stroke-width:1"/>
    <path d="${LATV}" style="fill:${VEN};stroke:${VST};stroke-width:1.4"/>
    <path d="M214,200 L220,214" style="stroke:${VEN};stroke-width:7;stroke-linecap:round"/>
    <path d="${THIRD}" style="fill:${VEN};stroke:${VST};stroke-width:1.4"/>
    <path d="M318,250 L343,302" style="stroke:${VST};stroke-width:8;stroke-linecap:round"/><path d="M318,250 L343,302" style="stroke:${VEN};stroke-width:5;stroke-linecap:round"/>
    <path d="${FOURTH}" style="fill:${VEN};stroke:${VST};stroke-width:1.4"/>
    <path d="M367,380 L374,404" style="stroke:${VEN};stroke-width:6;stroke-linecap:round"/>
    ${cp(sq(262, 186, 11))}${cp("M398,196 q8,6 14,12")}${cp(sq(236, 212, 6))}${cp("M366,322 q8,6 16,4 q6,6 14,6")}
    ${arrow("M378,178 C330,162 270,162 228,180")}${arrow("M209,193 L216,222")}${arrow("M232,232 C262,236 292,240 312,250")}${arrow("M326,264 L340,292")}${arrow("M355,312 L366,362")}
    ${arrow("M372,392 L382,418")}${arrow("M556,268 C568,190 520,108 448,74")}${arrow("M338,50 L338,30")}
    <circle cx="218" cy="209" r="6" style="fill:#f4e27a;stroke:#9a8420;stroke-width:1"/>
    ${block(198, 222, R)}${block(331, 276, R)}${block(366, 342, R)}${block(374, 432, G)}${block(270, 352, G)}${block(298, 22, G)}
    ${badge(1, 300, 192)}${badge(2, 432, 196)}${badge(3, 188, 238)}${badge(4, 262, 246)}${badge(5, 344, 268)}${badge(6, 382, 306)}${badge(7, 352, 414)}${badge(8, 574, 300)}${badge(9, 372, 22)}
    <text x="447" y="378" style="fill:${INK};font-size:11px;text-anchor:middle">cerebellum</text>
    <text x="272" y="380" style="fill:${INK};font-size:11px;text-anchor:middle">pons</text>
    <text x="150" y="190" style="fill:${INK};font-size:11px;text-anchor:end">frontal horn</text>
    <text x="474" y="238" style="fill:${INK};font-size:11px">occipital horn</text>
    <text x="226" y="318" style="fill:${INK};font-size:11px;text-anchor:middle">temporal horn</text>
    <text class="m" x="440" y="448">cisterna magna</text>
    <text class="m" x="372" y="512">spinal subarachnoid space</text>
    <text class="m" x="150" y="24">superior sagittal sinus</text>`;
  const steps = [
    ["Choroid plexus makes CSF", "mostly in the lateral ventricles"],
    ["Lateral ventricles", "one in each hemisphere"],
    ["Foramina of Monro", "into the third ventricle"],
    ["Third ventricle", "between the thalami"],
    ["Cerebral aqueduct", "through the midbrain"],
    ["Fourth ventricle", "behind pons and medulla"],
    ["Luschka and Magendie", "two lateral, one midline exit"],
    ["Subarachnoid space", "cisterns, around brain and cord"],
    ["Arachnoid granulations", "into the venous sinuses"]
  ];
  const LX = 610;
  const legend = steps.map(([t, sub], i) => { const y = 34 + i * 38;
    return `${badge(i + 1, LX, y)}<text class="b" x="${LX + 16}" y="${y + 1}">${t}</text><text class="m" x="${LX + 16}" y="${y + 16}">${sub}</text>`; }).join("") +
    `${block(LX, 384, R)}<text class="r" x="${LX + 16}" y="${388}">Obstructive sites</text><text class="m" x="${LX + 16}" y="${404}">Monro (colloid cyst, yellow),</text><text class="m" x="${LX + 16}" y="${419}">aqueduct, fourth ventricle</text>` +
    `${block(LX, 446, G)}<text class="g" x="${LX + 16}" y="${450}">Communicating sites</text><text class="m" x="${LX + 16}" y="${466}">exits, cisterns, granulations</text>` +
    `<path d="M${LX - 8},490 L${LX + 8},490" style="stroke:${FLOW};stroke-width:2.2" marker-end="url(#ah-vs)"/><text class="m" x="${LX + 16}" y="494">direction of CSF flow</text>`;
  F.ventsys = {title:"The ventricular system, seen from the side",
    svg:`<svg viewBox="0 0 820 530" role="img" aria-label="Side view of the brain with the ventricles drawn inside: lateral ventricle, foramen of Monro, third ventricle, aqueduct, fourth ventricle and its exits, subarachnoid space and arachnoid granulations, with numbered CSF flow and the sites of obstructive and communicating hydrocephalus">
    <defs><marker id="ah-vs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:${FLOW}"/></marker></defs>
    <g transform="translate(0,6)">${anat}</g>${legend}</svg>`,
    cap:"Facing left. One lateral ventricle is shown (the other lies behind it); each is a C-shaped cavity with frontal, occipital and temporal horns. A block inside the system (red) enlarges only the ventricles upstream of it: a colloid cyst at the foramen of Monro dilates both laterals, aqueduct stenosis dilates the laterals and third with a normal fourth. A block at the exits, cisterns or granulations (gold) enlarges all four."};
})();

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

/* ---- herniation, coronal: illustrated section (grey and white matter, ventricles, dura) ---- */
F.hern = (function () {
  const LH = "M262,50 C190,40 92,92 74,210 C66,272 84,318 124,322 C172,326 212,316 236,306 C248,280 252,240 254,206 L258,62 Z";
  const RH = "M278,50 C320,44 360,54 384,74 Q404,196 482,298 C456,318 400,324 342,318 C320,315 304,320 294,330 C284,312 286,272 290,242 C280,216 260,196 252,180 C262,164 272,124 276,62 Z";
  const STEM = "M252,300 L308,300 L306,420 Q306,436 296,446 L294,512 L266,512 L264,446 Q254,436 254,420 Z";
  const GM = "#bfa9b4", SUL = "#8d7682", WM = "#f8f2ec", VEN = "#8f97a8", DUR = "#4f4868", INK = "#3d3550", ARW = "#2a2230";
  /* a sulcus: grey matter folded in from the surface, with the cleft down its middle */
  const sulcus = (x, y, cx, cy, len = 30) => { const dx = cx - x, dy = cy - y, d = Math.hypot(dx, dy), ex = x + dx / d * len, ey = y + dy / d * len, bx = (x + ex) / 2 + dy / d * 5, by = (y + ey) / 2 - dx / d * 5;
    const path = `M${x - dx / d * 8},${y - dy / d * 8} Q${bx},${by} ${ex},${ey}`;
    return `<path d="${path}" style="fill:none;stroke:${GM};stroke-width:11;stroke-linecap:round"/><path d="${path}" style="fill:none;stroke:${SUL};stroke-width:1.3;stroke-linecap:round"/>`; };
  const hemi = (id, d, sul) => `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" style="fill:${WM}"/>` +
    `<g clip-path="url(#${id})"><path d="${d}" style="fill:none;stroke:${GM};stroke-width:24"/>${sul}</g><path d="${d}" style="fill:none;stroke:${SUL};stroke-width:1.2"/>`;
  const L = [[150, 50, 0], [104, 92, 0], [80, 150, 0], [70, 210, 0], [80, 270, 0], [110, 322, 0], [168, 324, 0], [220, 312, 0], [256, 112, 1], [254, 200, 1]]
    .map(([x, y, m]) => sulcus(x, y, m ? 200 : 170, m ? y + 10 : 205, m ? 26 : 32)).join("");
  const R = [[322, 46, 0], [386, 110, 0], [412, 190, 0], [446, 256, 0], [430, 318, 0], [372, 320, 0], [276, 104, 1]]
    .map(([x, y, m]) => sulcus(x, y, m ? 316 : 340, m ? y + 12 : 228, m ? 24 : 30)).join("");
  const arrow = d => `<path d="${d}" style="fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;opacity:.85"/><path d="${d}" style="fill:none;stroke:${ARW};stroke-width:3;stroke-linecap:round" marker-end="url(#ah-hern2)"/>`;
  const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" style="fill:#f2c14e;stroke:${ARW};stroke-width:1.5"/><text x="${x}" y="${y + 4.5}" style="fill:${ARW};font-size:13px;font-weight:700;text-anchor:middle">${n}</text>`;
  const folia = (cx) => [-24, -10, 4, 18, 32].map(d => `<path d="M${cx - 80 + Math.abs(d)},${392 + d} Q${cx},${370 + d} ${cx + 80 - Math.abs(d)},${392 + d}" style="fill:none;stroke:#c08c78;stroke-width:1.2"/>`).join("");
  return {title:"Herniation routes (coronal section)",
  svg:`<svg viewBox="0 0 640 540" role="img" aria-label="Coronal section with a right convexity subdural hematoma and six herniation routes: subfalcine, uncal, central, tonsillar, transcalvarial and upward, with the ACA, third nerve, PCA, midbrain and medulla">
  <defs><marker id="ah-hern2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:${ARW}"/></marker></defs>
  <ellipse cx="280" cy="260" rx="228" ry="238" style="fill:#e6dcc6;stroke:#b8a988;stroke-width:1.5"/>
  <ellipse cx="280" cy="260" rx="214" ry="224" style="fill:#d6e8f1;stroke:#a9c3d1;stroke-width:1"/>
  <rect x="42" y="180" width="26" height="40" style="fill:var(--panel)"/>
  <rect x="246" y="482" width="68" height="30" style="fill:var(--panel)"/>
  <path d="M387,66 A214,224 0 0 1 490.7,298.9 Q404,196 387,66 Z" style="fill:#9b1b30;stroke:#6e0f20;stroke-width:1.5"/>
  <path d="M400,110 Q420,180 462,250" style="fill:none;stroke:#c2364c;stroke-width:2;opacity:.6"/>
  <path d="${STEM}" style="fill:#ecc9b5;stroke:#b98a78;stroke-width:1.2"/>
  <path d="M262,330 q18,8 36,0 M264,380 q16,6 32,0" style="fill:none;stroke:#c9a08e;stroke-width:1"/>
  ${hemi("hcl", LH, L)}${hemi("hcr", RH, R)}
  <ellipse cx="214" cy="246" rx="24" ry="30" style="fill:#d9cdd4;stroke:${GM}"/><ellipse cx="294" cy="262" rx="12" ry="20" style="fill:#d9cdd4;stroke:${GM}"/>
  <path d="M232,162 C208,168 202,200 222,216 C238,208 250,186 246,162 Z" style="fill:${VEN};stroke:#6c7385;stroke-width:1.2"/>
  <path d="M284,192 C294,196 302,206 298,216 C290,212 285,202 284,192 Z" style="fill:${VEN};stroke:#6c7385;stroke-width:1.2"/>
  <rect x="256" y="234" width="7" height="38" rx="3.5" style="fill:${VEN};stroke:#6c7385"/>
  <path d="M248,154 Q262,148 276,156" style="fill:none;stroke:${GM};stroke-width:6;stroke-linecap:round"/>
  <path d="M270,38 L268,166" style="stroke:${DUR};stroke-width:4;stroke-linecap:round"/>
  <path d="M66,330 Q160,298 238,310 M494,330 Q400,298 322,310" style="fill:none;stroke:${DUR};stroke-width:4;stroke-linecap:round"/>
  <ellipse cx="164" cy="392" rx="90" ry="62" style="fill:#e7bba7;stroke:#b3826f;stroke-width:1.2"/><ellipse cx="396" cy="392" rx="90" ry="62" style="fill:#e7bba7;stroke:#b3826f;stroke-width:1.2"/>
  ${folia(164)}${folia(396)}
  <ellipse cx="236" cy="452" rx="18" ry="24" style="fill:#e2ad97;stroke:#b3826f"/><ellipse cx="326" cy="466" rx="18" ry="28" style="fill:#e2ad97;stroke:#b3826f"/>
  <circle cx="256" cy="182" r="5.5" style="fill:#d6264f;stroke:#fff"/>
  <circle cx="316" cy="318" r="5.5" style="fill:#e0a412;stroke:#fff"/><circle cx="304" cy="334" r="5.5" style="fill:#d6264f;stroke:#fff"/>
  ${arrow("M318,170 Q290,170 262,188")}${arrow("M352,286 Q320,292 302,318")}${arrow("M280,206 L280,292")}
  ${arrow("M346,420 Q340,470 320,502")}${arrow("M112,200 L22,200")}${arrow("M176,362 Q214,334 244,314")}
  ${badge(332, 160, 1)}${badge(364, 276, 2)}${badge(294, 214, 3)}${badge(362, 424, 4)}${badge(124, 186, 5)}${badge(166, 372, 6)}
  <text x="276" y="32" style="fill:${INK};font-size:12.5px;font-weight:600">falx</text>
  <text x="104" y="300" style="fill:${INK};font-size:12.5px;font-weight:600">tentorium</text>
  <text x="164" y="440" style="fill:#7a4a3a;font-size:12px;text-anchor:middle">cerebellum</text>
  <text class="m" x="230" y="532">foramen magnum</text>
  <path class="ln" d="M520,120 L436,120"/><text class="b" x="526" y="118">Subdural</text><text class="m" x="526" y="134">hematoma</text>
  <path class="ln" d="M520,186 L262,183"/><text class="r" x="526" y="190">ACA</text>
  <path class="ln" d="M520,300 L322,316"/><text class="g" x="526" y="296">CN III</text>
  <path class="ln" d="M520,340 L310,334"/><text class="r" x="526" y="344">PCA</text>
  <path class="ln" d="M520,262 L306,302"/><text class="b" x="526" y="258">Midbrain</text>
  <path class="ln" d="M520,494 L296,494"/><text class="b" x="526" y="498">Medulla</text></svg>`,
  cap:"A convexity subdural hematoma pushing the brain across and down. 1 subfalcine: cingulate gyrus under the falx, squeezing the ACA. 2 uncal: medial temporal lobe over the tentorial edge, squeezing CN III and the PCA. 3 central: diencephalon and midbrain pushed down through the notch. 4 tonsillar: tonsils through the foramen magnum onto the medulla. 5 transcalvarial: brain out through a skull defect. 6 upward: cerebellum up through the notch onto the midbrain (from a posterior fossa mass). The table below gives the bedside sign and what each one compresses."};
})();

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

/* ---- ICP waveform and Lundberg waves (Level 5): smooth pulses at three stages of compliance ---- */
(function () {
  /* Catmull-Rom through the points, as a smooth cubic path */
  const smooth = pts => pts.map((p, i) => { if (!i) return `M${p[0].toFixed(1)},${p[1].toFixed(1)}`;
    const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p3 = pts[i + 1] || p;
    return ` C${(p1[0] + (p[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p[1] - p0[1]) / 6).toFixed(1)} ${(p[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p[0].toFixed(1)},${p[1].toFixed(1)}`; }).join("");
  /* one beat as [time 0–110, fraction of pulse amplitude] */
  const SHAPES = {
    normal: [[0, 0], [6, .22], [14, 1], [22, .64], [31, .72], [43, .46], [53, .52], [70, .3], [94, .08], [110, 0]],
    low: [[0, 0], [6, .26], [13, .66], [19, .64], [30, 1], [42, .58], [52, .63], [70, .36], [95, .09], [110, 0]],
    crit: [[0, 0], [10, .45], [23, .97], [30, 1], [39, .86], [48, .6], [56, .63], [75, .34], [98, .08], [110, 0]]
  };
  const BASE = 178, BW = 88;
  const pulse = (x0, shape, amp) => { const pts = []; [0, 1].forEach(k => SHAPES[shape].forEach(([t, f], i) => { if (k && !i) return; pts.push([x0 + (k * 110 + t) * BW / 110, BASE - f * amp]); })); return pts; };
  const at = (x0, shape, amp, i) => { const [t, f] = SHAPES[shape][i]; return [x0 + t * BW / 110, BASE - f * amp]; };
  const pl = (x0, shape, amp, i, txt, dx = 0, dy = -9) => { const [x, y] = at(x0, shape, amp, i); return `<text class="b mid" x="${x + dx}" y="${y + dy}" style="font-size:12px">${txt}</text>`; };
  const panel = (x0, shape, amp, title, sub, cls, labels) =>
    `<text class="b" x="${x0}" y="34">${title}</text><text class="${cls}" x="${x0}" y="51">${sub}</text>` +
    `<path d="M${x0 - 4},${BASE} L${x0 + 2 * BW + 6},${BASE}" style="stroke:var(--line);stroke-width:1"/>` +
    `<path d="${smooth(pulse(x0, shape, amp))}" style="fill:none;stroke:var(--accent);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round"/>` + labels;
  const X = [24, 236, 448];
  const pulses =
    panel(X[0], "normal", 54, "Normal", "P1 > P2 > P3", "m", pl(X[0], "normal", 54, 2, "P1") + pl(X[0], "normal", 54, 4, "P2", 4) + pl(X[0], "normal", 54, 6, "P3", 6) +
      (() => { const [x, y] = at(X[0], "normal", 54, 5); return `<path d="M${x + 2},${y + 4} L${x + 16},${y + 30}" style="stroke:var(--muted);stroke-width:1"/><text class="m" x="${x + 18}" y="${y + 41}" style="font-size:11px">dicrotic notch</text>`; })()) +
    panel(X[1], "low", 62, "Low compliance", "P2 rises above P1", "g", pl(X[1], "low", 62, 2, "P1", -6) + pl(X[1], "low", 62, 4, "P2") + pl(X[1], "low", 62, 6, "P3", 6)) +
    panel(X[2], "crit", 80, "Critically low", "P1 and P2 merge", "r", pl(X[2], "crit", 80, 3, "P1–P2") + pl(X[2], "crit", 80, 6, "P3", 8));
  const legend = `<text class="m" x="24" y="${BASE + 30}">P1 percussion wave: the arterial pulse · P2 tidal wave: reflects how stiff the brain is · P3 dicrotic wave,</text>` +
    `<text class="m" x="24" y="${BASE + 46}">after the dicrotic notch (aortic valve closing). As compliance falls the pulse also gets taller.</text>`;
  /* Lundberg strips, all on the same 0–70 mmHg scale */
  const SX0 = 70, SX1 = 610, SH = 84, MM = SH / 70;
  const strip = (y0, title, sub, cls, col, minutes, f, ticks) => {
    const yb = y0 + 22 + SH, pts = [];
    for (let i = 0; i <= 240; i++) { const t = minutes * i / 240; pts.push([SX0 + (SX1 - SX0) * i / 240, yb - f(t) * MM]); }
    const tk = ticks.map(m => { const x = SX0 + (SX1 - SX0) * m / minutes; return `<path d="M${x},${yb} L${x},${yb + 4}" style="stroke:var(--muted)"/><text class="m mid" x="${x}" y="${yb + 16}" style="font-size:11px">${m}</text>`; }).join("");
    return `<text class="${cls}" x="${SX0}" y="${y0 + 4}">${title}</text><text class="m" x="${SX0}" y="${y0 + 19}" style="font-size:12px">${sub}</text>` +
      `<path d="M${SX0},${yb - 22 * MM} L${SX1},${yb - 22 * MM}" style="stroke:var(--muted);stroke-width:1;stroke-dasharray:5 4"/><text class="m" x="${SX0 - 6}" y="${yb - 22 * MM + 4}" style="font-size:11px;text-anchor:end">22</text>` +
      `<text class="m" x="${SX0 - 6}" y="${yb - 50 * MM + 4}" style="font-size:11px;text-anchor:end">50</text><path d="M${SX0 - 3},${yb - 50 * MM} L${SX0},${yb - 50 * MM}" style="stroke:var(--muted)"/>` +
      `<path d="M${SX0},${yb - SH + 8} L${SX0},${yb} L${SX1},${yb}" style="fill:none;stroke:var(--muted);stroke-width:1.2"/>${tk}` +
      `<text class="m" x="${SX1 + 8}" y="${yb + 4}" style="font-size:11px">min</text>` +
      `<path d="${smooth(pts)}" style="fill:none;stroke:${col};stroke-width:2.4;stroke-linejoin:round"/>`;
  };
  const ease = (t, a, b) => t <= a ? 0 : t >= b ? 1 : (1 - Math.cos(Math.PI * (t - a) / (b - a))) / 2;
  const jit = t => Math.sin(t * 7.3) * .6 + Math.sin(t * 13.1) * .4;
  const S0 = 268;
  const strips =
    strip(S0, "Lundberg A (plateau) wave: an emergency", "ICP jumps to 50 mmHg or more, holds for 5–20 minutes, then falls; the brain has run out of compliance", "r", "var(--lesion)", 40,
      t => 20 + jit(t) + 42 * ease(t, 10, 12) + 4 * ease(t, 12, 25) - 48 * ease(t, 25.5, 27.5) + 2 * ease(t, 27.5, 32), [0, 10, 20, 30, 40]) +
    strip(S0 + 140, "B waves: reduced compliance", "rhythmic swings, 0.5–2 a minute, often with periodic breathing; a sign the brain is close to its limit", "g", "var(--gold)", 10,
      t => 15 + 22 * Math.pow((Math.sin(2 * Math.PI * t * 0.8 - 1.2) + 1) / 2, 2.2) + jit(t) * .5, [0, 2, 4, 6, 8, 10]) +
    strip(S0 + 280, "C waves: normal", "small ripples, 4–8 a minute, that follow the blood pressure (Traube–Hering–Mayer waves)", "a", "var(--accent)", 2,
      t => 12 + 2.2 * Math.sin(2 * Math.PI * t * 6) + .4 * Math.sin(2 * Math.PI * t * 17), [0, 0.5, 1, 1.5, 2]);
  F.icpwave = {title:"Reading the ICP waveform",
    svg:`<svg viewBox="0 0 640 ${S0 + 280 + 22 + 84 + 26}" role="img" aria-label="ICP pulse at normal, low and critically low compliance, showing P1, P2, P3 and the dicrotic notch; then Lundberg A plateau waves, B waves and C waves on the same pressure scale">
    ${pulses}${legend}
    <text class="m" x="24" y="${S0 - 22}" style="font-size:11px">Below: trends over minutes, all drawn on the same scale (mmHg); dashed line = 22 mmHg treatment threshold</text>
    ${strips}</svg>`,
    cap:"Read the pulse shape as well as the number: a P2 above P1 means the brain can no longer absorb each pulse of blood, even if the mean ICP still looks acceptable, and merged P1–P2 means it is nearly exhausted. A damped, flat trace is usually technical (a blocked catheter, air in the line, or the drain left open), not improvement. Plateau (A) waves are an emergency and often start when cerebral perfusion falls; B waves mean reduced compliance; C waves are normal."};
})();

window.NSXFIGS = F;
})();
