/* Self-contained teaching atlases shown in a frame under the usual Back header:
     #/neurology/eyes        Ocular Motor Atlas — eye movement, pupil and visual pathway lesions,
                             eye simulator, visual fields, nystagmus, quiz
     #/neurology/localizer   Neuro Localizer — draw a lesion on brain, brainstem and spinal cord slices: structures,
                             deficits, syndromes and the arterial branch; reference tables (loads data scripts beside it)
     #/neurology/seizures    Seizure Semiology — draw a lesion to see the seizures its cortex produces, or tick the
                             semiology to rank onset zones and the side (same slices and MRI as the localizer)
     #/neurology/eeg         EEG Study Guide — zero-to-hero levels (montages, normal, sleep, artifacts, benign variants,
                             slowing, discharges, seizures, ICU), simulated tracings that can be re-montaged, quizzes,
                             adult case trials and a cheat sheet (loads eeg-sim.js and eeg-data.js beside it)
     #/neurology/neurosurgery  Neurosurgery Essentials — five levels for the neurology resident (foundations,
                             emergencies, vascular, tumours/CSF/spine/functional, perioperative), cases with step-by-step
                             reveal, quizzes and a cheat sheet (loads nsx-data.js, nsx-figs.js and nsx-l*.js beside it)
     #/neurology/neuro-onc  Neuro-Oncology Study Guide — five levels (foundations, imaging and molecular diagnosis,
                             tumours by type, management, complications), tumour profiles, comparison pages, cases,
                             printable pearls (loads nonc-data.js, nonc-figs.js, nonc-l*.js, nonc-q*.js, nonc-tumors.js)
     #/neurology/eeg/L3      (also cases, lib, cheat) opens the EEG guide at that level: used by the Neurophysiology Path
     #/neurology/neurophys   Neurophysiology Path — ten levels from membranes to quiz-bee level (EEG, NCS, EMG, evoked
                             potentials, sleep): lessons, Numbers to Know, flashcards with spaced repetition, a practice
                             quiz and a Mastery Quiz that unlocks the next level (loads neurophys-svg.js and neurophys-L*.js)
     #/neurology/mechvent    Mechanical Ventilation Path — tiers 0 to 10 (physiology, settings, modes, pressures, waveforms,
                             ABG adjustments, troubleshooting and asynchrony, disease strategies, liberation, advanced
                             monitoring), a live ventilator simulator and bedside calculators (loads mv-svg.js and mv-L*.js)
     #/neurology/nihss       NIHSS Tutorial — item by item with the edge cases (coma, gaze and doll's eyes, field cuts,
                             aphasia severity, mute, non-following, plegic sensory), visual field diagrams, practice cases
     #/neurology/tracts      Tract Atlas — 101 pathways in 17 groups (motor, cranial nerve nuclei, sensory, cerebellar, eye,
                             visual streams, frontal circuits, language, reading and writing, praxis and parietal, thalamus, hypothalamus, …)
     #/neurology/cerebellum  Cerebellar Pathways — traced circuits, lesions and which side is
                             affected, anatomy, bedside exam, quiz
     #/neurology/hyponatremia  Hyponatremia (Medical diseases, 0.11.76) — a bedside "Manage a patient" tool (tonicity,
                             urgency, correction ceiling, cause, SIADH/CSW/DI check, written plan), the algorithm, treatment
                             by cause, safety and monitoring, calculators, a sodium tracker, cases and the evidence
                             (medicine/hyponatremia.html loads hypona-content.js and hypona-app.js beside it)
   Each atlas is one HTML file next to this one, saved for offline use by the service worker.
   The frame grows to the height of its content (0.11.17), so the page scrolls as one instead of
   a small box scrolling inside it. */
import { html, setHTML } from '../../core/html.js';
import { subHead } from '../../core/components.js';

/** Keep a same-site frame exactly as tall as the page inside it. */
function fitToContent(frame) {
  let watchers = [];
  let queued = false;
  const fit = () => {
    queued = false;
    if (!frame.isConnected) { watchers.forEach((w) => w.disconnect()); watchers = []; return; }
    const body = frame.contentDocument?.body;
    if (!body) return;
    const h = Math.ceil(body.scrollHeight) + (frame.offsetHeight - frame.clientHeight); // plus the frame's border
    if (h > 0 && frame.style.height !== `${h}px`) frame.style.height = `${h}px`;
  };
  const later = () => { if (!queued) { queued = true; setTimeout(fit, 30); } };
  frame.addEventListener('load', () => {
    watchers.forEach((w) => w.disconnect());
    watchers = [];
    const win = frame.contentWindow, doc = frame.contentDocument;
    if (!win || !doc?.body) return; // not readable (should not happen: same site)
    frame.classList.add('is-fitted');
    // Size changes (images, fonts, layout) — the frame's own ResizeObserver, since one from this
    // window doesn't report on the frame's elements…
    const ro = new win.ResizeObserver(later);
    ro.observe(doc.body);
    // …and content changes (tab switches, new slices, reports), which also cover browsers that skip resize callbacks
    const mo = new win.MutationObserver(later);
    mo.observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    watchers = [ro, mo];
    win.addEventListener('resize', later);
    fit();
  });
  window.addEventListener('resize', later);
}

function framePage({ src, title, label, eyebrow = 'Clinical tools' }) {
  return {
    show(el, at) {
      // Keep the frame (and your place in it) when this page is shown again; `at` (from the address) moves it to a spot
      const open = el.querySelector(`.atlas-frame[data-src="${src}"]`);
      if (open) {
        if (at) { try { open.contentWindow.location.hash = at; } catch (e) { /* not loaded yet */ } }
        return;
      }
      setHTML(el, html`
        ${subHead({ title, back: 'Neurology', fallback: '', accent: 'neuro', eyebrow })}
        <div class="atlas-wrap">
          <iframe class="atlas-frame" data-src="${src}" src="${at ? `${src}#${at}` : src}" aria-label="${label}" loading="eager"></iframe>
        </div>`);
      const frame = el.querySelector('.atlas-frame');
      if (frame) fitToContent(frame);
    },
  };
}

export const ATLAS_SRC = 'js/modules/clinical/ocular-motor-atlas.html';
export const CEREBELLUM_SRC = 'js/modules/clinical/cerebellar-pathways.html';
export const LOCALIZER_SRC = 'js/modules/clinical/neuro-localizer.html';
export const SEIZURE_SRC = 'js/modules/clinical/seizure-semiology.html';
export const TRACTS_SRC = 'js/modules/clinical/tract-atlas.html';
export const EEG_SRC = 'js/modules/clinical/eeg-guide.html';
export const NEUROPHYS_SRC = 'js/modules/clinical/neurophys.html';
export const NSX_SRC = 'js/modules/clinical/nsx-guide.html';
export const NONC_SRC = 'js/modules/clinical/nonc-guide.html';
export const MECHVENT_SRC = 'js/modules/clinical/mechvent.html';
export const NIHSS_SRC = 'js/modules/clinical/nihss-guide.html';
export const HYPONA_SRC = 'js/modules/clinical/medicine/hyponatremia.html';

export const atlasPage = framePage({
  src: ATLAS_SRC, title: 'Ocular Motor Atlas',
  label: 'Ocular Motor Atlas: lesion sites, eye findings, visual fields and quiz',
});

export const localizerPage = framePage({
  src: LOCALIZER_SRC, title: 'Neuro Localizer',
  label: 'Neuro Localizer: draw a lesion on brain and brainstem slices; tracts, cortex, thalamus, autonomic, arteries',
});

export const seizurePage = framePage({
  src: SEIZURE_SRC, title: 'Seizure Semiology',
  label: 'Seizure Semiology: lesion to seizure, seizure signs to onset zone and side, on MRI slices',
});

export const eegPage = framePage({
  src: EEG_SRC, title: 'EEG Study Guide',
  label: 'EEG Study Guide: zero-to-hero levels with tracings, quizzes and adult cases',
});

export const nsxPage = framePage({
  src: NSX_SRC, title: 'Neurosurgery Essentials',
  label: 'Neurosurgery Essentials for the neurology resident: five levels with cases, quizzes and a cheat sheet',
});

export const noncPage = framePage({
  src: NONC_SRC, title: 'Neuro-Oncology Study Guide',
  label: 'Neuro-Oncology Study Guide: five levels with tumour profiles, imaging comparisons, cases and quizzes',
});

export const neurophysPage = framePage({
  src: NEUROPHYS_SRC, title: 'Neurophysiology Path',
  label: 'Neurophysiology Path: ten levels from membranes to quiz-bee level, with flashcards and mastery quizzes',
});

export const mechventPage = framePage({
  src: MECHVENT_SRC, title: 'Mechanical Ventilation',
  label: 'Mechanical Ventilation Path: tiers 0 to 10 with waveforms, a ventilator simulator, calculators and mastery quizzes',
});

export const nihssPage = framePage({
  src: NIHSS_SRC, title: 'NIHSS Tutorial',
  label: 'NIHSS Tutorial: how to score each item, the edge cases, visual fields, aphasia and practice cases',
});

export const tractsPage = framePage({
  src: TRACTS_SRC, title: 'Tract Atlas',
  label: 'Tract Atlas: every major pathway traced, with its crossing and the effect of a lesion',
});

export const hyponatremiaPage = framePage({
  src: HYPONA_SRC, title: 'Hyponatremia', eyebrow: 'Medical diseases',
  label: 'Hyponatremia: manage a patient step by step, the diagnostic algorithm, SIADH, cerebral salt wasting and diabetes insipidus, treatment, safety limits, calculators and a sodium tracker',
});

export const cerebellumPage = framePage({
  src: CEREBELLUM_SRC, title: 'Cerebellar Pathways',
  label: 'Cerebellar Pathways: circuits, lesions, anatomy, bedside exam and quiz',
});
