// Service worker di Mythrender (versione web installabile in /app/).
// Strategia "rete prima, cache come riserva": con connessione l'app e' sempre quella pubblicata
// per ultima, senza connessione si serve l'ultima copia salvata, cosi' l'app si apre anche offline
// dopo la prima visita. v3 (1.140.2): gestisce SOLO richieste dello stesso dominio dentro /app/.
// Le chiamate verso altri domini (Supabase, Appwrite, AI, GitHub) non passano mai di qui e non
// vengono mai salvate in cache: niente dati di account o di campagna nella cache del dispositivo.
const CACHE_NAME = 'mythrender-shell-v3';
const APP_SHELL = ['./', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // mai altri domini
  if (!url.pathname.startsWith('/app/')) return;            // solo l'app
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
