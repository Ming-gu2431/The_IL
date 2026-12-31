// 시험판 정리: 저장된 화면만 지우고 스스로 해제한다 (기록은 지우지 않음)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dil-test-')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
