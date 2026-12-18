const wrap=body=>'<svg viewBox="0 0 340 210" role="img" aria-label="Illustration of the geometry formula" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const line=(x1,y1,x2,y2,cls='shape')=>'<line class="'+cls+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
window.FORMULA_FIGURES={
cylinder:wrap('<ellipse class="shape" cx="170" cy="50" rx="78" ry="20"/><ellipse class="shape" cx="170" cy="165" rx="78" ry="20"/><path class="shape" d="M92 50 V165 M248 50 V165"/>'+txt(255,112,"h")+txt(180,45,"r")),

right:wrap('<path class="shape" d="M65 175 L65 30 L270 175 Z"/><path class="shape" d="M65 155 h20 v20"/>'+txt(45,25,'A')+txt(45,194,'B')+txt(275,194,'C')+txt(12,108,'height')+txt(140,198,'base')+txt(170,93,'hypotenuse')),
similar:wrap('<path class="shape" d="M20 170 L105 35 L190 170 Z M220 170 L266 95 L312 170 Z"/>'+txt(95,25,'A')+txt(12,188,'B')+txt(185,188,'C')+txt(260,85,'D')+txt(213,188,'E')+txt(308,188,'F')),
bpt:wrap('<path class="shape" d="M40 180 L165 20 L290 180 Z"/>'+line(100,103,226,103)+txt(160,16,'A')+txt(24,192,'B')+txt(292,192,'C')+txt(80,98,'D')+txt(231,98,'E')+txt(144,96,'DE ∥ BC')),
coords:wrap(line(30,170,315,170)+line(60,195,60,15)+line(90,145,270,45)+line(90,145,270,145,'guide')+line(270,45,270,145,'guide')+txt(280,42,'B(x₂,y₂)')+txt(80,138,'A(x₁,y₁)')+txt(275,164,'Δx')+txt(278,105,'Δy')),
height:wrap(line(35,175,310,175)+line(270,175,270,25)+line(35,175,270,25)+line(35,160,55,175)+txt(48,155,'θ')+txt(275,96,'height')+txt(125,195,'distance')+txt(272,20,'top')),
tangent:wrap('<circle class="shape" cx="130" cy="103" r="70"/>'+line(130,103,200,103)+line(200,25,200,185)+line(130,103,255,103,'guide')+txt(120,98,'O')+txt(205,103,'T')+txt(207,30,'tangent')+txt(160,96,'r')),
sector:wrap('<path class="shape" d="M140 160 L140 35 A125 125 0 0 1 265 160 Z"/>'+txt(130,178,'O')+txt(150,100,'r')+txt(208,173,'r')+txt(164,145,'θ')+txt(242,85,'arc')),
ring:wrap('<circle class="shape" cx="170" cy="105" r="90"/><circle class="shape" cx="170" cy="105" r="48"/>'+line(170,105,260,105)+txt(217,98,'R')+txt(180,97,'r')),
cone:wrap('<ellipse class="shape" cx="170" cy="165" rx="80" ry="20"/><path class="shape" d="M90 165 L170 25 L250 165"/>'+line(170,25,170,165,'guide')+txt(177,100,'h')+txt(215,96,'l')+txt(205,159,'r')),
sphere:wrap('<circle class="shape" cx="170" cy="105" r="88"/><ellipse class="guide" cx="170" cy="105" rx="88" ry="30"/>'+line(170,105,258,105)+txt(205,98,'r')),
cuboid:wrap('<path class="shape" d="M65 70 H240 V170 H65 Z M65 70 L110 35 H285 L240 70 M240 170 L285 135 V35 M285 135 L110 135 L65 170"/>'+txt(130,190,'length')+txt(25,122,'height')+txt(255,164,'breadth'))
};