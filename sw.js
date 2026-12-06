// Service worker de Speak Up : fonctionne hors connexion.
// Quand tu modifies l'appli ou le contenu, augmente le numéro de VERSION.
const VERSION = 'speakup-v1.0.0';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './content/courses.json',
  './content/en/placement.json',
  './content/en/step1-grammar.json',
  './content/en/step1-missions.json',
  './content/en/step1-vocab-1.json',
  './content/en/step1-vocab-2.json',
  './content/en/step1-vocab-3.json',
  './content/en/step1-final.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour recevoir les nouvelles leçons), cache si hors connexion.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
