/* Service worker: lets the installed app open without internet.
   Strategy: always try the network first (so you get updates right away),
   and fall back to the saved copy when offline or the network is too slow.
   When adding files in a later phase, add them to SHELL and bump CACHE_VERSION. */
const CACHE_VERSION = 'v0.11.85';
const CACHE = `life-dashboard-${CACHE_VERSION}`;
const NETWORK_TIMEOUT_MS = 3500;

const SHELL = [
  './',
  'index.html',
  'manifest.json',
  'css/tokens.css',
  'css/base.css',
  'css/components.css',
  'css/layout.css',
  'css/screens.css',
  'css/workout.css',
  'css/ward.css',
  'css/calendar.css',
  'css/todo.css',
  'css/clinical.css',
  'css/pad.css',
  'js/main.js',
  'js/core/access-config.js',
  'js/core/actions.js',
  'js/core/components.js',
  'js/core/config.js',
  'js/core/dates.js',
  'js/core/db.js',
  'js/core/events.js',
  'js/core/feedback.js',
  'js/core/html.js',
  'js/core/icons.js',
  'js/core/ids.js',
  'js/core/manila.js',
  'js/core/platform.js',
  'js/core/quick-add.js',
  'js/core/records.js',
  'js/core/reorder.js',
  'js/core/router.js',
  'js/core/schema.js',
  'js/core/state.js',
  'js/core/theme.js',
  'js/core/ui.js',
  'js/services/access.js',
  'js/services/backup.js',
  'js/services/calendar.js',
  'js/services/drive-backup.js',
  'js/services/exports.js',
  'js/services/pdf.js',
  'js/services/gcal.js',
  'js/services/images.js',
  'js/services/pwa.js',
  'js/services/quotes.js',
  'js/services/sample-data.js',
  'js/services/storage.js',
  'js/services/sync.js',
  'js/services/wake-lock.js',
  'js/modules/health/model.js',
  'js/modules/health/page.js',
  'js/modules/photos/model.js',
  'js/modules/photos/page.js',
  'js/modules/photos/transfer.js',
  'js/modules/index.js',
  'js/modules/registry.js',
  'js/modules/workout.js',
  'js/modules/workout/analytics.js',
  'js/modules/workout/bar.js',
  'js/modules/workout/charts.js',
  'js/modules/workout/exercises.js',
  'js/modules/workout/hevy.js',
  'js/modules/workout/history.js',
  'js/modules/workout/library.js',
  'js/modules/workout/logger.js',
  'js/modules/workout/model.js',
  'js/modules/workout/muscles.js',
  'js/modules/workout/picker.js',
  'js/modules/workout/rest-timer.js',
  'js/modules/workout/start.js',
  'js/modules/workout/stats.js',
  'js/modules/workout/store.js',
  'js/modules/workout/templates.js',
  'js/modules/workout/transfer.js',
  'js/modules/todo.js',
  'js/modules/todo/alerts.js',
  'js/modules/todo/calendar-link.js',
  'js/modules/todo/capture.js',
  'js/modules/todo/detail.js',
  'js/modules/todo/gestures.js',
  'js/modules/todo/list.js',
  'js/modules/todo/model.js',
  'js/modules/todo/pages.js',
  'js/modules/todo/parse.js',
  'js/modules/todo/quickmenu.js',
  'js/modules/todo/reminder-ui.js',
  'js/modules/todo/reminders.js',
  'js/modules/todo/repeat.js',
  'js/modules/todo/repeat-ui.js',
  'js/modules/todo/rows.js',
  'js/modules/todo/store.js',
  'js/modules/todo/subtask-sheet.js',
  'js/modules/todo/task-actions.js',
  'js/modules/neurology.js',
  'js/modules/calendar/items.js',
  'js/modules/calendar/page.js',
  'js/modules/calendar/editor.js',
  'js/modules/search.js',
  'js/modules/chime/clock.js',
  'js/modules/focus/page.js',
  'js/modules/habits/convert.js',
  'js/modules/habits/model.js',
  'js/modules/habits/store.js',
  'js/modules/habits/ui.js',
  'js/modules/focus/timer.js',
  'js/modules/referrals/labels.js',
  'js/modules/referrals/page.js',
  'js/modules/referrals/patients.js',
  'js/modules/referrals/store.js',
  'js/modules/units/page.js',
  'js/modules/duty/page.js',
  'js/modules/cxr/folder.js',
  'js/modules/cxr/viewer.js',
  'js/modules/units/store.js',
  'js/modules/study/page.js',
  'js/modules/links/page.js',
  'js/modules/clinical/scores.js',
  'js/modules/clinical/scores-page.js',
  'js/modules/clinical/lab-normals.js',
  'js/modules/clinical/guides.js',
  'js/modules/clinical/guides-transfer.js',
  'js/modules/clinical/guides-page.js',
  'js/modules/clinical/cases.js',
  'js/modules/clinical/cases-page.js',
  'js/modules/pad/model.js',
  'js/modules/pad/transfer.js',
  'js/modules/pad/page.js',
  'js/modules/clinical/atlas-page.js',
  'js/modules/clinical/ocular-motor-atlas.html',
  'js/modules/clinical/cerebellar-pathways.html',
  'js/modules/clinical/neuro-localizer.html',
  'js/modules/clinical/seizure-semiology.html',
  'js/modules/clinical/seizure-data.js',
  'js/modules/clinical/eeg-guide.html',
  'js/modules/clinical/eeg-sim.js',
  'js/modules/clinical/eeg-data.js',
  'js/modules/clinical/eeg-library.js',
  'js/modules/clinical/neurophys.html',
  'js/modules/clinical/neurophys-svg.js',
  'js/modules/clinical/neurophys-L1.js',
  'js/modules/clinical/neurophys-L2.js',
  'js/modules/clinical/neurophys-L3.js',
  'js/modules/clinical/neurophys-L4.js',
  'js/modules/clinical/neurophys-L5.js',
  'js/modules/clinical/neurophys-L6.js',
  'js/modules/clinical/neurophys-L7.js',
  'js/modules/clinical/neurophys-L8.js',
  'js/modules/clinical/neurophys-L9.js',
  'js/modules/clinical/neurophys-L10.js',
  'js/modules/clinical/nihss-guide.html',
  'js/modules/clinical/mechvent.html',
  'js/modules/clinical/mv-svg.js',
  'js/modules/clinical/mv-L0.js',
  'js/modules/clinical/mv-L1.js',
  'js/modules/clinical/mv-L2.js',
  'js/modules/clinical/mv-L3.js',
  'js/modules/clinical/mv-L4.js',
  'js/modules/clinical/mv-L5.js',
  'js/modules/clinical/mv-L6.js',
  'js/modules/clinical/mv-L7.js',
  'js/modules/clinical/mv-L8.js',
  'js/modules/clinical/mv-L9.js',
  'js/modules/clinical/mv-L10.js',
  'js/modules/clinical/nsx-guide.html',
  'js/modules/clinical/nsx-data.js',
  'js/modules/clinical/nsx-figs.js',
  'js/modules/clinical/nsx-l1.js',
  'js/modules/clinical/nsx-l2.js',
  'js/modules/clinical/nsx-l3.js',
  'js/modules/clinical/nsx-l4.js',
  'js/modules/clinical/nsx-l5.js',
  'js/modules/clinical/medicine/hyponatremia.html',
  'js/modules/clinical/medicine/hypona-content.js',
  'js/modules/clinical/medicine/hypona-app.js',
  'js/modules/clinical/nonc-guide.html',
  'js/modules/clinical/nonc-data.js',
  'js/modules/clinical/nonc-figs.js',
  'js/modules/clinical/nonc-l1.js',
  'js/modules/clinical/nonc-q1.js',
  'js/modules/clinical/nonc-tumors.js',
  'js/modules/clinical/nonc-profiles.js',
  'js/modules/clinical/nonc-compare.js',
  'js/modules/clinical/nonc-l2.js',
  'js/modules/clinical/nonc-q2.js',
  'js/modules/clinical/nonc-l3.js',
  'js/modules/clinical/nonc-q3.js',
  'js/modules/clinical/nonc-l4.js',
  'js/modules/clinical/nonc-q4.js',
  'js/modules/clinical/nonc-l5.js',
  'js/modules/clinical/nonc-q5.js',
  'js/modules/clinical/tract-atlas.html',
  'js/modules/clinical/diencephalon-3d/viewer.js',
  'js/modules/clinical/diencephalon-3d/routes.js',
  'js/modules/clinical/diencephalon-3d/meshes.json',
  'js/modules/clinical/diencephalon-3d/meshes.bin',
  'js/vendor/three/three.module.min.js',
  'js/vendor/three/OrbitControls.js',
  'js/modules/clinical/localizer-slices.js',
  'js/modules/clinical/localizer-cerebrum.js',
  'js/modules/clinical/localizer-brainstem.js',
  'js/modules/clinical/localizer-bswarp.js',
  'js/modules/clinical/localizer-spine.js',
  'js/modules/clinical/localizer-ref.js',
  'js/modules/clinical/localizer-paths.js',
  'js/modules/clinical/mri/ax-bg.jpg',
  'js/modules/clinical/mri/ax-cr.jpg',
  'js/modules/clinical/mri/ax-ml.jpg',
  'js/modules/clinical/mri/ax-pf.jpg',
  'js/modules/clinical/mri/ax-vx.jpg',
  'js/modules/clinical/mri/cor-a.jpg',
  'js/modules/clinical/mri/cor-p.jpg',
  'js/modules/clinical/mri/cor.jpg',
  'js/modules/clinical/mri/m-l.jpg',
  'js/modules/clinical/mri/m-m.jpg',
  'js/modules/clinical/mri/m-u.jpg',
  'js/modules/clinical/mri/mb-l.jpg',
  'js/modules/clinical/mri/mb-u.jpg',
  'js/modules/clinical/mri/p-l.jpg',
  'js/modules/clinical/mri/p-m.jpg',
  'js/modules/clinical/mri/p-u.jpg',
  'js/modules/clinical/mri/para-L.jpg',
  'js/modules/clinical/mri/para-R.jpg',
  'js/modules/clinical/mri/pmj.jpg',
  'js/modules/clinical/mri/sag.jpg',
  'js/modules/ward/arrange.js',
  'js/modules/ward/board.js',
  'js/modules/ward/labtable.js',
  'js/modules/ward/columns.js',
  'js/modules/ward/engine.js',
  'js/modules/ward/history.js',
  'js/modules/ward/manage.js',
  'js/modules/ward/model.js',
  'js/modules/ward/notes.js',
  'js/modules/ward/hylos.js',
  'js/modules/ward/endorse.js',
  'js/modules/ward/page.js',
  'js/modules/ward/report-page.js',
  'js/modules/ward/report.js',
  'js/modules/ward/store.js',
  'js/screens/access-settings.js',
  'js/screens/dashboard.js',
  'js/screens/settings.js',
  'js/screens/welcome.js',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL.map((path) => new Request(path, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('life-dashboard-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // never touch other sites (e.g. future Google sync)

  // A frame inside the app (the Ocular Motor Atlas) is its own file, not the app's page
  const isPage = request.mode === 'navigate' && request.destination !== 'iframe';
  const cacheKey = isPage ? 'index.html' : request;
  let saving;
  // Revalidate with the server each time so edits and deploys show up immediately
  const network = fetch(isPage
    ? new Request(request.url, { cache: 'no-cache', credentials: 'same-origin' })
    : new Request(request, { cache: 'no-cache' }))
    .then((response) => {
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        saving = caches.open(CACHE).then((cache) => cache.put(cacheKey, copy));
      }
      return response;
    });

  // Keep the worker alive until the fresh copy has been saved
  event.waitUntil(network.then(() => saving, () => {}).catch(() => {}));
  event.respondWith(respond(network, cacheKey, isPage));
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then((value) => { clearTimeout(timer); resolve(value); }, (err) => { clearTimeout(timer); reject(err); });
  });
}

async function respond(network, cacheKey, isPage) {
  try {
    return await withTimeout(network, NETWORK_TIMEOUT_MS);
  } catch {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(cacheKey, { ignoreSearch: isPage });
    if (cached) return cached;
    return network; // nothing saved yet — keep waiting for the network
  }
}
