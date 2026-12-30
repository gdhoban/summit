// 휴대폰 알림. 알림 글은 이 기기 번호로만 받아 옵니다.
const cfg=async()=>{const r=await (await caches.open('al')).match('cfg');return r?r.json():null};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let b='';try{const c=await cfg();if(c){const a=new AbortController(),t=setTimeout(()=>a.abort(),12000),r=await fetch(c.u+'?act=last&id='+c.id+'&t='+Date.now(),{signal:a.signal,cache:'no-store'});clearTimeout(t);b=String((await r.json()).b||'')}}catch{}
  await self.registration.showNotification('호반써밋 운영위',{body:b||'새 소식이 있습니다. 눌러서 확인하세요.',icon:'icon-192.png',badge:'fav-48.png',tag:'n'+Date.now()});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow('./?go=1'))});
