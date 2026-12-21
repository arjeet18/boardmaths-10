import {examQuestions as originalQuestions} from "./exam-questions.js";
import {verifiedQuestions} from "./verified-questions.js";import {researchedQuestions} from "./researched-sqp-questions.js";import {checked2025Questions} from "./sqp-2025-26-checked.js";
import first from "./exam-set-0.js";
import second from "./exam-set-1.js";
import third from "./exam-set-2.js";
import fresh from "./exam-extra.js";
const examQuestions=[...fresh,...first,...second,...third,...verifiedQuestions,...researchedQuestions,...checked2025Questions,...originalQuestions.map(q=>({...q,sourceType:"Original practice · NCERT-aligned",sourceYear:"",sourceQuestion:"",sourceUrl:""}))].map(q=>{
 const kind=q.kind||(q.sourceUrl?'verified':'original');
 const chapter=q.chapter==='Pair of Linear Equations'?'Pair of Linear Equations in Two Variables':q.chapter;
 const solution=q.solution;
 // Each checkpoint covers a contiguous part of the solution, including the conclusion.
 const rubric=Array.from({length:q.marks},(_,i)=>solution.slice(Math.floor(i*solution.length/q.marks),Math.floor((i+1)*solution.length/q.marks)).join(' '));
 return {...q,chapter,kind,priority:q.priority||kind==='verified',minutes:q.marks*2,rubric,answer:q.answer||'',q:q.question};
});
const units={
 'Number systems':[6,'Real Numbers'],
 'Algebra':[20,'Polynomials','Quadratic Equations','Arithmetic Progressions','Pair of Linear Equations in Two Variables'],
 'Coordinate geometry':[6,'Coordinate Geometry'],
 'Geometry':[15,'Triangles','Circles'],
 'Trigonometry':[12,'Introduction to Trigonometry','Some Applications of Trigonometry'],
 'Mensuration':[10,'Areas Related to Circles','Surface Areas and Volumes'],
 'Statistics and probability':[11,'Statistics','Probability']
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=ms=>{const seconds=Math.max(0,Math.floor(ms/1000));return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");};
const historyKey="boardmaths10-exam-history-v1";
let selected=[],at=0,started=0,limit=0,timer=null,submitted=false,elapsed=0;
const panels=["exam-setup","exam-session","exam-review","exam-report"];
function show(id){for(const panel of panels)$(panel).hidden=panel!==id;}
function getHistory(){try{const data=JSON.parse(localStorage.getItem(historyKey)||"[]");return Array.isArray(data)?data:[];}catch{return [];}}
function history(){const records=getHistory();$("exam-history").innerHTML=records.length?records.slice().reverse().map(x=>'<div class="exam-history-row"><span>'+esc(x.date)+(Number.isInteger(x.paper)?" • Paper "+x.paper:"")+' • '+esc(x.count)+' questions</span><strong>'+esc(x.score)+'/'+esc(x.total)+' marks • '+esc(fmt(x.elapsed))+'</strong></div>').join(""):"No completed sessions yet.";}
function duration(){return started?Date.now()-started:elapsed;}
function tick(){if(!started)return;const used=duration();$("exam-clock").textContent=fmt(limit?Math.max(0,limit-used):used);$("exam-time-label").textContent=limit?"Time remaining":"Time elapsed";if(limit&&used>=limit)finish(true);}
function figure(q,where){
 if(q.diagram){const fig=window.boardMathsDiagram(q);if(fig)where.append(fig)}
}
function render(){const q=selected[at];
const pair=mock&&choices.get(at)
$('alternative').hidden=!pair
if(pair)$('alternative').textContent=(q===pair[0]?'Option A selected · Switch to B':'Option B selected · Switch to A')
if(mock&&started)saveMock()

const picker=$("paper-jump")
if(picker){
 picker.hidden=!mock
 if(mock)picker.value=String(at)
 $('save-exam').dataset.ref=q.id
 $('save-exam').textContent='☆ Save question'
}$("exam-progress").textContent=(mock?"Paper "+paperNumber+" · Section "+section(at)+" · ":"")+"Question "+(at+1)+" of "+selected.length;$("exam-marks").textContent=q.marks+" mark"+(q.marks===1?"":"s");$("exam-chapter").textContent=(q.priority?'★ Priority · ':'')+q.chapter+" · "+(q.sourceType||"Original practice")+(q.sourceYear?" · "+q.sourceYear:"")+(q.sourceQuestion?" · "+(/^\d/.test(q.sourceQuestion)?"Q":"")+q.sourceQuestion:"");$("exam-question").textContent=q.question; $("exam-art").replaceChildren();figure(q,$("exam-art"));$("exam-prev").disabled=at===0;$("exam-next").disabled=at===selected.length-1;tick();}
const seenKey="bm10-exam-last-v2";
let seen={};try{seen=JSON.parse(localStorage.getItem(seenKey)||'{}')||{}}catch{}
function available(){
 const cat=$('exam-category').value,c=$('exam-chapter-filter').value,s=$('exam-source-filter').value,u=units[$('exam-unit').value];
 return examQuestions.filter(q=>(cat==='all'||q.marks===Number(cat))&&(c==='all'||q.chapter===c)&&(s==='all'||(s==='new'&&q.fresh)||s===q.kind||(s==='latest'&&q.sourceYear==='2026–27'))&&(!u||u.includes(q.chapter))&&(!$('exam-priority').checked||q.priority));
}
function preview(){
 const pool=available(),n=Math.min(pool.length,Number($('exam-count').value));
 $('exam-begin').disabled=!n;
 $('exam-preview').textContent=n?pool.length+' available · '+pool.filter(q=>q.priority).length+' starred · '+n+' in this session.':'No matches. Change a filter or clear Priority only.';
 $('exam-numbers').textContent=[1,2,3,4,5].map(m=>m+' mark'+(m===1?'':'s')+' · '+pool.filter(q=>q.marks===m).length).join('   /   ');
}
let mock=false
const section=n=>n<20?'A':n<25?'B':n<31?'C':n<35?'D':'E'
const paper=["plus-1-0","plus-1-2","plus-1-3","plus-1-4","plus-1-6","plus-1-8","plus-1-12","plus-1-13","plus-1-10","plus-1-11","plus-1-18","plus-1-14","plus-1-16","plus-1-20","plus-1-22","plus-1-24","plus-1-26","plus-1-27","paper-246","sqp-2023-20","plus-2-2","plus-2-10","plus-2-19","plus-2-14","plus-2-22","plus-3-5","plus-3-18","plus-3-15","plus-3-20","plus-3-22","plus-3-25","plus-5-1","plus-5-7","plus-5-18","plus-5-16","plus-4-0","plus-4-2","plus-4-7"]
const mockPapers=[paper,...[["sqp27-1","sqp-2023-4","sqp-2023-6","sqp-2023-7","sqp-2024-5","sqp-2024-6","sqp-2024-8","sqp-2024-9","cbse-sqp-2025-26-2","paper-78","paper-29","paper-82","paper-193","paper-264","paper-13","paper-242","paper-22","paper-165","paper-170","plus-1-15","sqp27-21a","sqp27-25","paper-197","plus-2-1","plus-2-3","paper-287","paper-109","paper-249","plus-3-9","plus-3-11","plus-3-24","paper-162","paper-261","plus-5-6","plus-5-8","paper-281","paper-259","paper-282"],["sqp27-7","sqp27-15","sqp-2023-5","cbse-sqp-2025-26-1","cbse-sqp-2025-26-9","paper-80","paper-81","paper-151","paper-19","paper-195","paper-26","paper-265","paper-2","paper-71","paper-95","paper-38","unit-13","plus-1-5","plus-1-7","plus-1-19","paper-104","plus-2-8","plus-2-9","plus-2-16","plus-2-18","cbse-sqp-2025-26-28","paper-275","paper-53","paper-290","plus-3-2","plus-3-4","focus-H","plus-5-0","plus-5-19","plus-5-26","paper-260","paper-297","plus-4-5"],["e1","e2","sqp27-5","sqp27-6","sqp27-11","sqp-2023-1","cbse-sqp-2025-26-8","paper-76","paper-77","paper-27","paper-20","paper-194","paper-226","paper-3","paper-192","focus-17","plus-1-9","plus-1-21","plus-1-23","plus-1-25","e4","paper-267","paper-89","paper-112","plus-2-26","paper-203","paper-52","paper-258","paper-128","paper-206","plus-3-17","sqp27-32","plus-5-10","plus-5-13","plus-5-25","paper-294","paper-283","plus-4-3"],["sqp27-13","cbse-sqp-2025-26-3","cbse-sqp-2025-26-6","paper-39","paper-154","paper-93","paper-191","paper-266","paper-231","paper-16","paper-34","paper-97","paper-21","paper-153","paper-164","focus-3","focus-4","unit-12","plus-1-1","plus-1-17","sqp-2022-24","plus-2-11","plus-2-12","plus-2-13","plus-2-17","cbse-sqp-2025-26-31-A-","paper-208","paper-189","paper-250","plus-3-8","plus-3-27","sqp27-34a","paper-66","unit-0","plus-5-2","sqp27-36","paper-296","plus-4-6"]]]
let paperNumber=1
function updatePapers(){
 const previous=getHistory()
 const menu=$('mock-choice')
 for(const option of menu.options){
  const n=Number(option.value)+1
  const last=previous.slice().reverse().find(x=>x.paper===n)
  option.textContent='Mock paper '+n+(last?' · Last score '+last.score+'/80':'')
 }
}
updatePapers()
const activeKey='bm10-active-mock-1'
const choices=new Map()
function prepareChoices(){
 choices.clear()
 const used=new Set(selected.map(q=>q.id))
 for(const [start,end] of [[20,25],[25,31],[31,35],[35,38]]){
  let left=start===35?3:2
  for(let i=start;i<end&&left;i++){
   const q=selected[i]
   const alt=examQuestions.find(x=>x.chapter===q.chapter&&x.marks===q.marks&&!used.has(x.id)&&x.question!==q.question)
   if(alt){choices.set(i,[q,alt]);used.add(alt.id);left--}
  }
 }
}
$('alternative').onclick=()=>{
 const pair=choices.get(at)
 if(mock&&pair){selected[at]=selected[at]===pair[0]?pair[1]:pair[0];render()}
}
function readMock(){try{return JSON.parse(localStorage.getItem(activeKey))}catch{return null}}
function saveMock(){
 try{localStorage.setItem(activeKey,JSON.stringify({paperNumber,started,at,options:[...choices].filter(([i,p])=>p[1]===selected[i]).map(([i])=>i)}))}
 catch{$('exam-progress').title='Storage unavailable'}
}
function clearMock(){
 if(!mock)return
 try{if(readMock()?.started===started)localStorage.removeItem(activeKey)}catch{}
 $('resume-paper').hidden=true
 $('resume-note').textContent=''
}
const pending=readMock()
if(pending&&mockPapers[pending.paperNumber-1]&&Number.isInteger(pending.at)&&pending.at>=0&&pending.at<38&&Number.isFinite(pending.started)&&Array.isArray(pending.options)){
 $('resume-paper').hidden=false
 $('resume-paper').textContent='Resume paper '+pending.paperNumber+' · Q'+(pending.at+1)
 $('resume-note').textContent='The original deadline still applies. Expired papers open for marking.'
 $('resume-paper').onclick=()=>{$('mock-choice').value=String(pending.paperNumber-1);startPaper(pending)}
}
function launch(resume){

 at=resume?.at??0;submitted=false;elapsed=0;started=resume?.started??Date.now();show('exam-session');clearInterval(timer);timer=setInterval(tick,250);render()
 window.scrollTo(0,0)
}
function startPaper(resume){
 if(!resume&&readMock()&&!confirm('Replace your unfinished mock with a new attempt?'))return
 paperNumber=Number($('mock-choice').value)+1
 selected=mockPapers[paperNumber-1].map(id=>examQuestions.find(q=>q.id===id))
 if(selected.some(q=>!q)||selected.reduce((s,q)=>s+q.marks,0)!==80){alert('Please refresh the page to update your question bank.');return}
 mock=true;limit=180*60000
 prepareChoices()
 for(const n of resume?.options||[])if(choices.has(n))selected[n]=choices.get(n)[1]
 $('paper-jump').innerHTML=selected.map((q,n)=>'<option value="'+n+'">'+section(n)+' · Q'+(n+1)+' · '+q.marks+'M</option>').join('')
 launch(resume)
}
function begin(){mock=false;const category=$("exam-category").value;const count=Number($("exam-count").value);
 const pool=available();
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 pool.sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)||Number(b.priority)-Number(a.priority));
 selected=category==="all"?[]:pool.slice(0,count);if(category==="all"){const groups=[1,2,3,4,5].map(m=>pool.filter(q=>q.marks===m));while(selected.length<count&&groups.some(g=>g.length)){for(const g of groups){if(g.length&&selected.length<count)selected.push(g.shift());}}}if(!selected.length){alert("No questions match these filters. Try another chapter, marks or source.");return;}at=0;submitted=false;elapsed=0;const chosen=$("exam-limit").value;limit=chosen==="recommended"?selected.reduce((sum,q)=>sum+q.minutes,0)*60000:Number(chosen)*60000;launch();}
function finish(auto=false){if(submitted||!selected.length)return;submitted=true;clearMock();for(const q of selected)seen[q.id]=Date.now();try{localStorage.setItem(seenKey,JSON.stringify(seen))}catch{}elapsed=duration();started=0;clearInterval(timer);timer=null;show("exam-review");$("exam-review-list").innerHTML=selected.map((q,i)=>'<article class="exam-review-question"><h3>Q'+(i+1)+'. '+esc(q.question)+' <span>('+q.marks+' marks)</span></h3><details><summary>Show worked solution</summary><ol>'+q.solution.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>'+(q.answer?'<p><strong>Expected result</strong> '+esc(q.answer)+'</p>':'')+(q.why?'<p><strong>Why it works</strong> '+esc(q.why)+'</p>':'')+'</details><fieldset><legend>Tick each marking point you earned</legend>'+q.rubric.map((point,j)=>'<label class="exam-mark"><input type="checkbox" data-q="'+i+'" data-point="'+j+'"> <span>'+esc(point)+'</span></label>').join("")+'</fieldset></article>').join("");document.querySelectorAll(".exam-review-question").forEach((card,i)=>figure(selected[i],card.querySelector("details")));$("exam-review").dataset.timedOut=String(auto);window.scrollTo({top:0,behavior:"smooth"});}
function finalise(){let score=0,total=0;const breakdown=selected.map((q,i)=>{const points=q.rubric.length;const earned=[...document.querySelectorAll('input[data-q="'+i+'"]:checked')].length;score+=earned;total+=points;return {chapter:q.chapter,earned,points,marks:q.marks};});$("exam-score").textContent=score+"/"+total;$("exam-duration").textContent=fmt(elapsed);$("exam-percent").textContent=Math.round(score/total*100)+"%";$("exam-report-message").textContent=(mock?"Paper "+paperNumber+" · ":"")+($("exam-review").dataset.timedOut==="true"?"Time limit reached. ":"")+"Review any marking points you missed before your next session.";$("exam-report-breakdown").innerHTML=breakdown.map((x,i)=>'<div class="exam-history-row"><span>Q'+(i+1)+' • '+esc(x.chapter)+'</span><strong>'+x.earned+'/'+x.points+' marks</strong></div>').join("");const totals=new Map()
for(const {chapter,earned,points} of breakdown)totals.set(chapter,(totals.get(chapter)||0)+points-earned)
const gaps=[...totals].filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
if(gaps.length)$('exam-report-message').textContent+=' Marks lost by chapter — '+gaps.map(([name,n])=>name+' ('+n+')').join(', ')
const records=getHistory();records.push({...(mock?{paper:paperNumber}:{}),date:new Date().toLocaleDateString("en-IN"),count:selected.length,score,total,elapsed});try{localStorage.setItem(historyKey,JSON.stringify(records.slice(-20)));}catch{}history();updatePapers();show("exam-report");window.scrollTo({top:0,behavior:"smooth"});}
$("exam-mock").onclick=()=>startPaper();
$("paper-jump").onchange=e=>{at=Number(e.target.value);render()}
const savedId=new URLSearchParams(location.search).get('saved')
const savedQ=examQuestions.find(q=>q.id===savedId)
if(savedQ){selected=[savedQ];limit=0;launch()}
$("exam-begin").onclick=begin;$("exam-prev").onclick=()=>{if(at>0){at--;render();}};$("exam-next").onclick=()=>{if(at<selected.length-1){at++;render();}};$("exam-submit").onclick=()=>{if(confirm("Finish the session and reveal the worked solutions?"))finish();};$("exam-cancel").onclick=()=>{if(confirm("End this session without saving a score?")){clearMock();clearInterval(timer);timer=null;started=0;selected=[];show("exam-setup");}};$("exam-finalise").onclick=finalise;$("exam-print").onclick=()=>window.print();$("exam-again").onclick=()=>{selected=[];show("exam-setup");window.scrollTo({top:0,behavior:"smooth"});};history();

$("exam-chapter-filter").innerHTML='<option value="all">All chapters</option>'+[...new Set(examQuestions.map(q=>q.chapter))].sort().map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
if(new URLSearchParams(location.search).get("source")==="new")$("exam-source-filter").value="new";
const preselected=new URLSearchParams(location.search).get("marks");if(["1","2","3","4","5"].includes(preselected))$("exam-category").value=preselected;

$('exam-unit').innerHTML+='<option value="Algebra">Algebra · 20/80</option>'+Object.entries(units).filter(([u])=>u!=='Algebra').map(([u,[n]])=>'<option value="'+u+'">'+u+' · '+n+'/80</option>').join('');
$('exam-setup').addEventListener('change',e=>{
 if(e.target.id==='exam-unit')$('exam-chapter-filter').value='all';
 if(e.target.id==='exam-chapter-filter')$('exam-unit').value='all';
 preview();
});
preview();