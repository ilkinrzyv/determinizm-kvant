/* Determinizm və indeterminizm — service worker: keeps the whole site on the device (offline reading).
   Adapted from the owner's Dövlət Qulluğu book; build_site.py fills in VERSION and ASSETS. */
const VERSION = '__VERSION__';
const PREFIX = 'dikv-';
const CACHE = PREFIX + VERSION;
const ASSETS = __ASSETS__;

async function putClean(cache, url) {
  const res = await fetch(new Request(url, { cache: 'reload' }));
  if (!res.ok) throw new Error('precache failed: ' + url + ' ' + res.status);
  // a redirected response cannot answer a navigation, so store a clean copy
  const clean = res.redirected ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers }) : res;
  await cache.put(url, clean);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const queue = ASSETS.slice();
    const worker = async () => { while (queue.length) await putClean(cache, queue.shift()); };
    await Promise.all([worker(), worker(), worker(), worker()]);
  })());
});

self.addEventListener('message', (event) => { if (event.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const last = url.pathname.split('/').pop();
    const key = req.mode === 'navigate' && (!last || last === 'index.html') ? './' : req;
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (err) {
      if (req.mode === 'navigate') return new Response('<!doctype html><meta charset="utf-8"><title>Oflayn</title><p style="font:17px Georgia,serif;padding:24px">İnternet yoxdur və bu səhifə hələ cihazda saxlanılmayıb.</p>', { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
      return Response.error();
    }
  })());
});
