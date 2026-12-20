import {questions} from "./practice-bank.js";
import {addFigure} from "./practice-bank.js";
import {lessons} from "./lessons.js";
const $=id=>document.getElementById(id);
const id=new URLSearchParams(location.search).get("id");
const q=questions.find(item=>item.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if(!q){$("question-title").textContent="Question not found";$("teacher-text").textContent="Return to practice and choose a question.";for(const b of ["next-step","all-steps","restart","print"])$(b).disabled=true;}else{
$("question-title").textContent=q.question;$("chapter-name").textContent=q.chapter;$("given").textContent="Question: "+q.question;
addFigure(q,$("question-title"));const lesson=lessons[q.id];const steps=lesson?.steps??q.steps.map(s=>[s,q.why||"Review this calculation."]);$("given").textContent=(lesson?.given??q.question)+" | Method: "+(lesson?.method??"Worked solution");let shown=0;let helpStep=null;
function extra(i){
const line=steps[i][0],why=steps[i][1];
return "STEP "+(i+1)+" — "+line+"\n\nWHY: "+why+"\n\n"+(i>0?"PREVIOUS LINE: "+steps[i-1][0]+"\n\n":"")+"CHECK YOUR WORK: Read each sign, exponent, and unit. "+(i===steps.length-1?(lesson?.mistake||q.why):"Next, we will write: "+steps[i+1][0]);
}
function draw(){
const lines=$("solution-lines");
lines.innerHTML=steps.slice(0,shown).map((step,i)=>'<li><div class="step-line"><span class="step-number">'+(i+1)+'.</span><span class="step-writing">'+esc(step[0])+'</span></div><button type="button" class="step-help" data-help="'+i+'" aria-expanded="'+(helpStep===i)+'" title="Not getting this step? Tap for more explanation" aria-label="Not getting step '+(i+1)+'? Explain in detail">?</button>'+(helpStep===i?'<div class="step-deep"><strong>Extra explanation</strong><p>'+esc(extra(i)).replace(/\n/g,"<br>")+'</p></div>':"")+'</li>').join("");
lines.querySelectorAll("[data-help]").forEach(button=>button.onclick=()=>{const i=Number(button.dataset.help);helpStep=helpStep===i?null:i;draw();});
$("page-counter").textContent=shown+" / "+steps.length+" steps";
$("answer-box").hidden=shown!==steps.length;
$("answer-box").textContent=q.written?"Key idea · "+q.why:"Final answer: "+q.options[q.answer];
$("next-step").disabled=shown===steps.length;
$("teacher-text").textContent=helpStep!==null?extra(helpStep):shown===0?"Try solving it yourself, then reveal the first step.":steps[shown-1][1]+"\n\nNotebook line: "+steps[shown-1][0]+(shown===steps.length&&lesson?"\n\nCommon mistake to avoid: "+(lesson?.mistake??""):"");
}
$("next-step").onclick=()=>{shown=Math.min(steps.length,shown+1);helpStep=null;draw();};
$("all-steps").onclick=()=>{shown=steps.length;helpStep=null;draw();};
$("restart").onclick=()=>{shown=0;helpStep=null;draw();};
$("print").onclick=()=>{shown=steps.length;helpStep=null;draw();window.print();};
draw();}
const canvas=$("scratch"),ctx=canvas.getContext("2d");let drawing=false,last=null,erasing=false;
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};}
canvas.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;drawing=true;canvas.setPointerCapture(e.pointerId);last=point(e);ctx.beginPath();ctx.arc(last.x,last.y,Number($("pen-size").value)/2,0,Math.PI*2);ctx.fillStyle=erasing?"#ffffff":$("pen-color").value;ctx.fill();});
canvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.lineWidth=Number($("pen-size").value)*(erasing?5:1);ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=erasing?"#ffffff":$("pen-color").value;ctx.stroke();last=p;});
for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,()=>{drawing=false;last=null;});
$("eraser").onclick=()=>{erasing=!erasing;$("eraser").setAttribute("aria-pressed",String(erasing));$("eraser").textContent=erasing?"Pen mode":"Eraser";};
$("clear").onclick=()=>{if(confirm("Clear your handwriting?"))ctx.clearRect(0,0,canvas.width,canvas.height);};
$("save-image").onclick=()=>{const out=document.createElement("canvas");out.width=canvas.width;out.height=canvas.height;const c=out.getContext("2d");c.fillStyle="#ffffff";c.fillRect(0,0,out.width,out.height);c.drawImage(canvas,0,0);const a=document.createElement("a");a.download="boardmaths-my-work.png";a.href=out.toDataURL("image/png");a.click();};
