/* Original technical drawings for BoardMaths 10. All figures are schematic. */
(function(){
"use strict";
const blue="#244d87", teal="#178c87", ink="#172942", pale="#d9f0ed", light="#edf3fd", grey="#8090a6", orange="#bd6b26";
function format(q){
 const t=q.q, d=q.diagramData||{};
 let k=q.diagram;
 if(k==="tangentCircle"){
  if(t.includes("tangent XAY"))k="tangentXAY";
  else if(t.includes("diameter")&&t.includes("chord AD"))k="diameterChord";
  else k=null;
 }
 if(!k){
  if(t.includes("concentric circles")&&t.includes("5 cm")&&t.includes("3 cm"))k="concentric53";
  else if(t.includes("concentric circles")&&t.includes("4 cm")&&t.includes("3 cm"))k="concentric43";
  else if(t.includes("PQ is tangent")&&t.includes("∠OPQ")&&t.includes("∠POQ"))k="tangentPQ";
  else if(t.includes("OT=4 cm")&&t.includes("30°")&&t.includes("TA"))k="tangentTA";
  else if(t.includes("PQ∥BC")&&t.includes("PB=6"))k="parallelPQ";
  else if(t.includes("DE ∥ BC")&&t.includes("AD=3 cm"))k="parallelDE";
  else if(t.includes("DE ∥ BC")&&t.includes("AD=2 units"))k="parallelDE";
  else if(t.includes("angle between two tangents")&&t.includes("supplementary"))k="twoTangents";
  else if(t.includes("chord")&&t.includes("Tangents at P and Q")&&t.includes("8 cm"))k="chordTangents";
  else if(t.includes("PQ and PR")&&t.includes("tangent")&&t.includes("cyclic"))k="twoTangentsP";
  else if(t.includes("PQ and PR")&&t.includes("45°")&&t.includes("square"))k="twoTangentsP";
  else if(t.includes("tangents drawn at the ends of a diameter"))k="parallelTangents";
  else if(t.includes("square")&&t.includes("inscribed in a circle")&&t.includes("144π"))k="inscribedSquare";
  else if(t.includes("minute hand")&&t.includes("84 cm"))k="clockArc";
  else if(t.includes("semicircle of diameter d"))k="semicircle";
  else if(t.includes("trapezium ABCD")&&t.includes("intersect at O"))k="trapezium";
  else if(t.includes("75 m")&&t.includes("cars")&&t.includes("same side"))k="towerCars";
  else if(t.includes("75 m")&&t.includes("cliff")&&t.includes("30°"))k="cliffOpposite";
 }
 return {k,d};
}
const allowed=new Set(["segment","sector","wipers","grazing","triangleSectors","iceCream","tent","coneHemisphere","cups","capsule","brooch","radioTower","medians","dome","rollingPin","sphereHalves","cubeCone","bpt","doubleCone","tangentXAY","diameterChord","concentric53","concentric43","tangentPQ","tangentTA","parallelPQ","parallelDE","twoTangents","twoTangentsP","chordTangents","parallelTangents","inscribedSquare","clockArc","semicircle","trapezium","squareGrid","towerCars","cliffOpposite","buildingTower","triangleD","tangents60","chordEqualAngles","circumscribedQuad","annulusMajor","equalTangentsProof","riverDepression","notchedRectangle","rectEquations","parallelogram2018","squareQuadrants","cylinderCavities","lighthouseShips","parallelThirdTangent","equilateralProof"]);
window.boardMathsHasDiagram=q=>allowed.has(format(q).k);
window.boardMathsDiagram=function(q){
 const {k,d}=format(q);if(!allowed.has(k))return null;
 const fig=document.createElement("figure");fig.className="pyq-figure";
 const canvas=document.createElement("canvas");canvas.width=1120;canvas.height=580;canvas.style.cssText="width:100%;height:auto;display:block;max-width:560px;margin:auto;background:#fff;border-radius:8px";canvas.setAttribute("role","img");canvas.setAttribute("aria-label","Schematic diagram for: "+q.q);
 const ctx=canvas.getContext("2d");if(!ctx)return null;ctx.scale(2,2);ctx.lineCap="round";ctx.lineJoin="round";
 const line=(x1,y1,x2,y2,col=blue,dash=false)=>{ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=2.2;ctx.setLineDash(dash?[5,5]:[]);ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])};
 const path=(pts,fill=null,col=blue,closed=false)=>{ctx.beginPath();for(let i=0;i<pts.length;i++){const [x,y]=pts[i];i?ctx.lineTo(x,y):ctx.moveTo(x,y)}if(closed)ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=col;ctx.lineWidth=2.3;ctx.stroke()};
 const arc=(x,y,r,a,b,col=blue,fill=null,mode="arc")=>{ctx.beginPath();if(mode==="sector")ctx.moveTo(x,y);ctx.arc(x,y,r,a*Math.PI/180,b*Math.PI/180);if(mode!=="arc")ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=col;ctx.lineWidth=2.3;ctx.stroke()};
 const circle=(x,y,r,col=blue,fill=null)=>arc(x,y,r,0,360,col,fill);
 const label=(s,x,y,col=ink,align="center",size=15)=>{ctx.fillStyle=col;ctx.font="600 "+size+"px system-ui,sans-serif";ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(String(s),x,y)};
 const dot=(x,y)=>{ctx.fillStyle=ink;ctx.beginPath();ctx.arc(x,y,3.2,0,2*Math.PI);ctx.fill()};
 const pt=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y+r*Math.sin(a*Math.PI/180)];
 const dim=(x1,y1,x2,y2,s,lx,ly)=>{line(x1,y1,x2,y2,grey);const a=Math.atan2(y2-y1,x2-x1);for(const [x,y,angle] of [[x1,y1,a],[x2,y2,a+Math.PI]]){line(x,y,x+7*Math.cos(angle+.5),y+7*Math.sin(angle+.5),grey);line(x,y,x+7*Math.cos(angle-.5),y+7*Math.sin(angle-.5),grey)}label(s,lx,ly,ink,"center",14)};
 const ell=(x,y,rx,ry,col=grey,fill=null,dash=false)=>{ctx.beginPath();ctx.setLineDash(dash?[5,5]:[]);ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.strokeStyle=col;ctx.lineWidth=2;if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.stroke();ctx.setLineDash([])};
 const heading=s=>label(s,280,18,ink,"center",14);
 const right=(x,y,dx=1,dy=-1)=>path([[x+dx*13,y],[x+dx*13,y+dy*13],[x,y+dy*13]],null,grey);
 const center=(x,y,s="O")=>{dot(x,y);label(s,x-12,y+13)};
 const segment=(r,angle,shade)=>{const x=280,y=144,R=105,a=-angle/2,b=angle/2,A=pt(x,y,R,a),B=pt(x,y,R,b);circle(x,y,R,blue,light);arc(x,y,R,a,b,teal,pale,shade==="sector"?"sector":"segment");line(x,y,...A);line(x,y,...B);if(shade==="segment")line(...A,...B,teal);arc(x,y,31,a,b,orange);label(angle+"°",x+49,y,orange);label(r,x+32,y-40);center(x,y);label("A",A[0]+12,A[1]-9);label("B",B[0]+12,B[1]+9);label(shade==="sector"?"Shaded sector":"Shaded minor segment",x,270,teal)};
 function composite(kind,params={}){
  const x=280,r=67,top=70,base=220;
  if(kind==="coneHemisphere"){
   path([[x-r,145],[x,45],[x+r,145]],light,blue,true);arc(x,145,r,0,180,blue,pale,"segment");ell(x,145,r,12,grey,null,true);dim(x,145,x+r,145,params.r||"r",x+36,164);dim(x+92,45,x+92,145,params.h||"h",x+131,94);if(params.total)dim(x-112,45,x-112,212,params.total,x-165,127);label("Cone",x,104);label("Hemisphere",x,184);
  }else if(kind==="iceCream"){
   arc(x,96,r,180,360,blue,pale,"segment");path([[x-r,96],[x,241],[x+r,96]],light,blue,true);ell(x,96,r,12,grey,null,true);line(x,96,x,241,grey,true);dim(x,96,x+r,96,params.r||"r",x+43,112);dim(x+93,96,x+93,241,params.h||"h",x+132,170);label("Hemisphere",x,64);label("Cone",x+5,183);label("Partially filled",x,267,teal);
  }else if(kind==="tent"){
   path([[x-r,120],[x,38],[x+r,120]],pale,blue,true);path([[x-r,120],[x-r,215],[x+r,215],[x+r,120]],light,blue,true);ell(x,215,r,13,blue,null);ell(x,120,r,13,grey,null,true);line(x,38,x,120,grey,true);label(params.coneH||"h",x-29,81);label(params.slant||"l",x+60,73);dim(x+91,120,x+91,215,params.h||"h",x+128,172);dim(x,215,x+r,215,params.r||"r",x+33,241);label("PVC cone",x,96,ink,"center",13);label("Fabric cylinder",x,168);
  }else if(kind==="dome"){
   arc(x,117,r,180,360,blue,pale,"segment");path([[x-r,117],[x-r,236],[x+r,236],[x+r,117]],light,blue,true);ell(x,117,r,12,grey,null,true);ell(x,236,r,12,blue,null);dim(x,117,x+r,117,params.r||"r",x+38,135);dim(x+91,117,x+91,236,params.h||"h",x+129,177);label("Dome",x,85);label("Cylinder",x,181);
  }else if(kind==="capsule"){
   const R=48,y1=82,y2=211;path([[x-R,y1],[x-R,y2],[x+R,y2],[x+R,y1]],light,blue,true);arc(x,y1,R,180,360,blue,pale,"segment");arc(x,y2,R,0,180,blue,pale,"segment");ell(x,y1,R,9,grey,null,true);ell(x,y2,R,9,grey,null,true);dim(x-R,145,x+R,145,params.d||"Diameter",x,132);dim(x+75,y1,x+75,y2,params.h||"Cylinder",x+121,147);dim(x-77,y1-R,x-77,y2+R,params.total||"Total",x-135,147);label("Hemisphere",x,53,teal,"center",12);label("Hemisphere",x,238,teal,"center",12);
  }else if(kind==="doubleCone"){
   path([[100,145],[185,89],[375,89],[460,145],[375,201],[185,201]],light,blue,true);ell(185,145,12,56,grey,null,true);ell(375,145,12,56,grey,null,true);dim(100,230,460,230,"12 cm total",280,250);dim(100,63,185,63,"2 cm",143,43);dim(375,63,460,63,"2 cm",417,43);dim(185,63,375,63,"8 cm cylinder",280,43);dim(280,89,280,201,"3 cm",315,145);label("cone",143,145);label("cone",417,145);
  }
 }
 switch(k){
 case "segment":case "sector":segment(d.r,d.angle,k);break;
 case "wipers":for(const [x,a] of [[160,-150],[400,-150]]){arc(x,202,108,a,a+120,teal,pale,"sector");dot(x,202);label("120°",x,165,orange);label(d.r,x,99)}label("Two non-overlapping sweeps",280,260);break;
 case "grazing":path([[105,238],[105,44],[299,44],[299,238]],null,blue,true);arc(105,238,111,-90,0,teal,pale,"sector");arc(105,238,58,-90,0,blue,light,"sector");label("6 m",134,213);label("11.5 m",180,153,teal);label("20 m lawn",202,31);label("Tether",83,254);label("Extra grazing area",316,154,teal,"left",14);break;
 case "triangleSectors":{const A=[158,57],B=[158,237],C=[398,237];path([A,B,C],pale,blue,true);arc(...A,60,36.87,90,blue,"#fff","sector");arc(...B,60,-90,0,blue,"#fff","sector");arc(...C,60,180,216.87,blue,"#fff","sector");label("A",148,45);label("B",142,253);label("C",411,250);label("6 cm",127,145);label("8 cm",277,256);label("10 cm",291,125);label("Each radius = 2 cm",389,50);break}
 case "iceCream":case "tent":case "coneHemisphere":case "dome":case "capsule":case "doubleCone":composite(k,d);break;
 case "cups":path([[89,76],[89,228],[201,228],[201,76]],light,blue,true);ell(145,76,56,14,blue,"#fff");ell(145,228,56,14,blue,null);dim(89,56,201,56,"7 cm",145,39);dim(65,76,65,228,"14 cm",36,152);arc(398,135,90,0,180,blue,pale,"segment");ell(398,135,90,17,blue,"#fff");dim(308,105,488,105,"21 cm",398,85);label("Cylindrical cup",145,262);label("Hemispherical cup",398,262);break;
 case "brooch":{const x=280,y=145,R=107;circle(x,y,R,blue,light);for(let i=0;i<5;i++){line(...pt(x,y,R,i*36),...pt(x,y,R,i*36+180),teal)}center(x,y);dim(173,269,387,269,"35 cm diameter",280,282);label("10 equal sectors",280,22);break}
 case "radioTower":{const O=[85,242],P=[205,242],A=[205,34.15],B=[205,172.72];path([O,P,A,O],null,blue);line(...O,...B,teal);right(...P,-1,-1);label("O",72,256);label("P",207,258);label("A",220,30);label("B",220,170);label("6 m",143,260);arc(...O,35,-60,0,orange);label("60°",109,202,orange);arc(...O,54,-30,0,teal);label("30°",139,230,teal);break}
 case "medians":{for(const [x,y,s,labels] of [[70,218,1,["A","B","C","M"]],[340,194,.75,["P","Q","R","N"]]]){const A=[x,y],B=[x+162*s,y],C=[x+52*s,y-145*s],M=[x+81*s,y];path([A,B,C],light,blue,true);line(...C,...M,teal);for(const [p,l,a,b] of [[A,labels[0],-10,14],[B,labels[1],10,14],[C,labels[2],0,-13],[M,labels[3],0,16]])label(l,p[0]+a,p[1]+b)}label("Corresponding medians",280,265);break}
 case "rollingPin":{const y=145;path([[58,y-15],[150,y-15],[150,y-49],[410,y-49],[410,y-15],[502,y-15],[502,y+15],[410,y+15],[410,y+49],[150,y+49],[150,y+15],[58,y+15]],light,blue,true);for(const x of [150,410])ell(x,y,9,49,grey,null,true);for(const x of [58,502])ell(x,y,6,15,blue,null);dim(58,70,150,70,"5 cm",104,51);dim(150,70,410,70,"12 cm",280,51);dim(410,70,502,70,"5 cm",456,51);dim(280,y-49,280,y+49,"7 cm",316,y);dim(470,y-15,470,y+15,"2.1 cm",480,183);label("Central cylinder + two handles",280,265);break}
 case "sphereHalves":circle(133,141,77,blue,light);ell(133,141,77,17,grey,null,true);label("Sphere",133,238);arc(397,107,68,180,360,blue,pale,"segment");ell(397,107,68,14,teal,light);arc(397,180,68,0,180,blue,pale,"segment");ell(397,180,68,14,teal,light);label("Two exposed circular faces",397,270,teal,"center",13);label("→",268,144,grey,"center",28);break;
 case "cubeCone":{path([[170,75],[340,75],[395,40],[225,40],[170,75],[170,245],[340,245],[395,210],[395,40],[340,75],[340,245]],null,grey);ell(283,228,91,16,blue,pale);path([[192,228],[283,57],[374,228]],null,blue);line(283,57,283,228,teal,true);label("2 cm",147,160);label("Base diameter = 2 cm",280,267);break}
 case "bpt":case "parallelPQ":case "parallelDE":{const A=[265,35],B=[95,240],C=[460,240],f=.46,D=[A[0]+f*(B[0]-A[0]),A[1]+f*(B[1]-A[1])],E=[A[0]+f*(C[0]-A[0]),D[1]];path([A,B,C],light,blue,true);line(...D,...E,teal);label("A",265,20);label("B",83,252);label("C",473,252);label(k==="parallelPQ"?"P":"D",D[0]-14,D[1]-8);label(k==="parallelPQ"?"Q":"E",E[0]+14,E[1]-8);label(k==="parallelPQ"?"PQ ∥ BC":"DE ∥ BC",280,116,teal);if(k==="bpt"){line(...B,...E,grey,true);line(...C,...D,grey,true);const foot=(P,A,B)=>{const dx=B[0]-A[0],dy=B[1]-A[1],t=((P[0]-A[0])*dx+(P[1]-A[1])*dy)/(dx*dx+dy*dy);return [A[0]+t*dx,A[1]+t*dy]};const N=foot(E,A,B),M=foot(D,A,C);line(...E,...N,orange,true);line(...D,...M,orange,true);label("N",N[0]-12,N[1]-11,orange);label("M",M[0]+13,M[1]-11,orange)}else if(k==="parallelPQ"){label("4 cm",185,77);label("6 cm",127,187);label("8 cm",341,79)}else if(q.q.includes("AD=3 cm")){label("AD = 3 cm",92,72);label("AB = 7 cm",76,181);label("EC = 3 cm",454,175)}else{label("AD = 2",135,71);label("DB = 3",116,180);label("AE = 3",391,74);label("EC = x",452,178)}break}
 case "tangentXAY":{const O=[280,135],R=84,A=[280,219],B=pt(...O,R,-10);circle(...O,R,blue,light);line(110,219,470,219);line(...O,...A);line(...O,...B);line(...A,...B,teal);label("X",100,219);label("Y",480,219);label("A",280,237);center(...O);label("B",B[0]+13,B[1]-9);label("40°",B[0]-32,B[1]+13,orange);right(...A,1,-1);break}
 case "diameterChord":{const O=[242,154],A=[142,154],B=[342,154],P=[217,110.7],D=[292,67.4],C=[342,38.53];circle(...O,100,blue,light);line(...A,...B);line(...A,...C,teal);line(...O,...P);line(...B,...C);right(...B,-1,-1);for(const [p,s,dx,dy] of [[A,"A",-14,0],[B,"B",14,8],[O,"O",0,15],[P,"P",-8,-14],[D,"D",-5,-15],[C,"C",13,-5]]){dot(...p);label(s,p[0]+dx,p[1]+dy)}label("60°",217,140,orange);break}
 case "concentric53":case "concentric43":{const R=105,r= k==="concentric53"?63:78.75, x=280,y=137,w=Math.sqrt(R*R-r*r);circle(x,y,R,blue,light);circle(x,y,r,teal,"#fff");line(x-w,y+r,x+w,y+r);line(x,y,x,y+r);line(x,y,x+w,y+r);right(x,y+r,1,-1);center(x,y);label("3 cm",x-34,y+r/2);label(k==="concentric53"?"5 cm":"4 cm",x+w*.62,y+r*.44);label("Chord",x,y+r+25);break}
 case "tangentPQ":case "tangentTA":{const O=[365,126],T=[365,206],P=[k==="tangentTA"?365-80*Math.sqrt(3):125,206];circle(...O,80,blue,light);line(...P,...T);line(...O,...T);line(...O,...P,teal);right(...T,-1,-1);center(...O);label(k==="tangentPQ"?"P":"T",111,222);label(k==="tangentPQ"?"Q":"A",372,223);label(k==="tangentPQ"?"x":"30°",168,192,orange);label(k==="tangentPQ"?"y":"OT = 4 cm",305,139,orange);break}
 case "twoTangents":case "twoTangentsP":case "chordTangents":{const O=[232,145],R=81,T=[k==="chordTangents"?367:(k==="twoTangentsP"&&q.q.includes("45°")?232+81*Math.sqrt(2):434),145],x=O[0]+R*R/(T[0]-O[0]),dy=Math.sqrt(R*R-(x-O[0])**2),P=[x,145-dy],Q=[x,145+dy];circle(...O,R,blue,light);path([P,T,Q],null,blue);line(...O,...P);line(...O,...Q);line(...O,...T,grey,true);if(k==="chordTangents"){line(...P,...Q,teal);label("8 cm",x+23,145);label("5 cm",244,86)}center(...O);label(k==="twoTangentsP"?"Q":"P",P[0]+12,P[1]-13);label(k==="twoTangentsP"?"R":"Q",Q[0]+12,Q[1]+13);label(k==="twoTangentsP"?"P":"T (external point)",T[0]+13,T[1]+16,ink,"center",12);break}
 case "parallelTangents":circle(280,145,83,blue,light);line(126,62,434,62);line(126,228,434,228);line(280,62,280,228,teal);center(280,145);right(280,62,1,1);right(280,228,1,-1);label("A",268,45);label("B",268,245);break;
 case "inscribedSquare":circle(280,145,112,blue,light);path([[201,66],[359,66],[359,224],[201,224]],pale,teal,true);line(201,66,359,224,grey,true);center(280,145);label("Diameter",332,187,ink,"center",12);break;
 case "clockArc":circle(280,145,105,blue,light);arc(280,145,105,-90,-30,teal,pale,"sector");center(280,145);label("84 cm",257,87);label("60°",315,105,orange);label("Tip travels along the arc",280,267,teal);break;
 case "semicircle":arc(280,172,104,180,360,blue,pale,"segment");dim(176,194,384,194,"d",280,212);center(280,172);break;
 case "trapezium":{const A=[170,65],B=[390,65],C=[460,230],D=[100,230];path([A,B,C,D],light,blue,true);line(...A,...C,teal);line(...B,...D,teal);dot(280,127.6);label("O",294,132);for(const [p,s,dx,dy] of [[A,"A",-10,-12],[B,"B",10,-12],[C,"C",10,12],[D,"D",-10,12]])label(s,p[0]+dx,p[1]+dy);label("AB ∥ DC",280,262);break}
 case "squareGrid":{line(70,240,505,240,grey);line(290,269,290,28,grey);const C=[137,240],P=[239,240],Q=[341,240],S=[239,138],R=[341,138],A=[341,36];path([P,Q,R,S],light,blue,true);line(...C,...A,teal);line(...P,...R,grey,true);for(const [p,s,dx,dy] of [[C,"C(−600,0)",0,18],[P,"P(−200,0)",0,18],[Q,"Q(200,0)",0,18],[S,"S(−200,400)",-64,-12],[R,"R(200,400)",77,-6],[A,"A(200,800)",80,15]]){dot(...p);label(s,p[0]+dx,p[1]+dy,ink,"center",12)}break}
 case "towerCars":case "cliffOpposite":{const H=150,x=k==="towerCars"?110:335,y=235,near=k==="towerCars"?x+H/Math.sqrt(3):x+H/Math.sqrt(3),far=k==="towerCars"?x+H*Math.sqrt(3):x-H*Math.sqrt(3);line(38,y,514,y,blue);line(x,y,x,y-H);line(x,y-H,near,y,teal);line(x,y-H,far,y,teal);right(x,y,k==="towerCars"?1:-1,-1);label("75 m",x-37,y-H/2);label("60°",near-19,y-18,orange);label("30°",far+(k==="towerCars"?-28:28),y-15,orange);label(k==="towerCars"?"Near car":"Observer 2",near,y+17);label(k==="towerCars"?"Far car":"Observer 1",far,y+17);break}
 case "buildingTower":{const x=130,X=130+48*Math.sqrt(3),y=235,h=48;path([[x-55,y],[x-55,y-h],[x,y-h],[x,y]],light,blue,true);line(60,y,500,y);line(X,y,X,y-h-144);line(x,y-h,X,y-h,grey,true);line(x,y-h,X,y,teal);line(x,y-h,X,y-h-144,teal);label("7 m",88,206);label("60°",151,161,orange);label("30°",166,206,orange);label("Building",100,256);label("Tower",247,253);break}
 case "triangleD":{const A=[255,239-Math.sqrt(379*167-214*214)],B=[90,239],C=[469,239],D=[302,239];path([A,B,C],light,blue,true);line(...A,...D,teal);label("A",255,92);label("B",75,254);label("C",482,254);label("D",302,254);label("∠ADC = ∠BAC",395,65,teal);break}

 case "tangents60":case "equalTangentsProof":case "chordEqualAngles":{
  const O=[216,145],R=76,D=k==="tangents60"?152:190,P=[O[0]+D,145],X=O[0]+R*R/D,dy=Math.sqrt(R*R-(X-O[0])**2),A=[X,145-dy],B=[X,145+dy];
  circle(...O,R,blue,light);path([A,P,B],null,blue);line(...O,...A,teal);line(...O,...B,teal);
  if(k==="chordEqualAngles")line(...A,...B,teal);else line(...O,...P,grey,true);
  center(...O);label("A",A[0]+5,A[1]-15);label("B",B[0]+5,B[1]+15);label("P",P[0]+15,P[1]);
  if(k==="tangents60"){label("a",O[0]+10,106);arc(P[0],P[1],33,150,210,orange);label("60°",P[0]-51,P[1]-12,orange)}
  if(k==="chordEqualAngles"){label("θ",A[0]+17,A[1]+18,orange);label("θ",B[0]+17,B[1]-18,orange)}
  break}
 case "circumscribedQuad":{
  const O=[280,145],r=70,A=[140,75],B=[401.24,75],C=[320.41,215],D=[245,215],P=[280,75],Q=[340.62,180],R=[280,215],S=[224,187];
  path([A,B,C,D],light,blue,true);circle(...O,r,teal,pale);center(...O);for(const [v,s,dx,dy] of [[A,"A",-11,-12],[B,"B",12,-12],[C,"C",12,13],[D,"D",-12,13],[P,"P",0,-15],[Q,"Q",17,5],[R,"R",0,17],[S,"S",-18,8]]){dot(...v);label(s,v[0]+dx,v[1]+dy)}break}
 case "parallelThirdTangent":{
  const O=[245,145],r=74,n=25*Math.PI/180,C=[O[0]+r*Math.cos(n),O[1]+r*Math.sin(n)],yt=71,yb=219,A=[O[0]+(r-Math.sin(n)*(yt-O[1]))/Math.cos(n),yt],B=[O[0]+(r-Math.sin(n)*(yb-O[1]))/Math.cos(n),yb];
  circle(...O,r,blue,light);line(100,yt,480,yt);line(100,yb,480,yb);line(A[0]+12,yt-26,B[0]-12,yb+26);line(...O,...A,teal);line(...O,...B,teal);line(...O,...C,grey,true);
  center(...O);dot(...C);label("C",C[0]+16,C[1]+1);label("A",A[0]+10,yt-13);label("B",B[0]+10,yb+14);label("P",100,yt-13);label("Q",480,yt-13);label("L",100,yb+14);label("M",480,yb+14);break}
 case "annulusMajor":{
  const x=280,y=143,R=111,r=55.5;
  circle(x,y,R,blue,light);
  ctx.beginPath();ctx.arc(x,y,R,30*Math.PI/180,330*Math.PI/180);ctx.arc(x,y,r,330*Math.PI/180,30*Math.PI/180,true);ctx.closePath();ctx.fillStyle=pale;ctx.fill();ctx.strokeStyle=teal;ctx.lineWidth=2.3;ctx.stroke();
  circle(x,y,r,blue,"#fff");line(x,y,...pt(x,y,R,-30));line(x,y,...pt(x,y,R,30));arc(x,y,30,-30,30,orange);center(x,y);label("60°",x+42,y,orange);label("21 cm",x-30,y-18);label("42 cm",x+77,y-48);line(x,y,x,y-111,grey,true);label("Shaded angle = 300°",280,269,teal);break}
 case "notchedRectangle":{
  const x=165,y=59,w=224,h=149.33,r=h/2,cy=y+r;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w,y);ctx.arc(x+w,cy,r,-Math.PI/2,-3*Math.PI/2,true);ctx.lineTo(x,y+h);ctx.closePath();ctx.fillStyle=pale;ctx.fill();ctx.strokeStyle=blue;ctx.lineWidth=2.3;ctx.stroke();
  line(x+w,y,x+w,y+h,grey,true);dim(x,y-18,x+w,y-18,"21 cm",x+w/2,y-28);dim(x-20,y,x-20,y+h,"14 cm",x-62,cy);label("Shaded region",x+78,cy,teal);label("Cut out",x+w+32,cy,ink,"center",12);label("r = 7 cm",x+w-32,cy+23,ink,"center",12);break}
 case "rectEquations":{
  const A=[146,66],B=[414,66],C=[414,191],D=[146,191];path([A,B,C,D],light,blue,true);
  for(const [p,t,dx,dy] of [[A,"A",-15,-14],[B,"B",15,-14],[C,"C",15,14],[D,"D",-15,14]])label(t,p[0]+dx,p[1]+dy);
  label("30 cm",280,47);label("14 cm",103,129);label("x+y",280,212);label("x−y",451,129);break}
 case "parallelogram2018":{
  const A=[108,145],B=[280,215],C=[452,145],D=[280,75];path([A,B,C,D],light,blue,true);line(...A,...C,teal);line(...B,...D,teal);dot(280,145);
  for(const [p,t,dx,dy] of [[A,"A(−2, 1)",-25,-20],[B,"B(a, 0)",0,20],[C,"C(4, b)",25,-20],[D,"D(1, 2)",0,-18]])label(t,p[0]+dx,p[1]+dy,ink,"center",13);
  label("Midpoint",325,162,teal,"center",12);break}
 case "squareQuadrants":{
  const x=178,y=38,s=204,r=s/2;path([[x,y],[x+s,y],[x+s,y+s],[x,y+s]],pale,blue,true);
  arc(x,y,r,0,90,blue,light,"sector");arc(x+s,y,r,90,180,blue,light,"sector");arc(x+s,y+s,r,180,270,blue,light,"sector");arc(x,y+s,r,270,360,blue,light,"sector");
  label("12 cm",280,258);label("6 cm",x+50,y+16,ink,"center",12);label("Shade",280,140,teal,"center",12);break}
 case "cylinderCavities":{
  const x=280,r=77,top=48,base=242;
  ctx.beginPath();ctx.moveTo(x-r,top);ctx.arc(x,top,r,Math.PI,0,true);ctx.lineTo(x+r,base);ctx.arc(x,base,r,0,Math.PI,true);ctx.closePath();ctx.fillStyle=pale;ctx.fill();ctx.strokeStyle=blue;ctx.lineWidth=2.3;ctx.stroke();
  line(x-r,top,x+r,top,grey,true);line(x-r,base,x+r,base,grey,true);label("Cavity",x,top+30,ink,"center",12);label("Cavity",x,base-30,ink,"center",12);label("Wood",x,145,teal);dim(x+r+30,top,x+r+30,base,"10 cm",x+r+70,145);label("r = 3.5 cm",x,28);label("Cross-section",x,269,teal);break}
 case "riverDepression":{
  const P=[300,55],O=[300,221],A=[134,221],B=[300+166/Math.sqrt(3),221];path([A,P,B],null,blue);line(72,221,487,221);line(...P,...O,grey,true);line(100,55,483,55,grey,true);right(...O,1,-1);label("300 m",267,146);label("45°",P[0]-62,70,orange);label("60°",P[0]+35,78,orange);label("Plane",300,34);label("A",A[0],242);label("O",O[0],242);label("B",B[0],242);label("River width",280,268,teal);break}
 case "equilateralProof":{
 const A=[280,38],B=[165,237],C=[395,237],D=[165+230/3,237],E=[280,237];path([A,B,C],light,blue,true);line(...A,...D,teal);line(...A,...E,grey,true);right(...E,1,-1);label("A",280,21);label("B",165,256);label("D",D[0],256);label("E",280,256);label("C",395,256);label("s",198,127);label("BD = s/3",195,220,ink,"center",12);break}
 case "lighthouseShips":{
  const O=[125,221],P=[125,61],A=[285,221],B=[125+160*Math.sqrt(3),221];
  line(65,221,507,221);line(...P,...O);line(...P,...A,teal);line(...P,...B,teal);line(125,61,436,61,grey,true);right(...O,1,-1);
  label("100 m",84,145);label("45°",180,99,orange);label("30°",204,75,orange);label("O",125,240);label("Near ship",285,241);label("Far ship",B[0],241);dim(A[0],263,B[0],263,"Distance",343,278);break}
 }
 const cap=document.createElement("figcaption");cap.textContent="Original schematic for this question · not to scale";fig.append(canvas,cap);return fig;
};
})();