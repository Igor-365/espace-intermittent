// Sancho · téléphone : service worker (14-12-2026). Chrome le demande pour proposer « Installer l'appli ».
// Réseau d'abord ; si pas de réseau, la dernière version gardée (le planning lui-même est aussi gardé par la page).
const CACHE = 'sancho-tel-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'sancho-192.png?v=2', 'sancho-512.png?v=2']).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // le Drive passe sans s'arrêter ici
  e.respondWith(fetch(e.request).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
