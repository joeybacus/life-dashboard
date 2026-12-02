/* Mechanical Ventilation Path: a small lung model and every waveform drawn from it (our own drawings, no copied figures).
   ───────────────────────────────────────────────────────────────────────────────────────────────
   THE MODEL (single compartment, the "equation of motion"):
       Paw + Pmus = PEEP + Pel(V) + R × flow
     Paw  airway pressure the ventilator applies (cmH₂O)    Pmus  pressure the patient's own muscles make (positive = inspiring)
     V    volume above the end-expiratory (PEEP) volume (L) Pel(V) elastic recoil = V / C (or curved, see b)
     R    airway resistance (cmH₂O/L/s; Rexp can differ)   C     compliance (mL/cmH₂O)
   Volume control sets the flow, so the pressure follows. Pressure control and pressure support set the pressure, so the flow
   follows. Expiration is passive (Paw = PEEP). Patient efforts trigger a breath when they pull inspiratory flow above the
   trigger, so ineffective efforts, double triggering, flow starvation and auto-PEEP appear on their own, as at the bedside.

   window.MVSIM.sim(options)  → {t, P, F, V, Pes, PL, breaths, p}   (F in L/min, V in mL, displayed as a ventilator shows them)
   window.MVSIM.metrics(sim)  → Ppeak, Pplat, ΔP, auto-PEEP, Vte, VE, rate, I:E…
   window.MVSIM.plot(...) / loop(...) build SVG.   window.MVSVG[name] = {title, cap, svg} for the level files ({svg:"name"}).
   Colours come from the page's tokens through classes, so drawings follow light and dark mode:
     .ax axis  .w pressure trace  .wa flow trace  .wg volume trace  .wl red trace  .dash guide  .t/.tb/.ts labels
   ─────────────────────────────────────────────────────────────────────────────────────────────── */
(function () {
"use strict";

const DEF = {mode:"VC", vt:0.5, rr:14, peep:5, flow:60, pattern:"square", pause:0, pauseOn:null, pinsp:15, ti:1.0, rise:0.1,
  ps:10, ets:25, R:10, Rexp:null, C:50, b:1, trig:2, eff:null, cardio:0, leak:0, noise:0, dur:12, dt:0.004,
  eHoldOn:null, eHoldAt:null, eHold:1.2, cdelay:0.08, CL:null, Ccw:null, pes0:5, fl:0, first:0.2, refr:0.35};

function sim(o) {
  const p = Object.assign({}, DEF, o || {});
  let cL = p.C / 1000; // L/cmH2O
  if (p.CL && p.Ccw) cL = 1 / (1000 / p.CL + 1000 / p.Ccw);
  const cw = p.Ccw ? p.Ccw / 1000 : null;
  const Ri = p.R, Re = p.Rexp || p.R, VR = 0.5;
  const pel = V => (V <= 0 || p.b === 1) ? V / cL : (VR / cL) * Math.pow(V / VR, p.b);
  const mode = p.mode;
  const timed = /^(VC|PC|PRVC|SIMV|APRV)$/.test(mode);
  const canTrig = /^(VC|PC|PRVC|SIMV|PS)$/.test(mode);
  const AC = /^(VC|PC|PRVC)$/.test(mode);
  const out = {p, t:[], P:[], F:[], V:[], Pes:[], PL:[], breaths:[]};
  let V = p.v0 || 0, ph = "exp", ts = -1, nextM = p.first, Fprev = 0, Vd = 0, cur = null, pinsp = mode === "APRV" ? (p.phigh - p.peep) : p.pinsp;
  let lastMach = -99, eHeld = false;
  const tiOf = () => mode === "APRV" ? p.thigh : p.ti;
  const per = () => mode === "APRV" ? (p.thigh + p.tlow) : 60 / p.rr;

  function pmus(t) {
    const e = p.eff; let pm = 0;
    if (e && e.amp) {
      let ph2 = -1;
      if (e.entrain != null) ph2 = t - lastMach - e.entrain;
      else { const pr = 60 / e.rate; ph2 = ((t - (e.off || 0)) % pr + pr) % pr; }
      const ti = e.ti || 1, xt = e.expT || 0.7;
      if (ph2 >= 0 && ph2 < ti) pm = e.amp * Math.sin(Math.PI * ph2 / ti);
      else if (e.exp && ph2 >= ti && ph2 < ti + xt) pm = -e.exp * Math.sin(Math.PI * (ph2 - ti) / xt);
    }
    if (p.cardio) pm += p.cardio * Math.sin(2 * Math.PI * 1.6 * t);
    return pm;
  }
  function finish(t) {
    if (!cur) return;
    cur.ttot = t - cur.start; cur.te = cur.ttot - cur.ti;
    if (mode === "PRVC" && cur.vt > 0.02) { const want = pinsp * p.vt / cur.vt; pinsp = Math.max(5, Math.min(35, pinsp + Math.max(-3, Math.min(3, want - pinsp)))); }
  }
  function begin(t, mand) {
    finish(t);
    const type = mode === "VC" ? "VC" : (mode === "PC" || mode === "PRVC" || mode === "APRV") ? "PC" : mode === "SIMV" ? (mand ? "VC" : "PS") : "PS";
    if (type !== "PS") lastMach = t;
    if (AC || mode === "APRV") nextM = t + per();
    else if (mode === "SIMV" && mand) nextM = t + per();
    cur = {start:t, type, mand, trig:!mand, vStart:V, autoPEEP:Math.max(0, pel(V)), pmax:-99, pplat:null, vt:0, vte:0, ti:0, pk:0, pinsp};
    out.breaths.push(cur);
    Vd = 0; ph = "insp"; ts = t;
  }
  const N = Math.round(p.dur / p.dt), keep = Math.max(1, Math.round(0.01 / p.dt));
  for (let i = 0; i <= N; i++) {
    const t = i * p.dt, pm = pmus(t);
    if (ph === "exp" || ph === "ehold") {
      if (ph === "ehold") { if (t - ts >= p.eHold) { if (p.eHoldAt != null) { ph = "exp"; ts = t - p.refr; } else begin(t, true); } }
      else if (p.eHoldAt != null && !eHeld && t >= p.eHoldAt) { eHeld = true; ph = "ehold"; ts = t; }
      else if (timed && t >= nextM - 1e-9) {
        if (p.eHoldOn != null && out.breaths.length === p.eHoldOn && !eHeld) { eHeld = true; ph = "ehold"; ts = t; }
        else begin(t, true);
      } else if (canTrig && t - ts > p.refr && Fprev > p.trig / 60) begin(t, false);
    }
    let F = 0, Paw = p.peep;
    if (ph === "insp") {
      const el = t - ts;
      if (cur.type === "VC") {
        const fpk = p.flow / 60;
        if (p.pattern === "ramp") { const tr = 2 * p.vt / fpk; F = Math.max(fpk * 0.04, fpk * (1 - el / tr)); }
        else F = fpk;
        Paw = p.peep + pel(V) + Ri * F - pm;
      } else {
        const lvl = cur.type === "PS" ? (mode === "SIMV" || mode === "PS" ? p.ps : pinsp) : pinsp;
        Paw = p.peep + lvl * Math.min(1, el / Math.max(0.01, p.rise));
        const d = Paw + pm - p.peep - pel(V); F = d / (d >= 0 ? Ri : Re);
      }
    } else if (ph === "pause" || ph === "ehold") {
      F = 0; Paw = p.peep + pel(V) - pm;
    } else {
      // expiration; fl > 0 adds flow limitation: small airways narrow as the lung empties, so the flow tail is scooped
      const d = pm - pel(V); F = d / (d >= 0 ? Ri : Re * (1 + p.fl * Math.max(0, 1 - V / 0.4)));
    }
    if (ph === "insp") cur.pmax = Math.max(cur.pmax, Paw);
    V += F * p.dt;
    if (cur && ph === "insp") { Vd += F * p.dt; cur.pk = Math.max(cur.pk, F); }
    if (cur && ph === "exp" && F < 0) cur.vte += -F * (1 - p.leak) * p.dt;
    // transitions out of inspiration and pause
    if (ph === "insp") {
      const el = t - ts; let end = false;
      if (cur.type === "VC") end = Vd >= p.vt - 1e-6 || (p.pattern === "ramp" && el >= 2 * p.vt / (p.flow / 60));
      else if (cur.type === "PC") end = el >= tiOf();
      else { if (el > 0.15 && F < cur.pk * p.ets / 100) cur.below = (cur.below || 0) + p.dt; else cur.below = 0; end = cur.below >= p.cdelay || el >= 3; }
      if (end) {
        cur.vt = V - cur.vStart; cur.ti = el;
        if (cur.type === "VC" && p.pause > 0 && (p.pauseOn == null || p.pauseOn === out.breaths.length - 1)) { ph = "pause"; ts = t; }
        else { ph = "exp"; ts = t; }
      }
    } else if (ph === "pause" && t - ts >= p.pause) { cur.pplat = Paw; cur.ti += p.pause; ph = "exp"; ts = t; }
    Fprev = F;
    if (i % keep === 0) {
      let Fd = F, Pd = Paw;
      if (Fd < 0 && p.leak) Fd *= (1 - p.leak);
      if (ph === "insp" && cur.type !== "VC" && pm < 0) Pd += -pm * 0.9; // patient blowing out against the closed expiratory valve: the pressure spike
      if (p.noise && ph === "exp" && F < -0.02) { const s = ((t * 13) % 1) - 0.5; Fd += p.noise * s; Pd += p.noise * 2 * s; }
      out.t.push(t); out.P.push(Pd); out.F.push(Fd * 60);
      out.V.push(cur ? Math.max(0, (V - cur.vStart) * 1000 - (p.leak && ph === "exp" ? 0 : 0)) : 0);
      if (cw) { const pes = p.pes0 + V / cw - pm; out.Pes.push(pes); out.PL.push(Paw - pes); }
    }
  }
  // a leak: the exhaled volume falls short, so the volume trace never gets back to zero before the next breath
  if (p.leak) {
    let bi = -1, vin = 0, vex = 0;
    for (let k = 0; k < out.t.length; k++) {
      while (bi + 1 < out.breaths.length && out.t[k] >= out.breaths[bi + 1].start) { bi++; vin = 0; vex = 0; }
      const f = out.F[k] / 60 * 0.01;
      if (f > 0) vin += f; else vex += -f;
      out.V[k] = bi < 0 ? 0 : Math.max(0, (vin - vex) * 1000);
    }
  }
  return out;
}

/* averages over the last complete breaths */
function metrics(s) {
  const p = s.p, B = s.breaths.filter(b => b.ttot), use = B.slice(-3);
  if (!use.length) return null;
  const avg = f => use.reduce((a, b) => a + f(b), 0) / use.length;
  const cL = p.CL && p.Ccw ? 1 / (1 / p.CL + 1 / p.Ccw) : p.C;
  const vt = avg(b => b.vt) * 1000, vte = avg(b => b.vte) * 1000, ttot = avg(b => b.ttot), ti = avg(b => b.ti);
  const span = B.length > 1 ? (B[B.length - 1].start + B[B.length - 1].ttot - B[0].start) : ttot;
  const rate = B.length / span * 60;
  const auto = avg(b => b.autoPEEP);
  const ppeak = avg(b => b.pmax);
  const VR = 0.5, el = v => (v <= 0 || p.b === 1) ? v / (cL / 1000) : (VR / (cL / 1000)) * Math.pow(v / VR, p.b);
  const pplat = p.peep + avg(b => el(b.vStart + b.vt));
  const dp = pplat - p.peep - auto;
  const mp = 0.098 * rate * (vt / 1000) * (ppeak - dp / 2);
  return {vt, vte, rate, ve:vte * rate / 1000, ti, te:ttot - ti, ie:(ttot - ti) / ti, ppeak, pplat, dp, auto, totalPeep:p.peep + auto,
    cst:vt / Math.max(0.1, pplat - p.peep - auto), raw:p.mode === "VC" && p.pattern === "square" ? (ppeak - pplat) / (p.flow / 60) : null,
    tau:(p.Rexp || p.R) * cL / 1000, mp, pk:avg(b => b.pk) * 60, trig:B.filter(b => b.trig).length / B.length};
}

/* ---------- drawing helpers ---------- */
const f1 = x => Math.round(x * 10) / 10;
const LAB = {P:"Paw (cmH₂O)", F:"Flow (L/min)", V:"Volume (mL)", Pes:"Pes (cmH₂O)", PL:"P<tspan baseline-shift=\"sub\" font-size=\"8\">L</tspan> (cmH₂O)"};
const CLS = {P:"w", F:"wa", V:"wg", Pes:"wl", PL:"wa"};
function niceRange(arr, ch) {
  let lo = Math.min(...arr), hi = Math.max(...arr);
  const step = ch === "V" ? 100 : ch === "F" ? 20 : 5;
  lo = Math.min(0, Math.floor(lo / step) * step); hi = Math.max(step, Math.ceil(hi / step) * step);
  if (hi - lo < step * 2) hi = lo + step * 2;
  return [lo, hi];
}
function pathOf(xs, ys, X, Y) {
  const n = xs.length, stride = Math.max(1, Math.floor(n / 900)); let d = "";
  for (let i = 0; i < n; i += stride) d += (d ? "L" : "M") + f1(X(xs[i])) + "," + f1(Y(ys[i]));
  return d;
}
function esc(s) { return String(s).replace(/&(?![a-z#0-9]+;)/g, "&amp;").replace(/</g, (m, i, str) => str.slice(i, i + 6) === "<tspan" || str.slice(i, i + 7) === "</tspan" ? "<" : "&lt;"); }

/* Scalars (waveforms against time). cols: [{s:sim, t0, t1, title, marks:[{ch,t,v,txt,anchor,dy}], lines:[{ch,v,txt}], vl:[{t,txt}]}] */
function plot(cols, o) {
  o = o || {};
  const chs = o.ch || ["P", "F", "V"], W = o.w || 640, H = o.h || 96, L = 52, R = 10, T = 6, G = 16, TT = cols.some(c => c.title) ? 18 : 0;
  const cw = (W - L - R - (cols.length - 1) * 14) / cols.length;
  const rng = {};
  chs.forEach(ch => {
    if (o.r && o.r[ch]) { rng[ch] = o.r[ch]; return; }
    let all = [];
    cols.forEach(c => { const s = c.s, t0 = c.t0 || 0, t1 = c.t1 || s.p.dur; s.t.forEach((t, k) => { if (t >= t0 && t <= t1) all.push(s[ch][k]); }); });
    rng[ch] = niceRange(all, ch);
  });
  const Htot = T + TT + chs.length * H + (chs.length - 1) * G + 26;
  let g = "";
  cols.forEach((c, ci) => {
    const s = c.s, t0 = c.t0 || 0, t1 = c.t1 || s.p.dur, x0 = L + ci * (cw + 14);
    const X = t => x0 + (t - t0) / (t1 - t0) * cw;
    if (c.title) g += `<text class="tb" x="${f1(x0 + cw / 2)}" y="${T + 12}" text-anchor="middle">${esc(c.title)}</text>`;
    chs.forEach((ch, k) => {
      const y0 = T + TT + k * (H + G), [lo, hi] = rng[ch], Y = v => y0 + H - (v - lo) / (hi - lo) * H;
      g += `<rect x="${f1(x0)}" y="${y0}" width="${f1(cw)}" height="${H}" fill="none" class="ax" style="stroke-opacity:.5"/>`;
      if (lo < 0 && hi > 0) g += `<line class="ax" x1="${f1(x0)}" y1="${f1(Y(0))}" x2="${f1(x0 + cw)}" y2="${f1(Y(0))}"/>`;
      if (ci === 0) {
        g += `<text class="ts" x="${x0 - 4}" y="${f1(y0 + 9)}" text-anchor="end">${hi}</text><text class="ts" x="${x0 - 4}" y="${f1(y0 + H)}" text-anchor="end">${lo}</text>`;
        if (lo < 0 && hi > 0) g += `<text class="ts" x="${x0 - 4}" y="${f1(Y(0) + 4)}" text-anchor="end">0</text>`;
        g += `<text class="t" x="12" y="${f1(y0 + H / 2)}" transform="rotate(-90 12 ${f1(y0 + H / 2)})" text-anchor="middle" font-size="11">${LAB[ch]}</text>`;
      }
      (c.lines || []).filter(l => l.ch === ch).forEach(l => {
        g += `<line class="dash" x1="${f1(x0)}" y1="${f1(Y(l.v))}" x2="${f1(x0 + cw)}" y2="${f1(Y(l.v))}"/>`;
        if (l.txt) g += `<text class="ts" x="${f1(x0 + cw - 3)}" y="${f1(Y(l.v) - 3)}" text-anchor="end">${esc(l.txt)}</text>`;
      });
      const ts = [], vs = [];
      s.t.forEach((t, j) => { if (t >= t0 && t <= t1) { ts.push(t); vs.push(Math.max(lo, Math.min(hi, s[ch][j]))); } });
      g += `<path class="${c.cls && c.cls[ch] || CLS[ch]}" d="${pathOf(ts, vs, X, Y)}"/>`;
      (c.marks || []).filter(m => m.ch === ch).forEach(m => {
        const x = X(m.t), y = Y(m.v);
        g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="var(--lesion)"/>`;
        if (m.txt) g += `<text class="tb" x="${f1(x + (m.dx || 0))}" y="${f1(y + (m.dy == null ? -6 : m.dy))}" text-anchor="${m.anchor || "middle"}" font-size="11.5">${esc(m.txt)}</text>`;
      });
      (c.boxes || []).filter(m => m.ch === ch).forEach(m => {
        g += `<rect x="${f1(X(m.t0))}" y="${y0 + 1}" width="${f1(X(m.t1) - X(m.t0))}" height="${H - 2}" fill="var(--lesion)" opacity=".09"/>`;
        if (m.txt) g += `<text class="ts" x="${f1((X(m.t0) + X(m.t1)) / 2)}" y="${y0 + H - 4}" text-anchor="middle" style="fill:var(--lesion)">${esc(m.txt)}</text>`;
      });
    });
    (c.vl || []).forEach(v => {
      const x = X(v.t);
      g += `<line class="dash" x1="${f1(x)}" y1="${T + TT}" x2="${f1(x)}" y2="${T + TT + chs.length * H + (chs.length - 1) * G}"/>`;
      if (v.txt) g += `<text class="ts" x="${f1(x + 3)}" y="${T + TT + 10}">${esc(v.txt)}</text>`;
    });
    const yb = T + TT + chs.length * H + (chs.length - 1) * G;
    const step = (t1 - t0) > 8 ? 2 : 1;
    for (let tt = Math.ceil(t0); tt <= t1 + 1e-6; tt += step) g += `<text class="ts" x="${f1(X(tt))}" y="${yb + 13}" text-anchor="middle">${f1(tt - t0)}</text>`;
    g += `<text class="ts" x="${f1(x0 + cw)}" y="${yb + 24}" text-anchor="end">time (s)</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${Htot}" role="img" aria-label="${esc(o.label || "ventilator waveforms")}">${g}</svg>`;
}

/* Loops for one breath. panels: [{s, b (breath index), x:"P"|"V", y:"V"|"F", title, xr, yr, marks:[{x,y,txt,anchor,dy}], ref:{s,b}}] */
function loop(panels, o) {
  o = o || {};
  const W = o.w || 640, H = o.h || 260, n = panels.length, pw = (W - 20) / n, L = 50, B = 34, T = 22;
  let g = "";
  panels.forEach((pn, i) => {
    const x0 = 10 + i * pw + L, w = pw - L - 14, y0 = T, h = H - T - B;
    const get = (s, b) => { const st = s.breaths[b].start, en = s.breaths[b + 1] ? s.breaths[b + 1].start : s.p.dur, xs = [], ys = [];
      s.t.forEach((t, k) => { if (t >= st && t < en) { xs.push(s[pn.x][k]); ys.push(s[pn.y][k]); } }); return [xs, ys]; };
    const [xs, ys] = get(pn.s, pn.b), ref = pn.ref ? get(pn.ref.s, pn.ref.b) : null;
    const xr = pn.xr || niceRange(xs.concat(ref ? ref[0] : []), pn.x), yr = pn.yr || niceRange(ys.concat(ref ? ref[1] : []), pn.y);
    const X = v => x0 + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    if (pn.title) g += `<text class="tb" x="${f1(x0 + w / 2)}" y="14" text-anchor="middle">${esc(pn.title)}</text>`;
    g += `<rect x="${f1(x0)}" y="${y0}" width="${f1(w)}" height="${h}" fill="none" class="ax" style="stroke-opacity:.5"/>`;
    if (yr[0] < 0) g += `<line class="ax" x1="${f1(x0)}" y1="${f1(Y(0))}" x2="${f1(x0 + w)}" y2="${f1(Y(0))}"/>`;
    g += `<text class="ts" x="${x0 - 4}" y="${y0 + 9}" text-anchor="end">${yr[1]}</text><text class="ts" x="${x0 - 4}" y="${y0 + h}" text-anchor="end">${yr[0]}</text>`;
    g += `<text class="ts" x="${f1(x0)}" y="${y0 + h + 13}" text-anchor="middle">${xr[0]}</text><text class="ts" x="${f1(x0 + w)}" y="${y0 + h + 13}" text-anchor="middle">${xr[1]}</text>`;
    g += `<text class="t" x="${f1(x0 + w / 2)}" y="${y0 + h + 28}" text-anchor="middle" font-size="11">${LAB[pn.x]}</text>`;
    g += `<text class="t" x="${f1(x0 - 30)}" y="${f1(y0 + h / 2)}" transform="rotate(-90 ${f1(x0 - 30)} ${f1(y0 + h / 2)})" text-anchor="middle" font-size="11">${LAB[pn.y]}</text>`;
    if (ref) g += `<path class="dash" style="stroke-dasharray:3 3;opacity:.8" d="${pathOf(ref[0], ref[1], X, Y)}Z"/>`;
    g += `<path class="${pn.y === "F" ? "wa" : "w"}" d="${pathOf(xs, ys, X, Y)}Z"/>`;
    (pn.marks || []).forEach(m => { g += `<text class="tb" x="${f1(X(m.x))}" y="${f1(Y(m.y) + (m.dy || 0))}" text-anchor="${m.anchor || "middle"}" font-size="11.5">${esc(m.txt)}</text>`; });
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || "ventilator loops")}">${g}</svg>`;
}

/* Capnograms (CO₂ against time), drawn by hand rather than modelled */
function capno(kinds, o) {
  o = o || {};
  const W = 640, n = kinds.length, cols = Math.min(n, o.cols || 2), rows = Math.ceil(n / cols), ph = 120, pw = (W - 20) / cols;
  let g = "";
  kinds.forEach((k, i) => {
    const r = Math.floor(i / cols), c = i % cols, x0 = 10 + c * pw + 34, y0 = 24 + r * (ph + 34), w = pw - 50, h = ph - 10;
    const X = t => x0 + t / 12 * w, Y = v => y0 + h - v / 50 * h;
    g += `<text class="tb" x="${f1(x0 + w / 2)}" y="${y0 - 8}" text-anchor="middle">${esc(k.title)}</text>`;
    g += `<rect x="${x0}" y="${y0}" width="${f1(w)}" height="${h}" fill="none" class="ax" style="stroke-opacity:.5"/>`;
    g += `<line class="dash" x1="${x0}" y1="${f1(Y(38))}" x2="${f1(x0 + w)}" y2="${f1(Y(38))}"/><text class="ts" x="${x0 - 3}" y="${f1(Y(38) + 4)}" text-anchor="end">38</text><text class="ts" x="${x0 - 3}" y="${f1(Y(0))}" text-anchor="end">0</text>`;
    let d = "";
    for (let t = 0; t <= 12; t += 0.02) d += (d ? "L" : "M") + f1(X(t)) + "," + f1(Y(k.f(t)));
    g += `<path class="${k.cls || "wg"}" d="${d}"/>`;
    (k.marks || []).forEach(m => { g += `<text class="ts" x="${f1(X(m.t))}" y="${f1(Y(m.v))}" text-anchor="${m.a || "middle"}">${esc(m.txt)}</text>`; });
  });
  return `<svg viewBox="0 0 ${W} ${rows * (ph + 34) + 14}" role="img" aria-label="${esc(o.label || "capnograms")}">${g}</svg>`;
}
/* one breath of CO₂: period 4 s, inspiration 1.3 s; shape options */
function co2(t, q) {
  q = q || {};
  const per = q.per || 4, x = t % per, ti = q.ti || 1.3, top = q.top == null ? 38 : q.top, base = q.base || 0;
  if (x < ti) return base + (x < 0.15 && t > per ? Math.max(0, (top - base) * (1 - x / 0.15)) : 0);
  const e = x - ti;
  if (q.shark) return base + top * (1 - Math.exp(-e / 0.8)) * (0.85 + 0.15 * e / (per - ti));
  let v = e < 0.25 ? (top - 4) * e / 0.25 : (top - 4) + 4 * Math.min(1, (e - 0.25) / (per - ti - 0.25));
  if (q.cleft && e > 1.2 && e < 1.6) v -= 9 * Math.sin(Math.PI * (e - 1.2) / 0.4);
  return base + v * (top - base) / top;
}

/* ---------- the drawings ---------- */
const D = {};
const fig = (k, title, cap, svg) => { D[k] = {title, cap, svg}; };

/* Tier 0 */
fig("spont", "Breathing on your own vs. being ventilated",
  "Left: a spontaneous breath at zero airway pressure. The muscles lower pleural and alveolar pressure, so air flows in; airway pressure barely moves. Right: a positive-pressure (volume-control) breath in a relaxed patient. The ventilator pushes gas in, so airway pressure <b>rises</b> during inspiration. Everything on a ventilator follows from that reversal: positive pressure raises intrathoracic pressure, cuts venous return and can stretch the lung.",
  plot([{s:sim({mode:"CPAP", peep:0, eff:{amp:6, rate:15, ti:1.3}, dur:8}), t1:8, title:"Spontaneous (no support, PEEP 0)"},
        {s:sim({mode:"VC", vt:0.5, rr:15, peep:5, flow:50, dur:8}), t1:8, title:"Volume control, passive patient"}], {r:{P:[-5, 30], F:[-60, 60], V:[0, 600]}}));

fig("volumes", "Lung volumes and capacities",
  "Tidal volume (V<sub>T</sub>) rides on top of the functional residual capacity (FRC), the resting volume at the end of a quiet breath where the lung's inward recoil balances the chest wall's outward spring. PEEP holds the lung above its own FRC, keeping small airways and alveoli open. Typical adult values shown (70 kg): TLC about 6 L, FRC about 2.4 L, RV about 1.2 L, V<sub>T</sub> about 0.5 L.",
  `<svg viewBox="0 0 640 260" role="img" aria-label="Spirogram of lung volumes">
<line class="ax" x1="60" y1="20" x2="60" y2="230"/><line class="ax" x1="60" y1="230" x2="620" y2="230"/>
<text class="t" x="18" y="125" transform="rotate(-90 18 125)" text-anchor="middle">volume (L)</text>
<line class="dash" x1="60" y1="30" x2="620" y2="30"/><text class="ts" x="54" y="34" text-anchor="end">6.0</text>
<line class="dash" x1="60" y1="150" x2="620" y2="150"/><text class="ts" x="54" y="154" text-anchor="end">2.4</text>
<line class="dash" x1="60" y1="190" x2="620" y2="190"/><text class="ts" x="54" y="194" text-anchor="end">1.2</text>
<path class="w" d="M60,150 C75,150 80,140 90,140 C100,140 105,150 120,150 C135,150 140,140 150,140 C160,140 165,150 180,150 C195,150 200,140 210,140 C220,140 225,150 240,150 C255,150 265,30 290,30 C315,30 320,150 340,150 C350,150 365,190 390,190 C415,190 420,150 440,150 C455,150 460,140 470,140 C480,140 485,150 500,150"/>
<path class="wa" d="M500,150 C510,150 515,128 525,128 C535,128 540,150 550,150 C560,150 565,128 575,128 C585,128 590,150 600,150" />
<text class="ts" x="598" y="122" text-anchor="end">on PEEP: higher end-expiratory volume</text>
<line class="ax" x1="98" y1="140" x2="98" y2="150"/><text class="tb" x="98" y="134" text-anchor="middle">V<tspan baseline-shift="sub" font-size="8">T</tspan> 0.5</text>
<line class="ax" x1="275" y1="30" x2="275" y2="140" style="stroke:var(--accent)"/><text class="tb" x="270" y="90" text-anchor="end">IRV</text>
<line class="ax" x1="400" y1="150" x2="400" y2="190" style="stroke:var(--accent)"/><text class="tb" x="406" y="174">ERV</text>
<line class="ax" x1="440" y1="190" x2="440" y2="230" style="stroke:var(--accent)"/><text class="tb" x="446" y="214">RV</text>
<line class="ax" x1="230" y1="150" x2="230" y2="230" style="stroke:var(--gold)"/><text class="tb" x="224" y="200" text-anchor="end">FRC</text>
<line class="ax" x1="320" y1="30" x2="320" y2="230" style="stroke:var(--gold)"/><text class="tb" x="326" y="60">TLC</text>
<line class="ax" x1="350" y1="30" x2="350" y2="190" style="stroke:var(--lesion)"/><text class="tb" x="356" y="110" style="fill:var(--lesion)">VC</text>
</svg>`);

/* Tier 1 */
fig("circuit", "The ventilator circuit",
  "Gas leaves the ventilator through the <b>inspiratory limb</b>, is warmed and humidified (heated humidifier on the inspiratory limb, or an HME at the Y-piece), meets the patient at the <b>Y-piece</b> and returns through the <b>expiratory limb</b> to the expiratory valve, which holds PEEP. Dead space is only the part both directions share: from the Y-piece to the patient (HME, ETCO₂ adapter, closed suction, the tube itself). Every leak, kink or disconnection on this path shows up on the screen.",
  `<svg viewBox="0 0 640 250" role="img" aria-label="Diagram of a ventilator circuit">
<rect class="fp" x="20" y="60" width="130" height="130" rx="10"/><text class="tb" x="85" y="88" text-anchor="middle">Ventilator</text>
<text class="ts" x="85" y="106" text-anchor="middle">O₂ + air blender</text><text class="ts" x="85" y="122" text-anchor="middle">inspiratory valve</text>
<text class="ts" x="85" y="160" text-anchor="middle">expiratory valve</text><text class="ts" x="85" y="176" text-anchor="middle">(holds PEEP)</text>
<path class="wa" d="M150,95 L300,95 L300,70 L380,70 L380,95 L470,95"/><text class="ts" x="210" y="88">inspiratory limb →</text>
<rect class="fa" x="300" y="55" width="80" height="34" rx="6"/><text class="ts" x="340" y="76" text-anchor="middle">humidifier</text>
<path class="wg" d="M470,155 L150,155"/><text class="ts" x="210" y="172">← expiratory limb (water trap)</text>
<path class="w" d="M470,95 L500,125 L470,155"/><circle cx="500" cy="125" r="4" fill="var(--fg)"/><text class="tb" x="500" y="114" text-anchor="middle">Y</text>
<path class="w" d="M500,125 L555,125"/><rect class="fg" x="510" y="115" width="22" height="20" rx="3"/><text class="ts" x="521" y="150" text-anchor="middle">HME / ETCO₂</text>
<path class="w" d="M555,125 L600,125 L600,200"/><ellipse cx="600" cy="205" rx="9" ry="5" class="fl"/>
<text class="tb" x="612" y="170">ETT</text><text class="ts" x="612" y="214">cuff</text>
<path class="dash" d="M500,125 L600,125 L600,205"/><text class="ts" x="560" y="235" text-anchor="middle">shared path = apparatus dead space</text>
</svg>`);

fig("capno", "Capnography: the shapes to know",
  "Normal: flat zero baseline during inspiration (phase I), a steep upstroke (II), a near-flat alveolar plateau (III) ending at the ETCO₂, normally 35–45 mmHg and 2–5 mmHg below the PaCO₂. <b>Shark fin</b>: slow upstroke and sloping plateau from bronchospasm or obstruction. <b>Curare cleft</b>: a notch in the plateau when the patient makes a small effort. <b>Sudden loss</b>: tube out, disconnection, or no circulation. <b>Raised baseline</b>: rebreathing (exhausted CO₂ absorber, faulty valve, too much dead space).",
  capno([
    {title:"Normal", f:t => co2(t), marks:[{t:0.6, v:5, txt:"I"}, {t:1.45, v:22, txt:"II", a:"end"}, {t:2.7, v:42, txt:"III"}]},
    {title:"Shark fin: bronchospasm / COPD", f:t => co2(t, {shark:true})},
    {title:"Curare cleft: patient effort", f:t => co2(t, {cleft:true})},
    {title:"Sudden loss: dislodged / disconnected", f:t => t < 6 ? co2(t) : 0, cls:"wl"},
    {title:"Gradual fall: falling cardiac output, PE, hyperventilation", f:t => co2(t, {top:38 - t * 1.6})},
    {title:"Raised baseline: rebreathing", f:t => co2(t, {base:Math.min(8, t * 1.2)})}
  ], {label:"capnogram shapes"}));

/* Tier 2 */
const vcBase = sim({mode:"VC", vt:0.5, rr:15, peep:5, flow:60, R:10, C:50, dur:8});
fig("vc_basic", "One volume-control breath, labelled",
  "Settings: V<sub>T</sub> 500 mL, rate 15 (a breath every 4 s), PEEP 5, square flow 60 L/min, so T<sub>I</sub> = 0.5 L ÷ 1 L/s = 0.5 s and the rest of the 4 s (3.5 s) is expiration: I:E 1:7. Pressure starts at PEEP, jumps by R × flow the moment flow starts (10 × 1 = 10 cmH₂O), then climbs as volume fills the lung (500 ÷ 50 = 10 cmH₂O more) to a peak of about 25. Expiration is passive: the flow trace goes negative and decays back to zero.",
  plot([{s:vcBase, t0:0, t1:8, marks:[{ch:"P", t:0.7, v:25, txt:"Ppeak ≈ 25", anchor:"start", dx:6, dy:4}, {ch:"F", t:0.45, v:60, txt:"set flow 60", anchor:"start", dx:6, dy:10}, {ch:"V", t:0.7, v:500, txt:"Vₜ 500", anchor:"start", dx:6, dy:8}],
    lines:[{ch:"P", v:5, txt:"PEEP 5"}], vl:[{t:0.2, txt:"Tᵢ 0.5 s"}, {t:0.7, txt:"expiration 3.5 s"}, {t:4.2, txt:"next breath (4 s cycle)"}]}], {r:{P:[0, 30], F:[-60, 80], V:[0, 600]}}));

/* Tier 3: modes */
fig("modes_vc_pc", "Volume control vs. pressure control",
  "Same patient (R 10, C 50) and the same tidal volume. <b>Volume control</b> (left) fixes the flow: square flow, pressure that climbs to a peak. <b>Pressure control</b> (right) fixes the pressure: a square pressure, flow that is highest at the start and decelerates as the lung fills. In VC, a stiffer lung means a higher pressure; in PC, it means a smaller tidal volume.",
  plot([{s:sim({mode:"VC", vt:0.5, rr:15, flow:60, dur:8.2}), t1:8.2, title:"VC: set volume + flow"},
        {s:sim({mode:"PC", pinsp:11, ti:1.0, rr:15, dur:8.2}), t1:8.2, title:"PC: set pressure + Tᵢ"}], {r:{P:[0, 30], F:[-80, 80], V:[0, 600]}}));

fig("modes_simv", "SIMV: mandatory breaths with spontaneous breaths between",
  "SIMV rate 8, VC 500 mL, PS 8 on the spontaneous breaths. The large square-flow breaths are mandatory; the smaller breaths are the patient's own, helped by pressure support. Their size depends on effort, so weak patients take tiny breaths and work hard. In AC every effort would get the full set breath instead.",
  plot([{s:sim({mode:"SIMV", rr:8, vt:0.5, flow:60, ps:8, eff:{amp:4, rate:22, ti:0.9, off:1.5}, dur:12}), t1:12}], {r:{P:[0, 30], F:[-80, 80], V:[0, 600]}}));

fig("modes_ps", "Pressure support and CPAP: the patient sets the rhythm",
  "Left: pressure support 10 over PEEP 5. Every breath is patient-triggered; the ventilator holds the pressure until inspiratory flow falls to 25% of its peak (the cycle-off, or ETS), then lets go. Rate, timing and tidal volume all belong to the patient. Right: CPAP 5 alone, no support: flow and volume come only from the patient's muscles, and airway pressure dips a little below PEEP with each breath.",
  plot([{s:sim({mode:"PS", ps:10, eff:{amp:5, rate:18, ti:1.0, off:0.3}, dur:8}), t1:8, title:"PS 10 / PEEP 5"},
        {s:sim({mode:"CPAP", eff:{amp:6, rate:18, ti:1.0, off:0.3}, dur:8}), t1:8, title:"CPAP 5"}], {r:{P:[0, 20], F:[-60, 60], V:[0, 600]}}));

fig("modes_prvc", "PRVC (VC+, Autoflow): pressure control that adjusts itself to a target volume",
  "Target 500 mL. The first breath at a test pressure delivers too little, so the ventilator raises the inspiratory pressure up to 3 cmH₂O per breath until the target is met, then holds it. It feels like pressure control (decelerating flow) with a volume guarantee. Trap: if the patient pulls hard, the volume rises and the machine <i>lowers</i> support, just when the patient wants more.",
  plot([{s:sim({mode:"PRVC", vt:0.5, pinsp:5, rr:20, ti:0.9, dur:12}), t1:12}], {r:{P:[0, 25], F:[-80, 80], V:[0, 600]}}));

/* Tier 4: pressures */
const holdS = sim({mode:"VC", vt:0.5, rr:12, flow:60, R:15, C:40, pause:0.5, pauseOn:0, eHoldOn:2, eHold:1.0, rr2:0, dur:13});
fig("holds", "Inspiratory and expiratory holds",
  "VC 500 mL at 60 L/min (1 L/s) in a patient with R 15 and C 40. <b>Inspiratory hold</b> (first breath): flow stops, the resistive part of the pressure (R × flow = 15) disappears, and the pressure settles to the <b>plateau</b>, the alveolar pressure at end-inspiration. Ppeak ≈ 32.5, Pplat ≈ 17.5, so Ppeak − Pplat = 15 = R × flow and C = 500 ÷ (17.5 − 5) = 40 mL/cmH₂O. <b>Expiratory hold</b> (before the third breath): the expiratory valve closes at end-expiration and airway pressure rises to the total PEEP. Here it stays at 5: no auto-PEEP.",
  plot([{s:holdS, t1:13, marks:[{ch:"P", t:0.7, v:32.5, txt:"Ppeak 32.5", anchor:"start", dx:5, dy:4}, {ch:"P", t:1.2, v:17.5, txt:"Pplat 17.5", anchor:"start", dx:4, dy:-6}],
    boxes:[{ch:"P", t0:0.7, t1:1.2, txt:"insp hold"}, {ch:"P", t0:10.2, t1:11.2, txt:"exp hold"}], lines:[{ch:"P", v:5, txt:"PEEP 5"}]}], {r:{P:[0, 40], F:[-80, 80], V:[0, 600]}}));

const hiR = sim({mode:"VC", vt:0.5, rr:12, flow:60, R:30, C:50, pause:0.5, dur:5.5});
const loC = sim({mode:"VC", vt:0.5, rr:12, flow:60, R:10, C:20, pause:0.5, dur:5.5});
fig("res_vs_comp", "High peak pressure: is it resistance or compliance?",
  "Both patients alarm at a peak near 40. Left, <b>resistance problem</b> (R 30: bronchospasm, secretions, kinked or bitten tube): Ppeak 45, Pplat 15. The gap (30) is huge; the lung itself is fine. Right, <b>compliance problem</b> (C 20: mainstem intubation, pneumothorax, ARDS, pulmonary oedema, abdominal distension): Ppeak 40, Pplat 30. The gap stays normal (10) because the stiffness is in the alveoli. The inspiratory hold tells them apart in 1 second.",
  plot([{s:hiR, t1:5.5, title:"↑ Resistance (R 30, C 50)", marks:[{ch:"P", t:0.7, v:45, txt:"45", anchor:"start", dx:4, dy:4}, {ch:"P", t:1.2, v:15, txt:"Pplat 15", anchor:"start", dx:4, dy:-6}]},
        {s:loC, t1:5.5, title:"↓ Compliance (R 10, C 20)", marks:[{ch:"P", t:0.7, v:40, txt:"40", anchor:"start", dx:4, dy:4}, {ch:"P", t:1.2, v:30, txt:"Pplat 30", anchor:"start", dx:4, dy:-6}]}],
    {ch:["P", "F"], r:{P:[0, 50], F:[-80, 80]}}));

const ap = sim({mode:"VC", vt:0.6, rr:24, flow:50, R:25, Rexp:22, fl:1.5, C:60, eHoldOn:5, eHold:1.0, dur:14});
fig("autopeep", "Auto-PEEP (intrinsic PEEP, breath stacking)",
  "Obstructed patient (R 25–30, C 60, so the time constant τ = R × C ≈ 1.8 s) ventilated at rate 24 with V<sub>T</sub> 600 and flow 50 L/min. Each expiration is cut off while gas is still flowing out: <b>the expiratory flow never returns to zero</b> before the next breath. Trapped volume builds up until a new, higher end-expiratory pressure is reached. The expiratory hold (shaded) reveals it: total PEEP rises well above the set 5. Fix: lower the rate, shorten T<sub>I</sub> (more flow), smaller V<sub>T</sub>, treat the bronchospasm.",
  plot([{s:ap, t1:14, boxes:[{ch:"P", t0:12.7, t1:13.7, txt:"exp hold: total PEEP"}, {ch:"F", t0:2.5, t1:2.75, txt:"flow ≠ 0"}], lines:[{ch:"P", v:5, txt:"set PEEP 5"}]}], {r:{P:[0, 50], F:[-80, 60], V:[0, 700]}}));

/* Tier 5: waveforms */
fig("square_ramp", "Square vs. decelerating (ramp) flow in volume control",
  "Same V<sub>T</sub> (500 mL) and peak flow (60 L/min). The ramp delivers the volume with flow falling to zero, so T<sub>I</sub> doubles (0.5 → 1.0 s), peak pressure is lower (less flow at the end of inspiration, when the lung is fullest) and mean airway pressure is higher. The square pattern is the one to use for measuring resistance and the stress index, because flow is constant.",
  plot([{s:sim({mode:"VC", vt:0.5, rr:15, flow:60, dur:4}), t1:4, title:"Square"}, {s:sim({mode:"VC", vt:0.5, rr:15, flow:60, pattern:"ramp", dur:4}), t1:4, title:"Decelerating ramp"}], {r:{P:[0, 30], F:[-80, 80], V:[0, 600]}}));

const pvN = sim({mode:"VC", vt:0.5, rr:15, flow:40, R:8, C:50, dur:8});
const pvO = sim({mode:"VC", vt:0.7, rr:15, flow:40, R:8, C:50, b:1.9, dur:8});
fig("pv_loops", "Pressure–volume loops",
  "Left: a normal VC loop. Inspiration runs up the right side, expiration down the left; the width of the loop is the resistive pressure. The line from the bottom-left to the top-right corner is the dynamic compliance. Right: <b>overdistension</b>. The top of the loop flattens into a “beak”: pressure keeps climbing with little added volume because the lung is near its upper limit. Smaller V<sub>T</sub> or less PEEP (dashed: normal for comparison).",
  loop([{s:pvN, b:1, x:"P", y:"V", title:"Normal", xr:[0, 40], yr:[0, 800], marks:[{x:26, y:300, txt:"inspiration", anchor:"start"}, {x:5, y:450, txt:"expiration", anchor:"start"}]},
        {s:pvO, b:1, x:"P", y:"V", title:"Overdistension: the beak", xr:[0, 40], yr:[0, 800], ref:{s:pvN, b:1}, marks:[{x:36, y:690, txt:"beak", anchor:"end"}]}]));

const fvN = sim({mode:"VC", vt:0.5, rr:15, flow:60, R:8, C:50, dur:8});
const fvO = sim({mode:"VC", vt:0.5, rr:10, flow:60, R:15, Rexp:20, fl:3, C:70, dur:14});
fig("fv_loops", "Flow–volume loops (inspiration up)",
  "Left: normal. Square inspiratory flow (top), then expiratory flow (bottom) that peaks early and falls in a straight line to zero at zero volume. Right: <b>obstruction</b>. Peak expiratory flow is low and the expiratory limb is scooped (concave); in severe cases it does not reach zero flow before the next breath, a sign of auto-PEEP. Response to a bronchodilator shows as a taller, straighter expiratory limb.",
  loop([{s:fvN, b:1, x:"V", y:"F", title:"Normal", xr:[0, 600], yr:[-80, 80]}, {s:fvO, b:2, x:"V", y:"F", title:"Airflow obstruction", xr:[0, 600], yr:[-80, 80], marks:[{x:300, y:-40, txt:"scooped", anchor:"middle"}]}]));

/* Tier 7: asynchrony */
fig("ineff", "Ineffective triggering (missed efforts)",
  "COPD with auto-PEEP: each patient effort (marked) has to overcome the trapped pressure before it can pull flow through the trigger. Weak efforts only <b>slow the expiratory flow</b> (a hump toward the baseline) and make a small dip in pressure, with no breath. The ventilator rate is lower than the patient's. Fixes: reduce auto-PEEP (lower rate/V<sub>T</sub>, shorter T<sub>I</sub>, bronchodilators), add external PEEP up to about 80% of the auto-PEEP, lower excessive pressure support, lighten sedation.",
  plot([{s:sim({mode:"PS", ps:16, ets:20, R:20, Rexp:30, C:70, trig:2, eff:{amp:5.5, rate:26, ti:0.7, off:0.2}, dur:10}), t1:10}], {r:{P:[0, 30], F:[-80, 80], V:[0, 900]}}));

fig("double", "Double triggering",
  "VC with a short T<sub>I</sub> (V<sub>T</sub> 400, flow 60 L/min) and a patient with a strong, long effort (neural T<sub>I</sub> 1.3 s). The machine breath ends while the patient is still inhaling; the continuing effort immediately triggers a second breath on top of the first, with no exhalation between. Delivered volume nearly doubles (stacked breath), which defeats low-tidal-volume ventilation. Fixes: lengthen T<sub>I</sub> (lower flow, add a pause), raise V<sub>T</sub> if safe, switch to PC or PS, or sedate.",
  plot([{s:sim({mode:"VC", vt:0.4, rr:12, flow:60, trig:2, refr:0.15, eff:{amp:9, rate:16, ti:1.3, off:0.15}, dur:8}), t1:8}], {r:{P:[-5, 35], F:[-80, 80], V:[0, 900]}}));

fig("starve", "Flow starvation (air hunger in volume control)",
  "Left: passive patient, normal convex pressure upstroke. Right: the same set flow (40 L/min) in a patient pulling hard. The ventilator will not give more flow than set, so the patient's effort sucks the airway pressure down: the inspiratory pressure curve is <b>scooped (concave)</b> and may dip below PEEP. Fix: raise the flow (60–80 L/min), switch to a decelerating ramp, or change to PC/PS so flow can follow demand; treat the drive (pain, acidosis, anxiety, fever).",
  plot([{s:sim({mode:"VC", vt:0.5, rr:16, flow:40, dur:4}), t1:4, title:"Passive"}, {s:sim({mode:"VC", vt:0.5, rr:16, flow:40, trig:2, eff:{amp:12, rate:16, ti:0.9, off:-0.05}, dur:4}), t1:4, title:"Strong effort: scooped pressure"}], {ch:["P", "F"], r:{P:[-5, 30], F:[-60, 80]}}));

fig("autotrig", "Auto-triggering",
  "No patient effort at all, yet the rate is far above the set 10. A trigger that is too sensitive (here 0.5 L/min) is fooled by cardiac oscillations jostling the lung (a hyperdynamic heart), a leak, or water rocking in the tubing, so the ventilator fires breath after breath. Danger: hyperventilation, respiratory alkalosis, auto-PEEP, and a brain-dead-looking patient who seems to be “breathing”. Fix: drain the circuit, find the leak, make the trigger less sensitive.",
  plot([{s:sim({mode:"VC", vt:0.45, rr:10, flow:60, trig:0.5, cardio:0.6, refr:0.6, R:6, C:60, dur:10}), t1:10}], {r:{P:[0, 30], F:[-80, 80], V:[0, 600]}}));

fig("leak", "Leak",
  "Exhaled volume is smaller than inspired volume, so the volume trace <b>never returns to zero</b> and drops vertically at the start of the next breath (the ventilator resets it). Causes: cuff leak or under-inflated cuff, tube pulled up to the cords, bronchopleural fistula, chest tube air leak, loose connection. Check cuff pressure (20–30 cmH₂O), tube depth, listen over the neck.",
  plot([{s:sim({mode:"VC", vt:0.5, rr:15, flow:60, leak:0.3, dur:8}), t1:8, marks:[{ch:"V", t:3.95, v:150, txt:"volume missing", anchor:"end", dx:-4, dy:-10}]}], {r:{P:[0, 30], F:[-80, 80], V:[0, 600]}}));

fig("secret", "Secretions or water in the circuit",
  "A sawtooth on the expiratory flow (and on pressure) that is not the heartbeat: secretions in the tube or airways, or condensate rattling in the tubing. Often you can feel it as coarse vibration in the circuit. Suction, drain the tubing, and watch the peak pressure come down.",
  plot([{s:sim({mode:"VC", vt:0.5, rr:15, flow:60, noise:0.25, dur:8}), t1:8}], {ch:["P", "F"], r:{P:[0, 30], F:[-80, 80]}}));

fig("cycling", "Cycling asynchrony in pressure support",
  "Left, <b>delayed cycling</b> (COPD with ETS 5%): flow decays slowly because of high resistance, so the ventilator keeps inflating after the patient wants to exhale; the patient pushes with expiratory muscles and a <b>pressure spike</b> appears at the end of inspiration. Fix: raise the ETS to 40–50%, shorten the maximum T<sub>I</sub>, lower PS. Right, <b>premature cycling</b> (restrictive lung, ETS 60%): the breath ends while the patient is still inhaling, so the effort continues into expiration, can double-trigger, and the patient feels short of breath. Fix: lower the ETS to 10–15% or lengthen T<sub>I</sub>.",
  plot([{s:sim({mode:"PS", ps:14, ets:5, R:22, Rexp:28, C:80, eff:{amp:5, rate:16, ti:0.8, off:0.2, exp:7, expT:0.8}, dur:7.5}), t1:7.5, title:"Delayed: ETS too low"},
        {s:sim({mode:"PS", ps:10, ets:60, R:6, C:30, refr:0.15, eff:{amp:7, rate:20, ti:1.2, off:0.2}, dur:7.5}), t1:7.5, title:"Premature: ETS too high"}], {r:{P:[0, 30], F:[-80, 80], V:[0, 700]}}));

fig("reverse", "Reverse triggering",
  "Deeply sedated patient (often early ARDS) on VC. Each <b>machine</b> breath sets off a diaphragm contraction a moment later (respiratory entrainment). The effort lands late in inspiration or in early expiration: it scoops the end of the pressure curve or interrupts expiratory flow, and if strong enough triggers a second (stacked) breath. It can cause injurious pendelluft and high transpulmonary pressure. Recognize the fixed timing relative to the machine breath. Fixes: adjust sedation (often lighter), change rate or T<sub>I</sub>, consider PS; paralysis only when severe.",
  plot([{s:sim({mode:"VC", vt:0.42, rr:16, flow:60, trig:2, refr:0.25, eff:{amp:7, ti:0.9, entrain:0.35}, dur:8}), t1:8}], {r:{P:[-5, 35], F:[-80, 80], V:[0, 900]}}));

/* Tier 8 */
fig("aprv", "APRV (airway pressure release ventilation)",
  "P<sub>high</sub> 28, P<sub>low</sub> 0, T<sub>high</sub> 4.5 s, T<sub>low</sub> 0.5 s. The lung stays at a high, recruiting pressure almost all the time; brief releases let CO₂ out. The patient breathes spontaneously on top of P<sub>high</sub> (small breaths). T<sub>low</sub> is set so the release ends while expiratory flow is still at about 50–75% of its peak: the lung never empties fully, which keeps alveoli open (deliberate intrinsic PEEP).",
  plot([{s:sim({mode:"APRV", peep:0, phigh:28, thigh:4.5, tlow:0.5, rise:0.15, R:10, C:35, eff:{amp:4, rate:24, ti:0.8, off:0.6}, dur:15}), t1:15}], {r:{P:[0, 35], F:[-120, 80], V:[0, 1200]}}));

fig("ards_pv", "Recruitment and overdistension on the static P–V curve",
  "A slow (quasi-static) inflation of an ARDS lung traces an S-shaped curve. Below the <b>lower inflection point</b> many alveoli are collapsed and pop open as pressure rises (recruitment). Between the inflection points compliance is best: ventilate here. Above the <b>upper inflection point</b> the lung is overstretched. The lung-protective idea: enough PEEP to stay off the bottom bend, small enough V<sub>T</sub> (and Pplat ≤ 30, driving pressure ≤ 15) to stay off the top bend.",
  `<svg viewBox="0 0 640 300" role="img" aria-label="Sigmoid static pressure volume curve with inflection points">
<line class="ax" x1="70" y1="20" x2="70" y2="260"/><line class="ax" x1="70" y1="260" x2="620" y2="260"/>
<text class="t" x="345" y="292" text-anchor="middle">airway (plateau) pressure, cmH₂O</text><text class="t" x="24" y="140" transform="rotate(-90 24 140)" text-anchor="middle">volume above FRC</text>
${[0, 10, 20, 30, 40].map(v => `<text class="ts" x="${70 + v * 13}" y="274" text-anchor="middle">${v}</text>`).join("")}
<path class="w" d="${(() => { let d = ""; for (let P = 0; P <= 42; P += 0.5) { const V = 1 / (1 + Math.exp(-(P - 17) / 4.2)); d += (d ? "L" : "M") + f1(70 + P * 13) + "," + f1(255 - V * 220); } return d; })()}"/>
<rect x="${70 + 9 * 13}" y="20" width="${15 * 13}" height="240" fill="var(--ok)" opacity=".08"/>
<circle cx="${70 + 9 * 13}" cy="${f1(255 - 220 / (1 + Math.exp(8 / 4.2)))}" r="5" fill="var(--accent)"/><text class="tb" x="${70 + 9 * 13 + 8}" y="${f1(255 - 220 / (1 + Math.exp(8 / 4.2)) + 16)}">lower inflection: set PEEP just above</text>
<circle cx="${70 + 24 * 13}" cy="${f1(255 - 220 / (1 + Math.exp(-7 / 4.2)))}" r="5" fill="var(--lesion)"/><text class="tb" x="${70 + 24 * 13 - 8}" y="${f1(255 - 220 / (1 + Math.exp(-7 / 4.2)) - 10)}" text-anchor="end">upper inflection: keep Pplat below</text>
<text class="ts" x="${70 + 16.5 * 13}" y="250" text-anchor="middle" style="fill:var(--ok)">steep middle: safe tidal zone</text>
<text class="ts" x="90" y="240">collapse /</text><text class="ts" x="90" y="252">atelectrauma</text>
<text class="ts" x="600" y="40" text-anchor="end">overdistension /</text><text class="ts" x="600" y="52" text-anchor="end">volutrauma</text>
</svg>`);

fig("co2_va", "PaCO₂ and alveolar ventilation: a hyperbola",
  "PaCO₂ = 0.863 × V̇CO₂ ÷ V̇A. With a normal CO₂ production of 200 mL/min, halving alveolar ventilation doubles the PaCO₂. On the steep left of the curve, small changes in ventilation move the PaCO₂ a lot; on the flat right, even large increases achieve little. Fever, sepsis and overfeeding raise V̇CO₂ and shift the whole curve up (dashed: V̇CO₂ 300).",
  `<svg viewBox="0 0 640 280" role="img" aria-label="Hyperbola of PaCO2 against alveolar ventilation">
<line class="ax" x1="70" y1="20" x2="70" y2="240"/><line class="ax" x1="70" y1="240" x2="620" y2="240"/>
<text class="t" x="345" y="272" text-anchor="middle">alveolar ventilation V̇A (L/min)</text><text class="t" x="24" y="130" transform="rotate(-90 24 130)" text-anchor="middle">PaCO₂ (mmHg)</text>
${[0, 2, 4, 6, 8, 10, 12].map(v => `<text class="ts" x="${70 + v * 45}" y="254" text-anchor="middle">${v}</text>`).join("")}
${[20, 40, 60, 80, 100].map(v => `<text class="ts" x="64" y="${240 - v * 2.1 + 4}" text-anchor="end">${v}</text><line class="dash" x1="70" x2="620" y1="${240 - v * 2.1}" y2="${240 - v * 2.1}" style="opacity:.25"/>`).join("")}
<path class="w" d="${(() => { let d = ""; for (let va = 1.65; va <= 12; va += 0.05) d += (d ? "L" : "M") + f1(70 + va * 45) + "," + f1(240 - Math.min(110, 172.6 / va) * 2.1); return d; })()}"/>
<path class="wl" style="stroke-dasharray:6 4" d="${(() => { let d = ""; for (let va = 2.4; va <= 12; va += 0.05) d += (d ? "L" : "M") + f1(70 + va * 45) + "," + f1(240 - Math.min(110, 259 / va) * 2.1); return d; })()}"/>
<circle cx="${70 + 4.3 * 45}" cy="${f1(240 - 40 * 2.1)}" r="5" fill="var(--accent)"/><text class="tb" x="${70 + 4.3 * 45 + 9}" y="${f1(240 - 40 * 2.1 - 8)}">normal: V̇A ≈ 4.3 → PaCO₂ 40</text>
<circle cx="${70 + 2.15 * 45}" cy="${f1(240 - 80 * 2.1)}" r="5" fill="var(--lesion)"/><text class="tb" x="${70 + 2.15 * 45 + 9}" y="${f1(240 - 80 * 2.1)}">half the V̇A → 80</text>
</svg>`);

/* Tier 9 */
fig("sbt", "Spontaneous breathing trial on PS 5 / PEEP 5",
  "Left: passing. Rate 18, V<sub>T</sub> about 490 mL, so RSBI = 18 ÷ 0.49 ≈ 37. Right: failing. Rapid shallow breathing: rate 34, V<sub>T</sub> about 220 mL, RSBI = 34 ÷ 0.22 ≈ 150 (≥ 105 predicts failure). Look at the patient as well as the numbers: accessory muscles, paradox, sweating, agitation, rising heart rate and blood pressure.",
  plot([{s:sim({mode:"PS", ps:5, R:8, C:55, eff:{amp:7, rate:18, ti:1.1, off:0.3}, dur:9}), t1:9, title:"Passing: RSBI ≈ 37"},
        {s:sim({mode:"PS", ps:5, R:10, C:28, eff:{amp:6, rate:34, ti:0.65, off:0.1}, dur:9}), t1:9, title:"Failing: RSBI ≈ 150"}], {r:{P:[0, 15], F:[-60, 60], V:[0, 600]}}));

/* Tier 10 */
fig("stress", "Stress index: the shape of pressure during constant flow",
  "In VC with square flow and a passive patient, the pressure–time curve during inspiration is <b>linear</b> (stress index b ≈ 1) when compliance stays constant through the breath. <b>Concave down</b> (b < 0.9): compliance improves as the breath goes on, i.e. tidal recruitment; consider more PEEP. <b>Concave up</b> (b > 1.1): compliance worsens late in the breath, i.e. overdistension; lower V<sub>T</sub> or PEEP.",
  plot([{s:sim({mode:"VC", vt:0.5, flow:30, rr:15, C:35, R:5, b:0.75, dur:2}), t1:2, title:"b < 0.9: recruitment"}, {s:sim({mode:"VC", vt:0.5, flow:30, rr:15, C:35, R:5, dur:2}), t1:2, title:"b ≈ 1: linear"}, {s:sim({mode:"VC", vt:0.5, flow:30, rr:15, C:35, R:5, b:1.5, dur:2}), t1:2, title:"b > 1.1: overdistension"}], {ch:["P", "F"], r:{P:[0, 30], F:[-60, 60]}}));

const pes = sim({mode:"VC", vt:0.4, rr:18, flow:50, CL:40, Ccw:80, pes0:12, peep:14, pause:0.4, dur:7});
fig("pes", "Oesophageal pressure and transpulmonary pressure",
  "Obese ARDS patient, PEEP 14. Oesophageal pressure (Pes, a stand-in for pleural pressure) starts at 12, high because the chest wall and abdomen are heavy. <b>Transpulmonary pressure</b> P<sub>L</sub> = Paw − Pes is what actually stretches the lung. End-expiratory P<sub>L</sub> = 14 − 12 = +2 (alveoli held open: target 0 to +5); end-inspiratory P<sub>L</sub> at the plateau is about 12 (well under the ~20–25 limit). So the Pplat of ~29 looks alarming, but the lung itself is not overstretched: a chest wall problem, not a lung one.",
  plot([{s:pes, t1:7}], {ch:["P", "Pes", "PL"], r:{P:[0, 40], Pes:[0, 25], PL:[-5, 25]}}));

fig("pocc", "Measuring drive and effort: P0.1 and the occlusion pressure",
  "During an end-expiratory hold, the patient's next effort pulls against a closed circuit, so airway pressure falls: the size of the drop (ΔP<sub>occ</sub>) reflects the strength of the effort, and the drop in the first 100 ms (<b>P0.1</b>) reflects respiratory drive. P0.1 about 1–3.5 cmH₂O is in the usual range; above about 3.5–4 suggests high drive (risk of self-inflicted lung injury, failure to wean); below 1 suggests over-assistance or over-sedation.",
  plot([{s:sim({mode:"PS", ps:10, eHoldAt:3.7, eHold:1.4, eff:{amp:9, rate:15, ti:0.9, off:0.2}, refr:0.3, dur:10}), t1:10, boxes:[{ch:"P", t0:3.7, t1:5.1, txt:"occlusion"}], marks:[{ch:"P", t:4.65, v:-4, txt:"ΔPocc ≈ −9", anchor:"start", dx:6, dy:4}]}], {ch:["P", "F"], r:{P:[-5, 25], F:[-60, 60]}}));

window.MVSVG = D;
window.MVSIM = {sim, metrics, plot, loop};
})();
