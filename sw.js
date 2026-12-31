// 파일 목록을 바꾸면 버전도 올릴 것
const C='hajanote-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hajanote-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// 저장본을 먼저 보여 주고, 새 버전은 뒤에서 받아 다음 실행 때 적용
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  // 하위 폴더(test 등)는 건드리지 않는다
  if(new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length).includes('/'))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=caches.open(C).then(async c=>{const r=await fetch(e.request);if(r.ok)await c.put(key,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(key).then(r=>r||net));
});
