(()=>{
const paths={
menu:'M3 6h18M3 12h12M3 18h18',close:'M6 6l12 12M6 18L18 6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
home:'M3 10l9-7 9 7v11h-6v-7H9v7H3Z',pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
chart:'M4 20v-7m8 7V4m8 16V9',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
star:'M12 2l3 7 7 .5-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-.5Z',
file:'M5 3h10l4 4v14H5zM9 11h6m-6 5h6',
stack:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
triangle:'M3 20L12 4l9 16ZM7 13h10',sigma:'M19 7V4H5l7 8-7 8h14v-3',
retry:'M3 10a9 9 0 1 1 2 8M3 4v6h6',arrow:'M5 19L19 5M6 5h13v13'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>'
const groups=[
['Study',['home','Home','index'],['star','Study desk & bookmarks','index.html#study'],['pen','Question practice','index.html#practice'],['clock','Daily challenge','daily'],['chart','Performance dashboard','index.html#dashboard'],['retry','My mistakes','mistakes']],
['Board exam',['clock','80-mark mock exam','exam.html#mock'],['file','Mixed exam practice','exam'],['clock','Year-wise PYQs','yearwise-pyqs'],['star','Expected questions','expected-questions'],['stack','Board question vault','vault']],
['Revision',['book','PDF library','revision-notes'],['sigma','Formula cards','formulas-expanded'],['pen','Maths notebook','notebook.html?id=real-2']],
['Geometry',['triangle','Geometry Studio','geometry-studio'],['book','Proof library','geometry-proof-library'],['pen','Guided geometry PYQs','geometry-pyq-guided'],['chart','Interactive theorems','geometry-interactive'],['triangle','Geometry basics','geometry']],
['Project',['arrow','GitHub repository','https://github.com/arjeet18/boardmaths-10']]]
const root=document.createElement('div')
root.className='site-menu-shell'
const link=([k,label,page])=>'<a href="'+(page.startsWith('https:')?page:'./'+page+(page.includes('.html')?'':'.html'))+'">'+icon(k)+label+'</a>'
root.innerHTML=`<button type="button" class="site-menu-toggle" aria-label="Open navigation menu" aria-controls="site-menu" aria-expanded="false">${icon('menu')}</button>
<dialog id="site-menu" aria-label="Site navigation">
<div class="bm-top"><div class="bm-brand"><i>∑</i>BoardMaths 10<button type="button" aria-label="Close menu">${icon('close')}</button></div>
<label>${icon('search')}<input type="search" aria-label="Search menu" placeholder="Find a page or mark value" autocomplete="off"></label></div>
<div class="bm-scroll">${groups.map(([title,...items],i)=>'<div class="bm-group"><h2>'+title+'</h2>'+items.map(link).join('')+(i===1?'<div class="bm-marks">'+[1,2,3,4,5].map(n=>'<a href="./exam.html?marks='+n+'" aria-label="'+n+'-mark questions">'+n+'M</a>').join('')+'</div>':'')+'</div>').join('')}<p hidden>No matches. Try “geometry” or “3 marks”.</p></div></dialog>`
document.body.prepend(root)
const dialog=root.querySelector('dialog'),toggle=root.querySelector('button'),input=dialog.querySelector('input'),scroll=dialog.querySelector('.bm-scroll')
const links=[...dialog.querySelectorAll('a')]
function current(){
const key=url=>url.pathname.replace(/\/$/,'/index.html')+(url.pathname.endsWith('exam.html')?url.searchParams.get('marks')||url.hash:url.pathname.endsWith('index.html')||url.pathname.endsWith('/')?url.hash:'')
links.forEach(a=>key(new URL(a.href))===key(new URL(location.href))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
}
function filter(){
const words=input.value.toLowerCase().replace(/(\d)\s*[- ]?m(?:arks?)?\b/g,'$1 marks').trim().split(/\s+/)
for(const a of links){
const label=[a.closest('.bm-group').querySelector('h2').textContent,a.textContent,a.getAttribute('aria-label')||'',a.href.includes('marks=')?'marks':'',a.href.includes('pyq')?'previous year papers':'',a.href.includes('revision-notes')?'science english comic books':''].join(' ').toLowerCase()
a.hidden=!words.every(w=>label.includes(w))
}
for(const group of dialog.querySelectorAll('.bm-group,.bm-marks'))group.hidden=!group.querySelector('a:not([hidden])')
dialog.querySelector('p').hidden=links.some(a=>!a.hidden)
scroll.scrollTop=0
}
toggle.onclick=()=>{current();input.value='';filter();dialog.showModal();toggle.setAttribute('aria-expanded','true');document.documentElement.classList.add('bm-lock');scroll.scrollTop=0}
dialog.onclose=()=>{toggle.setAttribute('aria-expanded','false');document.documentElement.classList.remove('bm-lock')}
dialog.onclick=e=>{if(e.target.closest('a,button')||e.clientX>dialog.getBoundingClientRect().right)dialog.close()}
input.oninput=filter
input.onkeydown=e=>{if(e.key==='Enter')links.find(a=>!a.hidden)?.click()}
document.querySelectorAll('.study-links a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',icon(['retry','file','clock','book','sigma','retry','star','triangle','stack','pen'][i]||'book')))

})();