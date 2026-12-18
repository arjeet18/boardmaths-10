import {questions} from "./questions.js";
const $=id=>document.getElementById(id);
const id=new URLSearchParams(location.search).get("id");
const q=questions.find(item=>item.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
if(!q){$("question-title").textContent="Question not found";$("teacher-text").textContent="Return to practice and choose a question.";for(const b of ["next-step","all-steps","restart","print"])$(b).disabled=true;}else{
$("question-title").textContent=q.question;$("chapter-name").textContent=q.chapter;$("given").textContent="Question: "+q.question;
let shown=0;const explanation=i=>i===0?"Begin by identifying the given values and choosing the relevant method.":i===q.steps.length-1?"This is the final calculation. Check the result against the question and include units where needed.":"Follow the calculation carefully. Make sure each equality follows from the previous line.";
function draw(){const lines=$("solution-lines");lines.innerHTML=q.steps.slice(0,shown).map(s=>"<li>"+esc(s)+"</li>").join("");$("page-counter").textContent=shown+" / "+q.steps.length+" steps";$("answer-box").hidden=shown!==q.steps.length;$("answer-box").textContent="Final answer: "+q.options[q.answer];$("next-step").disabled=shown===q.steps.length;$("teacher-text").textContent=shown===0?"Try solving it yourself, then reveal the first step.":explanation(shown-1)+"  "+q.steps[shown-1];}
$("next-step").onclick=()=>{shown=Math.min(q.steps.length,shown+1);draw();};$("all-steps").onclick=()=>{shown=q.steps.length;draw();};$("restart").onclick=()=>{shown=0;draw();};$("print").onclick=()=>{shown=q.steps.length;draw();window.print();};draw();}
const canvas=$("scratch"),ctx=canvas.getContext("2d");let drawing=false,last=null,erasing=false;
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};}
canvas.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse")return;drawing=true;canvas.setPointerCapture(e.pointerId);last=point(e);ctx.beginPath();ctx.arc(last.x,last.y,Number($("pen-size").value)/2,0,Math.PI*2);ctx.fillStyle=erasing?"#ffffff":$("pen-color").value;ctx.fill();});
canvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.lineWidth=Number($("pen-size").value)*(erasing?5:1);ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=erasing?"#ffffff":$("pen-color").value;ctx.stroke();last=p;});
for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,()=>{drawing=false;last=null;});
$("eraser").onclick=()=>{erasing=!erasing;$("eraser").setAttribute("aria-pressed",String(erasing));$("eraser").textContent=erasing?"Pen mode":"Eraser";};
$("clear").onclick=()=>{if(confirm("Clear your handwriting?"))ctx.clearRect(0,0,canvas.width,canvas.height);};
$("save-image").onclick=()=>{const out=document.createElement("canvas");out.width=canvas.width;out.height=canvas.height;const c=out.getContext("2d");c.fillStyle="#ffffff";c.fillRect(0,0,out.width,out.height);c.drawImage(canvas,0,0);const a=document.createElement("a");a.download="boardmaths-my-work.png";a.href=out.toDataURL("image/png");a.click();};
