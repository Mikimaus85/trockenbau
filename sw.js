/* Trockenbau Geldverteiler – Offline-Speicher und Teilen-Ziel.
   Bei jedem Update VERSION erhöhen, sonst laden die Geräte die neue Fassung nicht. */
const VERSION='tbgv-2.19.1-1';
const CORE=['./','index.html','anbieter.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','favicon-32.png','datenschutz.html','impressum.html','nutzungsbedingungen.html','support.html','werbung.html'];
const OPT=['jspdf.umd.min.js','pdf.min.js','pdf.worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.concat(OPT).map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{}))))
 .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tbgv-')&&k!==VERSION&&k!=='tbgv-cdn').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function shareDb(){return new Promise((res,rej)=>{const q=indexedDB.open('tb_share',1);q.onupgradeneeded=()=>q.result.createObjectStore('q',{autoIncrement:true});q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function takeShare(req){try{const fd=await req.formData(),fs=fd.getAll('files').filter(f=>f&&f.size);if(fs.length){const db=await shareDb();await new Promise((res,rej)=>{const t=db.transaction('q','readwrite'),st=t.objectStore('q');fs.forEach(f=>st.add({b:f,n:f.name||'Dokument',t:f.type||''}));t.oncomplete=res;t.onerror=()=>rej(t.error)});db.close()}}catch(e){}
 return Response.redirect('./?shared=1',303)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method==='POST'&&u.origin===location.origin&&/share-target$/.test(u.pathname)){e.respondWith(takeShare(r));return}
 if(r.method!=='GET')return;
 if(u.hostname==='cdnjs.cloudflare.com'){e.respondWith(caches.open('tbgv-cdn').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}))));return}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||/anbieter\.js$/.test(u.pathname)){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(VERSION).then(ca=>ca.put(r.mode==='navigate'?'index.html':r,c));return x}).catch(()=>caches.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true})));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(VERSION).then(ca=>ca.put(r,c))}return x})))});
