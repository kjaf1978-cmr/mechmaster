const CACHE='mechmaster-1.15.0';
const PHOTOS='mechmaster-photos';
const FILES=["./", "index.html", "data.js", "diagrams.js", "diagrams2.js", "diagrams3.js", "search.js", "stats.js", "stats.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "lang.fr.js", "lang.de.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!==PHOTOS).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  // Licensed photos: cache-first, kept across app updates
  if(u.hostname==='upload.wikimedia.org'){
    e.respondWith(caches.open(PHOTOS).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request.url,{mode:'no-cors'}).then(res=>{c.put(e.request.url,res.clone());return res;}))));
    return;
  }
  if(u.origin!==location.origin)return;
  // App files: network first (always newest version when online), cached copy when offline
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cl));}return res;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
