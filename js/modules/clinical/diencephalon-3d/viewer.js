/* 3D thalamus and hypothalamus viewer for the Tract Atlas (0.11.67; pathways traced in 3D since 0.11.68;
   thalamus from the Julich-Brain histology atlas since 0.11.69). Meshes come from three atlases in MNI space, converted to smoothed surfaces (see SOURCES below):
   meshes.bin holds int16 vertices (0.01 mm) and uint16 triangles; meshes.json lists each structure.
   MNI axes are x = right, y = anterior, z = superior; three.js has y up, so a point (x, y, z) is drawn at (x, z, -y). */
import * as THREE from 'three';
import { OrbitControls } from '../../../vendor/three/OrbitControls.js';
import { LM, ROUTES } from './routes.js';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const SOURCES = [
  ['Thalamic nuclei and geniculate bodies', 'Julich-Brain Cytoarchitectonic Atlas v3.1, probability maps from post-mortem histology (Amunts K, Mohlberg H, Bludau S, Zilles K. Julich-Brain – a 3D probabilistic atlas of the human brain’s cytoarchitecture. Science 2020;369:988–992). Grouped here into textbook nuclei', 'https://doi.org/10.25493/KNSN-XB4', 'CC BY-NC-SA 4.0'],
  ['Hypothalamic region', 'Neudorfer C, Germann J, et al. A high-resolution in vivo MRI atlas of the human hypothalamic region. Sci Data 2020;7:305', 'https://zenodo.org/records/3942115', 'CC BY 4.0'],
  ['Brain and ventricles', 'MNI ICBM152 2009a nonlinear symmetric template. Copyright (C) 1993–2004 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University', 'http://www.bic.mni.mcgill.ca/ServicesAtlases/ICBM152NLin2009', 'Permissive, notice kept'],
];

const GROUPS = [
  ['thal', 'Thalamus', true], ['hypo', 'Hypothalamus', true], ['tract', 'Fiber tracts', true], ['near', 'Nearby nuclei', false],
  ['vent', 'Ventricles', true], ['brain', 'Brain outline', true],
];
// thalamic subparts and hypothalamic nuclei each get their own hue; tracts are pale; neighbours muted
const COL = {
  AN: '#4fd08a', MD: '#e9c84a', ML: '#c9b26a', LD: '#9be070', LP: '#f07a7a', PU: '#d9434f', VA: '#c46ee0', VL: '#f0954a',
  VPL: '#4f7cf0', VPM: '#58b7f5', CM: '#3fd6d0', IL: '#7fe3e8', PO: '#b0607a', RT: '#c8c8d8', LGN: '#ff5fc8', MGN: '#18b89a',
  MB: '#ff8fb1', MPO: '#7ee0c3', PVN: '#ffd166', DPe: '#c9a7ff', LH: '#9bd46a', VMH: '#ff9f68', Arc: '#ff6b8b', Pe: '#b8c0ff', DMH: '#f4a261',
  SON: '#6ad1ff', SCN: '#00e5c0', TMN: '#e76fff', PH: '#ffb3c6', AHA: '#a0e7a0',
  AC: '#e8e6dc', FX: '#f3f0e0', MT: '#ffe9a8', ITP: '#d9d2c0',
  STN: '#8f86c9', SN: '#5a5a66', RN: '#c46a6a', BNST: '#8fb3a8', NBM: '#a99b7d', ZI: '#8aa0b0', dB: '#9fb39a',
};
const colorOf = s => COL[s.abbr] || COL[s.key.replace(/-[LRB]$/, '')] || '#999';
const groupOf = s => s.key === 'ctx-brain' ? 'brain' : s.key === 'ctx-vent' ? 'vent' : s.group;
const VIEWS = { front: [0, 0, -1], left: [-1, 0, 0], right: [1, 0, 0], top: [0, 1, -0.001], back: [0, 0, 1], below: [0, -1, -0.001] };   // anterior is -z
const CENTER = new THREE.Vector3(0, -2, 12);   // between the thalami and the hypothalamus, in drawing coordinates
// standard teaching sections (0.11.70): a clipping plane at an MNI level; keep = which side of the plane stays (+1 above / right / in front)
const SECS = {
  mid: { lab: 'Diencephalon · midsagittal', axis: 'x', keep: 1, pos: 1, min: 0, max: 16, cam: 'left', groups: ['thal', 'hypo', 'tract', 'vent', 'brain'], tgt: [3, -12, 2], zoom: 0.7,
    note: 'The right half, cut in the midline and seen from the left; front is to the left. The thalamus fills the upper wall of the third ventricle, the hypothalamus the lower wall and floor. The fornix arches down to the mammillary body, and the mammillothalamic tract climbs from there to the anterior nucleus.' },
  thAx: { lab: 'Thalamic nuclei · axial', axis: 'z', keep: -1, pos: 8, min: -12, max: 20, cam: 'top', groups: ['thal', 'vent'], tgt: [0, -18, 4], zoom: 0.55,
    note: 'Seen from above, front at the top. Anterior nuclei in front; MD beside the third ventricle; VA, then VL, then VPL and VPM along the lateral side; the pulvinar at the back. The reticular nucleus is the thin outer shell. Lower the slice to reach VPM, the centromedian nucleus and the geniculate bodies.' },
  thCor: { lab: 'Thalamic nuclei · coronal', axis: 'y', keep: -1, pos: -18, min: -36, max: 2, cam: 'front', groups: ['thal', 'vent'], tgt: [0, -18, 4], zoom: 0.55,
    note: 'Seen from the front. The intralaminar nuclei, inside the internal medullary lamina, separate MD (medial) from the lateral nuclei; the ventral tier (VL, VPL, VPM) lies below and lateral, wrapped by the reticular nucleus. Move forward for the anterior nuclei and VA, back for the pulvinar and geniculates.' },
  hySag: { lab: 'Hypothalamic nuclei · sagittal', axis: 'x', keep: 1, pos: 2, min: 0, max: 14, cam: 'left', groups: ['hypo', 'tract', 'vent'], tgt: [4, -3, -10], zoom: 0.42,
    note: 'The right hypothalamus seen from the midline, front to the left. Preoptic, suprachiasmatic and supraoptic nuclei in front; paraventricular, ventromedial, dorsomedial and arcuate nuclei in the tuberal middle; the mammillary body and posterior nucleus behind. Move the slice outward to reach the lateral hypothalamus.' },
  hyCor: { lab: 'Hypothalamic nuclei · coronal', axis: 'y', keep: -1, pos: -3, min: -14, max: 8, cam: 'front', groups: ['hypo', 'tract', 'vent'], tgt: [0, -3, -10], zoom: 0.42,
    note: 'Seen from the front. The fornix column divides the medial zone (paraventricular, ventromedial, dorsomedial and arcuate nuclei around the third ventricle) from the lateral hypothalamus. Move forward for the preoptic and suprachiasmatic nuclei, back for the mammillary bodies.' },
};
const mni = ([x, y, z]) => new THREE.Vector3(x, z, -y);
// where a section cuts a nucleus we look at the inside of its surface: paint those back faces a flat colour so the cut reads as solid
const capped = m => { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  if (!gl_FrontFacing) gl_FragColor.rgb = diffuseColor.rgb * 0.92 + totalEmissiveRadiance;'); }; return m; };

export async function mount(root, { open, focus, tracts = [] } = {}) {
  const TR = Object.fromEntries(tracts.map(t => [t.id, t]));
  const pathOpts = (pre, label) => `<optgroup label="${label}">${Object.keys(ROUTES).filter(id => id.startsWith(pre)).map(id => `<option value="${id}">${esc(TR[id] ? TR[id].name : id)}</option>`).join('')}</optgroup>`;
  root.innerHTML = `
  <div class="d3">
    <div class="d3stage">
      <canvas class="d3c" aria-label="3D model of the thalamus and hypothalamus. Drag to turn, pinch or scroll to zoom, tap a structure to name it."></canvas>
      <div class="d3tip" hidden></div>
      <div class="d3load">Loading 3D model…</div>
      <div class="d3views" role="group" aria-label="Camera">
        ${[['front', 'Front'], ['left', 'Left'], ['top', 'Top'], ['right', 'Right'], ['back', 'Back'], ['below', 'Below']].map(([k, l]) => `<button type="button" data-view="${k}">${l}</button>`).join('')}
      </div>
      <div class="d3lbls" aria-hidden="true"></div>
      <div class="d3lbls" data-seclbls aria-hidden="true"></div>
      <div class="d3axes" aria-hidden="true"></div>
    </div>
    <div class="d3side">
      <div class="d3sec">
        <p class="d3k2">Standard views</p>
        <div class="d3secrow"><span>Diencephalon</span><button type="button" data-sec="mid">Midsagittal</button></div>
        <div class="d3secrow"><span>Thalamic nuclei</span><button type="button" data-sec="thAx">Axial</button><button type="button" data-sec="thCor">Coronal</button></div>
        <div class="d3secrow"><span>Hypothalamic nuclei</span><button type="button" data-sec="hySag">Sagittal</button><button type="button" data-sec="hyCor">Coronal</button></div>
        <div class="d3secctl" hidden>
          <label class="d3sl"><span data-seclbl></span><input type="range" step="1" data-slice></label>
          <p class="d3secnote"></p>
          <div class="d3secbtm"><label class="d3all"><input type="checkbox" data-seclabels checked> Labels</label><button type="button" class="d3free">Back to free 3D</button></div>
        </div>
      </div>
      <div class="d3pathbox">
        <label class="d3path"><span>Trace a pathway</span><select data-path><option value="">None</option>${pathOpts('th-', 'Thalamus')}${pathOpts('hy-', 'Hypothalamus')}</select></label>
        <label class="d3all"><input type="checkbox" data-allpaths> Show all pathways at once</label>
      </div>
      <div class="d3ctl">
        <div class="d3row" role="group" aria-label="Show">${GROUPS.map(([k, l, on]) => `<button type="button" class="d3chip" data-g="${k}" aria-pressed="${on}"><i data-g="${k}"></i>${l}</button>`).join('')}</div>
        <div class="d3row seg" role="group" aria-label="Side"><span>Side</span>${[['B', 'Both'], ['L', 'Left'], ['R', 'Right']].map(([k, l]) => `<button type="button" data-side="${k}" aria-pressed="${k === 'B'}">${l}</button>`).join('')}</div>
        <label class="d3sl"><span>Spread nuclei apart</span><input type="range" min="0" max="100" value="0" data-spread></label>
      </div>
      <div class="d3info" aria-live="polite"></div>
      <div class="d3list"></div>
    </div>
  </div>`;
  const $ = s => root.querySelector(s);
  const canvas = $('.d3c'), stage = $('.d3stage'), tip = $('.d3tip');

  const base = new URL('./', import.meta.url);
  const [man, bin] = await Promise.all([
    fetch(new URL('meshes.json', base)).then(r => r.json()),
    fetch(new URL('meshes.bin', base)).then(r => r.arrayBuffer()),
  ]);

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false }); }
  catch (e) { $('.d3load').textContent = 'This device cannot show 3D graphics (WebGL is off).'; return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0x050507, 1); renderer.localClippingEnabled = true;
  const clip = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 2000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.12; controls.target.copy(CENTER);
  controls.minDistance = 25; controls.maxDistance = 520;
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x1a1420, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); camera.add(key); key.position.set(60, 80, 100); scene.add(camera);

  // ---- build meshes
  const items = man.map(s => {
    const v16 = new Int16Array(bin, s.v[0], s.v[1] * 3), idx = new Uint16Array(bin, s.i[0], s.i[1]);
    const pos = new Float32Array(v16.length);
    for (let k = 0; k < v16.length; k += 3) { pos[k] = v16[k] / 100; pos[k + 1] = v16[k + 2] / 100; pos[k + 2] = -v16[k + 1] / 100; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
    const g = groupOf(s), ctx = g === 'brain' || g === 'vent';
    const mat = g === 'brain'
      ? new THREE.MeshStandardMaterial({ color: 0x9aa0b4, transparent: true, opacity: 0.07, depthWrite: false, roughness: 1, side: THREE.FrontSide })
      : g === 'vent'
        ? new THREE.MeshStandardMaterial({ color: 0x5b8fd6, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.6 })
        : capped(new THREE.MeshStandardMaterial({ color: colorOf(s), roughness: 0.55, metalness: 0.05 }));
    const mesh = new THREE.Mesh(geo, mat);
    if (ctx) mesh.renderOrder = g === 'brain' ? 3 : 2;
    const c = new THREE.Vector3(s.c[0], s.c[2], -s.c[1]);
    mesh.userData = { s, g, c, ctx };
    scene.add(mesh);
    return mesh;
  });
  $('.d3load').remove();

  // spread: push each nucleus away from the centre of its own group and side
  const centres = {};
  items.forEach(m => { const { g, s, c } = m.userData; if (m.userData.ctx) return; const k = g + s.side; (centres[k] ||= { v: new THREE.Vector3(), n: 0 }); centres[k].v.add(c); centres[k].n++; });
  Object.values(centres).forEach(o => o.v.divideScalar(o.n));

  const state = { sec: null, secLabels: true, groups: Object.fromEntries(GROUPS.map(([k, , on]) => [k, on])), side: 'B', spread: 0, sel: null, focus: null, tract: null, allPaths: false };
  const visible = m => state.groups[m.userData.g] && (state.side === 'B' || m.userData.s.side === state.side || m.userData.s.side === 'B');
  function apply() {
    items.forEach(m => {
      const { g, s, c, ctx } = m.userData;
      m.visible = visible(m);
      if (!ctx) {
        const k = centres[g + s.side];
        m.position.copy(c).sub(k.v).multiplyScalar(state.spread * 1.6);
        const hot = state.tract ? HOT : null;
        const hit = state.sel === m || (hot ? hot.has(s.key) : (state.focus && s.link === state.focus));
        const dim = (state.sel || state.focus || hot) && !hit;
        const glass = !!hot && hit && state.sel !== m;   // let the pathway show through the nuclei on its route
        const base = GLASS[s.abbr] || 1, see = dim || glass || base < 1;
        m.material.transparent = !!see; m.material.opacity = dim ? 0.14 * base / (base < 1 ? 0.5 : 1) : glass ? Math.min(0.45, base) : base; m.material.depthWrite = !see; m.material.needsUpdate = true;
        m.material.emissive.set(hit ? 0x3a3a3a : 0x000000);
        m.renderOrder = dim || base < 1 ? 1 : 0;
      }
    });
    if (state.spread !== builtSpread && (state.tract || state.allPaths)) buildTracts();
    secLabelsBuild();
    $$('.d3item').forEach(b => {
      const m = items[+b.dataset.i];
      b.setAttribute('aria-current', String(state.sel === m));
      b.classList.toggle('off', !visible(m));
    });
    need();
  }
  const $$ = s => Array.from(root.querySelectorAll(s));

  // ---- list of structures (left and right merged into one entry each; click picks the visible side)
  const byName = new Map();
  items.forEach((m, i) => { if (m.userData.ctx) return; const s = m.userData.s, k = s.group + '|' + s.name; if (!byName.has(k)) byName.set(k, []); byName.get(k).push(i); });
  const listGroups = [['thal', 'Thalamus'], ['hypo', 'Hypothalamus'], ['tract', 'Fiber tracts'], ['near', 'Nearby nuclei']];
  $('.d3list').innerHTML = listGroups.map(([g, l]) => `<h4>${l}</h4>` + [...byName.entries()].filter(([k]) => k.startsWith(g + '|')).map(([k, ids]) => {
    const s = items[ids[0]].userData.s;
    const i = ids.find(j => items[j].userData.s.side === 'L') ?? ids[0];
    return `<button type="button" class="d3item" data-i="${i}" data-pair="${ids.join(',')}"><i style="background:${colorOf(s)}"></i>${s.abbr ? `<b>${s.abbr}</b> ` : ''}${s.name}</button>`;
  }).join('')).join('');

  function info(m) {
    const box = $('.d3info');
    if (!m) { box.innerHTML = `<p class="d3hint">Drag to turn, pinch or scroll to zoom, right-drag or two fingers to pan. Tap a structure, or pick one from the list.</p>`; return; }
    const s = m.userData.s, gl = GROUPS.find(g => g[0] === s.group)[1];
    const sideTxt = s.side === 'L' ? 'Left' : s.side === 'R' ? 'Right' : '';
    const link = s.link && open ? `<button type="button" class="d3open" data-link="${s.link}">Trace its pathway in the atlas →</button>` : '';
    box.innerHTML = `<p class="d3k">${gl}${sideTxt ? ' · ' + sideTxt : ''}</p><h3>${s.name}${s.abbr ? ` <small>${s.abbr}</small>` : ''}</h3>${NOTES[s.abbr || s.key.replace(/-[LRB]$/, '')] ? `<p>${NOTES[s.abbr || s.key.replace(/-[LRB]$/, '')]}</p>` : ''}${link}`;
  }
  function select(m) { state.sel = m && state.sel !== m ? m : null; state.focus = null; if (state.sel || !state.tract) info(state.sel); else tinfo(state.tract); apply(); }

  // ---- pathways: tubes through the real structures, with moving dots for the direction of conduction
  const D = a => new THREE.Vector3(a[0], a[2], -a[1]);
  const meshBy = Object.fromEntries(items.map(m => [m.userData.s.key, m]));
  const pt = r => {
    if (Array.isArray(r)) return D(r);
    if (r[0] === '@') { const m = meshBy[r.slice(1)]; return m ? m.userData.c.clone().add(m.position) : null; }
    return LM[r] ? D(LM[r]) : null;
  };
  const PAL = ['#ffd166', '#4cc9f0', '#ff5d8f', '#80ed99', '#ff9f1c', '#b39cff', '#5eead4', '#ff7b54'];
  const tcol = id => PAL[Object.keys(ROUTES).indexOf(id) % PAL.length];
  const tractGroup = new THREE.Group(); scene.add(tractGroup);
  const lblBox = $('.d3lbls');
  let flows = [], labels = [], HOT = new Set(), builtSpread = -1;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clearTracts() {
    tractGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    tractGroup.clear(); flows = []; labels = []; lblBox.innerHTML = '';
  }
  function buildTracts() {
    clearTracts(); builtSpread = state.spread;
    const ids = state.allPaths ? Object.keys(ROUTES) : state.tract ? [state.tract] : [];
    const one = ids.length === 1, seen = new Set();
    HOT = new Set();
    ids.forEach(id => {
      const R = ROUTES[id], col = new THREE.Color(tcol(id));
      [...(R.main || []).map(r => [r, false]), ...(R.dash || []).map(r => [r, true])].forEach(([refs, thin]) => {
        const P = refs.map(pt).filter(Boolean); if (P.length < 2) return;
        const curve = new THREE.CatmullRomCurve3(P, false, 'centripetal'), len = curve.getLength();
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: thin ? 0.35 : 0.6, roughness: 0.4, transparent: thin, opacity: thin ? 0.55 : 1 });
        tractGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, Math.round(len / 1.5)), one ? (thin ? 0.45 : 0.9) : (thin ? 0.3 : 0.6), 8, false), mat));
        // arrowhead at the end of each route
        const end = curve.getPointAt(1), tan = curve.getTangentAt(1);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(one ? 2 : 1.3, one ? 5 : 3.4, 12), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6 }));
        cone.position.copy(end).addScaledVector(tan, -1.5); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan); tractGroup.add(cone);
        if (one && !thin) {
          const n = Math.max(3, Math.round(len / 9)), dots = [];
          for (let k = 0; k < n; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); tractGroup.add(d); dots.push(d); }
          flows.push({ curve, dots, len });
        }
        refs.forEach(r => {
          if (typeof r !== 'string') return;
          if (r[0] === '@') HOT.add(r.slice(1));
          if (!one) return;
          const m = r[0] === '@' ? meshBy[r.slice(1)] : null;
          const text = m ? (m.userData.s.abbr || SHORT[m.userData.s.key.replace(/-[LRB]$/, '')] || m.userData.s.name) : LM[r] && LM[r][3];
          if (!text || seen.has(text)) return; seen.add(text);
          const el = document.createElement('span'); el.textContent = text; if (m) el.className = 'n'; lblBox.appendChild(el);
          labels.push({ v: pt(r), el });
        });
      });
      (R.x || []).forEach(a => { const p = pt(a); if (!p) return; const xm = new THREE.Mesh(new THREE.TorusGeometry(one ? 2.6 : 1.8, 0.5, 8, 24), new THREE.MeshBasicMaterial({ color: 0xff4d6d })); xm.position.copy(p); xm.lookAt(camera.position); xm.userData.face = true; tractGroup.add(xm); });
    });
    need();
  }
  function tinfo(id) {
    const t = TR[id] || { name: id }, box = $('.d3info');
    box.innerHTML = `<p class="d3k">Pathway${t.kind ? ' · ' + esc(t.kind) : ''} · left side</p><h3>${esc(t.name)}</h3>
      ${t.steps ? `<ol class="d3steps">${t.steps.filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${t.carries ? `<p>${esc(t.carries)}</p>` : ''}
      <p class="d3leg"><i class="m" style="background:${tcol(id)}"></i>Main route <i class="d" style="background:${tcol(id)}"></i>Other links <i class="x"></i>Crossing</p>
      ${open ? `<button type="button" class="d3open" data-link="${id}">Open in the 2D atlas →</button>` : ''}`;
  }
  function fit(ids) {
    const box = new THREE.Box3();
    ids.forEach(id => [...(ROUTES[id].main || []), ...(ROUTES[id].dash || [])].flat().forEach(r => { const p = pt(r); if (p) box.expandByPoint(p); }));
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
    const dir = camera.position.clone().sub(controls.target).normalize();
    const d = Math.min(420, Math.max(90, r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * (camera.aspect < 1 ? 1.5 : 1.08)));
    controls.target.copy(c); camera.position.copy(c).addScaledVector(dir, d); controls.update(); need();
  }
  function showTract(id) {
    if (id && ROUTES[id] && state.sec) setSection(null);
    state.tract = id && ROUTES[id] ? id : null; state.sel = null; state.focus = null;
    $('[data-path]').value = state.tract || '';
    if (state.tract) { ['thal', 'hypo', 'tract'].forEach(g => { state.groups[g] = true; $(`.d3chip[data-g="${g}"]`).setAttribute('aria-pressed', 'true'); }); tinfo(state.tract); fit([state.tract]); }
    else {
      info(null);
      if (state.allPaths) fit(Object.keys(ROUTES));
      else { const dir = camera.position.clone().sub(controls.target).normalize(); controls.target.copy(CENTER); camera.position.copy(CENTER).addScaledVector(dir, dist); controls.update(); }
    }
    buildTracts(); apply();
  }

  // ---- interaction
  $('.d3row').addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    state.groups[b.dataset.g] = !state.groups[b.dataset.g]; b.setAttribute('aria-pressed', String(state.groups[b.dataset.g]));
    if (state.sel && !visible(state.sel)) select(null); else apply();
  });
  root.querySelector('.seg').addEventListener('click', e => {
    const b = e.target.closest('[data-side]'); if (!b) return;
    state.side = b.dataset.side; $$('[data-side]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (state.side !== 'B') view(state.side === 'L' ? 'right' : 'left');   // look at the medial surface of the side that is left
    if (state.sel && !visible(state.sel)) select(null); else apply();
  });
  $('[data-spread]').addEventListener('input', e => { state.spread = e.target.value / 100; apply(); });
  $('[data-path]').addEventListener('change', e => showTract(e.target.value));
  $('[data-allpaths]').addEventListener('change', e => { state.allPaths = e.target.checked; buildTracts(); apply(); if (state.allPaths && !state.tract) fit(Object.keys(ROUTES)); });
  $('.d3list').addEventListener('click', e => {
    const b = e.target.closest('.d3item'); if (!b) return;
    const ids = b.dataset.pair.split(',').map(Number), m = items[ids.find(i => visible(items[i])) ?? ids[0]];
    if (!state.groups[m.userData.g]) { state.groups[m.userData.g] = true; $(`.d3chip[data-g="${m.userData.g}"]`).setAttribute('aria-pressed', 'true'); }
    select(m);
  });
  $('.d3info').addEventListener('click', e => { const b = e.target.closest('.d3open'); if (b && open) open(b.dataset.link); });
  $('.d3views').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) view(b.dataset.view); });

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  const pickAt = (x, y) => {
    const r = canvas.getBoundingClientRect(); ptr.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(items.filter(m => m.visible && !m.userData.ctx), false);
    return hits.length ? hits[0].object : null;
  };
  let down = null;
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) { down = null; return; }
    down = null; select(pickAt(e.clientX, e.clientY));
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons) { tip.hidden = true; return; }
    const m = pickAt(e.clientX, e.clientY);
    canvas.style.cursor = m ? 'pointer' : 'grab';
    if (!m) { tip.hidden = true; return; }
    const r = stage.getBoundingClientRect(), s = m.userData.s;
    tip.textContent = `${s.name}${s.side === 'L' ? ' (left)' : s.side === 'R' ? ' (right)' : ''}`;
    tip.style.left = (e.clientX - r.left + 14) + 'px'; tip.style.top = (e.clientY - r.top + 10) + 'px'; tip.hidden = false;
  });
  canvas.addEventListener('pointerleave', () => { tip.hidden = true; });

  // ---- standard sections: clip every structure at one level and label what the cut passes through
  const secBox = $('[data-seclbls]'); let secLabels = [];
  const along = (S, p) => S.axis === 'x' ? p.x : S.axis === 'z' ? p.y : -p.z;   // drawing coords back to the MNI axis
  function secPlane() {
    const S = SECS[state.sec];
    const n = S.axis === 'x' ? [S.keep, 0, 0] : S.axis === 'z' ? [0, S.keep, 0] : [0, 0, -S.keep];
    clip.normal.set(...n); clip.constant = -S.keep * S.pos;
  }
  function secLabelsBuild() {
    secLabels = []; secBox.innerHTML = '';
    if (!state.sec || !state.secLabels) return;
    const S = SECS[state.sec], seen = new Set(), v = new THREE.Vector3();
    items.forEach(m => {
      if (m.userData.ctx || !m.visible) return;
      const a = m.geometry.attributes.position.array, ds = [];
      let lo = Infinity, hi = -Infinity;
      for (let k = 0; k < a.length; k += 3) { v.set(a[k], a[k + 1], a[k + 2]).add(m.position); const d = S.keep * (along(S, v) - S.pos); ds.push(d); lo = Math.min(lo, d); hi = Math.max(hi, d); }
      if (hi <= 0 || lo > 3) return;   // cut by the plane, or its face lies within 3 mm behind it
      const from = Math.max(lo, 0), c = new THREE.Vector3(); let n = 0;
      for (let k = 0, j = 0; k < a.length; k += 3, j++) if (ds[j] >= from && ds[j] <= from + 1.5) { c.add(v.set(a[k], a[k + 1], a[k + 2]).add(m.position)); n++; }
      if (!n) return;
      c.divideScalar(n);
      const s = m.userData.s, text = s.abbr || s.name, keyTxt = text + s.side;
      if (seen.has(keyTxt)) return; seen.add(keyTxt);
      const el = document.createElement('span'); el.textContent = text; el.className = 'n'; secBox.appendChild(el);
      secLabels.push({ v: c, el });
    });
  }
  function secText() {
    const S = SECS[state.sec], p = S.pos;
    $('[data-seclbl]').textContent = S.axis === 'x' ? `Sagittal slice: ${p} mm right of the midline`
      : S.axis === 'z' ? `Axial slice: ${p > 0 ? '+' : ''}${p} mm (MNI z)` : `Coronal slice: ${Math.abs(p)} mm ${p <= 0 ? 'behind' : 'in front of'} the anterior commissure`;
  }
  function setSection(k) {
    if (k && state.tract) showTract(null);
    if (k && state.allPaths) { state.allPaths = false; $('[data-allpaths]').checked = false; buildTracts(); }
    state.sec = k || null; state.sel = null; state.focus = null;
    items.forEach(m => {
      m.material.clippingPlanes = state.sec ? [clip] : [];
      m.material.side = state.sec ? THREE.DoubleSide : THREE.FrontSide;   // the inside of a cut nucleus shows its own colour
      m.material.needsUpdate = true;
    });
    $$('[data-sec]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sec === state.sec)));
    $('.d3secctl').hidden = !state.sec;
    if (!state.sec) { secLabelsBuild(); info(null); view('front'); apply(); return; }
    const S = SECS[state.sec];
    GROUPS.forEach(([g]) => { state.groups[g] = S.groups.includes(g); $(`.d3chip[data-g="${g}"]`).setAttribute('aria-pressed', String(state.groups[g])); });
    state.side = 'B'; $$('[data-side]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.side === 'B')));
    state.spread = 0; $('[data-spread]').value = 0;
    const sl = $('[data-slice]'); sl.min = S.min; sl.max = S.max; sl.value = S.pos;
    $('.d3secnote').textContent = S.note; secText(); secPlane();
    info(null); view(S.cam, mni(S.tgt), dist * S.zoom); apply();
  }
  $('.d3sec').addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (b) setSection(b.dataset.sec === state.sec ? null : b.dataset.sec); else if (e.target.closest('.d3free')) setSection(null); });
  $('[data-slice]').addEventListener('input', e => { SECS[state.sec].pos = +e.target.value; secText(); secPlane(); apply(); });
  $('[data-seclabels]').addEventListener('change', e => { state.secLabels = e.target.checked; apply(); });

  // ---- camera
  let dist = 150;
  function view(k, at, far) {
    const d = VIEWS[k]; const dir = new THREE.Vector3(...d).normalize();
    const keep = !at && (state.tract || state.allPaths || state.sec);   // a traced pathway or a section stays framed
    const tgt = at || (keep ? controls.target.clone() : CENTER.clone()), dd = far || (keep ? camera.position.distanceTo(controls.target) : dist);
    camera.position.copy(tgt).addScaledVector(dir, dd);
    camera.up.set(0, 1, 0); if (k === 'top') camera.up.set(0, 0, -1); if (k === 'below') camera.up.set(0, 0, 1);
    controls.target.copy(tgt); controls.update(); need();
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === k)));
  }

  // orientation gizmo: which way is front, up and the patient's right
  const axes = $('.d3axes');
  function drawAxes() {
    const q = camera.quaternion.clone().invert();
    const P = [['A', new THREE.Vector3(0, 0, -1)], ['S', new THREE.Vector3(0, 1, 0)], ['R', new THREE.Vector3(1, 0, 0)]].map(([l, v]) => [l, v.applyQuaternion(q)]);
    axes.innerHTML = `<svg viewBox="-34 -34 68 68">${P.sort((a, b) => a[1].z - b[1].z).map(([l, v]) => `<line x1="0" y1="0" x2="${v.x * 22}" y2="${-v.y * 22}"/><text x="${v.x * 28}" y="${-v.y * 28 + 3.5}">${l}</text>`).join('')}</svg>`;
  }

  // ---- render on demand
  let raf = 0, alive = true;
  const need = () => { if (!raf && alive) raf = requestAnimationFrame(frame); };
  function frame() {
    raf = 0;
    const moving = controls.update();
    const t = performance.now() / 1000;
    flows.forEach(f => f.dots.forEach((d, k) => { const u = RM ? k / f.dots.length : (k / f.dots.length + t * 14 / f.len) % 1; d.position.copy(f.curve.getPointAt(u)); }));
    tractGroup.children.forEach(o => { if (o.userData.face) o.lookAt(camera.position); });
    renderer.render(scene, camera); drawAxes();
    if (labels.length || secLabels.length) {
      const w = stage.clientWidth, h = stage.clientHeight, v = new THREE.Vector3();
      const placed = [];   // nudge a label down (then up) until it clears the ones already placed
      labels.concat(secLabels).forEach(l => {
        v.copy(l.v).project(camera); const off = v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05;
        l.el.style.display = off ? 'none' : ''; if (off) return;
        const x = (v.x + 1) / 2 * w + 8, y0 = (1 - v.y) / 2 * h - 8, lw = (l.w ||= l.el.offsetWidth || l.el.textContent.length * 7);
        let y = y0;
        for (const dy of [0, 16, -16, 32, -32, 48]) { y = y0 + dy; if (!placed.some(b => x < b[2] && b[0] < x + lw && y < b[3] && b[1] < y + 16)) break; }
        placed.push([x, y, x + lw, y + 16]); l.el.style.transform = `translate(${x}px,${y}px)`;
      });
    }
    if (moving || (flows.length && !RM)) need();
  }
  controls.addEventListener('change', need);
  const size = () => {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    dist = w < 520 ? 240 : 190; need();
  };
  new ResizeObserver(size).observe(stage);
  size(); view('front'); info(null); apply();

  const api = {
    focus(tractId) {   // trace one pathway of the atlas, or light up the structures that belong to it
      if (tractId && ROUTES[tractId]) { showTract(tractId); return; }
      if (state.tract) showTract(null);
      state.sel = null; state.focus = tractId || null;
      const first = tractId ? items.find(m => !m.userData.ctx && m.userData.s.link === tractId) : null;
      if (!first) info(null);
      if (first) { state.groups[first.userData.g] = true; $(`.d3chip[data-g="${first.userData.g}"]`).setAttribute('aria-pressed', 'true'); info(first); }
      apply();
    },
    dispose() { alive = false; clearTracts(); renderer.dispose(); },
  };
  if (focus) api.focus(focus);
  return api;
}

const SHORT = {};
const GLASS = { RT: 0.28 };   // the reticular nucleus is a thin shell around the lateral thalamus: keep it see-through

// one line on each structure (shown when it is picked)
const NOTES = {
  AN: 'Anterior nuclear group (anteroventral, anteromedial), fed by the mammillothalamic tract; projects to the cingulate gyrus. Papez circuit and memory.',
  MD: 'Mediodorsal nucleus, medial to the internal medullary lamina. Relay to the prefrontal cortex: executive function, motivation.',
  ML: 'Midline nuclei (paraventricular, medioventral/reuniens) along the third ventricle: arousal, links to the hippocampus and limbic cortex.',
  LD: 'Lateral dorsal nucleus, on the dorsal surface: limbic relay from the hippocampus to the posterior cingulate.',
  LP: 'Lateral posterior nucleus, in front of and above the pulvinar: relay to the superior parietal lobule.',
  PU: 'Pulvinar (anterior, medial, lateral and inferior parts): the posterior bulge of the thalamus. Visual attention and salience; links parietal, temporal and occipital association cortex.',
  VA: 'Ventral anterior nucleus (with its magnocellular part): basal ganglia output (GPi, SNr) to premotor cortex and SMA.',
  VL: 'Ventral lateral nucleus: cerebellar (dentate) and pallidal input to the motor cortex. Its posterior part, Vim, is the DBS target for tremor.',
  VPL: 'Ventral posterolateral nucleus: medial lemniscus and spinothalamic tract from the opposite body, to the somatosensory cortex.',
  VPM: 'Ventral posteromedial nucleus: trigeminothalamic input from the opposite face; its parvocellular part relays taste to the insula.',
  CM: 'Centromedian nucleus, the largest intralaminar nucleus: links the basal ganglia and arousal systems; projects to the striatum.',
  IL: 'Intralaminar nuclei (central lateral, parafascicular) inside the internal medullary lamina: arousal and attention; diffuse projections to cortex and striatum.',
  PO: 'Posterior nuclear complex (posterior, limitans, suprageniculate), between the pulvinar and the geniculates: pain and multisensory relay.',
  RT: 'Reticular nucleus: a thin GABAergic shell on the lateral surface. It gates thalamocortical traffic and paces sleep spindles. Shown see-through.',
  LGN: 'Lateral geniculate nucleus: optic tract to the optic radiation and V1. Lesions give a contralateral homonymous hemianopia.',
  MGN: 'Medial geniculate nucleus: inferior colliculus (brachium) to Heschl gyrus via the auditory radiation.',
  MB: 'Mammillary body: end of the fornix, start of the mammillothalamic tract. Shrinks in Wernicke–Korsakoff.',
  MPO: 'Medial preoptic nucleus, part of the preoptic sleep and thermoregulation region (with the VLPO).',
  PVN: 'Paraventricular nucleus: oxytocin and ADH to the posterior pituitary, CRH and TRH to the portal system, and central autonomic drive.',
  DPe: 'Dorsal periventricular nucleus, beside the third ventricle.',
  LH: 'Lateral hypothalamic area: orexin (hypocretin) neurons for wakefulness, feeding and reward; the medial forebrain bundle runs through it.',
  VMH: 'Ventromedial nucleus: satiety, defensive behaviour; receives the stria terminalis from the amygdala.',
  Arc: 'Arcuate (infundibular) nucleus: dopamine to inhibit prolactin, GnRH, GHRH; leptin-sensing feeding circuits.',
  Pe: 'Periventricular nucleus: somatostatin (inhibits GH) and TRH.',
  DMH: 'Dorsomedial nucleus: relays the circadian clock to feeding, temperature and wakefulness.',
  SON: 'Supraoptic nucleus, over the optic tract: ADH (vasopressin) to the posterior pituitary.',
  SCN: 'Suprachiasmatic nucleus, just above the optic chiasm: the master circadian clock, set by the retinohypothalamic tract.',
  TMN: 'Tuberomammillary nucleus: the only histamine neurons in the brain; wake-promoting.',
  PH: 'Posterior hypothalamic nucleus: arousal and sympathetic output; lesions here cause hypersomnolence.',
  AHA: 'Anterior hypothalamic area: heat loss and thermoregulation.',
  AC: 'Anterior commissure: links the temporal lobes and olfactory areas; the fornix columns pass just behind it.',
  FX: 'Fornix: hippocampal output arching over the thalamus to the mammillary bodies (postcommissural) and septum (precommissural).',
  MT: 'Mammillothalamic tract (Vicq d’Azyr): mammillary body to the anterior thalamus.',
  ITP: 'Inferior thalamic peduncle: links the mediodorsal thalamus with the orbitofrontal cortex, amygdala and hypothalamus.',
  STN: 'Subthalamic nucleus: indirect pathway; lesion gives opposite hemiballism; DBS target in Parkinson disease.',
  SN: 'Substantia nigra: dopamine to the striatum (compacta) and basal ganglia output (reticulata).',
  RN: 'Red nucleus: on the dentatorubrothalamic route; lesions give rubral (Holmes) tremor.',
  BNST: 'Bed nucleus of the stria terminalis: sustained anxiety and stress responses.',
  NBM: 'Nucleus basalis of Meynert: cholinergic supply to the cortex; lost early in Alzheimer disease.',
  ZI: 'Zona incerta, between the thalamus and subthalamic nucleus; a DBS target for tremor.',
  dB: 'Diagonal band of Broca: cholinergic projection to the hippocampus.',
};
