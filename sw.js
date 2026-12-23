const CACHE='kanagrid-20261223-1717e7a';
const ASSETS=['./','index.html','style.css?v=20261223-1717e7a','app.js?v=20261223-1717e7a','favicon.svg','manifest.webmanifest','data/kanji.json','data/vocab.json','data/strokes-kana.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{
  // runtime-cache lazy data (kanji strokes, sentences) for offline use after first load
  if(resp.ok&&new URL(e.request.url).pathname.includes('/data/')){
    const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
  return resp;}))));
