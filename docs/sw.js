/* Determinizm və indeterminizm — service worker: keeps the whole site on the device (offline reading).
   Adapted from the owner's Dövlət Qulluğu book; build_site.py fills in VERSION and ASSETS. */
const VERSION = 'afeb9541d8';
const PREFIX = 'dikv-';
const CACHE = PREFIX + VERSION;
const ASSETS = ["./", "./addim-1.html", "./addim-2.html", "./addim-3.html", "./addim-4.html", "./addim-5.html", "./addim-6.html", "./addim-7.html", "./addim-8.html", "./annotasiya.html", "./app.css", "./app.js", "./bilik.js", "./bilik.json", "./design/konsept.html", "./design/tokens.css", "./edebiyyat.html", "./elave-c.html", "./elaveler.html", "./fonts/fraunces-latin-ext-full-italic.woff2", "./fonts/fraunces-latin-ext-full-normal.woff2", "./fonts/fraunces-latin-full-italic.woff2", "./fonts/fraunces-latin-full-normal.woff2", "./fonts/jetbrains-mono-latin-ext-wght-normal.woff2", "./fonts/jetbrains-mono-latin-wght-normal.woff2", "./fonts/newsreader-latin-ext-opsz-italic.woff2", "./fonts/newsreader-latin-ext-opsz-normal.woff2", "./fonts/newsreader-latin-opsz-italic.woff2", "./fonts/newsreader-latin-opsz-normal.woff2", "./giris.html", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./img/fig-bell-dord-yol.png", "./img/fig-determinizm-proqnoz.png", "./img/fig-interpretasiya-xeritesi.png", "./img/fig-modlin-trilemma.png", "./index.html", "./libs/katex-0.16.22/fonts/KaTeX_AMS-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Caligraphic-Bold.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Caligraphic-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Fraktur-Bold.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Fraktur-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Main-Bold.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Main-BoldItalic.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Main-Italic.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Main-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Math-BoldItalic.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Math-Italic.woff2", "./libs/katex-0.16.22/fonts/KaTeX_SansSerif-Bold.woff2", "./libs/katex-0.16.22/fonts/KaTeX_SansSerif-Italic.woff2", "./libs/katex-0.16.22/fonts/KaTeX_SansSerif-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Script-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Size1-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Size2-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Size3-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Size4-Regular.woff2", "./libs/katex-0.16.22/fonts/KaTeX_Typewriter-Regular.woff2", "./libs/katex-0.16.22/katex.min.css", "./libs/katex-0.16.22/katex.min.js", "./netice.html", "./sims/arqument.js", "./sims/blox.js", "./sims/bom.js", "./sims/born.js", "./sims/cedvel.js", "./sims/chsh.js", "./sims/dekogerensiya.js", "./sims/demon-taleyi.js", "./sims/dord-yol.js", "./sims/dunyalar.js", "./sims/eksperimentler.js", "./sims/ekvivalentlik.js", "./sims/epr.js", "./sims/everett.js", "./sims/grw.js", "./sims/iki-yariq.js", "./sims/ikili.js", "./sims/index.html", "./sims/irade.js", "./sims/korrelyasiya.js", "./sims/laplas.js", "./sims/lib/core.js", "./sims/lib/proj3d.js", "./sims/lib/quad.js", "./sims/lib/ui.js", "./sims/lorenz.js", "./sims/lovhe.js", "./sims/marsrut.js", "./sims/matris-2x2.js", "./sims/modlin.js", "./sims/movqe.js", "./sims/norton.js", "./sims/olcme.js", "./sims/parcalanma.js", "./sims/peres-mermin.js", "./sims/pisik.js", "./sims/qeyri-mueyyenlik.js", "./sims/retro.js", "./sims/sim.css", "./sims/stern-gerlax.js", "./sims/tarix.js", "./sims/tezlik.js", "./sims/uc-seviyye.js", "./sims/xaos.js", "./sims/xerite.js", "./sims/zaman.js", "./video/iki-yariq.jpg", "./video/iki-yariq.mp4"];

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

// <video> asks for byte ranges; answer them from the cached file (Safari plays only 206 answers)
async function partial(res, range) {
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; } // "bytes=-N": the last N bytes
  end = Math.min(end, size - 1);
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream', 'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) } });
}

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
    const range = req.headers.get('range');
    if (hit) return range ? partial(hit, range) : hit;
    try {
      return await fetch(req);
    } catch (err) {
      if (req.mode === 'navigate') return new Response('<!doctype html><meta charset="utf-8"><title>Oflayn</title><p style="font:17px Georgia,serif;padding:24px">İnternet yoxdur və bu səhifə hələ cihazda saxlanılmayıb.</p>', { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
      return Response.error();
    }
  })());
});
