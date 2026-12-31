const P='dil-live-',C=P+'e9d46252',F=['./','three.min.js','gowun.woff2','gowun-latin.woff2','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith(P)||n==='hajanote-v1')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// 화면은 최신 우선: 3초 안에 못 받으면 저장본을 연다. 나머지 파일은 저장본 우선
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==s.origin||!u.pathname.startsWith(s.pathname))return;
  const nav=e.request.mode==='navigate';if(nav&&u.pathname!==s.pathname&&u.pathname!==s.pathname+'index.html')return;
  const saved=()=>caches.open(C).then(c=>c.match(nav?'./':e.request));
  if(!nav)return e.respondWith(saved().then(r=>r||fetch(e.request)));
  const net=fetch(s.href,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;const c=await caches.open(C);await c.put('./',r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  const late=new Promise(ok=>setTimeout(ok,3000)).then(saved).then(r=>r||net);
  e.respondWith(Promise.race([net,late]).catch(()=>saved().then(r=>r||Response.error())))});
