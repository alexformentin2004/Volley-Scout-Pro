const FILES=["./index.html", "./conversione/index.html", "./storico/index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./assets/hero.webp", "./assets/ball.webp", "./assets/hero-mobile.webp", "./assets/ball-square.webp"];
const scope=self.registration.scope;
const CACHE='vsp-arena-2d207fb2f9809d52-'+scope;
const appURL=new URL('index.html',scope).href;
const paths=new Map(FILES.map(file=>[new URL(file,scope).pathname,file]));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,scope),{cache:'reload'}))))));
function clientSafe(client){
 return new Promise(resolve=>{const channel=new MessageChannel();let finished=false;
  function end(safe){if(finished)return;finished=true;clearTimeout(timer);channel.port1.close();resolve(safe)}
  const timer=setTimeout(()=>end(false),2000);
  channel.port1.onmessage=e=>end(e.data===true);try{client.postMessage('VSP_CAN_UPDATE',[channel.port2])}catch{end(false)}
 })
}
self.addEventListener('message',event=>{
 if(!['ACTIVATE','VSP_ACTIVATE'].includes(event.data))return;
 event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const main=windows.filter(w=>{const u=new URL(w.url);return u.origin===new URL(scope).origin&&[new URL(scope).pathname,new URL(appURL).pathname].includes(u.pathname)});
 if((await Promise.all(main.map(clientSafe))).every(Boolean))await self.skipWaiting();
 else event.source?.postMessage('VSP_UPDATE_BUSY')})());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();await Promise.all(names.filter(k=>k!==CACHE&&((k.endsWith('-'+scope)&&(k.startsWith('vsp-arena-')||k.startsWith('vsp-modern11-')))||k==='vsp-pro-'+scope+'-beta-1.1')).map(k=>caches.delete(k)));await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url);if(request.method!=='GET'||u.origin!==self.location.origin)return;
 const base=new URL(scope).pathname;
 const dir={'':'./index.html','storico/':'./storico/index.html','conversione/':'./conversione/index.html'};
 const file=paths.get(u.pathname)||(u.pathname.startsWith(base)?dir[u.pathname.slice(base.length)]:null);
 if(!file)return;
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(file))||fetch(request)));
});
