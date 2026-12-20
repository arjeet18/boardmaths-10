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
  if(q.toLowerCase()==='fog'){
   const fog=make('a','Fog · Original practice and model answer','pdf-result');fog.href='#chapterPick';fog.onclick=()=>{picker.value='Fog';chapterView()};libResults.prepend(fog);libStatus.textContent='Fog · First Flight';
  }
  for(const r of results)libResults.append(window.boardMathsSearch.makeResult(r,true));
 }catch{if(token===libToken)libStatus.textContent='Search unavailable. Open a PDF and use its Chapters menu.'}},180);
}
librarySearch.addEventListener('input',libraryQuery);librarySearch.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();libResults.querySelector('a')?.click()}else if(e.key==='Escape'){librarySearch.value='';libraryQuery()}});
const english=window.boardMathsPdfCatalog.filter(c=>c.subject==='English');
const grid=document.getElementById('englishGrid'),picker=document.getElementById('chapterPick'),choices=document.getElementById('chapterChoices'),mark=document.getElementById('markDone');
const make=(name,value,cls)=>{const el=document.createElement(name);el.textContent=value;if(cls)el.className=cls;return el};
for(const book of english){
 const card=make('article','','pdf-card'),link=make('a','Read PDF →','read-btn');
 link.href='pdf-reader.html?doc='+book.id;
 card.append(make('div',book.category+' · '+book.pages+' pages','resource-type'),make('h3',book.title),make('p',book.description),link);grid.append(card);
}
const progressKey='bm10-english-revised-2026',selectedKey='bm10-english-chapter';
let done=new Set();
for(const [group,names] of window.englishBooks){
 const opt=document.createElement('optgroup');opt.label=group;
 for(const name of names)opt.append(new Option(name,name));picker.append(opt);
}
try{done=new Set(JSON.parse(localStorage.getItem(progressKey)||'[]'));const last=localStorage.getItem(selectedKey);if([...picker.options].some(o=>o.value===last))picker.value=last}catch{}
function chapterView(){
 const name=picker.value;choices.replaceChildren();mark.checked=done.has(name);
 for(const opt of picker.options)opt.textContent=(done.has(opt.value)?'✓ ':'')+opt.value;
 document.getElementById('doneCount').textContent=[...picker.options].filter(o=>done.has(o.value)).length+' / '+picker.options.length+' revised';
 for(const book of english){
  for(const c of window.boardMathsPdfNavigation[book.id].chapters){
   if(c.title!==name&&!(name==='Two Stories About Flying'&&['The Black Aeroplane','His First Flight'].includes(c.title))&&!(name==='Glimpses of India'&&['Coorg','A Baker from Goa','Tea from Assam'].includes(c.title)))continue;
   const a=make('a',(c.title===name?book.title:c.title+' · Mixed practice')+' · p. '+c.page+' →');a.href='pdf-reader.html?doc='+book.id+'&page='+c.page;choices.append(a);
  }
 }
 if(name==='Fog'){
  const d=document.createElement('details');d.append(make('summary','Check your answer'),make('p','The fog arrives silently, pauses as if it is watching the city and then moves away. Comparing it to a cat gives the mist a quiet, watchful presence. The short lines mirror the pauses in its movement.'));
  choices.append(make('strong','Original practice · Fog by Carl Sandburg'),make('p','How does the comparison with a cat help you picture the fog? Explain two details in 40–50 words.'),d);
 }
 try{localStorage.setItem(selectedKey,name)}catch{}
}
picker.onchange=chapterView;
mark.onchange=()=>{if(mark.checked)done.add(picker.value);else done.delete(picker.value);chapterView();try{localStorage.setItem(progressKey,JSON.stringify([...done]))}catch{document.getElementById('doneCount').textContent='Saved for this visit only'}};
chapterView();
