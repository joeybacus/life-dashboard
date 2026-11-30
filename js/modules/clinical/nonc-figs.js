/* Neuro-Oncology Study Guide: teaching diagrams drawn as inline SVG for this page (our own drawings, no copied figures).
   Each entry: {title, cap, svg, narrow?}. A lesson shows one with the block {fig:"key"}.
   Colours come from the page's tokens through classes, so the drawings follow light and dark mode:
     .box (.k accent, .r red, .g gold, .ok green)  .arw (.k .g .m) with markers  .skull .brain .csf .tum .dura
     text: .m muted  .s small  .b bold  .r red  .a accent  .g gold  .k green  .mid centred  .end right-aligned
   Marker ids must be unique on the page: prefix them with the figure key. */
(function () {
"use strict";

const head = (id, cls = "") => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="ahd ${cls}"/></marker>`;
const num = (x, y, n, cls = "") => `<circle class="num ${cls}" cx="${x}" cy="${y}" r="11"/><text class="numt" x="${x}" y="${y}">${n}</text>`;
/* a box with up to four centred lines; the first line bold */
function box(x, y, w, h, lines, cls = "") {
  const lh = 17, top = y + h / 2 - (lines.length - 1) * lh / 2;
  return `<rect class="box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>` +
    lines.map((t, i) => `<text class="mid${i === 0 ? " b" : " s"}" x="${x + w / 2}" y="${top + i * lh}" dominant-baseline="central">${t}</text>`).join("");
}

const F = {};

/* ---------- Lesson 1.3: the layered WHO CNS5 report ---------- */
F["who-layers"] = {
  title: "A layered (integrated) diagnosis, read top to bottom",
  narrow: false,
  cap: "The integrated diagnosis on top combines the three layers below it. When histology and molecular results disagree, the molecular result usually wins (Lesson 1.3 table). Example shown: a diffuse glioma in a 38-year-old.",
  svg: `<svg viewBox="0 0 640 318" role="img" aria-label="Four stacked boxes: integrated diagnosis, histological diagnosis, CNS WHO grade, molecular information">
  <defs>${head("wl-a", "k")}</defs>
  ${box(20, 10, 600, 64, ["Integrated diagnosis", "Astrocytoma, IDH-mutant, CNS WHO grade 3", "the name used for treatment, trials and prognosis"], "k")}
  ${box(20, 92, 600, 56, ["Histological diagnosis", "Diffuse astrocytic glioma; brisk mitoses; no necrosis or microvascular proliferation"])}
  ${box(20, 166, 600, 56, ["CNS WHO grade", "3 (graded within the tumour type; Arabic numerals)"])}
  ${box(20, 240, 600, 70, ["Molecular information", "IDH1 R132H mutant · ATRX lost · TP53 mutant · 1p/19q not codeleted", "CDKN2A/B retained (a homozygous deletion would make it grade 4)"], "g")}
  <path class="arw k" d="M8 280 L8 46" marker-end="url(#wl-a)"/>
  </svg>`
};

/* ---------- Lesson 1.4: herniation syndromes (coronal sketch) ---------- */
F["herniation"] = {
  title: "Herniation syndromes, coronal sketch",
  cap: "A mass in one hemisphere (red) pushes brain from one compartment into another. 1 subfalcine, 2 uncal (lateral transtentorial), 3 central (downward transtentorial), 4 tonsillar, 5 upward (from a posterior fossa mass, gold), 6 external through a skull defect. Not to scale.",
  svg: `<svg viewBox="0 0 640 430" role="img" aria-label="Coronal sketch of the skull, falx and tentorium with six numbered herniation arrows">
  <defs>${head("hn-a")}${head("hn-g", "g")}</defs>
  <path class="skull" d="M285 389 A230 190 0 1 0 235 389"/>
  <ellipse class="brain" cx="160" cy="145" rx="96" ry="112"/>
  <ellipse class="brain" cx="360" cy="145" rx="96" ry="112"/>
  <ellipse class="brain" cx="188" cy="318" rx="64" ry="42"/>
  <ellipse class="brain" cx="332" cy="318" rx="64" ry="42"/>
  <rect class="brain" x="240" y="236" width="40" height="150" rx="14"/>
  <ellipse class="brain" cx="250" cy="372" rx="11" ry="15"/><ellipse class="brain" cx="270" cy="372" rx="11" ry="15"/>
  <path class="dura" d="M260 16 L260 150"/>
  <path class="dura" d="M58 262 Q150 236 234 252"/><path class="dura" d="M462 262 Q370 236 286 252"/>
  <circle class="tum" cx="132" cy="118" r="40"/><text class="r mid" x="132" y="123">mass</text>
  <path class="arw" d="M178 162 L292 162" marker-end="url(#hn-a)"/>${num(166, 162, 1)}
  <path class="arw" d="M196 206 Q224 226 238 262" marker-end="url(#hn-a)"/>${num(190, 200, 2)}
  <path class="arw" d="M260 202 L260 232" marker-end="url(#hn-a)"/>${num(260, 190, 3)}
  <path class="arw" d="M306 352 Q290 378 272 402" marker-end="url(#hn-a)"/>${num(314, 346, 4)}
  <path class="arw g" d="M332 296 Q304 272 284 240" marker-end="url(#hn-g)"/>${num(340, 302, 5, "g")}
  <path class="arw" d="M100 84 L54 52" marker-end="url(#hn-a)"/>${num(110, 92, 6)}
  <text class="m" x="268" y="34">falx</text>
  <text class="m" x="470" y="276">tentorium</text>
  <text class="m" x="290" y="424">foramen magnum</text>
  <text class="m mid" x="188" y="324">cerebellum</text>
  <text class="m" x="292" y="214">brainstem</text>
  </svg>`
};

/* ---------- Lesson 1.5: first approach to a suspected brain tumour ---------- */
F["approach"] = {
  title: "First approach to a suspected brain tumour",
  cap: "Emergencies first, then MRI with contrast, then let the imaging pattern choose the workup. Steroids and lumbar puncture are the two classic early mistakes (Lesson 1.5 table).",
  svg: `<svg viewBox="0 0 640 560" role="img" aria-label="Flowchart from suspected brain tumour to tumour board">
  <defs>${head("ap-a", "m")}${head("ap-r")}</defs>
  ${box(20, 10, 400, 58, ["Suspected brain tumour", "new seizure · progressive deficit · headache red flags", "cognitive or personality change"])}
  ${box(20, 96, 400, 58, ["Emergency?", "herniation signs · falling GCS · hydrocephalus", "status epilepticus · hemorrhage · cord compression"], "r")}
  ${box(440, 84, 190, 126, ["Stabilize now", "ABC, head up 30°", "osmotherapy ± steroids", "urgent CT, neurosurgery"], "r")}
  <path class="arw" d="M420 125 L436 125" marker-end="url(#ap-r)"/><text class="r s" x="424" y="116">yes</text>
  <path class="arw m" d="M220 154 L220 180" marker-end="url(#ap-a)"/><text class="m" x="228" y="172">no</text>
  ${box(20, 184, 400, 58, ["MRI brain with and without gadolinium", "plus DWI/ADC, SWI, FLAIR; perfusion if available", "(CT first only if unstable or MRI impossible)"], "k")}
  <path class="arw m" d="M535 210 L535 213 L424 213" marker-end="url(#ap-a)"/>
  <path class="arw m" d="M220 242 L220 268" marker-end="url(#ap-a)"/>
  ${box(20, 272, 400, 58, ["Read the pattern", "where (compartment) · how many · how it enhances", "does it restrict diffusion · age · tempo"])}
  <path class="ln" d="M220 330 L220 346 M110 346 L530 346"/>
  <path class="arw m" d="M110 346 L110 362" marker-end="url(#ap-a)"/><path class="arw m" d="M320 346 L320 362" marker-end="url(#ap-a)"/><path class="arw m" d="M530 346 L530 362" marker-end="url(#ap-a)"/>
  ${box(14, 366, 196, 104, ["Metastases likely", "multiple, known cancer, smoker", "CT chest-abdomen-pelvis", "± FDG-PET; biopsy easiest site"], "g")}
  ${box(222, 366, 196, 104, ["Lymphoma possible", "deep, periventricular, restricts", "HOLD steroids if stable", "HIV, eye exam, CSF, body CT/PET"], "r")}
  ${box(430, 366, 196, 104, ["Primary tumour likely", "single intra- or extra-axial mass", "neurosurgery: biopsy or", "maximal safe resection"], "k")}
  <path class="arw m" d="M110 470 L110 494" marker-end="url(#ap-a)"/><path class="arw m" d="M320 470 L320 494" marker-end="url(#ap-a)"/><path class="arw m" d="M530 470 L530 494" marker-end="url(#ap-a)"/>
  ${box(14, 498, 612, 54, ["Tissue + molecular testing → integrated diagnosis → tumour board", "seizure plan, VTE plan, steroid plan, driving advice, goals of care"], "ok")}
  <text class="m" x="430" y="246">Abscess pattern?</text><text class="m" x="430" y="262">(ring, centre restricts)</text><text class="m" x="430" y="278">→ neurosurgery to drain</text>
  </svg>`
};

/* ---------- Lesson 2.5: adult-type diffuse glioma decision tree ---------- */
F["glioma-flow"] = {
  title: "Adult-type diffuse glioma: IDH → 1p/19q → grade",
  cap: "Based on WHO CNS5 (2021). In older patients a negative IDH1 R132H stain may suffice for IDH-wildtype; younger patients need sequencing (Lesson 1.3). An H3 K27 alteration in a midline glioma gives diffuse midline glioma instead.",
  svg: `<svg viewBox="0 0 640 450" role="img" aria-label="Decision tree: IDH status, then 1p/19q status, then grade">
  <defs>${head("gf-a", "m")}</defs>
  ${box(170, 8, 300, 50, ["Adult diffuse glioma", "H3-wildtype, not midline H3 K27-altered"], "k")}
  <path class="ln" d="M320 58 L320 74 M140 74 L500 74"/>
  <path class="arw m" d="M140 74 L140 92" marker-end="url(#gf-a)"/><path class="arw m" d="M500 74 L500 92" marker-end="url(#gf-a)"/>
  ${box(40, 96, 200, 44, ["IDH-mutant"], "g")}
  ${box(400, 96, 200, 44, ["IDH-wildtype"], "r")}
  <path class="ln" d="M140 140 L140 156 M70 156 L210 156"/>
  <path class="arw m" d="M70 156 L70 174" marker-end="url(#gf-a)"/><path class="arw m" d="M210 156 L210 174" marker-end="url(#gf-a)"/>
  ${box(6, 178, 132, 58, ["1p/19q codeleted", "(ATRX retained,", "TERT mutant)"])}
  ${box(146, 178, 140, 58, ["1p/19q intact", "(ATRX lost,", "TP53 mutant)"])}
  <path class="arw m" d="M72 236 L72 270" marker-end="url(#gf-a)"/><path class="arw m" d="M216 236 L216 270" marker-end="url(#gf-a)"/>
  ${box(6, 274, 132, 82, ["Oligodendroglioma", "IDH-mutant and", "1p/19q-codeleted", "grade 2 or 3"], "ok")}
  ${box(146, 274, 140, 82, ["Astrocytoma,", "IDH-mutant", "grade 2, 3 or 4", ""], "ok")}
  ${box(146, 370, 140, 72, ["Grade 4 if necrosis,", "microvascular prolif.,", "or CDKN2A/B homdel"], "g")}
  <path class="arw m" d="M216 356 L216 366" marker-end="url(#gf-a)"/>
  <path class="arw m" d="M500 140 L500 170" marker-end="url(#gf-a)"/>
  ${box(330, 174, 300, 82, ["Necrosis or microvascular proliferation,", "OR TERT promoter mutation,", "OR EGFR amplification,", "OR +7/−10?"])}
  <path class="ln" d="M480 256 L480 270 M400 270 L560 270"/>
  <path class="arw m" d="M400 270 L400 286" marker-end="url(#gf-a)"/><path class="arw m" d="M560 270 L560 286" marker-end="url(#gf-a)"/>
  <text class="k s" x="372" y="282">yes</text><text class="r s" x="568" y="282">no</text>
  ${box(316, 290, 168, 66, ["Glioblastoma,", "IDH-wildtype", "CNS WHO grade 4"], "r")}
  ${box(492, 290, 142, 96, ["Not adult-type:", "consider pediatric-", "type glioma, other", "types, NOS/NEC;", "methylation profile"])}
  </svg>`
};

window.NONCFIGS = F;
})();
