// MVPlot service worker: keeps the app working offline. Student data is never sent anywhere.
const CACHE = "mvplot-Beta_1.6.1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mvplot-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // the page: network first so a new version shows at once; the saved copy when offline, or when the network takes over 4 seconds
  if (e.request.mode === 'navigate') {
    const saved = () => caches.match('index.html');
    const net = fetch(e.request).then(async r => { if (r.ok && !r.redirected && r.type === 'basic') { const copy = r.clone(); await (await caches.open(CACHE)).put('index.html', copy); } return r; });
    const slow = new Promise(done => setTimeout(() => saved().then(r => { if (r) done(r); }), 4000));
    e.respondWith(Promise.race([net, slow]).catch(() => saved().then(r => r || Response.error())));
    e.waitUntil(net.catch(() => {}));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
