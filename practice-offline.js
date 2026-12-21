const version='boardmaths-practice-2'
const files=["index.html","exam.html","formulas-expanded.html","yearwise-pyqs.html","geometry-studio.html","expected-questions.html","mistakes.html","daily.html","geometry.html","geometry-interactive.html","geometry-proof-library.html","geometry-pyq-guided.html","notebook.html","vault.html","study-icon.svg","manifest.webmanifest","style.css?v=menu1","theme-toggle.css?v=night1","theme-toggle.js?v=night1","premium.css?v=darkfix3","site-menu.css?v=atelier1","study-desk.css?v=1","study-desk.js?v=1","board-diagrams.js?v=practice1","script.js?v=study1","speed-timer.js?v=practice2","dashboard.js?v=practice2","site-menu.js?v=audit2","style.css?v=exam1","exam.css?v=exam1","premium.css?v=2","exam.js?v=resume1","formulas-full84.css?v=scope2","formulas-data-full84.js?v=scope2","formulas-figures-full84.js?v=scope2","formulas-study.js?v=101","site-menu.js?v=desk1","expected-questions.css","study-theme.css?v=1","verified-paper-data.js?v=scanfix2","board-diagrams.js?v=historical2027b","geometry.css?v=2","geometry-studio.css?v=1","geometry-studio.js?v=audit2","geometry-revision.js?v=1","expected-questions.css?v=teach4","expected-original-practice.js","expected-questions.js?v=teach4","style.css","mistakes.css?v=1","mistakes.js?v=practice2","vault.css?v=pyqfirst5","vault.js?v=years2","geometry-proof-library.css?v=1","geometry-proof-library.js?v=audit2","daily.css?v=2","daily.js?v=2","geometry-pyq-guided.css?v=1","geometry-pyq-guided.js?v=1","notebook.css?v=ink4","notebook.js?v=practice2","geometry-interactive.css?v=1","geometry-interactive.js?v=1","geometry.css?v=1","geometry.js?v=1","practice-bank.js","exam-questions.js","verified-questions.js","researched-sqp-questions.js","sqp-2025-26-checked.js","exam-set-0.js","exam-set-1.js","exam-set-2.js","exam-extra.js","questions.js","geometry-proof-library-data.js?v=audit2","verified-2025-questions.js","board-pyq-2025-30-1-1.js","board-pyq-2025-geometry.js","board-pyq-2023-30-1-1.js","board-pyq-2023-long-answers.js","board-pyq-2024-30-1-1.js","geometry-pyq-guided-data.js","lessons.js","study-desk.js?v=2"]
const base=self.registration.scope
const paths=new Set(files.map(name=>new URL(name,base).pathname))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(p=>new Request(new URL(p,base),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('boardmaths-practice-1')])))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin)return
 if(url.pathname===new URL(base).pathname)url.pathname+='index.html'
 if(!paths.has(url.pathname)){
 if(req.mode==='navigate' && url.href.startsWith(base))e.respondWith(fetch(req).catch(()=>new Response('<meta name="viewport" content="width=device-width"><h2>This page needs internet</h2><a href="'+base+'index.html">Return to offline practice</a>',{headers:{'Content-Type':'text/html'}})))
 return
 }
 if(req.mode==='navigate')url.search=''
 e.respondWith((async()=>{
 const cache=await caches.open(version)
 try{
 const response=await fetch(req)
 if(response.status>=500)throw Error();if(response.ok&&!response.redirected)await cache.put(url.href,response.clone()).catch(()=>{})
 return response
 }catch{
 return await cache.match(url.href)||await cache.match(url.href,{ignoreSearch:true})||Response.error()
 }
 })())
})