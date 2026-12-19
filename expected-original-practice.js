// Original practice questions generated for balanced chapter coverage.
// These are NOT transcriptions from the uploaded PDF and NOT verified board PYQs.
const supplemental=[];
function add(chapter,q,steps,marks=2){supplemental.push({chapter,q,steps,marks,origin:"Original practice",page:null})}
for(let i=1;i<=10;i++){
 const a=i+2,b=i+3,c=i+4;
 add("Real Numbers",`Find HCF and LCM of ${a*6} and ${a*10} by prime factorisation.`,[`The numbers are ${a*6} and ${a*10}.`,`Both equal ${a} multiplied by 6 and 10 respectively.`,`Since HCF(6,10)=2, HCF=${2*a}.`,`LCM=(${a*6}×${a*10})/${2*a}=${30*a}.`],3);
 add("Polynomials",`Find zeroes of x²−${a+b}x+${a*b} and verify the zeroes–coefficients relation.`,[`Split the middle term: x²−${a}x−${b}x+${a*b}.`,`Factor: (x−${a})(x−${b})=0.`,`Zeroes are ${a} and ${b}.`,`Sum=${a+b}=−(−${a+b})/1; product=${a*b}=${a*b}/1.`],3);
 add("Pair of Linear Equations",`Solve x+y=${a+b} and x−y=${a-b} by elimination.`,[`Add the two equations: 2x=${2*a}.`,`Therefore x=${a}.`,`Substitute into x+y=${a+b}: y=${a+b}−${a}=${b}.`,`Solution (x,y)=(${a},${b}).`],2);
 add("Quadratic Equations",`Solve x²−${a+b}x+${a*b}=0 by factorisation.`,[`Find two numbers with sum ${a+b} and product ${a*b}: ${a} and ${b}.`,`Rewrite x²−${a}x−${b}x+${a*b}=0.`,`Factor (x−${a})(x−${b})=0.`,`Thus x=${a} or x=${b}.`],3);
 add("Arithmetic Progressions",`Find the 20th term and sum of first 20 terms of AP ${a}, ${a+b}, ${a+2*b}, …`,[`First term a=${a}; common difference d=${b}.`,`20th term=a+19d=${a}+19×${b}=${a+19*b}.`,`S₂₀=20/2[2a+19d]=10[2×${a}+19×${b}].`,`S₂₀=${10*(2*a+19*b)}.`],3);
 add("Triangles",`In similar triangles ABC and PQR, AB/PQ=2/3 and BC=${3*a} cm. Find QR.`,[`For similar triangles, AB/PQ=BC/QR.`,`Therefore 2/3=${3*a}/QR.`,`Cross multiply: 2QR=${9*a}.`,`Hence QR=${9*a/2} cm.`],2);
 add("Coordinate Geometry",`Find the distance between A(${a},${b}) and B(${a+3},${b+4}).`,[`Use distance formula √[(x₂−x₁)²+(y₂−y₁)²].`,`Here x₂−x₁=3 and y₂−y₁=4.`,`Distance=√(3²+4²)=√25=5 units.`],2);
 add("Trigonometry",`In a right triangle with opposite side ${3*a} and adjacent side ${4*a} to angle θ, find all six ratios.`,[`Hypotenuse=√[(${3*a})²+(${4*a})²]=${5*a}.`,`sinθ=${3*a}/${5*a}=3/5; cosθ=${4*a}/${5*a}=4/5.`,`tanθ=3/4; cotθ=4/3.`,`secθ=5/4; cosecθ=5/3.`],3);
 add("Heights and Distances",`From a point ${a*10} m from the foot of a tower, the angle of elevation is 45°. Find its height.`,[`Let tower height be h and horizontal distance be ${a*10} m.`,`tan45°=h/${a*10}.`,`Since tan45°=1, h=${a*10} m.`],2);
 add("Circles",`Two tangents PA and PB from external point P touch a circle. If PA=${a*3} cm, find PB.`,[`Tangents drawn from the same external point to a circle are equal.`,`Therefore PA=PB.`,`Since PA=${a*3} cm, PB=${a*3} cm.`],2);
 add("Areas Related to Circles",`Find area of a 90° sector of radius ${a*2} cm (use π=22/7). Give exact expression.`,[`Sector area=(θ/360°)πr².`,`Here θ=90°, r=${a*2} cm.`,`Area=(1/4)×(22/7)×${(a*2)**2}.`,`Area=${22*a*a}/7 cm².`],3);
 add("Surface Areas and Volumes",`Find volume of a cylinder with radius ${a} cm and height ${b} cm (π=22/7). Give exact expression.`,[`Volume of cylinder=πr²h.`,`Substitute r=${a} cm and h=${b} cm.`,`V=(22/7)×${a*a}×${b}.`,`V=${22*a*a*b}/7 cm³.`],3);
 add("Statistics",`Find the mean of observations ${a}, ${a+2}, ${a+4}, ${a+6}, ${a+8}.`,[`Add all observations: ${a}+(${a+2})+(${a+4})+(${a+6})+(${a+8})=${5*a+20}.`,`Number of observations=5.`,`Mean=${5*a+20}/5=${a+4}.`],2);
 add("Probability",`A bag has ${a} red balls and ${b} blue balls. One ball is drawn randomly. Find P(red) and P(blue).`,[`Total balls=${a}+${b}=${a+b}.`,`P(red)=number of red balls/total=${a}/${a+b}.`,`P(blue)=${b}/${a+b}.`,`Check: ${a}/${a+b}+${b}/${a+b}=1.`],2);
}
