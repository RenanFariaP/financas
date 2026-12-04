// Service worker: guarda a "casca" do app para abrir rápido e funcionar sem internet.
// Os dados vêm sempre da API (outro domínio) e nunca passam por este cache.
const VERSAO = 'financas-v12';
const CASCA = ['./', 'index.html', 'config.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(CASCA)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Rede primeiro (pega atualizações do app), cache se estiver offline
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(r => { // revalida sempre: atualizações chegam na hora
      const copia = r.clone();
      caches.open(VERSAO).then(c => c.put(req, copia));
      return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('./')))
  );
});
