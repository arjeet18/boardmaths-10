const cfgs=window.boardMathsPdfCatalog||[];
const params=new URLSearchParams(location.search),cfg=cfgs.find(d=>d.id===params.get('doc')),nav=window.boardMathsPdfNavigation?.[cfg?.id],search=window.boardMathsSearch;
const $=id=>document.getElementById(id), status=$('sourceStatus'),toolbar=$('toolbar'),stack=$('pageStack'),embedded=$('embedded'),download=$('download'),errorPanel=$('error'),directLink=$('directLink'),chrome=$('readerChrome'),area=$('readingArea');
let pdf,pageNumber=1,zoom=1,sourceUrl='',slots=[],active=0,desired=[],scrollFrame=0,resizeTimer,lastWidth=0,layoutZoom=0,searchToken=0,searchTimer;
function syncChrome(){document.documentElement.style.setProperty('--reader-chrome-height',chrome.offsetHeight+'px')}
new ResizeObserver(syncChrome).observe(chrome);
function setStatus(s){status.textContent=s;syncChrome()}
function showError(message,url){errorPanel.hidden=false;$('errorMessage').textContent=message;if(url){directLink.href=url;directLink.hidden=false}setStatus('PDF could not be displayed')}
function remember(){if(!cfg)return;try{localStorage.setItem('bm10-pdf-page:'+cfg.id,String(pageNumber))}catch{}try{const u=new URL(location.href);u.searchParams.set('page',String(pageNumber));history.replaceState(null,'',u)}catch{}}
function initialPage(){let p=Number(params.get('page'));if(!(p>0)){try{p=Number(localStorage.getItem('bm10-pdf-page:'+cfg.id))}catch{}}return Number.isInteger(p)&&p>0?p:1}
function updateControls(){if(!pdf)return;if(document.activeElement!==$('pageInput'))$('pageInput').value=pageNumber;$('pageInput').max=pdf.numPages;$('pageCount').textContent='/ '+pdf.numPages;$('prev').disabled=pageNumber<=1;$('next').disabled=pageNumber>=pdf.numPages;$('pageFoot').textContent='Page '+pageNumber+' of '+pdf.numPages;$('zoomOut').disabled=zoom<=.65;$('zoomIn').disabled=zoom>=2}
function markPage(n){pageNumber=n;updateControls();remember()}
function invalidate(s){s.token++;try{s.task?.cancel()}catch{}s.task=null;s.state='idle';s.surface.replaceChildren();s.surface.textContent='Loading page '+s.n+'…'}
async function buildSlots(){
 let sizes=nav?.sizes;
 if(sizes?.length!==pdf.numPages){sizes=[];for(let n=1;n<=pdf.numPages;n++){const p=await pdf.getPage(n),v=p.getViewport({scale:1});sizes.push([v.width,v.height])}}
 const fragment=document.createDocumentFragment();
 slots=sizes.map(([w,h],i)=>{const n=i+1,el=document.createElement('section'),label=document.createElement('div'),surface=document.createElement('div');el.className='pdf-page';el.id='page-'+n;el.setAttribute('aria-label','PDF page '+n);label.className='page-label';label.textContent='Page '+n+' of '+pdf.numPages;surface.className='page-surface';surface.textContent='Loading page '+n+'…';el.append(label,surface);fragment.append(el);return{n,w,h,el,surface,state:'idle',token:0,task:null,extraRotation:nav?.rotations?.[n]||0}});
 stack.append(fragment);stack.hidden=false;
}
function layout(force=false){
 if(!slots.length)return;const css=getComputedStyle(area),width=Math.max(100,area.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-4);
 if(!force&&Math.abs(width-lastWidth)<1&&zoom===layoutZoom)return;
 lastWidth=width;layoutZoom=zoom;
 let max=width;for(const s of slots){invalidate(s);s.scale=Math.min(1.8,Math.max(.12,width/s.w))*zoom;s.width=s.w*s.scale;s.height=s.h*s.scale;s.el.style.width=s.width+'px';s.surface.style.width=s.width+'px';s.surface.style.height=s.height+'px';max=Math.max(max,s.width)}
 stack.style.width=Math.ceil(max)+'px';
 jump(pageNumber);
}
function jump(n){
 if(!slots.length||!Number.isFinite(n))return;n=Math.max(1,Math.min(slots.length,Math.round(n)));markPage(n);$('pageInput').value=n;
 const s=slots[n-1];window.scrollTo({top:Math.max(0,s.el.getBoundingClientRect().top+window.scrollY-chrome.offsetHeight-4),behavior:'instant'});refreshWindow();
}
function currentFromScroll(){
 scrollFrame=0;if(!slots.length||stack.hidden)return;
 const marker=chrome.getBoundingClientRect().bottom+Math.min(90,Math.max(15,(innerHeight-chrome.offsetHeight)*.15));
 let n=slots.length;for(const s of slots){if(s.el.getBoundingClientRect().bottom>marker){n=s.n;break}}
 if(n!==pageNumber){markPage(n);refreshWindow()}
}
function refreshWindow(){
 desired=slots.filter(s=>Math.abs(s.n-pageNumber)<=2).sort((a,b)=>Math.abs(a.n-pageNumber)-Math.abs(b.n-pageNumber));
 for(const s of slots)if(Math.abs(s.n-pageNumber)>3&&s.state!=='idle')invalidate(s);
 pump();
}
function pump(){while(active<2){const s=desired.find(s=>s.state==='idle');if(!s)break;renderSlot(s)}}
async function renderSlot(s){
 const token=++s.token;s.state='loading';active++;
 try{
  const pg=await pdf.getPage(s.n);if(token!==s.token)return;
  const rotation=((pg.rotate+s.extraRotation)%360+360)%360;
  const natural=pg.getViewport({scale:1,rotation}),viewport=pg.getViewport({scale:s.width/natural.width,rotation});
  const pixelRatio=Math.min(2,devicePixelRatio||1,Math.sqrt(7500000/(viewport.width*viewport.height)));
  const canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Scanned PDF page '+s.n);canvas.width=Math.ceil(viewport.width*pixelRatio);canvas.height=Math.ceil(viewport.height*pixelRatio);canvas.style.width=s.width+'px';canvas.style.height=s.height+'px';
  const ctx=canvas.getContext('2d',{alpha:false});s.task=pg.render({canvasContext:ctx,canvas,viewport,transform:pixelRatio===1?null:[pixelRatio,0,0,pixelRatio,0,0]});
  await s.task.promise;if(token!==s.token)return;s.task=null;s.surface.replaceChildren(canvas);s.state='ready';
 }catch(e){if(token!==s.token||e?.name==='RenderingCancelledException')return;console.warn(e);s.state='error';const retry=document.createElement('button');retry.textContent='Retry page '+s.n;retry.onclick=()=>{invalidate(s);renderSlot(s)};s.surface.replaceChildren(retry)}
 finally{active--;pump()}
}
function changeZoom(factor){zoom=Math.max(.65,Math.min(2,Math.round(zoom*factor*100)/100));layout(true);setStatus('Scroll to read · '+Math.round(zoom*100)+'% of fit width')}
function nativeFallback(message){toolbar.hidden=true;stack.hidden=true;errorPanel.hidden=true;embedded.src=sourceUrl+'#page='+pageNumber;embedded.hidden=false;setStatus(message+' Open or download the hosted PDF if the preview is unsupported.')}
function externalFallback(){showError('This hosted file is temporarily unavailable. Return to the PDF library and try again later.')}
async function isHosted(){try{const res=await fetch('pdfs/manifest.json',{cache:'no-store'});if(res.ok){const manifest=await res.json();if(typeof manifest[cfg.id]?.available==='boolean')return manifest[cfg.id].available}}catch{}try{const res=await fetch(cfg.path,{method:'HEAD',cache:'no-store'});return res.ok&&/application\/pdf|octet-stream/i.test(res.headers.get('content-type')||'')}catch{return false}}
function openSearch(){ $('searchPanel').hidden=false;$('pdfSearch').setAttribute('aria-expanded','true');$('chapters').setAttribute('aria-expanded','true')}
function closeSearch(){searchToken++;clearTimeout(searchTimer);$('searchPanel').hidden=true;$('pdfSearch').setAttribute('aria-expanded','false');$('chapters').setAttribute('aria-expanded','false')}
function showResults(results,message){$('searchStatus').textContent=message;const root=$('searchResults');root.replaceChildren();for(const r of results){const e=search.makeResult(r);e.onclick=()=>{closeSearch();$('pdfSearch').blur();jump(r.page)};root.append(e)}}
function runSearch(immediate=false){
 if(!cfg||!search)return;openSearch();clearTimeout(searchTimer);const token=++searchToken,q=$('pdfSearch').value.trim();
 if(!q){showResults(search.chapters([cfg.id]),'Jump to a chapter');return}
 showResults([],'Searching…');
 const work=async()=>{try{const {results,failed}=await search.search([cfg.id],q);if(token!==searchToken)return;showResults(results,results.length?(results.length+' matching places'+(failed?' · chapter matches only':'')):'No match. Try a shorter word'+(failed?' · text search unavailable':''))}catch{if(token===searchToken)showResults([],'Search unavailable. Try Chapters instead.')}};
 if(immediate)work();else searchTimer=setTimeout(work,180);
}
$('pdfSearch').addEventListener('focus',()=>runSearch(true));$('pdfSearch').addEventListener('input',()=>runSearch());
$('pdfSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('searchResults').querySelector('button')?.click()}else if(e.key==='Escape'){e.preventDefault();closeSearch();$('pdfSearch').blur()}else if(e.key==='ArrowDown'){e.preventDefault();$('searchResults').querySelector('button')?.focus()}});
$('chapters').onclick=()=>{if(!$('searchPanel').hidden&&!$('pdfSearch').value){closeSearch();return}$('pdfSearch').value='';runSearch(true)};
$('closeSearch').onclick=()=>closeSearch();
$('searchPanel').addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();$('chapters').focus()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){const buttons=Array.from($('searchResults').querySelectorAll('button')),i=buttons.indexOf(document.activeElement);if(i<0)return;e.preventDefault();buttons[Math.max(0,Math.min(buttons.length-1,i+(e.key==='ArrowDown'?1:-1)))]?.focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.reader-search'))closeSearch()});
async function boot(){
 if(!cfg){showError('Choose a resource from the PDF library.');return}
 if(cfg.series){document.querySelector('.back-link').href='revision-notes.html#challenge75';$('pdfSearch').placeholder='Search chapter or day…'}
 if(cfg.id.startsWith('study')){document.querySelector('.back-link').href='revision-notes.html#'+(cfg.subject==='Science'?'science':'maths');$('chapters').textContent='Topics ▾'}
 if(cfg.id==='pwcomic'){document.querySelector('.back-link').href='revision-notes.html#comics';$('pdfSearch').placeholder='Search chapters or selected topics…'}
 if(cfg.subject==='English')document.querySelector('.back-link').href='revision-notes.html#english';
 $('docTitle').textContent=cfg.title;document.title=cfg.title+' | BoardMaths 10';
 if(!await isHosted()){externalFallback();return}sourceUrl=cfg.path;download.href=cfg.path;download.setAttribute('download',cfg.path.split('/').pop());download.hidden=false;
 setStatus('Loading hosted PDF…');
 try{
  const pdfjs=await import('./vendor/pdfjs/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
  const loading=pdfjs.getDocument({url:sourceUrl,rangeChunkSize:131072,disableAutoFetch:true,disableStream:true,isEvalSupported:false});
  loading.onProgress=({loaded,total})=>{if(!pdf)setStatus(total?'Loading hosted PDF… '+Math.min(100,Math.round(loaded/total*100))+'%':'Loading hosted PDF…')};
  pdf=await loading.promise;pageNumber=Math.min(pdf.numPages,initialPage());await buildSlots();toolbar.hidden=false;syncChrome();setStatus(cfg.series?'Search by chapter or day · Day links open the chapter start':'Scroll to read · Search any chapter or topic');layout(true);
 }catch(e){console.warn(e);pageNumber=initialPage();nativeFallback('Using your browser’s built-in PDF viewer.')}
}
for(const id of ['prev','next','zoomOut','zoomIn','fit','fullscreen','chapters'])$(id).addEventListener('mousedown',e=>e.preventDefault());
$('prev').onclick=()=>jump(pageNumber-1);$('next').onclick=()=>jump(pageNumber+1);$('pageInput').addEventListener('change',()=>jump(Number($('pageInput').value)));$('pageInput').addEventListener('keydown',e=>{if(e.key==='Enter'){jump(Number(e.currentTarget.value));e.currentTarget.blur()}});
$('zoomOut').onclick=()=>changeZoom(.82);$('zoomIn').onclick=()=>changeZoom(1.22);$('fit').onclick=()=>{zoom=1;layout(true);setStatus('Scroll to read · Fit width')};
if(document.documentElement.requestFullscreen){$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}}}else $('fullscreen').hidden=true;
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&!toolbar.hidden){e.preventDefault();$('pdfSearch').focus();$('pdfSearch').select();return}if(e.target instanceof HTMLInputElement||e.target instanceof HTMLButtonElement||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowLeft'){e.preventDefault();jump(pageNumber-1)}else if(e.key==='ArrowRight'){e.preventDefault();jump(pageNumber+1)}});
addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(currentFromScroll)},{passive:true});
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(slots.length&&!stack.hidden)layout()},150)});
boot();