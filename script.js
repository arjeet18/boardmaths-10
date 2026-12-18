import {questions,chapters} from "./questions.js";
const $=id=>document.getElementById(id);
const key="boardmaths10-progress-v1";
let progress={};try{const parsed=JSON.parse(localStorage.getItem(key)||"{}");if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed))progress=parsed;}catch{}
let filtered=[],index=0,selected=null,showHint=false,showSolution=false;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(progress));}catch{}document.dispatchEvent(new Event('boardmaths:progress'));};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
$("chapter").innerHTML='<option value="all">All chapters</option>'+chapters.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
function stats(){const valid=Object.entries(progress).filter(([id,v])=>questions.some(q=>q.id===id)&&v&&Number.isInteger(v.choice));$("total").textContent=questions.length;$("attempted").textContent=valid.length;$("accuracy").textContent=valid.length?Math.round(valid.filter(([id,v])=>questions.find(q=>q.id===id).answer===v.choice).length/valid.length*100)+"%":"—";}
function filter(){filtered=questions.filter(q=>($("chapter").value==="all"||q.chapter===$("chapter").value)&&($("difficulty").value==="all"||q.difficulty===$("difficulty").value));index=0;selected=null;showHint=false;showSolution=false;render();}
function render(){stats();$("count").textContent=filtered.length?("Question "+(index+1)+" of "+filtered.length+" • "+filtered.length+" in this selection"):"No questions in this selection.";$("prev").disabled=index===0;$("next").disabled=index>=filtered.length-1;
if(!filtered.length){$("question-card").innerHTML="<h3>No questions available</h3><p>Try a different chapter or difficulty.</p>";return;}
const q=filtered[index],saved=progress[q.id];const answered=selected!==null||Boolean(saved);const choice=selected??saved?.choice;
$("question-card").innerHTML='<span class="pill">'+esc(q.chapter)+' • '+esc(q.difficulty)+'</span><h3>'+esc(q.question)+'</h3><div class="options">'+q.options.map((o,i)=>'<button type="button" class="option '+(answered?(i===q.answer?"correct":i===choice?"wrong":""):"")+'" data-choice="'+i+'" '+(answered?"disabled":"")+'>'+String.fromCharCode(65+i)+'. '+esc(o)+'</button>').join("")+'</div>'+(answered?'<p class="feedback" role="status">'+(choice===q.answer?"✓ Correct!":"Not quite — the correct answer is "+String.fromCharCode(65+q.answer)+".")+'</p>':'')+'<a class="notebook-link" href="notebook.html?id='+encodeURIComponent(q.id)+'">📖 Open full notebook solution →</a><div style="height:12px"></div><button type="button" class="secondary" id="hint">'+(showHint?"Hide hint":"Show hint")+'</button> <button type="button" class="secondary" id="solution">'+(showSolution?"Hide steps":"Show solution")+'</button>'+(showHint?'<p class="feedback hint">Hint: '+esc(q.hint)+'</p>':'')+(showSolution?'<div class="feedback"><strong>Step-by-step solution</strong><ol>'+q.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol></div>':'');
$("question-card").querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>{if(answered)return;selected=Number(b.dataset.choice);if(!progress[q.id]){progress[q.id]={choice:selected};save();}render();}));
$("hint").onclick=()=>{showHint=!showHint;render();};$("solution").onclick=()=>{showSolution=!showSolution;render();};
}
function move(n){index+=n;selected=null;showHint=false;showSolution=false;render();$("question-card").scrollIntoView({behavior:"smooth",block:"center"});}
$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);$("chapter").onchange=filter;$("difficulty").onchange=filter;$("reset").onclick=()=>{if(confirm("Clear your saved practice progress on this device?")){progress={};save();selected=null;render();}};filter();
