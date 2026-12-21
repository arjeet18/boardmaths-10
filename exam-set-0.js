export default [
 {
  "id": "paper-1",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Prove that √5 is irrational.",
  "solution": [
   "Assume √5=a/b, where a,b are coprime integers and b≠0.",
   "Squaring gives 5b²=a².",
   "Hence 5 divides a², so 5 divides a. Write a=5k.",
   "Then 5b²=25k², so b²=5k² and 5 divides b.",
   "This contradicts gcd(a,b)=1. Thus √5 is irrational."
  ],
  "why": "A prime dividing a square must divide the original integer. This forces both numerator and denominator to have factor 5, contradicting lowest terms.",
  "sourceType": "Paper 30/4/1 · Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "27",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-122",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "In a teachers' workshop there are 48 French, 80 Hindi and 144 English teachers. Find the minimum number of rooms if each room contains the same number of teachers, all of the same subject.",
  "solution": [
   "For minimum rooms, maximize teachers per room using HCF(48,80,144).",
   "48=2⁴×3; 80=2⁴×5; 144=2⁴×3².",
   "HCF=16 teachers per room.",
   "Number of rooms=48/16+80/16+144/16=3+5+9=17."
  ],
  "why": "The HCF gives the largest equal group size that divides every subject count.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q3",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-125",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Traffic lights change every 48, 72 and 108 seconds. If they change together at 7:00 a.m., when will they next change together?",
  "solution": [
   "48=2⁴×3; 72=2³×3²; 108=2²×3³.",
   "LCM=2⁴×3³=432 seconds.",
   "432 seconds=7 minutes 12 seconds.",
   "Next simultaneous change: 7:07:12 a.m."
  ],
  "why": "The first simultaneous repeat occurs after the LCM of the intervals.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q10",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-0",
  "chapter": "Real Numbers",
  "marks": 2,
  "question": "Two numbers are in the ratio 2 : 3 and their LCM is 180. Find their HCF.",
  "solution": [
   "Let the numbers be 2k and 3k, where k is a positive integer.",
   "Since 2 and 3 are coprime, HCF(2k,3k)=k and LCM(2k,3k)=6k.",
   "6k=180, so k=30.",
   "Therefore HCF=30."
  ],
  "why": "When the ratio is in lowest terms, the common factor k is the HCF. The LCM of 2k and 3k is 6k.",
  "sourceType": "Solved Papers · Delhi · PDF p. 3",
  "sourceYear": "2023",
  "sourceQuestion": "21",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-11",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Show that 6ⁿ cannot end with the digit 0 for any natural number n.",
  "solution": [
   "If 6ⁿ ended in 0, it would be divisible by 10.",
   "Hence 6ⁿ would have both 2 and 5 as prime factors.",
   "But 6ⁿ=(2×3)ⁿ=2ⁿ×3ⁿ, which contains no factor 5.",
   "This is impossible, so 6ⁿ cannot end with 0."
  ],
  "why": "Every positive integer ending in 0 is divisible by 10=2×5. The prime factorisation of 6ⁿ never includes 5.",
  "sourceType": "Solved Papers · Outside Delhi · PDF p. 14",
  "sourceYear": "2023",
  "sourceQuestion": "23(a)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-24",
  "chapter": "Real Numbers",
  "marks": 1,
  "question": "The LCM of two numbers is 2400. Which of 300, 400, 500, 600 cannot be their HCF?",
  "solution": [
   "For any two positive integers, their HCF divides their LCM.",
   "Check each candidate against 2400.",
   "2400÷300=8, ÷400=6, and ÷600=4, all integers.",
   "2400÷500=4.8, not an integer.",
   "Hence 500 cannot be their HCF."
  ],
  "why": "The HCF must divide both numbers and hence also their LCM.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "36",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-117",
  "chapter": "Real Numbers",
  "marks": 2,
  "question": "Prove that 2+√3 is irrational, given that √3 is irrational.",
  "solution": [
   "Assume 2+√3=r is rational.",
   "Then √3=r−2 is rational because the difference of rational numbers is rational.",
   "This contradicts the given irrationality of √3.",
   "Therefore 2+√3 is irrational."
  ],
  "why": "A rational shift cannot turn an irrational number into a rational number.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "VSA Q17",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-124",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "There are 156, 208 and 260 students in three groups. Buses must carry the same number of students and each bus carries students from only one group. Find the minimum number of buses.",
  "solution": [
   "Find HCF(156,208,260).",
   "156=3×52, 208=4×52, 260=5×52, so HCF=52.",
   "Each bus can carry 52 students.",
   "Buses needed=156/52+208/52+260/52=3+4+5=12."
  ],
  "why": "Minimize buses by maximizing the equal number of students per bus.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q9",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-126",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Find the HCF and LCM of 26, 65 and 117 by prime factorisation.",
  "solution": [
   "26=2×13; 65=5×13; 117=3²×13.",
   "Common factor is 13, so HCF=13.",
   "LCM=2×5×3²×13=1170."
  ],
  "why": "For three numbers, take primes common to all for HCF and all highest powers for LCM.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q11",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-284",
  "chapter": "Real Numbers",
  "marks": 2,
  "question": "Show that 5+3√2 is irrational.",
  "solution": [
   "Suppose 5+3√2=r for some rational r.",
   "Then √2=(r−5)/3, which would be rational.",
   "But √2 is irrational; contradiction.",
   "Therefore 5+3√2 is irrational."
  ],
  "why": "Rational numbers are closed under subtraction and division by a nonzero rational.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "7",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-132",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "Find the zeroes of 4x²+4x−3 and verify the relationship between the zeroes and coefficients.",
  "solution": [
   "Factor 4x²+4x−3=(2x+3)(2x−1).",
   "Zeroes are −3/2 and 1/2.",
   "Sum=−3/2+1/2=−1=−4/4.",
   "Product=(−3/2)(1/2)=−3/4=c/a."
  ],
  "why": "Factor the quadratic and compare the root sum and product with its coefficients.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q3",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-78",
  "chapter": "Polynomials",
  "marks": 1,
  "question": "If α and β are zeroes of x²−x−4, find 1/α+1/β−αβ.",
  "solution": [
   "For ax²+bx+c, the sum is −b/a and the product is c/a. Here a=1, b=−1 and c=−4.",
   "α+β=1 and αβ=−4.",
   "1/α+1/β=(α+β)/(αβ)=−1/4.",
   "Subtract the product: −1/4−(−4)=15/4."
  ],
  "why": "The minus sign before αβ changes the sign of the negative product.",
  "sourceType": "Oswaal · PDF p. 29",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "15",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-267",
  "chapter": "Polynomials",
  "marks": 2,
  "question": "For the polynomial px²−14x+8, one zero is six times the other. Determine p.",
  "solution": [
   "Let the zeroes be t and 6t (p≠0).",
   "Sum: 7t=14/p, so t=2/p.",
   "Product: 6t²=8/p.",
   "Substitute t: 24/p²=8/p, giving p=3."
  ],
  "why": "Relations between zeroes and coefficients give two equations involving t and p.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "5",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-136",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "If α and β are zeroes of 5x²+5x+1, find (i) α²+β² and (ii) α⁻¹+β⁻¹.",
  "solution": [
   "α+β=−5/5=−1; αβ=1/5.",
   "α²+β²=(α+β)²−2αβ=1−2/5=3/5.",
   "α⁻¹+β⁻¹=(α+β)/(αβ)=−1/(1/5)=−5."
  ],
  "why": "Both expressions depend only on the sum and product of the zeroes.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q7",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-76",
  "chapter": "Polynomials",
  "marks": 1,
  "question": "The zeroes of x²+px+q are twice the zeroes of x²−5x−6. Find p.",
  "solution": [
   "Let roots of x²−5x−6 be α and β.",
   "α+β=5.",
   "New roots are 2α and 2β; their sum is 2(α+β)=10.",
   "For x²+px+q, sum of roots=−p.",
   "Thus −p=10 and p=−10."
  ],
  "why": "Doubling both zeroes doubles their sum.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "3",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-77",
  "chapter": "Polynomials",
  "marks": 1,
  "question": "If α and β are zeroes of 3x²−3x−7, find 1/α+1/β.",
  "solution": [
   "α+β=−(−3)/3=1.",
   "αβ=−7/3.",
   "1/α+1/β=(α+β)/(αβ)=1/(−7/3)=−3/7."
  ],
  "why": "Combine reciprocals before using Vieta's formula.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "4",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-131",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "Find the zeroes of x²−15 and verify the relationship between the zeroes and coefficients.",
  "solution": [
   "Set x²−15=0, so x²=15.",
   "Zeroes are √15 and −√15.",
   "Sum=0=−b/a since b=0 and a=1.",
   "Product=−15=c/a since c=−15."
  ],
  "why": "For ax²+bx+c, sum of zeroes is −b/a and product is c/a.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-133",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "If α and β are zeroes of x²+x−2, find α/β+β/α.",
  "solution": [
   "α+β=−1 and αβ=−2.",
   "α/β+β/α=(α²+β²)/(αβ).",
   "α²+β²=(α+β)²−2αβ=1+4=5.",
   "Therefore the required value is 5/(−2)=−5/2."
  ],
  "why": "Convert the symmetric expression into the sum and product of zeroes.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q4",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-134",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "If α and β are zeroes of 6x²+x−2, find α/β+β/α.",
  "solution": [
   "α+β=−1/6 and αβ=−1/3.",
   "α²+β²=(α+β)²−2αβ=1/36+2/3=25/36.",
   "α/β+β/α=(α²+β²)/(αβ)=(25/36)/(−1/3)=−25/12."
  ],
  "why": "Use Vieta's formulas rather than finding both roots separately.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-135",
  "chapter": "Polynomials",
  "marks": 3,
  "question": "Find the zeroes of t²+4√3t−15 and verify the relationship between the zeroes and coefficients.",
  "solution": [
   "Factor t²+4√3t−15=(t+5√3)(t−√3).",
   "Zeroes are −5√3 and √3.",
   "Sum=−4√3, equal to −b/a.",
   "Product=−15, equal to c/a."
  ],
  "why": "Choose factors whose product is −15 and sum is 4√3.",
  "sourceType": "Oswaal · PDF p. 28",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q6",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-80",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "Find k if the equations 3x−ky=7 and 6x+10y=3 have no solution.",
  "solution": [
   "No solution means a₁/a₂=b₁/b₂≠c₁/c₂.",
   "Here 3/6=(−k)/10, giving 1/2=−k/10.",
   "Therefore −k=5 and k=−5.",
   "The constant ratio 7/3 differs from 1/2, so the lines are parallel and distinct."
  ],
  "why": "Parallel distinct lines have proportional x and y coefficients but different constant ratio.",
  "sourceType": "Oswaal · PDF p. 38",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "1",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-29",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "A bookshop charges a fixed first-day fee and a constant amount for each additional day. Radhika pays ₹16 for 4 days and Amruta ₹22 for 6 days. Find the first-day fee.",
  "solution": [
   "Set up x+3y=16 and x+5y=22.",
   "Subtract the first equation from the second: 2y=6.",
   "Hence y=3.",
   "Substitute in x+3×3=16, giving x=7.",
   "Fixed charge is ₹7."
  ],
  "why": "Subtracting equations eliminates the fixed charge and isolates the per-subsequent-day cost.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "43",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-285",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 2,
  "question": "In rectangle ABCD, AB=30 cm, AD=14 cm, CD=x+y and BC=x−y (in cm). Calculate x and y.",
  "solution": [
   "Opposite sides of a rectangle have equal lengths.",
   "x+y=30 and x−y=14.",
   "Add the equations: 2x=44, hence x=22.",
   "Substitute: y=30−22=8."
  ],
  "why": "Geometry supplies the pair of linear equations; elimination solves them.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "8",
  "kind": "paper",
  "priority": true,
  "diagram": "rectEquations"
 },
 {
  "id": "paper-27",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "Case study: A bookshop charges a fixed amount x for the first day and y for each subsequent day. Radhika pays ₹16 for 4 days. Write her equation.",
  "solution": [
   "Four days consist of one first day and three subsequent days.",
   "Fixed charge is ₹x and subsequent charges total 3y.",
   "Thus x+3y=16."
  ],
  "why": "Count subsequent days as total days minus one.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "41",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-47",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "The pair of equations 2x=5y+6 and 15y=6x−18 represents what type of lines?",
  "solution": [
   "Write both equations in standard form: 2x−5y−6=0 and 6x−15y−18=0.",
   "The coefficient ratios are 2/6=(−5)/(−15)=(−6)/(−18)=1/3.",
   "Since a₁/a₂=b₁/b₂=c₁/c₂, the lines are coincident."
  ],
  "why": "All three coefficients are proportional, so the two equations describe the same line.",
  "sourceType": "Solved Papers · Delhi · PDF p. 2",
  "sourceYear": "2023",
  "sourceQuestion": "7",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-59",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 2,
  "question": "Using 5x+4y=9500 and 4x+3y=7370, find the hockey prize x.",
  "solution": [
   "Multiply first equation by 3: 15x+12y=28500.",
   "Multiply second equation by 4: 16x+12y=29480.",
   "Subtract to eliminate y: x=980.",
   "Hockey prize is ₹980 per student."
  ],
  "why": "Equalise the y coefficients before subtracting.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "36(ii)(a)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-81",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "For which value of k does the pair 6x−7y=11 and 3x−ky=5 have no solution?",
  "solution": [
   "Write as 6x−7y−11=0 and 3x−ky−5=0.",
   "For no solution, 6/3=(−7)/(−k)≠(−11)/(−5).",
   "2=7/k gives k=7/2.",
   "The constant ratio 11/5 is not 2, so the lines are distinct."
  ],
  "why": "Check the constants after matching the variable coefficients.",
  "sourceType": "Oswaal · PDF p. 39",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "11",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-82",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 1,
  "question": "If 2x+3y=15 and 3x+2y=25, find x−y.",
  "solution": [
   "Subtract the first equation from the second.",
   "(3x+2y)−(2x+3y)=25−15.",
   "x−y=10."
  ],
  "why": "Subtract the equations directly; solving x and y separately is unnecessary.",
  "sourceType": "Oswaal · PDF p. 39",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "15",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-83",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 2,
  "question": "Solve 2x+5y=4 and 4x−5y=6.",
  "solution": [
   "Add the equations: 6x=10.",
   "Hence x=5/3.",
   "Substitute: 2(5/3)+5y=4.",
   "5y=2/3, so y=2/15.",
   "Solution: (5/3,2/15)."
  ],
  "why": "The y terms cancel immediately when the equations are added.",
  "sourceType": "Oswaal · PDF p. 40",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "2",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-84",
  "chapter": "Pair of Linear Equations in Two Variables",
  "marks": 2,
  "question": "Solve x−2y=3 and 3x−2y=8.",
  "solution": [
   "Subtract the first equation from the second: 2x=5.",
   "Therefore x=5/2.",
   "Substitute into x−2y=3: 5/2−2y=3.",
   "−2y=1/2, hence y=−1/4."
  ],
  "why": "Subtract equations with the same y coefficient.",
  "sourceType": "Oswaal · PDF p. 40",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "10",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-278",
  "chapter": "Quadratic Equations",
  "marks": 4,
  "question": "Two taps fill a tank together in 3 1/13 hours. On its own, one tap takes three hours longer than the other. Find their separate filling times.",
  "solution": [
   "Let the faster tap take x hours, so the slower takes x+3 hours (x>0).",
   "Combined rate: 1/x+1/(x+3)=13/40.",
   "40(2x+3)=13x(x+3).",
   "13x²−41x−120=0=(x−5)(13x+24).",
   "The positive solution x=5 gives separate times 5 h and 8 h."
  ],
  "why": "Add filling rates, not filling times, and reject the negative root.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "22",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-144",
  "chapter": "Quadratic Equations",
  "marks": 2,
  "question": "Find k for which kx²−5x+k=0 has real and equal roots.",
  "solution": [
   "D=(−5)²−4(k)(k)=25−4k².",
   "Equal roots require 25−4k²=0.",
   "k²=25/4, so k=5/2 or k=−5/2.",
   "Both values are nonzero and keep the equation quadratic."
  ],
  "why": "The discriminant must be zero and the leading coefficient nonzero.",
  "sourceType": "Oswaal · PDF p. 46",
  "sourceYear": "Book year 2022",
  "sourceQuestion": "VSA Q6",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-288",
  "chapter": "Quadratic Equations",
  "marks": 3,
  "question": "A plane covers 1500 km after starting 30 minutes late. To arrive on time, its usual speed is increased by 100 km/h. Find the usual speed.",
  "solution": [
   "Let usual speed be v>0 km/h.",
   "Usual time minus actual time: 1500/v−1500/(v+100)=1/2.",
   "300000=v(v+100), so v²+100v−300000=0.",
   "Factor: (v−500)(v+600)=0.",
   "Reject −600; usual speed=500 km/h."
  ],
  "why": "Time is distance divided by speed; convert 30 minutes to half an hour.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "16",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-44",
  "chapter": "Quadratic Equations",
  "marks": 1,
  "question": "Find the roots of x²+3x−10=0.",
  "solution": [
   "Split the middle term: x²+5x−2x−10=0.",
   "Group: x(x+5)−2(x+5)=0.",
   "Factor: (x+5)(x−2)=0.",
   "Thus x=−5 or x=2."
  ],
  "why": "The two numbers used to split 3 must add to 3 and multiply to −10.",
  "sourceType": "Solved Papers · Delhi · PDF p. 2",
  "sourceYear": "2023",
  "sourceQuestion": "2",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-55",
  "chapter": "Quadratic Equations",
  "marks": 3,
  "question": "Find p for which px(x−2)+6=0 has two equal real roots.",
  "solution": [
   "Expand: px²−2px+6=0, so a=p, b=−2p, c=6.",
   "For equal real roots, discriminant b²−4ac=0.",
   "4p²−24p=4p(p−6)=0.",
   "p=0 or p=6, but p=0 makes the equation non-quadratic and impossible (6=0).",
   "Therefore p=6."
  ],
  "why": "The leading coefficient must be nonzero for the equation to remain quadratic.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "31",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-86",
  "chapter": "Quadratic Equations",
  "marks": 2,
  "question": "Solve 5x²+10x+7=0.",
  "solution": [
   "a=5, b=10, c=7.",
   "D=b²−4ac=100−140=−40.",
   "Since D<0, the equation has no real roots."
  ],
  "why": "A negative discriminant means there are no real solutions.",
  "sourceType": "Oswaal · PDF p. 46",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-104",
  "chapter": "Quadratic Equations",
  "marks": 2,
  "question": "Solve x²−2ax+(a²−b²)=0 for x.",
  "solution": [
   "Recognise x²−2ax+a²−b²=(x−a)²−b².",
   "Use difference of squares: (x−a−b)(x−a+b)=0.",
   "Therefore x=a+b or x=a−b."
  ],
  "why": "Complete the square and factor a difference of squares.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "5",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-111",
  "chapter": "Quadratic Equations",
  "marks": 4,
  "question": "The hypotenuse of a right triangle is 6 cm more than twice its shortest side. The third side is 6 cm less than three times its shortest side. Find its dimensions.",
  "solution": [
   "Let shortest side=x, hypotenuse=2x+6, other leg=3x−6.",
   "By Pythagoras, x²+(3x−6)²=(2x+6)².",
   "Expand: x²+9x²−36x+36=4x²+24x+36.",
   "6x²−60x=0, so 6x(x−10)=0.",
   "x=10 (x=0 is invalid).",
   "Other leg=24 cm, hypotenuse=26 cm; dimensions 10,24,26 cm."
  ],
  "why": "Pythagoras gives a quadratic; reject lengths that are zero or negative.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 23",
  "sourceYear": "2022",
  "sourceQuestion": "11(b)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-143",
  "chapter": "Quadratic Equations",
  "marks": 2,
  "question": "Solve √3x²+10x+7√3=0.",
  "solution": [
   "Multiply by √3: 3x²+10√3x+21=0.",
   "Factor: (√3x+7)(√3x+3)=0.",
   "Therefore x=−7/√3=−7√3/3 or x=−3/√3=−√3."
  ],
  "why": "The factors multiply to √3x²+10x+7√3.",
  "sourceType": "Oswaal · PDF p. 46",
  "sourceYear": "Book year 2022",
  "sourceQuestion": "VSA Q5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-103",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Find the sum of the first 20 terms of the AP whose nth term is aₙ=5−2n.",
  "solution": [
   "a₁=5−2(1)=3 and a₂=5−2(2)=1, so d=−2.",
   "S₂₀=20/2[2a+19d].",
   "=10[2(3)+19(−2)]=10(6−38).",
   "Therefore S₂₀=−320."
  ],
  "why": "Substitute n=1 and n=2 before choosing the common difference. The coefficient of n gives the change per term.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "4",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-102",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Find a and b if a, 7, b, 23 are in an arithmetic progression.",
  "solution": [
   "Since the four numbers are consecutive AP terms, 23−7=2d.",
   "Thus d=8.",
   "a=7−8=−1 and b=7+8=15."
  ],
  "why": "The gap between the second and fourth terms contains two common differences.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "3(b)",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-274",
  "chapter": "Arithmetic Progressions",
  "marks": 3,
  "question": "An AP begins at 5 and ends at 45. Its total is 400. Find the number of terms and common difference.",
  "solution": [
   "Use Sₙ=n(a+l)/2.",
   "400=n(5+45)/2=25n, so n=16.",
   "45=5+(16−1)d.",
   "15d=40, so d=8/3."
  ],
  "why": "The sum formula with known endpoints determines n before the nth-term equation determines d.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "12",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-7",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Find the sum of first 20 terms of the following A.P.: 2, 8, 14, …",
  "solution": [
   "First term a=2; common difference d=8−2=6.",
   "Sₙ=n/2[2a+(n−1)d].",
   "S₂₀=20/2[2×2+19×6].",
   "=10(4+114)=1180."
  ],
  "why": "The formula adds n terms of a constant-difference sequence without listing each term.",
  "sourceType": "Solved Papers · Delhi · PDF p. 44",
  "sourceYear": "2020",
  "sourceQuestion": "25",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-17",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Which term of the A.P. 3, 15, 27, 39, … will be 120 more than its 21st term?",
  "solution": [
   "First term a=3; common difference d=12.",
   "21st term a₂₁=3+20×12=243.",
   "Required term=243+120=363.",
   "Solve 3+(n−1)12=363.",
   "12(n−1)=360, so n−1=30 and n=31.",
   "Therefore the 31st term is 120 more than the 21st term."
  ],
  "why": "The phrase ‘120 more than its 21st term’ refers to a target term value, not to adding 120 to the term number.",
  "sourceType": "Solved Papers · Delhi · PDF p. 60",
  "sourceYear": "2019",
  "sourceQuestion": "11",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-51",
  "chapter": "Arithmetic Progressions",
  "marks": 3,
  "question": "Which term of the AP 65, 61, 57, 53, … is the first negative term?",
  "solution": [
   "Here a=65 and d=−4.",
   "aₙ=65+(n−1)(−4)=69−4n.",
   "For the first negative term, 69−4n<0, so n>69/4=17.25.",
   "The smallest integer n is 18.",
   "a₁₇=1>0 and a₁₈=−3<0; answer: 18th term."
  ],
  "why": "The inequality must be strict: zero is not negative.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "26(b)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-62",
  "chapter": "Arithmetic Progressions",
  "marks": 3,
  "question": "How many terms are there in an A.P. whose first and fifth terms are −14 and 2 respectively, and the last term is 62?",
  "solution": [
   "First term a=−14. The fifth term is a+4d=2.",
   "−14+4d=2, so 4d=16 and d=4.",
   "Last term aₙ=a+(n−1)d=62.",
   "−14+4(n−1)=62, so 4(n−1)=76.",
   "n−1=19 and n=20. There are 20 terms."
  ],
  "why": "Find the common difference using the fifth term, then apply the nth-term formula.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "26(a)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-89",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Find the 20th term of the A.P. 1, 5, 9, 13, ...",
  "solution": [
   "First term a=1 and common difference d=4.",
   "a₂₀=a+19d=1+19×4.",
   "Therefore a₂₀=77."
  ],
  "why": "The 20th term is 19 common differences after the first.",
  "sourceType": "Oswaal · PDF p. 55",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "4",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-101",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Which term of the AP −11/2, −3, −1/2, ... is 49/2?",
  "solution": [
   "a=−11/2 and d=−3−(−11/2)=5/2.",
   "aₙ=a+(n−1)d.",
   "49/2=−11/2+(n−1)5/2.",
   "49=−11+5(n−1), so 60=5(n−1).",
   "n−1=12, hence n=13."
  ],
  "why": "Use the difference of consecutive terms to determine d.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "3(a)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-294",
  "chapter": "Arithmetic Progressions",
  "marks": 4,
  "question": "Four consecutive terms of an AP add up to 32. Their first and fourth terms' product is to their second and third terms' product as 7:15. Find the terms.",
  "solution": [
   "Represent the terms as 8−3d, 8−d, 8+d, 8+3d (their total is 32).",
   "Products: (64−9d²) and (64−d²).",
   "15(64−9d²)=7(64−d²), so 512=128d².",
   "d²=4, so d=±2.",
   "The AP is 2,6,10,14 or its reverse, 14,10,6,2."
  ],
  "why": "Symmetric terms simplify both the sum and products; the actual common difference is 2d.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "24",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-162",
  "chapter": "Triangles",
  "marks": 5,
  "question": "Prove the Basic Proportionality Theorem: If a line DE is drawn parallel to BC in triangle ABC, meeting AB at D and AC at E, then AD/DB=AE/EC.",
  "solution": [
   "Given: D lies on AB, E lies on AC, and DE ∥ BC. To prove: AD/DB=AE/EC.",
   "Construction: Draw BE and CD. Draw EN ⟂ AB and DM ⟂ AC.",
   "Triangles ADE and BDE have the same altitude from E to AB, so ar(ΔADE)/ar(ΔBDE)=AD/DB.",
   "Triangles ADE and CDE have the same altitude from D to AC, so ar(ΔADE)/ar(ΔCDE)=AE/EC.",
   "Since DE ∥ BC, triangles BDE and CDE lie on the same base DE and between the same parallels DE and BC; hence their areas are equal.",
   "Therefore AD/DB=ar(ΔADE)/ar(ΔBDE)=ar(ΔADE)/ar(ΔCDE)=AE/EC."
  ],
  "why": "Area ratios of triangles with a common altitude equal the ratios of their bases; triangles on the same base and between the same parallels have equal areas.",
  "sourceType": "Oswaal · PDF p. 79",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q3 (Triangles p.79)",
  "kind": "book",
  "priority": true,
  "diagram": "bpt"
 },
 {
  "id": "paper-157",
  "chapter": "Triangles",
  "marks": 2,
  "question": "Diagonals AC and BD of trapezium ABCD, with AB ∥ DC, intersect at O. Prove that OA/OC = OB/OD.",
  "solution": [
   "Since AB ∥ DC and AC is a transversal, ∠OAB = ∠OCD (alternate interior angles).",
   "Since AB ∥ DC and BD is a transversal, ∠OBA = ∠ODC (alternate interior angles).",
   "Therefore ΔOAB ∼ ΔOCD by the AA similarity criterion.",
   "Corresponding sides of similar triangles are proportional: OA/OC = OB/OD."
  ],
  "why": "Identify the two triangles formed by the intersecting diagonals, then use parallel lines to establish AA similarity.",
  "sourceType": "Oswaal · PDF p. 78",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "7 (Triangles p.78)",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-261",
  "chapter": "Triangles",
  "marks": 5,
  "question": "Given ΔABC∼ΔPQR, let M and N be the midpoints of AB and PQ respectively. Show that ΔAMC∼ΔPNR and ΔCMB∼ΔRNQ.",
  "solution": [
   "Similarity gives AB/PQ=AC/PR=BC/QR and ∠A=∠P, ∠B=∠Q.",
   "AM=AB/2 and PN=PQ/2, so AM/PN=AB/PQ=AC/PR.",
   "∠MAC=∠NPR. By SAS, ΔAMC∼ΔPNR.",
   "BM=AB/2 and QN=PQ/2, giving BM/QN=BC/QR.",
   "∠CBM=∠RQN. By SAS, ΔCMB∼ΔRNQ."
  ],
  "why": "The halves of proportional corresponding sides remain proportional.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2026",
  "sourceQuestion": "34(B)",
  "kind": "paper",
  "priority": true,
  "diagram": "medians",
  "diagramData": {}
 },
 {
  "id": "paper-32",
  "chapter": "Triangles",
  "marks": 1,
  "question": "In a trapezium ABCD, AB∥CD, AB=5 cm and CD=10 cm. Diagonals intersect at O. Find the ratio of perimeters of triangles AOB and COD.",
  "solution": [
   "Since AB∥CD, ∠ABO=∠CDO and ∠BAO=∠DCO (alternate interior angles).",
   "Also ∠AOB=∠COD (vertically opposite angles).",
   "Thus ΔAOB∼ΔCOD by AA similarity.",
   "Corresponding sides AB:CD=5:10=1:2.",
   "Perimeters of similar triangles have the same ratio, 1:2."
  ],
  "why": "Similarity preserves the ratio of every corresponding length, including the total perimeter.",
  "sourceType": "Solved Papers · Term I · PDF p. 36",
  "sourceYear": "2022",
  "sourceQuestion": "48",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-39",
  "chapter": "Triangles",
  "marks": 1,
  "question": "In ΔABC, PQ∥BC. If PB=6 cm, AP=4 cm and AQ=8 cm, find AC.",
  "solution": [
   "AP=4 cm and PB=6 cm, so AB=10 cm.",
   "Since PQ∥BC, ΔAPQ∼ΔABC.",
   "Hence AP/AB=AQ/AC.",
   "4/10=8/AC, giving AC=8×10/4=20 cm."
  ],
  "why": "A segment parallel to a triangle's side creates a smaller similar triangle.",
  "sourceType": "Solved Papers · Delhi · PDF p. 3",
  "sourceYear": "2023",
  "sourceQuestion": "16",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-66",
  "chapter": "Triangles",
  "marks": 5,
  "question": "D is a point on BC of triangle ABC such that ∠ADC=∠BAC. Prove CA²=CB×CD.",
  "solution": [
   "Since D lies on BC, ∠ACD=∠BCA.",
   "Given ∠ADC=∠BAC.",
   "Therefore ΔADC∼ΔBAC by AA similarity.",
   "The correspondence A ↔ B, D ↔ A, C ↔ C gives AC/BC=CD/AC.",
   "Cross-multiplication yields CA²=CB × CD."
  ],
  "why": "Matching two angles establishes similarity; the required product follows from proportional corresponding sides.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "33(a)",
  "kind": "paper",
  "priority": false,
  "diagram": "triangleD"
 },
 {
  "id": "paper-150",
  "chapter": "Triangles",
  "marks": 1,
  "question": "In triangles ABC and DEF, AB/DE = BC/FD. Which additional condition makes the triangles similar? (A) ∠A=∠D (B) ∠B=∠D (C) ∠B=∠E (D) ∠A=∠F",
  "solution": [
   "The given proportional sides AB and BC meet at vertex B.",
   "The corresponding sides DE and FD meet at vertex D.",
   "For SAS similarity, the included angles must be equal.",
   "Thus ∠B=∠D; answer (B)."
  ],
  "why": "SAS similarity requires proportional pairs of sides and equality of their included angles.",
  "sourceType": "Oswaal · PDF p. 76",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "11",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-151",
  "chapter": "Triangles",
  "marks": 1,
  "question": "In triangle ABC, D lies on AB and E on AC, with DE ∥ BC. If AD=3 cm, AB=7 cm and EC=3 cm, find AE.",
  "solution": [
   "By the Basic Proportionality Theorem, AD/AB=AE/AC.",
   "Let AE=x; then AC=x+3.",
   "3/7=x/(x+3).",
   "3x+9=7x, so x=9/4=2.25 cm.",
   "Answer: 2.25 cm."
  ],
  "why": "A parallel segment divides the other two sides in the same ratio.",
  "sourceType": "Oswaal · PDF p. 76",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "12",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-154",
  "chapter": "Triangles",
  "marks": 1,
  "question": "In triangle ABC, DE ∥ BC, AD=2 units, DB=3 units, AE=3 units and EC=x units. Find x.",
  "solution": [
   "By the Basic Proportionality Theorem, AD/DB=AE/EC.",
   "2/3=3/x.",
   "Cross-multiply: 2x=9.",
   "Hence x=9/2=4.5 units."
  ],
  "why": "Parallel lines divide two sides proportionally.",
  "sourceType": "Oswaal · PDF p. 76",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "15",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-163",
  "chapter": "Triangles",
  "marks": 5,
  "question": "In triangles ABC and PQR, AB/PQ=BC/QR and median AD is proportional to median PM in the same ratio: AB/PQ=BC/QR=AD/PM. Prove ΔABC ∼ ΔPQR.",
  "solution": [
   "Since AD and PM are medians, BD=BC/2 and QM=QR/2.",
   "Thus BD/QM=BC/QR=AB/PQ=AD/PM.",
   "Therefore ΔABD ∼ ΔPQM by SSS similarity (AB↔PQ, BD↔QM, AD↔PM).",
   "Hence ∠ABD=∠PQM.",
   "Since D lies on BC and M lies on QR, ∠ABC=∠PQR.",
   "Now AB/PQ=BC/QR and their included angles ∠ABC and ∠PQR are equal.",
   "Therefore ΔABC ∼ ΔPQR by SAS similarity."
  ],
  "why": "Use the medians to establish SSS similarity of the smaller triangles, then SAS similarity of the original triangles.",
  "sourceType": "Oswaal · PDF p. 79",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q4 (Triangles p.79)",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-147",
  "chapter": "Coordinate Geometry",
  "marks": 3,
  "question": "Find the ratio in which the line joining the points (5, 3) and (−1, 6) is divided by the y-axis.",
  "solution": [
   "The dividing point is on the y-axis, so its x-coordinate is 0.",
   "If the ratio is m:n, the section formula gives 0=[m(−1)+n(5)]/(m+n).",
   "Therefore −m+5n=0, so m:n=5:1.",
   "The y-axis divides the segment internally in the ratio 5:1."
  ],
  "why": "Use the x-coordinate condition x=0 in the section formula.",
  "sourceType": "Oswaal · PDF p. 66",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "4",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-275",
  "chapter": "Coordinate Geometry",
  "marks": 3,
  "question": "The point P=(24/11,y) divides the segment joining A=(2,−2) and B=(3,7) internally. Determine the ratio AP:PB and y.",
  "solution": [
   "Let AP:PB=m:n.",
   "Section formula: (3m+2n)/(m+n)=24/11.",
   "33m+22n=24m+24n, so 9m=2n and m:n=2:9.",
   "y=[2(7)+9(−2)]/11=−4/11."
  ],
  "why": "The two coordinates of an internal division point use the same ratio.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "15",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-287",
  "chapter": "Coordinate Geometry",
  "marks": 3,
  "question": "A parallelogram has vertices A=(−2,1), B=(a,0), C=(4,b), D=(1,2) in order. Find a and b, then calculate all four side lengths.",
  "solution": [
   "A parallelogram's diagonals bisect each other.",
   "Midpoint AC=(1,(1+b)/2); midpoint BD=((a+1)/2,1).",
   "Equate coordinates: a=1, b=1.",
   "AB=√[(1+2)²+(0−1)²]=√10; BC=√[(4−1)²+(1−0)²]=√10.",
   "Opposite sides of a parallelogram are equal, so CD=AB=√10 and DA=BC=√10. All four sides measure √10 units."
  ],
  "why": "Midpoint equality determines missing coordinates; the distance formula identifies equal adjacent sides.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "15",
  "kind": "paper",
  "priority": true,
  "diagram": "parallelogram2018"
 },
 {
  "id": "paper-19",
  "chapter": "Coordinate Geometry",
  "marks": 1,
  "question": "Find the coordinates of point A if AB is a diameter of a circle with centre (−2, 2) and B=(3, 4).",
  "solution": [
   "The centre of a circle is the midpoint of a diameter.",
   "Let A=(x,y). Then ((x+3)/2,(y+4)/2)=(−2,2).",
   "(x+3)/2=−2 gives x+3=−4 and x=−7.",
   "(y+4)/2=2 gives y+4=4 and y=0.",
   "Thus A=(−7,0)."
  ],
  "why": "The midpoint formula can be reversed to find the missing endpoint of a diameter.",
  "sourceType": "Solved Papers · Delhi · PDF p. 60",
  "sourceYear": "2019",
  "sourceQuestion": "1",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-20",
  "chapter": "Coordinate Geometry",
  "marks": 1,
  "question": "The line segment joining P(−3, 2) and Q(5, 7) is divided by the y-axis in what ratio?",
  "solution": [
   "Let the ratio be k:1. The x-coordinate of the dividing point on the y-axis is 0.",
   "By section formula, 0=(5k−3)/(k+1).",
   "Thus 5k−3=0 and k=3/5.",
   "The ratio is 3:5."
  ],
  "why": "The y-axis contains points with x=0. Use only the x-coordinate in the section formula.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "32",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-91",
  "chapter": "Coordinate Geometry",
  "marks": 1,
  "question": "A point on the x-axis divides the line segment joining A(2,−3) and B(5,6) in the ratio 1:2. Find the point.",
  "solution": [
   "By the section formula for AP:PB=1:2, x=(1×5+2×2)/3=3.",
   "y=(1×6+2×(−3))/3=0.",
   "Therefore the point is (3,0), which lies on the x-axis."
  ],
  "why": "The y-coordinate must be zero for any point on the x-axis.",
  "sourceType": "Oswaal · PDF p. 64",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "2",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-93",
  "chapter": "Coordinate Geometry",
  "marks": 1,
  "question": "A(1,2), B(4,3), C(6,6) are consecutive vertices of parallelogram ABCD. Determine D.",
  "solution": [
   "For parallelogram ABCD, A+C=B+D.",
   "Hence D=A+C−B.",
   "x=1+6−4=3; y=2+6−3=5.",
   "D=(3,5)."
  ],
  "why": "Opposite vertices have the same diagonal midpoint.",
  "sourceType": "Oswaal · PDF p. 64",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "11",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-99",
  "chapter": "Coordinate Geometry",
  "marks": 1,
  "question": "The endpoints of a diameter are A(x,−8) and B(7,4), and the centre is (3,−2). Find x.",
  "solution": [
   "The centre is the midpoint of the diameter.",
   "From x-coordinates: (x+7)/2=3.",
   "Thus x+7=6 and x=−1.",
   "Check y-coordinates: (−8+4)/2=−2, matching the given centre."
  ],
  "why": "Check both midpoint coordinates to verify the result.",
  "sourceType": "Oswaal · PDF p. 64",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "20",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-148",
  "chapter": "Coordinate Geometry",
  "marks": 3,
  "question": "P(−2, 5) and Q(3, 2) are two points. Find the coordinates of point R on line segment PQ such that PR=2QR.",
  "solution": [
   "PR:RQ=2:1.",
   "Using the internal section formula, R=((2×3+1×(−2))/3,(2×2+1×5)/3).",
   "R=(4/3,3)."
  ],
  "why": "Since R is on the segment, use internal division, not external division.",
  "sourceType": "Oswaal · PDF p. 66",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-149",
  "chapter": "Coordinate Geometry",
  "marks": 3,
  "question": "If Q(0, 1) is equidistant from P(5, −3) and R(x, 6), find the values of x.",
  "solution": [
   "QP²=(0−5)²+(1−(−3))²=25+16=41.",
   "QR²=(0−x)²+(1−6)²=x²+25.",
   "Equate: x²+25=41, so x²=16.",
   "Therefore x=4 or x=−4."
  ],
  "why": "Equidistant means squared distances are equal; both signs satisfy the condition.",
  "sourceType": "Oswaal · PDF p. 66",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "7",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-203",
  "chapter": "Introduction to Trigonometry",
  "marks": 3,
  "question": "Prove that (1+sec θ−tan θ)/(1+sec θ+tan θ) = (1−sin θ)/cos θ, wherever defined.",
  "solution": [
   "Rewrite sec θ=1/cos θ and tan θ=sin θ/cos θ.",
   "The left side becomes (cos θ+1−sin θ)/(cos θ+1+sin θ).",
   "Multiply numerator and denominator by (1−sin θ).",
   "To verify directly, cross-multiply the proposed equality: cos θ(cos θ+1−sin θ)=(1−sin θ)(cos θ+1+sin θ).",
   "The left side is cos²θ+cos θ−sin θ cos θ.",
   "The right side is cos θ−sin θ cos θ+1−sin²θ, equal to the left side since 1−sin²θ=cos²θ.",
   "Thus the identity holds wherever both sides are defined."
  ],
  "why": "Cross-multiply and use 1−sin²θ=cos²θ.",
  "sourceType": "Oswaal · PDF p. 102",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-195",
  "chapter": "Introduction to Trigonometry",
  "marks": 1,
  "question": "If tan A=3/4 and A is acute, find cos A.",
  "solution": [
   "Choose a right triangle with opposite side 3 and adjacent side 4.",
   "Hypotenuse=√(3²+4²)=5.",
   "cos A=adjacent/hypotenuse=4/5."
  ],
  "why": "Use a 3–4–5 right triangle.",
  "sourceType": "Oswaal · PDF p. 100",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q15",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-208",
  "chapter": "Introduction to Trigonometry",
  "marks": 3,
  "question": "Prove that (1 + sin θ)/(1 − sin θ) − (1 − sin θ)/(1 + sin θ) = 4tan θ sec θ, wherever defined.",
  "solution": [
   "Combine the two fractions over (1−sinθ)(1+sinθ)=1−sin²θ=cos²θ.",
   "The numerator is (1+sinθ)²−(1−sinθ)²=4sinθ.",
   "Thus LHS=4sinθ/cos²θ.",
   "Write 4sinθ/cos²θ=4(sinθ/cosθ)(1/cosθ)=4tanθ secθ."
  ],
  "why": "Use the difference of two squares in the denominator and expand the numerator.",
  "sourceType": "Oswaal · PDF p. 102",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q6",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-26",
  "chapter": "Introduction to Trigonometry",
  "marks": 1,
  "question": "If secθ+tanθ=p, express tanθ in terms of p.",
  "solution": [
   "Use (secθ+tanθ)(secθ−tanθ)=sec²θ−tan²θ=1.",
   "Therefore secθ−tanθ=1/p.",
   "Subtract: (secθ+tanθ)−(secθ−tanθ)=p−1/p.",
   "2tanθ=(p²−1)/p.",
   "Hence tanθ=(p²−1)/(2p)."
  ],
  "why": "The conjugate product is 1 because sec²θ−tan²θ=1.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "39",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-53",
  "chapter": "Introduction to Trigonometry",
  "marks": 3,
  "question": "Prove that sec A(1−sin A)(sec A+tan A)=1.",
  "solution": [
   "Rewrite sec A+tan A=(1+sin A)/cos A and sec A=1/cos A.",
   "LHS=(1−sin A)(1+sin A)/cos² A.",
   "Using (1−sin A)(1+sin A)=1−sin² A=cos² A, LHS=1.",
   "Hence proved (where the expressions are defined)."
  ],
  "why": "Conjugate factors turn into 1−sin² A, which equals cos² A.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "29(b)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-191",
  "chapter": "Introduction to Trigonometry",
  "marks": 1,
  "question": "If sin θ = cos θ, where 0°<θ<90°, find sec θ × sin θ.",
  "solution": [
   "sin θ=cos θ implies θ=45° in the first quadrant.",
   "sec θ × sin θ=sin θ/cos θ=tan θ.",
   "tan45°=1."
  ],
  "why": "Recognise equal sine and cosine in the acute-angle range.",
  "sourceType": "Oswaal · PDF p. 100",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "MCQ Q6",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-193",
  "chapter": "Introduction to Trigonometry",
  "marks": 1,
  "question": "If 2tan A=3, evaluate (4sin A+3cos A)/(4sin A−3cos A).",
  "solution": [
   "tan A=3/2.",
   "Divide numerator and denominator by cos A to obtain (4tan A+3)/(4tan A−3).",
   "Substitute: (4×3/2+3)/(4×3/2−3)=(6+3)/(6−3)=9/3=3."
  ],
  "why": "Convert the expression to tan A by dividing by cos A.",
  "sourceType": "Oswaal · PDF p. 100",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q12",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-194",
  "chapter": "Introduction to Trigonometry",
  "marks": 1,
  "question": "Evaluate (3/4)tan²30°−sec²45°+sin²60°.",
  "solution": [
   "tan²30°=1/3, sec²45°=2 and sin²60°=3/4.",
   "Substitute: (3/4)×(1/3)−2+3/4.",
   "=1/4−2+3/4=1−2=−1."
  ],
  "why": "Use exact standard-angle trigonometric values.",
  "sourceType": "Oswaal · PDF p. 100",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q13",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-197",
  "chapter": "Introduction to Trigonometry",
  "marks": 2,
  "question": "Evaluate 2sin²30° sec60° + tan²60°.",
  "solution": [
   "sin30°=1/2, sec60°=2 and tan60°=√3.",
   "2sin²30° sec60°=2×(1/4)×2=1.",
   "tan²60°=(√3)²=3.",
   "Answer=1+3=4."
  ],
  "why": "Substitute exact trigonometric values or solve the angle equations within the stated domain.",
  "sourceType": "Oswaal · PDF p. 101",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "VSA Q3",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-207",
  "chapter": "Introduction to Trigonometry",
  "marks": 3,
  "question": "Prove that (1/cos θ − cos θ)(1/sin θ − sin θ) = 1/(tan θ + cot θ), wherever defined.",
  "solution": [
   "1/cosθ−cosθ=(1−cos²θ)/cosθ=sin²θ/cosθ.",
   "Similarly 1/sinθ−sinθ=cos²θ/sinθ.",
   "Their product is (sin²θ/cosθ)(cos²θ/sinθ)=sinθ cosθ.",
   "tanθ+cotθ=sinθ/cosθ+cosθ/sinθ=(sin²θ+cos²θ)/(sinθ cosθ)=1/(sinθ cosθ).",
   "Therefore 1/(tanθ+cotθ)=sinθ cosθ, equal to the left side."
  ],
  "why": "Rewrite the differences using sin²θ+cos²θ=1.",
  "sourceType": "Oswaal · PDF p. 102",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-65",
  "chapter": "Some Applications of Trigonometry",
  "marks": 5,
  "question": "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 30°. Find the height of the cable tower.",
  "solution": [
   "Let the horizontal separation be x metres and the tower height be H metres.",
   "From the building top, the angle of depression to the tower foot is 30°.",
   "tan30°=7/x, so x=7√3 m.",
   "The tower rises H−7 metres above the building top.",
   "tan60°=(H−7)/x, so H−7=x√3=7√3×√3=21.",
   "Therefore H=28 m."
  ],
  "why": "Use the lower right triangle to find horizontal distance, then the upper triangle to find the extra tower height.",
  "sourceType": "Paper 30/4/1 · Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "32(b)",
  "kind": "paper",
  "priority": true,
  "diagram": "buildingTower"
 },
 {
  "id": "paper-109",
  "chapter": "Some Applications of Trigonometry",
  "marks": 3,
  "question": "Two men stand on opposite sides of a 75 m cliff. Their angles of elevation to its top are 30° and 60°. Find the distance between the men.",
  "solution": [
   "Let the distances from the cliff's foot be x and y.",
   "tan30°=75/x, so x=75√3.",
   "tan60°=75/y, so y=75/√3=25√3.",
   "They stand on opposite sides, so total distance=x+y=100√3 m (≈173.2 m)."
  ],
  "why": "Add the two horizontal distances because the men are on opposite sides.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 23",
  "sourceYear": "2022",
  "sourceQuestion": "9",
  "kind": "paper",
  "priority": true,
  "diagram": "cliffOpposite"
 },
 {
  "id": "paper-296",
  "chapter": "Some Applications of Trigonometry",
  "marks": 4,
  "question": "A lighthouse is 100 m high. From its top, two ships on the same side in a straight line have depression angles 30° and 45°. Find the distance between them. Take √3=1.732.",
  "solution": [
   "Let O be the lighthouse foot and P its top.",
   "The far ship's distance from O is 100/tan 30°=100√3 m.",
   "The near ship's distance is 100/tan 45°=100 m.",
   "Because both ships are on the same side, separation=100√3−100=73.2 m."
  ],
  "why": "Use subtraction for two observers on the same side, unlike opposite-side diagrams.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "29",
  "kind": "paper",
  "priority": true,
  "diagram": "lighthouseShips"
 },
 {
  "id": "paper-64",
  "chapter": "Some Applications of Trigonometry",
  "marks": 5,
  "question": "A man on top of a 75 m tower observes two cars approaching the tower on the same side at angles of depression 30° and 60°. Find the distance between the cars (use √3=1.73).",
  "solution": [
   "Let the horizontal distances of the farther and nearer cars from the tower be x and y respectively.",
   "Angles of depression equal the corresponding angles of elevation.",
   "tan30°=75/x, so x=75√3 m.",
   "tan60°=75/y, so y=75/√3=25√3 m.",
   "Distance between cars=x−y=50√3 m.",
   "Using √3=1.73, distance=50×1.73=86.5 m."
  ],
  "why": "The 30° car is farther away than the 60° car; subtract their distances from the same tower.",
  "sourceType": "Paper 30/4/1 · Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "32(a)",
  "kind": "paper",
  "priority": false,
  "diagram": "towerCars"
 },
 {
  "id": "paper-211",
  "chapter": "Some Applications of Trigonometry",
  "marks": 3,
  "question": "The tops of two poles of heights 20 m and 28 m are connected by a wire inclined at 30° to the horizontal. Find the length of the wire and the distance between the poles.",
  "solution": [
   "Difference in pole heights=28−20=8 m.",
   "The wire is the hypotenuse of a right triangle with vertical side 8 m and angle 30° to the horizontal.",
   "sin30°=8/L, so L=8/(1/2)=16 m.",
   "cos30°=d/16, so d=16×√3/2=8√3 m."
  ],
  "why": "The vertical side is the difference between the pole heights, not either full pole height.",
  "sourceType": "Oswaal · PDF p. 111",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": false
 }
];
