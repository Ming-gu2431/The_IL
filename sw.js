const P='dil-live-',C=P+'42a063a9',F=['./','three.min.js','gowun.woff2','gowun-latin.woff2','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith(P)||n==='hajanote-v1')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// 저장본 우선: 신호가 없어도 바로 열린다. 새 버전은 다음 실행 때 적용
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==s.origin||!u.pathname.startsWith(s.pathname))return;
  const nav=e.request.mode==='navigate';if(nav&&u.pathname!==s.pathname&&u.pathname!==s.pathname+'index.html')return;
  e.respondWith(caches.open(C).then(c=>c.match(nav?'./':e.request)).then(r=>r||fetch(e.request)))});
