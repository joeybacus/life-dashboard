/* Neurophysiology path: teaching diagrams drawn as inline SVG (our own drawings, no copied figures).
   Each entry: {title, cap, svg}. A level shows one with the block {svg:"name"}.
   Colours come from the page's tokens through classes, so the drawings follow light and dark mode:
     .ax axis/grid  .w trace  .wa accent trace  .wg gold trace  .wl red trace  .dash dashed guide
     .t label  .tb bold label  .ts small label  .fa accent fill  .fp panel fill  .fm myelin  .fl red fill  .fg gold fill
   Convention reminder: intracellular plots draw positive UP; extracellular recordings (EEG, NCS, EMG) draw NEGATIVE UP.
   Every drawing says which. */
(function () {
"use strict";

const D = {};

/* ---------- Level 1 ---------- */
D.ap = {title:"The action potential (intracellular, positive up)",
cap:"Rest near −70 mV. Reaching threshold (about −55 mV) opens voltage-gated Na⁺ channels: the fast upstroke heads toward E<sub>Na</sub>. Na⁺ channels then inactivate and delayed-rectifier K⁺ channels open, so the membrane repolarizes and briefly overshoots toward E<sub>K</sub> (the afterhyperpolarization). The lower panel shows the two conductances: g<sub>Na</sub> is fast and brief, g<sub>K</sub> is slow and lasts longer.",
svg:`<svg viewBox="0 0 540 360" role="img" aria-label="Action potential with sodium and potassium conductance curves and refractory periods">
<line class="ax" x1="60" y1="20" x2="60" y2="240"/><line class="ax" x1="60" y1="240" x2="520" y2="240"/>
<line class="dash" x1="60" y1="91.5" x2="520" y2="91.5"/><text class="ts" x="54" y="95" text-anchor="end">0</text>
<line class="dash" x1="60" y1="176" x2="520" y2="176"/><text class="ts" x="54" y="180" text-anchor="end">−55</text>
<text class="ts" x="54" y="203" text-anchor="end">−70</text>
<line class="dash" x1="60" y1="230" x2="520" y2="230"/><text class="ts" x="54" y="234" text-anchor="end">−90</text>
<text class="ts" x="54" y="49" text-anchor="end">+30</text>
<text class="ts" x="524" y="172" text-anchor="end">threshold</text>
<text class="ts" x="524" y="226" text-anchor="end">E<tspan baseline-shift="sub" font-size="8">K</tspan> ≈ −90</text>
<text class="ts" x="524" y="34" text-anchor="end">E<tspan baseline-shift="sub" font-size="8">Na</tspan> ≈ +60 (off the top)</text>
<text class="t" x="20" y="130" transform="rotate(-90 20 130)" text-anchor="middle">membrane potential (mV)</text>
<path class="w" d="M60,199 L120,199 C130,199 135,190 140,176 C148,150 155,60 165,45 C172,40 180,80 190,140 C198,190 205,212 225,214 C260,215 290,202 320,199 L520,199"/>
<text class="tb" x="128" y="120" text-anchor="end">1 upstroke</text><text class="ts" x="128" y="134" text-anchor="end">Na⁺ in</text>
<text class="tb" x="172" y="30">2 overshoot</text>
<text class="tb" x="200" y="120">3 repolarization</text><text class="ts" x="200" y="134">Na⁺ inactivates, K⁺ out</text>
<text class="tb" x="292" y="221">4 afterhyperpolarization</text>
<rect class="fl" x="140" y="248" width="62" height="10" rx="2"/><text class="ts" x="171" y="270" text-anchor="middle">absolute</text>
<rect class="fg" x="202" y="248" width="70" height="10" rx="2"/><text class="ts" x="237" y="270" text-anchor="middle">relative refractory</text>
<line class="ax" x1="60" y1="345" x2="520" y2="345"/>
<path class="wa" d="M60,344 L140,344 C148,344 152,290 162,288 C172,288 176,340 190,344 L520,344"/>
<path class="wg" d="M60,344 L150,344 C165,344 180,300 200,300 C225,300 250,340 290,344 L520,344"/>
<text class="tb wa-t" x="150" y="300" text-anchor="end">g<tspan baseline-shift="sub" font-size="8">Na</tspan></text>
<text class="tb wg-t" x="215" y="296">g<tspan baseline-shift="sub" font-size="8">K</tspan></text>
<text class="ts" x="520" y="337" text-anchor="end">conductances</text>
<text class="ts" x="290" y="290">1 ms</text><line class="ax" x1="290" y1="296" x2="340" y2="296"/>
</svg>`};

D.saltatory = {title:"Saltatory conduction",
cap:"Myelin raises membrane resistance and lowers capacitance, so current spreads further and faster under it. The action potential is regenerated only at the nodes of Ranvier, where voltage-gated Na⁺ channels (Na<sub>v</sub>1.6) cluster. Fast K⁺ channels (K<sub>v</sub>1.1/1.2) sit hidden under the myelin at the juxtaparanodes: exposed by demyelination, they help explain conduction block and the benefit of potassium channel blockers (4-aminopyridine). Unmyelinated axons conduct continuously and slowly.",
svg:`<svg viewBox="0 0 560 256" role="img" aria-label="Myelinated axon with nodes of Ranvier compared with an unmyelinated axon">
<text class="tb" x="20" y="22">Myelinated (Aα, Aβ…): jumps node to node · CV ∝ diameter</text>
<rect class="fp" x="20" y="64" width="500" height="22" rx="4"/>
<rect class="fm" x="34" y="48" width="104" height="16" rx="8"/><rect class="fm" x="34" y="86" width="104" height="16" rx="8"/>
<rect class="fm" x="152" y="48" width="104" height="16" rx="8"/><rect class="fm" x="152" y="86" width="104" height="16" rx="8"/>
<rect class="fm" x="270" y="48" width="104" height="16" rx="8"/><rect class="fm" x="270" y="86" width="104" height="16" rx="8"/>
<rect class="fm" x="388" y="48" width="104" height="16" rx="8"/><rect class="fm" x="388" y="86" width="104" height="16" rx="8"/>
<g class="node-mk"><rect class="fa" x="140" y="62" width="10" height="26"/><rect class="fa" x="258" y="62" width="10" height="26"/><rect class="fa" x="376" y="62" width="10" height="26"/></g>
<path class="wl" d="M145,44 C175,22 233,22 263,44" fill="none"/><path class="wl" d="M263,44 C293,22 351,22 381,44" fill="none"/>
<path class="wl" d="M376,44 l5,0 l-2,-5" fill="none"/>
<text class="ts" x="145" y="122" text-anchor="middle">node</text><text class="ts" x="145" y="134" text-anchor="middle">Na<tspan baseline-shift="sub" font-size="7">v</tspan>1.6</text>
<line class="dash" x1="152" y1="112" x2="256" y2="112"/><text class="ts" x="204" y="150" text-anchor="middle">internode ≈ 100 × fibre diameter</text>
<line class="dash" x1="380" y1="104" x2="420" y2="114"/><text class="ts" x="430" y="122">juxtaparanode, under myelin:</text><text class="ts" x="430" y="134">K<tspan baseline-shift="sub" font-size="7">v</tspan>1.1/1.2</text>
<text class="tb" x="20" y="186">Unmyelinated (C fibres): continuous, slow · CV ∝ √diameter</text>
<rect class="fp" x="20" y="200" width="500" height="10" rx="3"/>
<path class="wl" d="M40,222 C80,242 120,242 160,222" fill="none"/><path class="wl" d="M160,222 l-6,-2 l2,6" fill="none"/>
<text class="ts" x="190" y="236">every patch of membrane must fire in turn</text>
</svg>`};

D.nmj = {title:"The neuromuscular junction",
cap:"The nerve action potential opens P/Q-type Ca²⁺ channels (Ca<sub>v</sub>2.1, the LEMS target) at the active zones. Ca²⁺ triggers SNARE-mediated fusion of vesicles, each holding one quantum of ACh. ACh crosses the cleft, binds nicotinic receptors on the crests of the junctional folds (the MG target), and the end-plate potential spreads to Na<sub>v</sub>1.4 channels in the troughs, which fire the muscle action potential. Acetylcholinesterase in the basal lamina ends the signal.",
svg:`<svg viewBox="0 0 640 300" role="img" aria-label="Neuromuscular junction: nerve terminal, vesicles, calcium channels, cleft, junctional folds and receptors">
<path class="fp" d="M140,20 L400,20 C430,20 440,40 440,60 L440,120 C440,135 430,140 415,140 L125,140 C110,140 100,135 100,120 L100,60 C100,40 110,20 140,20 Z"/>
<text class="tb" x="270" y="40" text-anchor="middle">motor nerve terminal</text>
<g class="ves"><circle cx="160" cy="80" r="9"/><circle cx="185" cy="100" r="9"/><circle cx="215" cy="75" r="9"/><circle cx="250" cy="105" r="9"/><circle cx="285" cy="78" r="9"/><circle cx="320" cy="104" r="9"/><circle cx="355" cy="80" r="9"/><circle cx="385" cy="104" r="9"/><circle cx="235" cy="126" r="9"/><circle cx="305" cy="126" r="9"/></g>
<text class="ts" x="450" y="84">synaptic vesicles</text><text class="ts" x="450" y="96">1 vesicle = 1 quantum of ACh</text>
<rect class="fg" x="200" y="134" width="14" height="12" rx="2"/><rect class="fg" x="326" y="134" width="14" height="12" rx="2"/>
<text class="ts" x="450" y="140">P/Q-type Ca²⁺ channel</text><text class="ts" x="450" y="152">(Ca<tspan baseline-shift="sub" font-size="7">v</tspan>2.1) — LEMS</text>
<line class="dash" x1="340" y1="140" x2="446" y2="140"/>
<g class="ach"><circle cx="230" cy="160" r="3"/><circle cx="244" cy="166" r="3"/><circle cx="258" cy="158" r="3"/><circle cx="300" cy="162" r="3"/><circle cx="314" cy="168" r="3"/></g>
<text class="ts" x="20" y="170">synaptic cleft · AChE</text>
<path class="fa" d="M40,180 L130,180 L140,250 L160,250 L170,180 L230,180 L240,250 L260,250 L270,180 L330,180 L340,250 L360,250 L370,180 L430,180 L440,250 L460,250 L470,180 L520,180 L520,290 L40,290 Z"/>
<g class="achr"><rect x="180" y="176" width="10" height="8" rx="2"/><rect x="205" y="176" width="10" height="8" rx="2"/><rect x="280" y="176" width="10" height="8" rx="2"/><rect x="305" y="176" width="10" height="8" rx="2"/><rect x="380" y="176" width="10" height="8" rx="2"/><rect x="405" y="176" width="10" height="8" rx="2"/></g>
<g class="nav"><rect x="146" y="244" width="8" height="8" rx="2"/><rect x="246" y="244" width="8" height="8" rx="2"/><rect x="346" y="244" width="8" height="8" rx="2"/><rect x="446" y="244" width="8" height="8" rx="2"/></g>
<text class="tb" x="520" y="284" text-anchor="end">muscle fibre</text>
<text class="ts" x="50" y="270">green: AChR on the crests (the MG target)</text>
<text class="ts" x="50" y="284">red: Na<tspan baseline-shift="sub" font-size="7">v</tspan>1.4 in the troughs</text>
</svg>`};

D.triphasic = {title:"Recording a travelling wave from outside (negative up)",
cap:"Outside the cell, the depolarized patch is a current <b>sink</b> (negative) with <b>sources</b> (positive) on either side. A recording electrode sees positive as the wave approaches, negative as it passes underneath, then positive as it leaves: a <b>triphasic</b> positive–negative–positive potential (sensory nerve action potentials, and fibrillations recorded away from the end-plate). If the wave <b>starts</b> right under the electrode there is no approach phase: the potential begins negative (a CMAP recorded over the motor point, or an end-plate spike).",
svg:`<svg viewBox="0 0 540 270" role="img" aria-label="Triphasic potential from an approaching, passing and leaving wave, versus an initially negative potential at the site of origin">
<text class="tb" x="20" y="20">A · the wave travels past the electrode</text>
<rect class="fp" x="20" y="64" width="240" height="10" rx="3"/>
<rect class="fl" x="96" y="60" width="30" height="18" rx="4"/><text class="ts" x="111" y="54" text-anchor="middle">− sink</text>
<text class="ts" x="82" y="92" text-anchor="middle">+</text><text class="ts" x="140" y="92" text-anchor="middle">+</text>
<path class="wl" d="M130,69 l30,0 m-6,-4 l6,4 l-6,4" fill="none"/>
<circle class="fg" cx="180" cy="40" r="6"/><text class="ts" x="190" y="44">electrode</text><line class="dash" x1="180" y1="46" x2="180" y2="62"/>
<line class="ax" x1="20" y1="180" x2="260" y2="180"/>
<path class="w" d="M20,180 L70,180 C85,180 90,198 102,198 C114,198 118,180 126,150 C134,110 142,110 150,150 C156,180 162,204 176,204 C190,204 196,180 210,180 L260,180"/>
<text class="ts" x="102" y="218" text-anchor="middle">approaching +</text><text class="ts" x="140" y="104" text-anchor="middle">under it −</text><text class="ts" x="182" y="224" text-anchor="middle">leaving +</text>
<text class="tb" x="290" y="20">B · the wave starts under the electrode</text>
<rect class="fp" x="290" y="64" width="230" height="10" rx="3"/>
<rect class="fl" x="390" y="60" width="30" height="18" rx="4"/><text class="ts" x="405" y="54" text-anchor="middle">origin</text>
<path class="wl" d="M422,69 l40,0 m-6,-4 l6,4 l-6,4" fill="none"/><path class="wl" d="M388,69 l-40,0 m6,-4 l-6,4 l6,4" fill="none"/>
<circle class="fg" cx="405" cy="34" r="6"/><line class="dash" x1="405" y1="40" x2="405" y2="58"/>
<line class="ax" x1="290" y1="180" x2="520" y2="180"/>
<path class="w" d="M290,180 L360,180 C368,180 372,120 384,112 C396,108 402,160 410,190 C418,212 430,212 446,196 C460,184 470,180 520,180"/>
<text class="ts" x="384" y="104" text-anchor="middle">starts negative (up)</text><text class="ts" x="440" y="226" text-anchor="middle">then positive</text>
<text class="ts" x="20" y="256">Negative is drawn up, as in EEG.</text>
</svg>`};

D.dipole = {title:"Dipoles: why the scalp maximum is not always over the source (negative up)",
cap:"A patch of cortex with its pyramidal cells lined up acts as a dipole. On a <b>gyral crown</b> the dipole is <b>radial</b>: one maximum straight above the source. In the wall of a <b>sulcus</b> it is <b>tangential</b>: a negative maximum on one side, a positive maximum on the other, and a null right above the source. Classic tangential examples: the horizontal dipole of self-limited centrotemporal (rolandic) spikes, and the N20/P20 of the median nerve SSEP from area 3b in the posterior bank of the central sulcus.",
svg:`<svg viewBox="0 0 540 280" role="img" aria-label="Radial dipole on a gyral crown with one scalp maximum, tangential dipole in a sulcal wall with opposite maxima on either side">
<text class="tb" x="128" y="18" text-anchor="middle">Radial (gyral crown)</text>
<text class="tb" x="400" y="18" text-anchor="middle">Tangential (sulcal wall)</text>
<line class="ax" x1="20" y1="70" x2="250" y2="70"/><line class="ax" x1="290" y1="70" x2="520" y2="70"/>
<text class="ts" x="20" y="64">scalp potential</text>
<path class="wl" d="M20,70 C80,70 100,30 128,30 C156,30 176,70 236,70 L250,70"/>
<path class="wl" d="M290,70 C320,70 325,98 345,98 C362,98 370,72 400,70 C430,68 438,42 455,42 C475,42 480,70 520,70"/>
<text class="ts" x="128" y="25" text-anchor="middle">−</text><text class="ts" x="455" y="37" text-anchor="middle">−</text><text class="ts" x="345" y="112" text-anchor="middle">+</text>
<text class="ts" x="400" y="62" text-anchor="middle">null</text>
<path class="fg" d="M20,126 L250,126 L250,140 L20,140 Z"/><path class="fg" d="M290,126 L520,126 L520,140 L290,140 Z"/>
<text class="ts" x="246" y="122" text-anchor="end">scalp / skull</text>
<path class="fp" d="M20,172 C60,172 80,152 128,152 C176,152 196,172 250,172 L250,270 L20,270 Z"/>
<path class="fp" d="M290,160 C340,160 370,160 386,166 L398,262 L402,262 L414,166 C430,160 460,160 520,160 L520,270 L290,270 Z"/>
<line class="wa" x1="128" y1="224" x2="128" y2="170"/><path class="wa" d="M122,178 L128,166 L134,178" fill="none"/>
<text class="tb" x="140" y="176">−</text><text class="tb" x="140" y="226">+</text>
<line class="wa" x1="374" y1="212" x2="424" y2="212"/><path class="wa" d="M416,206 L428,212 L416,218" fill="none"/>
<text class="tb" x="436" y="216">−</text><text class="tb" x="362" y="216">+</text>
<line class="dash" x1="128" y1="150" x2="128" y2="36"/><line class="dash" x1="400" y1="160" x2="400" y2="74"/>
<text class="ts" x="20" y="164">cortex</text>
</svg>`};

window.NPSVG = D;
})();
