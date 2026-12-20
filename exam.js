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
function history(){const records=getHistory();$("exam-history").innerHTML=records.length?records.slice().reverse().map(x=>'<div class="exam-history-row"><span>'+esc(x.date)+' • '+esc(x.count)+' questions</span><strong>'+esc(x.score)+'/'+esc(x.total)+' marks • '+esc(fmt(x.elapsed))+'</strong></div>').join(""):"No completed sessions yet.";}
function duration(){return started?Date.now()-started:elapsed;}
function tick(){if(!started)return;const used=duration();$("exam-clock").textContent=fmt(limit?Math.max(0,limit-used):used);$("exam-time-label").textContent=limit?"Time remaining":"Time elapsed";if(limit&&used>=limit)finish(true);}
function figure(q,where){
 if(q.diagram){const fig=window.boardMathsDiagram(q);if(fig)where.append(fig)}
}
function render(){const q=selected[at];$("exam-progress").textContent="Question "+(at+1)+" of "+selected.length;$("exam-marks").textContent=q.marks+" mark"+(q.marks===1?"":"s");$("exam-chapter").textContent=(q.priority?'★ Priority · ':'')+q.chapter+" · "+(q.sourceType||"Original practice")+(q.sourceYear?" · "+q.sourceYear:"")+(q.sourceQuestion?" · "+(/^\d/.test(q.sourceQuestion)?"Q":"")+q.sourceQuestion:"");$("exam-question").textContent=q.question; $("exam-art").replaceChildren();figure(q,$("exam-art"));$("exam-prev").disabled=at===0;$("exam-next").disabled=at===selected.length-1;tick();}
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
function begin(){const category=$("exam-category").value;const count=Number($("exam-count").value);
 const pool=available();
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 pool.sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)||Number(b.priority)-Number(a.priority));
 selected=category==="all"?[]:pool.slice(0,count);if(category==="all"){const groups=[1,2,3,4,5].map(m=>pool.filter(q=>q.marks===m));while(selected.length<count&&groups.some(g=>g.length)){for(const g of groups){if(g.length&&selected.length<count)selected.push(g.shift());}}}if(!selected.length){alert("No questions match these filters. Try another chapter, marks or source.");return;}at=0;submitted=false;elapsed=0;const chosen=$("exam-limit").value;limit=chosen==="recommended"?selected.reduce((sum,q)=>sum+q.minutes,0)*60000:Number(chosen)*60000;started=Date.now();show("exam-session");render();clearInterval(timer);timer=setInterval(tick,250);}
function finish(auto=false){if(submitted||!selected.length)return;submitted=true;for(const q of selected)seen[q.id]=Date.now();try{localStorage.setItem(seenKey,JSON.stringify(seen))}catch{}elapsed=duration();started=0;clearInterval(timer);timer=null;show("exam-review");$("exam-review-list").innerHTML=selected.map((q,i)=>'<article class="exam-review-question"><h3>Q'+(i+1)+'. '+esc(q.question)+' <span>('+q.marks+' marks)</span></h3><details><summary>Show worked solution</summary><ol>'+q.solution.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>'+(q.answer?'<p><strong>Expected result</strong> '+esc(q.answer)+'</p>':'')+(q.why?'<p><strong>Why it works</strong> '+esc(q.why)+'</p>':'')+'</details><fieldset><legend>Tick each marking point you earned</legend>'+q.rubric.map((point,j)=>'<label class="exam-mark"><input type="checkbox" data-q="'+i+'" data-point="'+j+'"> <span>'+esc(point)+'</span></label>').join("")+'</fieldset></article>').join("");document.querySelectorAll(".exam-review-question").forEach((card,i)=>figure(selected[i],card.querySelector("details")));$("exam-review").dataset.timedOut=String(auto);window.scrollTo({top:0,behavior:"smooth"});}
function finalise(){let score=0,total=0;const breakdown=selected.map((q,i)=>{const points=q.rubric.length;const earned=[...document.querySelectorAll('input[data-q="'+i+'"]:checked')].length;score+=earned;total+=points;return {chapter:q.chapter,earned,points,marks:q.marks};});$("exam-score").textContent=score+"/"+total;$("exam-duration").textContent=fmt(elapsed);$("exam-percent").textContent=Math.round(score/total*100)+"%";$("exam-report-message").textContent=($("exam-review").dataset.timedOut==="true"?"Time limit reached. ":"")+"Review any marking points you missed before your next session.";$("exam-report-breakdown").innerHTML=breakdown.map((x,i)=>'<div class="exam-history-row"><span>Q'+(i+1)+' • '+esc(x.chapter)+'</span><strong>'+x.earned+'/'+x.points+' marks</strong></div>').join("");const records=getHistory();records.push({date:new Date().toLocaleDateString("en-IN"),count:selected.length,score,total,elapsed});try{localStorage.setItem(historyKey,JSON.stringify(records.slice(-20)));}catch{}history();show("exam-report");window.scrollTo({top:0,behavior:"smooth"});}
$("exam-begin").onclick=begin;$("exam-prev").onclick=()=>{if(at>0){at--;render();}};$("exam-next").onclick=()=>{if(at<selected.length-1){at++;render();}};$("exam-submit").onclick=()=>{if(confirm("Finish the session and reveal the worked solutions?"))finish();};$("exam-cancel").onclick=()=>{if(confirm("End this session without saving a score?")){clearInterval(timer);timer=null;started=0;selected=[];show("exam-setup");}};$("exam-finalise").onclick=finalise;$("exam-print").onclick=()=>window.print();$("exam-again").onclick=()=>{selected=[];show("exam-setup");window.scrollTo({top:0,behavior:"smooth"});};history();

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