const version='boardmaths-practice-1'
const files=["manifest.webmanifest","study-icon.svg","index.html","exam.html","style.css?v=menu1","theme-toggle.css?v=night1","theme-toggle.js?v=night1","premium.css?v=darkfix3","site-menu.css?v=atelier1","study-desk.css?v=1","study-desk.js?v=1","board-diagrams.js?v=practice1","script.js?v=study1","speed-timer.js?v=practice2","dashboard.js?v=practice2","site-menu.js?v=audit2","style.css?v=exam1","exam.css?v=exam1","premium.css?v=2","exam.js?v=mock80","exam-questions.js","verified-questions.js","researched-sqp-questions.js","sqp-2025-26-checked.js","exam-set-0.js","exam-set-1.js","exam-set-2.js","exam-extra.js","practice-bank.js","questions.js"]
const base=self.registration.scope
const paths=new Set(files.map(name=>new URL(name,base).pathname))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin)return
 if(url.pathname===new URL(base).pathname)url.pathname+='index.html'
 if(!paths.has(url.pathname))return
 if(req.mode==='navigate')url.search=''
 e.respondWith((async()=>{
 const cache=await caches.open(version)
 try{
 const response=await fetch(req)
 if(response.ok&&!response.redirected)await cache.put(url.href,response.clone()).catch(()=>{})
 return response
 }catch{
 return await cache.match(url.href)||await cache.match(url.href,{ignoreSearch:true})||Response.error()
 }
 })())
})