// R,S · caché para internet lento: la web abre al instante y sin conexión después de la primera visita.
const V = 'rs-v7';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png',
  'fonts/brico-600.woff2', 'fonts/brico-700.woff2', 'fonts/geist-400.woff2', 'fonts/geist-600.woff2',
  'img/simon-p.webp', 'img/simon-av.webp', 'img/rossanna-av.webp', 'img/rossanna-p.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // la agenda (Google) siempre va directo
  const root = new URL('./', self.registration.scope).pathname;
  if (!u.pathname.startsWith(root) || /\/(maverly|roberto|caex)\//.test(u.pathname)) return; // otras webs de la misma cuenta no pasan por esta caché
  if (r.mode === 'navigate' && u.pathname !== root && u.pathname !== root + 'index.html') return;
  if (r.mode === 'navigate') { // página: primero la red (para ver cambios), si falla la copia guardada
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put('index.html', c)); return res; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })));
});
