/* 3D routes of the thalamic and hypothalamic pathways (0.11.68; thalamic stops moved to the Julich-Brain nuclei in 0.11.69).
   Points are MNI coordinates in mm (x = right, y = anterior, z = superior), placed from standard atlas positions;
   "@key" means the centre of a structure in meshes.json. Pathways are traced on the LEFT side, as in the 2D atlas;
   cerebellar and trigeminal inputs start on the right and cross. Routes are schematic: they follow the real course
   (internal capsule limbs, brainstem levels, optic radiation) but not every fiber. */

// landmarks: [x, y, z, label] (no label = waypoint only)
export const LM = {
  // cortex (left)
  cingA: [-6, 26, 28, 'Anterior cingulate'], cingP: [-6, -46, 30, 'Posterior cingulate'], pfc: [-38, 38, 24, 'Prefrontal cortex'], ofc: [-22, 36, -16, 'Orbitofrontal cortex'],
  pm: [-28, 2, 58, 'Premotor cortex, SMA'], m1: [-36, -22, 60, 'Motor cortex'], s1: [-44, -30, 54, 'Somatosensory cortex'], s1f: [-56, -14, 30, 'Face sensory cortex'],
  ins: [-38, 4, 2, 'Insula (taste)'], aud: [-46, -22, 8, 'Heschl gyrus'], v1: [-10, -88, 4, 'Visual cortex (V1)'], par: [-34, -62, 46, 'Parietal association'],
  temp: [-56, -44, -2, 'Temporal association'], ctx: [-30, 20, 50, 'Cortex (diffuse)'],
  // deep forebrain
  hipp: [-26, -24, -12, 'Hippocampus'], hippT: [-24, -36, 0], amyg: [-22, -4, -18, 'Amygdala'], put: [-25, 2, 2, 'Putamen'], gpi: [-18, -4, -4, 'GPi'],
  septal: [-3, 10, 0, 'Septal area'], alic: [-16, 12, 10], alic2: [-18, 20, 16], plic: [-22, -14, 12], plic2: [-24, -20, 30], subl: [-36, -22, 0], hfield: [-12, -10, -4],
  trn: [-21, -10, 8, 'Reticular nucleus'], ld: [-12, -14, 16, 'Lateral dorsal nucleus'], mgn: [-15, -25, -5, 'MGN'], lgn: [-23, -24, -6, 'LGN'],
  fxCrus: [-18, -38, 14, 'Fornix (crus)'], fxBody: [-3, -18, 22, 'Fornix (body)'], fxCol: [-3, 0, 8], stA: [-28, -30, 10, 'Stria terminalis'], stB: [-20, -20, 22], stC: [-11, 2, 16],
  // visual and pituitary
  eye: [-32, 52, -32, 'Eye (retina)'], optc: [-14, 28, -24, 'Optic nerve'], chiasm: [0, 4, -20, 'Optic chiasm'], ot: [-14, -6, -12, 'Optic tract'],
  meyer: [-36, -16, -10, 'Meyer loop'], orad: [-32, -58, 4, 'Optic radiation'], me: [0, -2, -21, 'Median eminence'], stalk: [0, 1, -26, 'Pituitary stalk'],
  apit: [0, 5, -32, 'Anterior pituitary'], ppit: [0, -2, -31, 'Posterior pituitary'], pineal: [0, -31, 2, 'Pineal gland'], scg: [-28, 8, -62, 'Superior cervical ganglion'],
  // brainstem and cerebellum
  sc: [-5, -32, -4, 'Superior colliculus'], ic: [-6, -38, -9, 'Inferior colliculus'], pag: [-2, -32, -8, 'PAG'], vta: [-4, -16, -14, 'VTA'], teg: [-3, -26, -16, 'Midbrain tegmentum'],
  rf: [-4, -30, -22, 'Reticular formation'], lc: [-5, -38, -26, 'Locus coeruleus'], raphe: [0, -34, -28, 'Raphe'], ltg: [-9, -38, -38, 'Lateral tegmentum'],
  mlMid: [-9, -26, -12], mlPons: [-6, -32, -30], mlMed: [-4, -40, -48, 'Medial lemniscus (medulla)'], sttMed: [-10, -42, -46, 'Spinothalamic tract'],
  trigR: [10, -36, -32, 'Right trigeminal nucleus'], trigX: [0, -34, -30, 'Crosses'], nts: [-5, -44, -48, 'Solitary nucleus'], dmnx: [-4, -46, -50, 'Vagal nuclei (DMNX)'],
  dentR: [15, -58, -34, 'Right dentate nucleus'], scpR: [8, -42, -24, 'Superior cerebellar peduncle'], scpx: [0, -28, -16, 'SCP decussation'], cord: [0, -48, -70, 'Spinal cord (to IML)'],
};

// id: {main: [[points]], dash: [[points]], x: [crossings]}
export const ROUTES = {
  'th-an': { main: [['@hy-MB-L', '@hy-MT-L', '@th-AN-L'], ['@th-AN-L', 'alic', 'cingA']], dash: [['hippT', 'fxCrus', 'fxBody', '@th-AN-L']] },
  'th-md': { main: [['amyg', '@hy-ITP-L', '@th-MD-L'], ['@th-MD-L', 'alic', 'alic2', 'pfc']], dash: [['@th-MD-L', 'alic', 'ofc']] },
  'th-ld': { main: [['hippT', 'fxCrus', '@th-LD-L'], ['@th-LD-L', [-8, -30, 26], 'cingP']] },
  'th-va': { main: [['gpi', 'hfield', '@th-VA-L'], ['@th-VA-L', 'alic', 'pm']], dash: [['@th-VA-L', 'alic', 'alic2', 'pfc']] },
  'th-vl': { main: [['dentR', 'scpR', 'scpx', '@hy-RN-L', '@th-VL-L'], ['@th-VL-L', 'plic', 'plic2', 'm1']], dash: [['gpi', 'hfield', '@th-VL-L']], x: ['scpx'] },
  'th-vpl': { main: [['mlMed', 'mlPons', 'mlMid', '@th-VPL-L'], ['@th-VPL-L', 'plic', 'plic2', 's1']], dash: [['sttMed', [-11, -34, -28], 'mlMid']] },
  'th-vpm': { main: [['trigR', 'trigX', 'mlPons', 'mlMid', '@th-VPM-L'], ['@th-VPM-L', 'plic', 's1f']], dash: [['nts', 'mlPons'], ['@th-VPM-L', 'ins']], x: ['trigX'] },
  'th-mgn': { main: [['ic', '@th-MGN-L'], ['@th-MGN-L', 'subl', 'aud']] },
  'th-lgn': { main: [['eye', 'optc', 'chiasm', 'ot', '@th-LGN-L'], ['@th-LGN-L', 'meyer', 'orad', 'v1']], x: ['chiasm'] },
  'th-pul': { main: [['sc', '@th-PU-L'], ['@th-PU-L', [-30, -48, 30], 'par']], dash: [['@th-PU-L', 'temp'], ['v1', '@th-PU-L']] },
  'th-il': { main: [['rf', 'teg', '@th-CM-L', '@th-IL-L'], ['@th-CM-L', 'put']], dash: [['@th-IL-L', [-20, 0, 34], 'ctx']] },
  'th-trn': { main: [['pm', [-22, -2, 30], '@th-RT-L'], ['@th-RT-L', '@th-VL-L']], dash: [['@th-RT-L', '@th-MD-L']] },
  'hy-fornix': { main: [['hipp', 'hippT', 'fxCrus', 'fxBody', 'fxCol', '@hy-FX-L', '@hy-MB-L']], dash: [['fxCol', 'septal']] },
  'hy-mtt': { main: [['@hy-MB-L', '@hy-MT-L', '@th-AN-L']], dash: [['@hy-MB-L', 'teg']] },
  'hy-amyg': { main: [['amyg', 'stA', 'stB', 'stC', '@hy-BNST-L', '@hy-VMH-L']], dash: [['amyg', [-14, -2, -14], '@hy-LH-L']] },
  'hy-mfb': { main: [['ofc', 'septal', '@hy-MPO-L', '@hy-LH-L', 'vta']], dash: [['vta', [-6, -8, -10], '@hy-LH-L']] },
  'hy-dlf': { main: [['@hy-PVN-L', '@hy-DMH-L', '@hy-PH-L', 'pag', [-2, -38, -30], 'dmnx']] },
  'hy-spinal': { main: [['@hy-PVN-L', '@hy-PH-L', 'teg', 'ltg', 'cord']] },
  'hy-posthyp': { main: [['@hy-SON-L', 'stalk', 'ppit'], ['@hy-PVN-L', 'me', 'stalk']] },
  'hy-tubero': { main: [['@hy-Arc-L', 'me', 'stalk', 'apit']], dash: [['@hy-PVN-L', 'me']] },
  'hy-rht': { main: [['eye', 'optc', 'chiasm', '@hy-SCN-L', '@hy-PVN-L']], dash: [['@hy-PVN-L', 'ltg', 'cord', 'scg', [-20, -10, -30], 'pineal']] },
  'hy-orexin': { main: [['@hy-LH-L', [-20, 8, 26], 'ctx'], ['@hy-LH-L', '@hy-TMN-L'], ['@hy-LH-L', 'pag', 'lc']], dash: [['@hy-LH-L', 'pag', 'raphe']] },
  'hy-vlpo': { main: [['@hy-MPO-L', '@hy-TMN-L'], ['@hy-TMN-L', 'teg', 'lc']], dash: [['@hy-MPO-L', '@hy-LH-L'], ['lc', 'raphe']] },
};
