// 첫 화면과 지도 도구만 저장. 배차 자료는 저장하지 않고 늘 서버에서 받음. 받은 앱 화면은 door.js가 dp-app에 따로 둠
const C='dp-door-2fd79ce4',S=['./','./door.js','./manifest.json','./icon-192-d4e08919.png','./icon-512-6eeedac8.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(S)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dp-door-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)));}return r;});
 e.respondWith(u.pathname.includes('/lib/')?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})));});
