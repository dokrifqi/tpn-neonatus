// Ganti VERSI setiap kali mengunggah file baru
const VERSI='tpn-9a529d96';
const FILE=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tpn-')&&n!==VERSI).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Halaman: ambil versi terbaru bila online, pakai simpanan bila offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(VERSI).then(c=>c.put('index.html',y))}return x}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
