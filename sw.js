const CACHE='kay-games-shell-v1';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['./','./index.html','./manifest.webmanifest']))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kay-games-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||request.mode!=='navigate'||!request.url.startsWith(self.registration.scope))return;
 const url=new URL(request.url),scope=new URL(self.registration.scope);
 if(url.pathname!==scope.pathname&&url.pathname!==scope.pathname+'index.html')return;
 event.respondWith(fetch(request).catch(()=>caches.match('./index.html')));
});
