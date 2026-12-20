const cfgs=window.boardMathsPdfCatalog||[];
const params=new URLSearchParams(location.search),cfg=cfgs.find(d=>d.id===params.get("doc"));
const $=id=>document.getElementById(id);
const status=$("sourceStatus"),toolbar=$("toolbar"),canvasWrap=$("canvasWrap"),canvas=$("pdfCanvas"),embedded=$("embedded"),download=$("download"),errorPanel=$("error"),directLink=$("directLink");
let pdf,pageNumber=1,zoom=1,renderTask=null,renderToken=0,resizeTimer,manualPage=params.get("page"),firstRender=true,sourceUrl="";
function setStatus(value){status.textContent=value}
function showError(message,url){errorPanel.hidden=false;$("errorMessage").textContent=message;if(url){directLink.href=url;directLink.hidden=false}setStatus("PDF could not be displayed")}
function remember(){if(!cfg)return;try{localStorage.setItem("bm10-pdf-page:"+cfg.id,String(pageNumber))}catch{}try{const u=new URL(location.href);u.searchParams.set("page",String(pageNumber));history.replaceState(null,"",u)}catch{}}
function initialPage(){let p=Number(manualPage);if(!(p>0)){try{p=Number(localStorage.getItem("bm10-pdf-page:"+cfg.id))}catch{}}return Number.isInteger(p)&&p>0?p:1}
function updateControls(){if(!pdf)return;$("pageInput").value=pageNumber;$("pageInput").max=pdf.numPages;$("pageCount").textContent="/ "+pdf.numPages;$("prev").disabled=pageNumber<=1;$("next").disabled=pageNumber>=pdf.numPages;$("pageFoot").textContent="Page "+pageNumber+" of "+pdf.numPages;$("zoomOut").disabled=zoom<=.65;$("zoomIn").disabled=zoom>=2}
async function renderPage(scroll=true){if(!pdf)return;const token=++renderToken;if(renderTask){try{renderTask.cancel();await renderTask.promise}catch{}renderTask=null}if(token!==renderToken)return;updateControls();setStatus("Rendering page "+pageNumber+"…");let pg;try{
 pg=await pdf.getPage(pageNumber);if(token!==renderToken)return;
 const natural=pg.getViewport({scale:1}),area=$("readingArea");const computed=getComputedStyle(area),width=area.clientWidth-parseFloat(computed.paddingLeft)-parseFloat(computed.paddingRight)-4;
 const fitScale=Math.min(1.8,Math.max(.12,width/natural.width));const viewport=pg.getViewport({scale:fitScale*zoom});
 const pixelRatio=Math.min(2,devicePixelRatio||1,Math.sqrt(12000000/(viewport.width*viewport.height)));
 canvas.width=Math.ceil(viewport.width*pixelRatio);canvas.height=Math.ceil(viewport.height*pixelRatio);canvas.style.width=viewport.width+"px";canvas.style.height=viewport.height+"px";
 let context=canvas.getContext("2d",{alpha:false});renderTask=pg.render({canvasContext:context,canvas,viewport,transform:pixelRatio===1?null:[pixelRatio,0,0,pixelRatio,0,0]});await renderTask.promise;
 if(token!==renderToken)return;renderTask=null;canvasWrap.hidden=false;canvas.setAttribute("aria-label","PDF page "+pageNumber+" of "+pdf.numPages);setStatus("Hosted on BoardMaths 10 · "+pdf.numPages+" pages · "+Math.round(zoom*100)+"% of fit width");remember();if(scroll&&(!firstRender||manualPage))window.scrollTo({top:0,behavior:"instant"});firstRender=false;
 }catch(err){if(err?.name==="RenderingCancelledException"||token!==renderToken)return;console.warn(err);nativeFallback("The page renderer could not display this document. Showing the browser's PDF preview.")}}
function jump(n){if(!pdf||!Number.isFinite(n))return;pageNumber=Math.max(1,Math.min(pdf.numPages,Math.round(n)));renderPage()}
function changeZoom(factor){zoom=Math.max(.65,Math.min(2,Math.round(zoom*factor*100)/100));renderPage(false)}
function nativeFallback(message){toolbar.hidden=true;canvasWrap.hidden=true;errorPanel.hidden=true;embedded.src=sourceUrl+"#page="+pageNumber;embedded.hidden=false;setStatus(message+" Open or download the hosted PDF if the preview is unsupported.")}
function externalFallback(){if(!cfg?.drive){showError("This file has not been published yet. Return to the library and try again after deployment.");return}toolbar.hidden=true;canvasWrap.hidden=true;embedded.src="https://drive.google.com/file/d/"+cfg.drive+"/preview";embedded.hidden=false;setStatus("This resource is not currently hosted on BoardMaths. Showing the original file inside the reader.");download.hidden=true;directLink.href="https://drive.google.com/file/d/"+cfg.drive+"/view";directLink.hidden=false;const link=document.createElement("a");link.textContent="Open original if preview is unavailable ↗";link.href=directLink.href;link.target="_blank";link.rel="noopener noreferrer";status.append(" · ",link)}
async function isHosted(){try{const res=await fetch("pdfs/manifest.json",{cache:"no-store"});if(res.ok){const manifest=await res.json();if(typeof manifest[cfg.id]?.available==="boolean")return manifest[cfg.id].available}}catch{}try{const res=await fetch(cfg.path,{method:"HEAD",cache:"no-store"});return res.ok&&/application\/pdf|octet-stream/i.test(res.headers.get("content-type")||"")}catch{return false}}
async function boot(){if(!cfg){showError("Choose a resource from the PDF library.");return}
 $("docTitle").textContent=cfg.title;document.title=cfg.title+" | BoardMaths 10";if(!await isHosted()){externalFallback();return}sourceUrl=cfg.path;download.href=cfg.path;download.setAttribute("download",cfg.path.split("/").pop());download.hidden=false;
 setStatus("Loading hosted PDF…");
 try{let pdfjs=await import("./vendor/pdfjs/pdf.min.mjs");pdfjs.GlobalWorkerOptions.workerSrc=new URL("./vendor/pdfjs/pdf.worker.min.mjs",import.meta.url).href;
 let loading=pdfjs.getDocument({url:sourceUrl,rangeChunkSize:131072,disableAutoFetch:true,disableStream:true,isEvalSupported:false});loading.onProgress=({loaded,total})=>{if(!pdf)setStatus(total?"Loading hosted PDF… "+Math.min(100,Math.round(loaded/total*100))+"%":"Loading hosted PDF…")};
 pdf=await loading.promise;pageNumber=Math.min(pdf.numPages,initialPage());toolbar.hidden=false;canvasWrap.hidden=false;await renderPage();
 }catch(err){console.warn(err);pageNumber=initialPage();nativeFallback("Using your browser’s built-in PDF viewer.")}
}
$("prev").onclick=()=>jump(pageNumber-1);$("next").onclick=()=>jump(pageNumber+1);$("pageInput").addEventListener("change",()=>jump(Number($("pageInput").value)));$("pageInput").addEventListener("keydown",e=>{if(e.key==="Enter"){jump(Number(e.currentTarget.value));e.currentTarget.blur()}});
$("zoomOut").onclick=()=>changeZoom(.82);$("zoomIn").onclick=()=>changeZoom(1.22);$("fit").onclick=()=>{zoom=1;renderPage(false)};
if(document.documentElement.requestFullscreen){$("fullscreen").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}}}else $("fullscreen").hidden=true;
addEventListener("keydown",e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLButtonElement||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="ArrowLeft"){e.preventDefault();jump(pageNumber-1)}else if(e.key==="ArrowRight"){e.preventDefault();jump(pageNumber+1)}});
addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(pdf&&!embedded.src)renderPage(false)},180)});
boot();