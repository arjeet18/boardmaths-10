import {questions,chapters} from "./practice-bank.js";

const $=id=>document.getElementById(id);
const read=key=>{try{const v=JSON.parse(localStorage.getItem(key)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}catch{return {};}};
const fmt=ms=>{const s=Math.round(ms/1000);return s>=60?Math.floor(s/60)+"m "+(s%60)+"s":s+"s";};
const validTime=a=>a&&Number.isFinite(a.ms)&&a.ms>=1000&&a.ms<86400000;
function renderDashboard(){
const progress=read("boardmaths10-progress-v1"),timed=read("boardmaths10-speed-v1");
const attempted=questions.filter(q=>Number.isInteger(progress[q.id]?.choice)&&progress[q.id].choice>=0&&progress[q.id].choice<q.options.length);
const correct=attempted.filter(q=>progress[q.id].choice===q.answer).length;
const attempts=questions.flatMap(q=>(Array.isArray(timed[q.id])?timed[q.id]:[]).filter(validTime).map(a=>({...a,chapter:q.chapter,id:q.id})));
const rated=attempts.filter(a=>typeof a.correct==="boolean");
$("dash-solved").textContent=attempted.length+"/"+questions.length;
$("dash-accuracy").textContent=attempted.length?Math.round(correct/attempted.length*100)+"%":"—";
$("dash-avg").textContent=attempts.length?fmt(attempts.reduce((sum,a)=>sum+a.ms,0)/attempts.length):"—";
$("dash-best").textContent=attempts.length?fmt(Math.min(...attempts.map(a=>a.ms))):"—";
$("dash-note").textContent="First-answer accuracy uses the practice MCQ answers. Speed statistics use "+attempts.length+" saved stopwatch attempt"+(attempts.length===1?"":"s")+". "+(rated.length?"Rated timed attempts: "+rated.filter(a=>a.correct).length+"/"+rated.length+" correct.":"Timed correctness has not been rated yet.");
const chaptersWithData=chapters.map(chapter=>{
const qs=questions.filter(q=>q.chapter===chapter),done=qs.filter(q=>attempted.includes(q)),right=done.filter(q=>progress[q.id].choice===q.answer);
const chapterAttempts=attempts.filter(a=>a.chapter===chapter);
return {chapter,total:qs.length,done:done.length,right:right.length,avg:chapterAttempts.length?chapterAttempts.reduce((s,a)=>s+a.ms,0)/chapterAttempts.length:null};
});
$("dash-chapters").innerHTML=chaptersWithData.map(c=>{
const pct=c.done?Math.round(c.right/c.done*100):0;
return '<div class="dash-chapter"><div class="dash-chapter-head"><strong>'+escapeHTML(c.chapter)+'</strong><span>'+c.done+'/'+c.total+' solved • '+(c.done?pct+"%":"No accuracy yet")+'</span></div><div class="dash-bar" role="progressbar" aria-label="'+escapeHTML(c.chapter)+' correct answers as percentage of all chapter questions" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(c.right/c.total*100)+'"><span style="width:'+Math.round(c.right/c.total*100)+'%"></span></div><small>'+c.right+' correct of '+c.total+' available • '+(c.avg===null?"No timed attempts":"Avg "+fmt(c.avg))+'</small></div>';
}).join("");
const weak=chaptersWithData.filter(c=>c.done&&c.right<c.done).sort((a,b)=>(a.right/a.done)-(b.right/b.done));
const untried=chaptersWithData.filter(c=>!c.done);
const suggestion=weak.length?"Revise "+weak[0].chapter+" — you missed "+(weak[0].done-weak[0].right)+" of "+weak[0].done+" attempted question(s) there.":untried.length?"Try "+untried[0].chapter+" next — you haven't answered its practice questions yet.":"You've attempted all current questions. Review your solutions and try improving accuracy and time.";
$("dash-recommendation").textContent=suggestion;
$("dash-empty").hidden=Boolean(attempted.length||attempts.length);
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
window.addEventListener("storage",renderDashboard);
document.addEventListener("boardmaths:progress",renderDashboard);
document.addEventListener("boardmaths:timing",renderDashboard);
$("dash-refresh").addEventListener("click",renderDashboard);
renderDashboard();
