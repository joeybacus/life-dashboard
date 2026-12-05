"""Turn the thalamic, hypothalamic and MNI template volumes into small smoothed surface meshes.
Output: meshes.bin (int16 vertices at 0.01 mm, uint16 triangle indices) + meshes.json manifest, all in MNI mm (RAS).
Usage: python build-diencephalon-meshes.py fetch <work dir>        # once: Julich-Brain thalamic maps via siibra
       python build-diencephalon-meshes.py <work dir> js/modules/clinical/diencephalon-3d
<work dir> holds dl/julich_thal_prob.npz (written by "fetch"), dl/hy_MNI152b_atlas_labels_0.5mm.nii.gz
(zenodo 3942115) and mni/mni_icbm152_nlin_sym_09a/ (MNI ICBM152 2009a). Needs nibabel, scikit-image, trimesh, scipy,
fast-simplification (and siibra for "fetch")."""
import json, struct, sys
import numpy as np, nibabel as nib, trimesh
from scipy import ndimage
from skimage import measure

def fetch(work):
    import siibra
    m = siibra.parcellations["julich 3.1"].get_map(space="mni152", maptype="statistical")
    names = sorted(x for x in m.regions if ("Thalamus" in x or "Metathalamus" in x) and not x.startswith("ZI "))
    arr = []; aff = None
    for n in names:
        img = m.fetch(region=n); arr.append(np.asarray(img.dataobj).astype(np.float32)); aff = img.affine
    np.savez_compressed(f"{work}/dl/julich_thal_prob.npz", p=np.stack(arr), keys=np.array(names), aff=aff)

if sys.argv[1] == "fetch": fetch(sys.argv[2]); sys.exit()
S = sys.argv[1]; OUT = sys.argv[2]

def surface(mask, aff, up=2, sigma=1.0, faces=3000, smooth_iter=10):
    idx = np.argwhere(mask)
    if len(idx) == 0: return None
    lo = np.maximum(idx.min(0) - 3, 0); hi = np.minimum(idx.max(0) + 4, mask.shape)
    sub = mask[lo[0]:hi[0], lo[1]:hi[1], lo[2]:hi[2]].astype(np.float32)
    sub = np.pad(sub, 2)
    if up != 1: sub = ndimage.zoom(sub, up, order=1)
    sub = ndimage.gaussian_filter(sub, sigma)
    lvl = min(0.5, sub.max() * 0.5)
    v, f, _, _ = measure.marching_cubes(sub, lvl)
    v = v / up + lo - 2                                   # back to voxel coords of the full volume
    v = nib.affines.apply_affine(aff, v)
    m = trimesh.Trimesh(v, f, process=True)
    trimesh.smoothing.filter_taubin(m, iterations=smooth_iter)
    if len(m.faces) > faces:
        try: m = m.simplify_quadric_decimation(face_count=faces)
        except TypeError: m = m.simplify_quadric_decimation(faces)
    m.fix_normals()
    return m

items = []
def add(key, name, group, side, mesh, link=None, abbr=None):
    if mesh is None: print("empty", key); return
    items.append(dict(key=key, name=name, group=group, side=side, link=link, abbr=abbr, m=mesh))
    print(f"{key:14s} {len(mesh.vertices):6d} v {len(mesh.faces):6d} f")

# Julich-Brain thalamic subnuclei grouped into textbook nuclei (winner-take-all on max-normalised probabilities)
GROUPS = [  # key, name, member abbrs, link
  ("AN", "Anterior nuclei (AV, AM)", ["AV", "AM"], "th-an"),
  ("MD", "Mediodorsal nucleus", ["MD"], "th-md"),
  ("ML", "Midline nuclei (paraventricular, medioventral)", ["Pv", "MV"], None),
  ("LD", "Lateral dorsal nucleus", ["LD"], "th-ld"),
  ("LP", "Lateral posterior nucleus", ["LP"], "th-pul"),
  ("PU", "Pulvinar", ["PUa", "PUm", "PUl", "PUi"], "th-pul"),
  ("VA", "Ventral anterior nucleus", ["VA", "VAmc"], "th-va"),
  ("VL", "Ventral lateral nucleus (VLa, VLp, VIM)", ["VLA", "VLP", "VIM"], "th-vl"),
  ("VPL", "Ventral posterolateral nucleus", ["VPL", "VPi"], "th-vpl"),
  ("VPM", "Ventral posteromedial nucleus", ["VPM", "VPMpc"], "th-vpm"),
  ("CM", "Centromedian nucleus", ["CM"], "th-il"),
  ("IL", "Intralaminar nuclei (CL, Pf)", ["CL", "Pf", "sPf"], "th-il"),
  ("PO", "Posterior nuclei (Po, limitans, suprageniculate)", ["Po", "Li", "Sg"], None),
  ("RT", "Reticular nucleus", ["Rt"], "th-trn"),
  ("LGN", "Lateral geniculate nucleus", ["CGL"], "th-lgn"),
  ("MGN", "Medial geniculate nucleus", ["CGM"], "th-mgn"),
]
def partition(npz, side):  # side 'left' / 'right'
    z = np.load(npz); P = z["p"]; keys = [str(k) for k in z["keys"]]
    sel = [i for i, k in enumerate(keys) if k.endswith(" " + side)]
    ab = [keys[i].split(" ")[0] for i in sel]
    p = P[sel]; q = p / p.reshape(len(sel), -1).max(1)[:, None, None, None]
    win = q.argmax(0); ok = (q.max(0) > 0.3) & (p.max(0) > 0.08)
    out = {}
    for g, name, mem, link in GROUPS:
        ids = [ab.index(m) for m in mem]
        mask = ok & np.isin(win, ids)
        lab, n = ndimage.label(mask)
        if n > 1:
            sz = ndimage.sum(mask, lab, range(1, n + 1)); keep = [i + 1 for i, s in enumerate(sz) if s >= 0.15 * sz.max()]
            mask = np.isin(lab, keep)
        out[g] = mask
    return out, z["aff"]

# ---- thalamus (Julich-Brain 3.1 probability maps, CC BY-NC-SA 4.0), grouped into textbook nuclei, 1 mm MNI152 2009c
for side, sd in (("L", "left"), ("R", "right")):
    parts, aff = partition(f"{S}/dl/julich_thal_prob.npz", sd)
    for g, name, mem, link in GROUPS:
        small = parts[g].sum() < 400
        add(f"th-{g}-{side}", name, "thal", side, surface(parts[g], aff, up=3, sigma=1.2 if small else 1.4, faces=1400 if small else 2400), link, g)

# ---- hypothalamic region (Neudorfer et al. 2020, CC BY 4.0), 0.5 mm, MNI152 2009b
hi = nib.load(f"{S}/dl/hy_MNI152b_atlas_labels_0.5mm.nii.gz"); hd = np.asarray(hi.dataobj).astype(np.int16)
HY = [(1, "AC", "Anterior commissure", "tract", None), (3, "dB", "Diagonal band of Broca", "near", None), (5, "FX", "Fornix", "tract", "hy-fornix"),
      (7, "MT", "Mammillothalamic tract", "tract", "hy-mtt"), (9, "MB", "Mammillary body", "hypo", "hy-mtt"), (13, "STN", "Subthalamic nucleus", "near", "indirect"),
      (15, "SN", "Substantia nigra", "near", "nigro"), (17, "RN", "Red nucleus", "near", "cb-dentato"), (19, "MPO", "Medial preoptic nucleus", "hypo", "hy-vlpo"),
      (21, "PVN", "Paraventricular nucleus", "hypo", "hy-posthyp"), (23, "DPe", "Dorsal periventricular nucleus", "hypo", "hy-dlf"),
      (25, "LH", "Lateral hypothalamus", "hypo", "hy-orexin"), (27, "VMH", "Ventromedial nucleus", "hypo", "hy-amyg"), (29, "Arc", "Arcuate nucleus", "hypo", "hy-tubero"),
      (31, "Pe", "Periventricular nucleus", "hypo", "hy-dlf"), (33, "BNST", "Bed nucleus of the stria terminalis", "near", "hy-amyg"),
      (35, "NBM", "Nucleus basalis of Meynert", "near", None), (37, "DMH", "Dorsomedial nucleus", "hypo", "hy-dlf"), (41, "ZI", "Zona incerta", "near", None),
      (43, "ITP", "Inferior thalamic peduncle", "tract", "th-md"), (45, "SON", "Supraoptic nucleus", "hypo", "hy-posthyp"),
      (47, "SCN", "Suprachiasmatic nucleus", "hypo", "hy-rht"), (49, "TMN", "Tuberomammillary nucleus", "hypo", "hy-orexin"),
      (51, "PH", "Posterior hypothalamic nucleus", "hypo", "hy-spinal"), (53, "AHA", "Anterior hypothalamic area", "hypo", None)]
for lab, ab, n, g, l in HY:
    for side, v in (("R", lab), ("L", lab + 1)):
        small = (hd == v).sum() < 400
        add(f"hy-{ab}-{side}", n, g, side, surface(hd == v, hi.affine, up=2 if small else 1, sigma=0.9 if small else 1.1, faces=900 if small else 2200), l, ab)

# ---- context from the MNI ICBM152 2009a symmetric template (permissive licence, notice kept)
M = f"{S}/mni/mni_icbm152_nlin_sym_09a"
mi = nib.load(f"{M}/mni_icbm152_t1_tal_nlin_sym_09a_mask.nii"); mk = np.asarray(mi.dataobj) > 0.5
add("ctx-brain", "Brain", "ctx", "B", surface(mk[::2, ::2, ::2], mi.affine @ np.diag([2, 2, 2, 1]), up=1, sigma=1.2, faces=9000, smooth_iter=20))
csf = np.asarray(nib.load(f"{M}/mni_icbm152_csf_tal_nlin_sym_09a.nii").dataobj)
inner = ndimage.binary_erosion(mk, iterations=6)
lab, n = ndimage.label((csf > 0.7) & inner)          # strict threshold breaks thin links to sulcal fluid
inv = np.linalg.inv(mi.affine); ids = set()
for p in [(-15,0,20),(15,0,20),(-20,-30,15),(20,-30,15),(0,-10,0),(0,-45,-30),(0,-15,5)]:   # seeds inside the ventricles
    i, j, k = np.round(inv @ [*p, 1])[:3].astype(int); w = lab[i-3:i+4, j-3:j+4, k-3:k+4]; ids |= set(np.unique(w[w > 0]).tolist())
ven = np.isin(lab, list(ids))
add("ctx-vent", "Ventricles", "ctx", "B", surface(ven, mi.affine, up=1, sigma=1.0, faces=7000, smooth_iter=15))

# ---- pack
buf = bytearray(); man = []
for it in items:
    m = it["m"]; v = np.round(np.asarray(m.vertices) * 100).astype("<i2"); f = np.asarray(m.faces).astype("<u2")
    assert len(m.vertices) < 65536
    vo = len(buf); buf += v.tobytes()
    while len(buf) % 4: buf += b"\0"
    io = len(buf); buf += f.tobytes()
    while len(buf) % 4: buf += b"\0"
    c = np.asarray(m.vertices).mean(0)
    man.append(dict(key=it["key"], name=it["name"], abbr=it["abbr"], group=it["group"], side=it["side"], link=it["link"],
                    v=[vo, len(v)], i=[io, f.size], c=[round(float(x), 1) for x in c]))
open(f"{OUT}/meshes.bin", "wb").write(bytes(buf))
json.dump(man, open(f"{OUT}/meshes.json", "w"), separators=(",", ":"))
print("total", len(man), "meshes", round(len(buf) / 1e3), "kB")
