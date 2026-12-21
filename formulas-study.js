(()=>{"use strict";
const cards=window.FORMULA_CARDS||[],key="boardmaths10-formulas-v1";
// Keep original IDs for bookmarks, quiz ratings and progress.
const additions = [
[2,"HCF and LCM from prime powers","For each prime, use the smaller exponent for HCF and the larger for LCM.","A missing prime has exponent 0.","12 = 2² × 3 and 18 = 2 × 3².\nHCF = 2 × 3 = 6\nLCM = 2² × 3² = 36"],
[3,"Sum of reciprocal zeroes","1/α + 1/β = (α + β)/(αβ) = −b/c","For ax² + bx + c, both a and c must be nonzero.","For x² − x − 4, α + β = 1 and αβ = −4.\n1/α + 1/β − αβ = 1/(−4) − (−4)\n= −1/4 + 4 = 15/4"],
[3,"Sum of squares of zeroes","α² + β² = (α + β)² − 2αβ","The middle term in the expansion is 2αβ.","For x² − 5x + 6, the sum is 5 and the product is 6.\nα² + β² = 5² − 2 × 6 = 13"],
[4,"Solving a sum and a difference","If x + y = p and x − y = q,\nx = (p + q)/2 and y = (p − q)/2.","Keep the order of subtraction consistent.","x + y = 11 and x − y = 3.\nAdding gives 2x = 14, so x = 7.\nThen y = 11 − 7 = 4."],
[5,"Finding a parameter for equal roots","For ax² + bx + c = 0 with a ≠ 0,\nequal roots require b² = 4ac.\nThe repeated root is −b/(2a).","Check that your parameter keeps the equation quadratic.","For x² − 6x + k = 0, 36 = 4k.\nHence k = 9 and the repeated root is 3."],
[7,"AP term counted from the end","If the last term is L, the kth term from the end is L − (k − 1)d.","Moving backwards subtracts the common difference.","In 3, 7, …, 39 the fourth term from the end is 39 − 3 × 4 = 27."],
[7,"Recovering a term from partial sums","aₙ = Sₙ − Sₙ₋₁ for n ≥ 2, and a₁ = S₁.","Subtract the sum of all earlier terms.","If Sₙ = n² + 2n, then S₅ = 35 and S₄ = 24.\na₅ = 35 − 24 = 11."],
[9,"Parallel lines and the scale factor","For DE ∥ BC with D on AB and E on AC,\nAD/AB = AE/AC = DE/BC.","Match each side of the smaller triangle to the full corresponding side.","If AD = 4, AB = 6 and BC = 9,\nDE = (4/6) × 9 = 6.","bpt"],
[11,"Distance from the coordinate axes","For P(x, y), distance from the x-axis is |y| and from the y-axis is |x|.","Distances are always nonnegative.","P(−3, 5) is 5 units from the x-axis and 3 units from the y-axis."],
[14,"Finding cosine and tangent from sine","For acute θ, cos θ = √(1 − sin² θ)\nand tan θ = sin θ / cos θ.","Take the positive square root for an acute angle.","If sin θ = 3/5, then cos θ = √(1 − 9/25) = 4/5.\ntan θ = (3/5)/(4/5) = 3/4."],
[17,"Height above ground from eye level","H = e + d tan θ","e is eye height, d is horizontal distance and θ is elevation from the horizontal on level ground.","With e = 1.5 m, d = 20 m and θ = 45°,\nH = 1.5 + 20 × 1 = 21.5 m."],
[18,"Quadrilateral around a circle","If all four sides of ABCD touch the same inscribed circle,\nAB + CD = BC + DA.","Split each side at its contact point. The two tangent lengths from each vertex are equal.","If AB = 7, BC = 6 and CD = 5,\nDA = 7 + 5 − 6 = 6."],
[20,"Wheel revolutions without slipping","Number of turns = distance travelled / (2πr)","Use the same units for distance and radius.","A wheel of radius 35 cm travels 22 m.\nUsing π = 22/7, one turn covers 220 cm.\nTurns = 2200/220 = 10."],
[22,"Capsule with two hemispherical ends","Outer area = 2πrh + 4πr²\nVolume = πr²h + (4/3)πr³","h is the cylindrical length only. The circular joins are internal.","For total length 10 cm and radius 3 cm, h = 10 − 6 = 4 cm.\nArea = 24π + 36π = 60π cm².\nVolume = 36π + 36π = 72π cm³."],
[25,"Missing frequency from a known mean","If the missing frequency is f at class mark x,\nf = (S − MN)/(M − x).","M is the mean. S and N are the known weighted sum and known frequency total. This requires M ≠ x.","Known groups have S = 70 and N = 10. If M = 8 and x = 10,\n8(10 + f) = 70 + 10f.\n10 = 2f, so f = 5."],
[28,"At least one success","P(at least one) = 1 − P(none)","Count the outcomes with no successes first.","For three independent fair coin tosses, only TTT has no heads.\nP(at least one head) = 1 − 1/8 = 7/8."]
];
additions.forEach(([source,title,formula,tip,example,figure],i)=>{
  cards.push({id:85+i,chapter:cards.find(c=>c.id===source).chapter,title,formula,tip,example,figure});

});

const normalize = s=>s.toLowerCase().normalize("NFKC").replace(/−/g,"-").replace(/\s+/g," ").trim();

const matches = (c,q)=>normalize([c.chapter,c.title,c.formula,c.tip,c.example].join(" ")).includes(q);

let state={saved:[],reviewed:[],quiz:{}};try{const v=JSON.parse(localStorage.getItem(key));
if(v&&Array.isArray(v.saved)&&Array.isArray(v.reviewed))state={...state,...v,quiz:v.quiz&&typeof v.quiz==="object"?v.quiz:{}};
}catch{}const $=id=>document.getElementById(id),chapter=$("chapter"),mode=$("mode");
let list=[],index=0,revealed=false;
const drafts={};
const isQuiz=()=>["quiz","retry"].includes(mode.value);
const rememberDraft=()=>{const c=list[index];if(c&&isQuiz())drafts[c.id]=$("recall-input").value;
};
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state));

}catch{}};
const chapters=[...new Set(cards.map(c=>c.chapter))];
const release=document.getElementById("release-note");
if(release)release.textContent=`${cards.length} cards · ${chapters.length} chapters · ${additions.length} worked examples`;chapters.forEach(c=>{const o=document.createElement("option");
o.value=c;o.textContent=c;chapter.append(o)});
const extra=new Set([1,30,35,39,46,48,49,50,53,68,69]);
const scope=$('scope');
scope.onchange=()=>{rememberDraft();
build()};$("find-card").addEventListener("input",build);

function build(){

const q=normalize($("find-card").value);

list=cards.filter(c=>matches(c,q)&&
(mode.value!=="retry"||state.quiz[c.id]==="no")&&
(mode.value!=="examples"||c.example)&&
(mode.value!=="new"||!state.reviewed.includes(c.id))&&(scope.value==='all'||(scope.value==='extra')===extra.has(c.id))&&(chapter.value==="all"||c.chapter===chapter.value)&&(mode.value!=="saved"||state.saved.includes(c.id)));
index=0;revealed=false;render()}
function render(){const c=list[index],empty=!c;
const quiz=isQuiz();
$("quiz-area").hidden=!quiz||empty;$("recall-input").value=c?(drafts[c.id]||""):"";$("quiz-grade").hidden=!quiz||!revealed||empty;$("grade-result").textContent=c&&quiz&&state.quiz[c.id]?(state.quiz[c.id]==="yes"?"Last self-rating: remembered ✓":"Last self-rating: revise again"):"";$("position").textContent=empty?"No formulas in this selection":`Card ${index+1} of ${list.length}`;$("reviewed").textContent=`${list.filter(x=>state.reviewed.includes(x.id)).length} reviewed`;$("bar-fill").style.width=empty?"0%":`${100*list.filter(x=>state.reviewed.includes(x.id)).length/list.length}%`;$("chapter-name").textContent=c?(c.chapter+(extra.has(c.id)?" · Extra practice":"")):"Choose another filter";$("card-title").textContent=c?.title||"No cards match these filters";$("prompt").textContent=empty?"Clear your search or change the chapter, focus or study mode.":quiz?"Write your answer first, then reveal and compare.":"Try recalling the formula before revealing it.";$("formula").textContent=c?.formula||"";$("tip").textContent=c?"Remember: "+c.tip:"";$("example").hidden=!c?.example;
$("example").open=!!(revealed && c?.example && mode.value==="examples");

$("steps").textContent=c?.example||"";
const fig=$("card-figure");
const drawing=c?.figure&&window.FORMULA_FIGURES?.[c.figure]||"";fig.hidden=!drawing;fig.innerHTML=drawing;
const answerFig=$("formula-figure");
answerFig.hidden=true;answerFig.innerHTML="";$("answer").hidden=!revealed||empty;$("flip").textContent=revealed?"Hide formula":"Reveal formula";$("flip").setAttribute("aria-expanded",String(revealed));
$("flip").disabled=empty;$("bookmark").disabled=empty;
const saved=c&&state.saved.includes(c.id);
$("bookmark").textContent=saved?"★ Saved":"☆ Save";$("bookmark").setAttribute("aria-pressed",String(!!saved));
$("previous").disabled=empty||index===0;$("next").disabled=empty||index===list.length-1;$("shuffle").disabled=list.length<2;
}$("recall-input").addEventListener("input",rememberDraft);
$("grade-yes").addEventListener("click",()=>grade("yes"));
$("grade-no").addEventListener("click",()=>grade("no"));
function grade(value){const card=list[index];if(!card||!isQuiz()||!revealed)return;state.quiz[card.id]=value;
if(mode.value==="retry"&&value==="yes")delete drafts[card.id];persist();

if(mode.value==="retry"&&value==="yes"){
list.splice(index,1);

index=Math.max(0,Math.min(index,list.length-1));

revealed=false;
if(!list.length){render();
$("card-title").textContent="Retry set complete";$("prompt").textContent="Choose Recall quiz for another round.";return;
}
}
render()}chapter.addEventListener("change",build);
mode.addEventListener("change",()=>{if(mode.value==="retry")for(const k of Object.keys(drafts))if(state.quiz[k]==="no")delete drafts[k];build()});
$("flip").addEventListener("click",()=>{if(!list[index])return;revealed=!revealed;if(revealed&&!state.reviewed.includes(list[index].id)){state.reviewed.push(list[index].id);
persist()}render()});
$("bookmark").addEventListener("click",()=>{const c=list[index];if(!c)return;state.saved=state.saved.includes(c.id)?state.saved.filter(x=>x!==c.id):[...state.saved,c.id];persist();
if(mode.value==="saved"&&!state.saved.includes(c.id)){list.splice(index,1);
index=Math.max(0,Math.min(index,list.length-1));
revealed=false;
}render()});
$("previous").addEventListener("click",()=>{if(index>0){rememberDraft();
index--;revealed=false;render()}});
$("next").addEventListener("click",()=>{if(index<list.length-1){rememberDraft();
index++;revealed=false;render()}});
$("shuffle").addEventListener("click",()=>{if(list.length<2)return;rememberDraft();
const old=list[index].id;for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));
[list[i],list[j]]=[list[j],list[i]];
}if(list[0].id===old)[list[0],list[1]]=[list[1],list[0]];index=0;revealed=false;render()});
build();

})();
