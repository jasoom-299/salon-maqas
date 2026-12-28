// يحفظ اللعبة في التلفون عشان تفتح بسرعة وبدون نت. يتغير مع كل نسخة
const NAME = 'maqas-3.2.1-525b488351de', PAGE = 'index.html', FILES = ['data.js?v=ff73a8fb5088', 'app.webmanifest', 'icon-192.png', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME); await Promise.all([...FILES, PAGE].map(async f => { const old = f.includes('?v=') && await caches.match(f); const r = old || await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw Error(f); await c.put(f, r); }));
  const t = await (await c.match(PAGE)).text(); if (!t.includes(FILES[0])) { await caches.delete(NAME); throw Error('mixed'); } await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('maqas-') && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const here = new URL('./', location).pathname;
  const key = e.request.mode === 'navigate' && (u.pathname === here || u.pathname === here + PAGE) ? PAGE : e.request; e.respondWith(caches.open(NAME).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
