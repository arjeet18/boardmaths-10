const $=id=>document.getElementById(id)
const keys=['boardmaths10-progress-v1','boardmaths10-mistakes-v1','boardmaths10-exam-history-v1','bm10-shelf-v1']
const read=i=>{try{return JSON.parse(localStorage.getItem(keys[i]))??(i<2?{}:[])}catch{return i<2?{}:[]}}
const link=(label,url)=>{const a=document.createElement('a');a.textContent=label;a.href=url;return a}
function safe(item){
 if(!item||typeof item.label!=='string'||typeof item.url!=='string'||item.label.length>350)return false
 return /^(?:index\.html\?id=[\w-]+#practice|exam\.html\?saved=[\w-]+|pdf-reader\.html\?doc=[\w.-]+&page=[1-9]\d{0,5})$/.test(item.url)
}
function shelf(){
 if(!$('saved-items'))return
 const list=read(3).filter(safe),box=$('saved-items')
 $('saved-total').textContent='('+list.length+')'
 box.textContent=list.length?'':'Use ☆ on a practice question, exam question or PDF page to keep it here.'
 for(const item of list){
 const row=document.createElement('div'),btn=document.createElement('button')
 row.className='toolrow';btn.textContent='Remove'
 btn.onclick=()=>{localStorage.setItem(keys[3],JSON.stringify(read(3).filter(i=>i.url!==item.url)));shelf()}
 row.append(link(item.label,item.url),btn);box.append(row)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('#save-practice,#save-exam,#save-pdf')
 if(!b)return
 const pdf=b.id==='save-pdf',exam=b.id==='save-exam',page=Math.max(1,parseInt($('pageInput')?.value)||1)
 const url=pdf?'pdf-reader.html?doc='+encodeURIComponent(new URLSearchParams(location.search).get('doc')||'')+'&page='+page:exam?'exam.html?saved='+b.dataset.ref:'index.html?id='+$('question-card').dataset.ref+'#practice'
 const label=pdf?$('docTitle').textContent.slice(0,250)+' · p. '+page:(exam?'Exam · ':'Practice · ')+(exam?$('exam-question'):document.querySelector('#question-card h3')).textContent.slice(0,130)
 try{
 if(!safe({label,url}))throw Error()
 localStorage.setItem(keys[3],JSON.stringify([{label,url},...read(3).filter(i=>i.url!==url)]))
 shelf();b.textContent=pdf?'✓':'✓ Saved to study desk'
 if(pdf)setTimeout(()=>b.textContent='☆',1500)
 }catch{alert('Could not save this bookmark. Check the document and browser storage.')}
})
if($('study')){
 const {questions}=await import('./practice-bank.js')
 function plan(){
 const p=read(0),mistakes=read(1)
 const groups=[...new Set(questions.map(q=>q.chapter))].map(ch=>{
 const items=questions.filter(q=>q.chapter===ch),attempts=items.filter(q=>p[q.id])
 const wrong=q=>mistakes[q.id]?mistakes[q.id].mastered===false:p[q.id]&&p[q.id].choice!==q.answer
 const missed=items.filter(wrong).length
 const rank=q=>wrong(q)?0:!p[q.id]?(q.priority?1:2):3
 return {ch,missed,n:attempts.length,items:items.sort((a,b)=>rank(a)-rank(b))}
 }).sort((a,b)=>b.missed-a.missed||a.n-b.n)
 const g=groups[0]
 $('study-reason').textContent=g.ch+' · '+(g.missed?g.missed+' mistakes to revisit. Start with these, then try a fresh question.':'One of your least-practised chapters. Try three questions, starting with starred topics.')
 $('plan').replaceChildren(...g.items.slice(0,3).map((q,i)=>link((i+1)+'. '+(q.priority?'★ ':'')+q.question.slice(0,52)+(q.question.length>52?'…':''),'index.html?id='+q.id+'#practice')))
 }
 plan();shelf()
 document.addEventListener('boardmaths:progress',plan)
 window.addEventListener('pageshow',()=>{plan();shelf()})
 window.addEventListener('storage',()=>{plan();shelf()})
 $('backup').onclick=()=>{
 const blob=new Blob([JSON.stringify({format:'BoardMaths-1',lists:keys.map((_,i)=>read(i))})],{type:'application/json'})
 const a=link('',URL.createObjectURL(blob));a.download='BoardMaths-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 $('restore').onclick=()=>$('pick-backup').click()
 $('pick-backup').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value=''
 try{
 if(file.size>4000000)throw Error()
 const {format,lists}=JSON.parse(await file.text())
 if(format!=='BoardMaths-1'||!Array.isArray(lists)||lists.length!==4)throw Error()
 const [p,m,h,b]=lists
 const validMap=(v,test)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,x])=>questions.some(q=>q.id===id&&x&&test(x,q)))
 const num=n=>Number.isSafeInteger(n)&&n>=0
 if(!validMap(p,(x,q)=>num(x.choice)&&x.choice<q.options.length)||!validMap(m,x=>num(x.wrong)&&num(x.retries)&&typeof x.mastered==='boolean'&&(x.lastAttempt===undefined||typeof x.lastAttempt==='string'&&Number.isFinite(Date.parse(x.lastAttempt))))||!Array.isArray(h)||!h.every(x=>typeof x.date==='string'&&[x.count,x.score,x.total,x.elapsed].every(num)&&x.score<=x.total)||!Array.isArray(b)||!b.every(safe))throw Error()
 if(!confirm('Replace practice answers, mistakes, exam scores and bookmarks with this backup?'))return
 const old=keys.map(k=>localStorage.getItem(k))
 try{keys.forEach((k,i)=>localStorage.setItem(k,JSON.stringify(lists[i])))}catch(error){keys.forEach((k,i)=>old[i]===null?localStorage.removeItem(k):localStorage.setItem(k,old[i]));throw error}
 location.reload()
 }catch{$('backup-msg').textContent='Could not restore. Check the backup format and storage space.'}
 }
 if(location.hash==='#offline')$('offline').open=true
 if('caches' in window)caches.match('./exam.html',{cacheName:'boardmaths-practice-2'}).then(ok=>{if(ok)$('offline-msg').textContent='Study pack saved in this browser.'}).catch(()=>{})
 $('offline-btn').onclick=async()=>{
 const msg=$('offline-msg');msg.textContent='Saving practice files…'
 try{
 const reg=await navigator.serviceWorker.register('./practice-offline.js',{updateViaCache:'none'})
 if(!reg.installing)await reg.update()
 const worker=reg.installing||reg.waiting
 if(worker)await new Promise((ok,fail)=>{const check=()=>{if(worker.state==='activated')ok();if(worker.state==='redundant')fail()};worker.addEventListener('statechange',check);check()})
 await navigator.serviceWorker.ready
 const cache=await caches.open('boardmaths-practice-2')
 if(!(await cache.match('./exam.html')))throw Error()
 msg.textContent='Ready. Bookmark this homepage and open it in the same browser offline.'
 }catch{msg.textContent='Offline setup failed. Check your connection and browser storage.'}
 }
}