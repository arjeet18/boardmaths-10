async function showHosting(){try{const response=await fetch("pdfs/manifest.json",{cache:"no-store"});if(!response.ok)throw Error("Manifest unavailable");const manifest=await response.json();for(const cfg of window.boardMathsPdfCatalog){const badge=document.querySelector('[data-host="'+cfg.id+'"]');if(!badge)continue;if(manifest[cfg.id]?.available){badge.textContent="Hosted here";badge.classList.add("hosting")}else{badge.textContent="Unavailable";badge.classList.add("external")}}}catch{for(const cfg of window.boardMathsPdfCatalog){const badge=document.querySelector('[data-host="'+cfg.id+'"]');if(badge)badge.textContent="Read PDF"}}}showHosting();

const librarySearch=document.getElementById('libraryTopicSearch'),libPanel=document.getElementById('librarySearchPanel'),libResults=document.getElementById('librarySearchResults'),libStatus=document.getElementById('librarySearchStatus');
let libToken=0,libTimer;
function libraryQuery(){
 clearTimeout(libTimer);const token=++libToken,q=librarySearch.value.trim();
 libPanel.hidden=!q;libResults.replaceChildren();if(!q)return;
 libStatus.textContent='Searching all study PDFs…';
 libTimer=setTimeout(async()=>{try{
  const ids=window.boardMathsPdfCatalog.map(d=>d.id),{results,failed}=await window.boardMathsSearch.search(ids,q,45);
  if(token!==libToken)return;libStatus.textContent=results.length?results.length+' matching places — select one to open its page'+(failed?' (some text indexes unavailable)':''):'No match. Try another chapter or shorter keyword.';
  for(const r of results)libResults.append(window.boardMathsSearch.makeResult(r,true));
 }catch{if(token===libToken)libStatus.textContent='Search unavailable. Open a PDF and use its Chapters menu.'}},180);
}
librarySearch.addEventListener('input',libraryQuery);librarySearch.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();libResults.querySelector('a')?.click()}else if(e.key==='Escape'){librarySearch.value='';libraryQuery()}});
