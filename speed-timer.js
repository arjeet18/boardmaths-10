import {questions} from "./practice-bank.js";

const key="boardmaths10-speed-v1";
const $=id=>document.getElementById(id);
const ids=new Set(questions.map(q=>q.id));
let records={};try{const v=JSON.parse(localStorage.getItem(key)||"{}");if(v&&typeof v==="object"&&!Array.isArray(v))records=v;}catch{}
let current=null,started=0,elapsed=0,ticking=null,completed=false;
const fmt=ms=>{const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");};
const save=()=>{try{localStorage.setItem(key,JSON.stringify(records));}catch{}document.dispatchEvent(new Event('boardmaths:timing'));};
function activeElapsed(){return elapsed+(started?Math.max(0,performance.now()-started):0);}
function refresh(){
const root=$("speed-tracker");if(!root||!current)return;
$("speed-clock").textContent=fmt(activeElapsed());
$("speed-start").disabled=Boolean(started);
$("speed-stop").disabled=!started;
$("speed-reset").disabled=!started&&!elapsed;
const target=Number($("speed-target").value);
const over=target>0&&activeElapsed()>target*60000;
$("speed-clock").classList.toggle("over-target",over);
const arr=Array.isArray(records[current])?records[current]:[];
const latest=arr.at(-1);
$("speed-history").textContent=arr.length?"Last: "+fmt(latest.ms)+" • Best: "+fmt(Math.min(...arr.map(a=>a.ms)))+" • Attempts: "+arr.length+(latest.correct===null?" • Accuracy not rated":latest.correct?" • Correct":" • Needs revision"):"No timed attempts yet.";
$("speed-rate").hidden=!latest||latest.correct!==null;
}
function stop(record=true){
if(started){elapsed=activeElapsed();started=0;}
if(ticking){clearInterval(ticking);ticking=null;}
if(record&&current&&elapsed>=1000){
const arr=Array.isArray(records[current])?records[current]:[];
arr.push({ms:Math.round(elapsed),correct:null,at:new Date().toISOString()});completed=true;
records[current]=arr.slice(-30);save();
}
refresh();
}
function bind(id){
if(!ids.has(id))return;
if(current!==id){stop(false);current=id;elapsed=0;started=0;completed=false;}
const root=$("speed-tracker");if(!root)return;
root.hidden=false;
$("speed-start").onclick=()=>{if(started)return;if(completed){elapsed=0;completed=false;}started=performance.now();ticking=setInterval(refresh,250);refresh();};
$("speed-stop").onclick=()=>stop(true);
$("speed-reset").onclick=()=>{stop(false);elapsed=0;completed=false;refresh();};
$("speed-correct").onclick=()=>rate(true);
$("speed-incorrect").onclick=()=>rate(false);
refresh();
}
function rate(correct){
const arr=records[current];if(!Array.isArray(arr)||!arr.length)return;
if(arr.at(-1).correct!==null)return;
arr.at(-1).correct=correct;save();refresh();
}
function showQuestion(){
const card=$("question-card");
const heading=card?.querySelector("h3");
if(!heading||!card.querySelector(".options")){stop(false);current=null;$("speed-history").textContent="Choose a question to begin timing.";return;}
const q=questions.find(q=>q.question===heading.textContent);
if(q)bind(q.id);
}
const observer=new MutationObserver(showQuestion);
observer.observe($("question-card"),{childList:true});
showQuestion();
