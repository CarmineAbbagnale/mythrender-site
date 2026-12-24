// Service worker di Mythrender (versione web installabile in /app/).
// Strategia "rete prima, cache come riserva" per l'app. v4 (1.179.0): in più serve dalla cache
// "mr-res-files-v1" le risorse (immagini, suoni, modelli 3D) già scaricate dal gestore risorse dell'app,
// SOLO per gli indirizzi di quella cartella del repository pubblico; se un file non c'è nella cache la
// richiesta va in rete come sempre. Gli altri domini (Supabase, Appwrite, AI, GitHub API) non passano mai
// di qui e non vengono mai salvati: niente dati di account o di campagna nella cache del dispositivo.
// L'attivazione elimina solo le vecchie cache "mythrender-shell-*": le cache "mr-*" (risorse e pacchetto
// tattico) non si toccano mai.
const CACHE_NAME = 'mythrender-shell-v4';
const APP_SHELL = ['./', './manifest.json', './icon-192.png', './icon-512.png'];
const RES_CACHE = 'mr-res-files-v1';
const RES_PREFIXES = ['https://raw.githubusercontent.com/CarmineAbbagnale/rollone-desktop/main/assets/']; // stesse basi autorizzate del gestore risorse dell'app

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.indexOf('mythrender-shell-') === 0 && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (RES_PREFIXES.some((p) => req.url.indexOf(p) === 0)) {
    if (req.headers.has('range')) return; // audio e video con Range: sempre dalla rete
    event.respondWith(
      caches.open(RES_CACHE)
        .then((c) => c.match(req.url, { ignoreSearch: true }))
        .then((hit) => hit || fetch(req))
        .catch(() => fetch(req))
    );
    return;
  }
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // mai altri domini
  if (!url.pathname.startsWith('/app/')) return; // solo l'app
  if (url.search.indexOf('nocache') >= 0) return;
  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => cached || caches.match('./'))
      )
  );
});
