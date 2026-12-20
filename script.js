import {questions,chapters} from "./practice-bank.js";
import {addFigure} from "./practice-bank.js";
const $=id=>document.getElementById(id);
const key="boardmaths10-progress-v1";
const mistakesKey="boardmaths10-mistakes-v1";
const recordMistake=(id,correct)=>{try{const data=JSON.parse(localStorage.getItem(mistakesKey)||"{}");const entry=data[id]||{wrong:0,retries:0,mastered:false};if(correct){entry.retries++;entry.mastered=true;}else{entry.wrong++;entry.mastered=false;}entry.lastAttempt=new Date().toISOString();data[id]=entry;localStorage.setItem(mistakesKey,JSON.stringify(data));}catch{}};
let progress={};try{const parsed=JSON.parse(localStorage.getItem(key)||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))progress=parsed;}catch{}
let filtered=[],index=0,selected=null,showHint=false,showSolution=false;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(progress));}catch{}document.dispatchEvent(new Event('boardmaths:progress'));};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
$("chapter").innerHTML='<option value="all">All chapters</option>'+chapters.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
function stats(){const valid=Object.entries(progress).filter(([id,v])=>questions.some(q=>q.id===id)&&v&&Number.isInteger(v.choice));$("total").textContent=questions.length;$("attempted").textContent=valid.length;$("accuracy").textContent=valid.length?Math.round(valid.filter(([id,v])=>questions.find(q=>q.id===id).answer===v.choice).length/valid.length*100)+"%":"—";}
const resumeKey='bm10-last-practice';
const resumeLink=$('resume-link');
function updateResume(q){
 if(!resumeLink)return;
 resumeLink.hidden=!q;
 if(!q)return;
 resumeLink.href='./index.html?id='+encodeURIComponent(q.id)+'#practice';
 resumeLink.querySelector('small').textContent=q.chapter+' · '+q.question.slice(0,90)+(q.question.length>90?'…':'');
}
try{const last=localStorage.getItem(resumeKey);updateResume(questions.find(q=>q.id===last))}catch{}
function rememberQuestion(){
 const q=filtered[index];if(!q)return;
 updateResume(q);
 try{localStorage.setItem(resumeKey,q.id)}catch{}
}
let target=new URLSearchParams(location.search).get('id');
const initial=questions.find(q=>q.id===target);
if(initial)$('chapter').value=initial.chapter;
function filter(){filtered=questions.filter(q=>(!$("priority").checked||q.priority)&&($("chapter").value==="all"||q.chapter===$("chapter").value)&&($("difficulty").value==="all"||q.difficulty===$("difficulty").value));$("jump").innerHTML=filtered.map((q,i)=>'<option value="'+i+'">'+(q.priority?'★ ':'')+(i+1)+' · '+(q.written?q.marks+'m':'MCQ')+'</option>').join('');
$("jump").disabled=!filtered.length;index=0;if(target){const found=filtered.findIndex(q=>q.id===target);if(found>=0)index=found;target=null;}selected=null;showHint=false;showSolution=false;render();}
function render(){stats();$("jump").value=String(index);$("count").textContent=filtered.length?("Question "+(index+1)+" of "+filtered.length+" • "+filtered.length+" in this selection"):"No questions in this selection.";$("prev").disabled=index===0;$("next").disabled=index>=filtered.length-1;
if(!filtered.length){$("question-card").innerHTML="<h3>No questions available</h3><p>Try another difficulty or turn off Priority only.</p>";return;}
const q=filtered[index],saved=progress[q.id];const answered=selected!==null||Boolean(saved);const choice=selected??saved?.choice;
$("question-card").innerHTML=(q.priority?'<p class="practice-star">★ Priority · '+esc(q.priority)+'</p> ':'')+'<span class="pill">'+esc(q.chapter)+' • '+esc(q.difficulty)+(q.written?' · '+q.marks+' mark'+(q.marks===1?'':'s'):' · MCQ')+'</span><h3>'+esc(q.question)+'</h3><div class="options">'+(q.written?'<small>'+esc(q.source)+'</small>':q.options.map((o,i)=>'<button type="button" class="option '+(answered?(i===q.answer?"correct":i===choice?"wrong":""):"")+'" data-choice="'+i+'" '+(answered?"disabled":"")+'>'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join(""))+'</div>'+(q.written?(answered?'<p role="status">'+(choice===0?'✓ Self-checked as correct':'Saved for more practice')+'</p>':'') : answered?'<p class="feedback" role="status">'+(choice===q.answer?"✓ Correct!":"Not quite — the correct answer is "+String.fromCharCode(65+q.answer)+".")+'</p>':'')+'<a class="notebook-link" href="notebook.html?id='+encodeURIComponent(q.id)+'">📖 Open full notebook solution →</a><div style="height:12px"></div><button type="button" class="secondary" id="hint">'+(showHint?"Hide hint":"Show hint")+'</button> <button type="button" class="secondary" id="solution">'+(showSolution?"Hide steps":q.written?"Check my work":"Show solution")+'</button>'+(showHint?'<p class="feedback hint">Hint: '+esc(q.hint)+'</p>':'')+(showSolution?'<div class="feedback"><strong>Step-by-step solution</strong><ol>'+q.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>'+(q.written?'<p><strong>Why it works</strong> '+esc(q.why)+'</p><p>Compare your work, then rate it.</p>'+q.options.map((o,i)=>'<button class="secondary" type="button" data-choice="'+i+'">'+o+'</button>').join(' '):'')+'</div>':'');
$("question-card").dataset.ref=q.id;
$("question-card").insertAdjacentHTML('beforeend',' <button type="button" class="secondary" id="save-practice">☆ Save question</button>');
addFigure(q,$("question-card").querySelector("h3"));
$("question-card").querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>{if(answered&&!q.written)return;selected=Number(b.dataset.choice);recordMistake(q.id,selected===q.answer);if(q.written||!progress[q.id]){progress[q.id]={choice:selected};save();}render();}));
$("hint").onclick=()=>{showHint=!showHint;render();};$("solution").onclick=()=>{showSolution=!showSolution;render();};
}
function move(n){index+=n;rememberQuestion();selected=null;showHint=false;showSolution=false;render();$("question-card").scrollIntoView({behavior:"smooth",block:"center"});}
$("question-card").addEventListener("click",rememberQuestion,true);
for(const id of ["priority","chapter","difficulty"])$(id).addEventListener("change",()=>queueMicrotask(rememberQuestion));
$("priority").onchange=filter;$("jump").onchange=()=>move(Number($("jump").value)-index);$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);$("chapter").onchange=filter;$("difficulty").onchange=filter;$("reset").onclick=()=>{if(confirm("Clear your saved practice progress on this device?")){progress={};try{localStorage.removeItem(resumeKey)}catch{}updateResume(null);save();selected=null;render();}};filter();
