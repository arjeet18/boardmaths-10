import {questions as warmups} from './questions.js';
const written=[
 {
  "id": "written-1",
  "chapter": "Real Numbers",
  "question": "Prove that √5 is irrational.",
  "steps": [
   "Assume √5=a/b, where a,b are coprime integers and b≠0.",
   "Squaring gives 5b²=a².",
   "Hence 5 divides a², so 5 divides a. Write a=5k.",
   "Then 5b²=25k², so b²=5k² and 5 divides b.",
   "This contradicts gcd(a,b)=1. Thus √5 is irrational."
  ],
  "hint": "Assume √5=a/b, where a,b are coprime integers and b≠0.",
  "why": "A prime dividing a square must divide the original integer. This forces both numerator and denominator to have factor 5, contradicting lowest terms.",
  "marks": 3,
  "priority": "Irrationality by contradiction",
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q27(a)"
 },
 {
  "id": "written-122",
  "chapter": "Real Numbers",
  "question": "In a teachers' workshop there are 48 French, 80 Hindi and 144 English teachers. Find the minimum number of rooms if each room contains the same number of teachers, all of the same subject.",
  "steps": [
   "For minimum rooms, maximize teachers per room using HCF(48,80,144).",
   "48=2⁴×3; 80=2⁴×5; 144=2⁴×3².",
   "HCF=16 teachers per room.",
   "Number of rooms=48/16+80/16+144/16=3+5+9=17."
  ],
  "hint": "For minimum rooms, maximize teachers per room using HCF(48,80,144).",
  "why": "The HCF gives the largest equal group size that divides every subject count.",
  "marks": 3,
  "priority": "HCF grouping with a minimum-room constraint",
  "difficulty": "Medium",
  "source": "Oswaal · p. 16 · SA Q3"
 },
 {
  "id": "written-125",
  "chapter": "Real Numbers",
  "question": "Traffic lights change every 48, 72 and 108 seconds. If they change together at 7:00 a.m., when will they next change together?",
  "steps": [
   "48=2⁴×3; 72=2³×3²; 108=2²×3³.",
   "LCM=2⁴×3³=432 seconds.",
   "432 seconds=7 minutes 12 seconds.",
   "Next simultaneous change: 7:07:12 a.m."
  ],
  "hint": "48=2⁴×3; 72=2³×3²; 108=2²×3³.",
  "why": "The first simultaneous repeat occurs after the LCM of the intervals.",
  "marks": 3,
  "priority": "LCM scheduling",
  "difficulty": "Medium",
  "source": "Oswaal · p. 16 · SA Q10"
 },
 {
  "id": "written-0",
  "chapter": "Real Numbers",
  "question": "Two numbers are in the ratio 2 : 3 and their LCM is 180. Find their HCF.",
  "steps": [
   "Let the numbers be 2k and 3k, where k is a positive integer.",
   "Since 2 and 3 are coprime, HCF(2k,3k)=k and LCM(2k,3k)=6k.",
   "6k=180, so k=30.",
   "Therefore HCF=30."
  ],
  "hint": "Let the numbers be 2k and 3k, where k is a positive integer.",
  "why": "When the ratio is in lowest terms, the common factor k is the HCF. The LCM of 2k and 3k is 6k.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 3 · Q21"
 },
 {
  "id": "written-11",
  "chapter": "Real Numbers",
  "question": "Show that 6ⁿ cannot end with the digit 0 for any natural number n.",
  "steps": [
   "If 6ⁿ ended in 0, it would be divisible by 10.",
   "Hence 6ⁿ would have both 2 and 5 as prime factors.",
   "But 6ⁿ=(2×3)ⁿ=2ⁿ×3ⁿ, which contains no factor 5.",
   "This is impossible, so 6ⁿ cannot end with 0."
  ],
  "hint": "If 6ⁿ ended in 0, it would be divisible by 10.",
  "why": "Every positive integer ending in 0 is divisible by 10=2×5. The prime factorisation of 6ⁿ never includes 5.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Outside Delhi · p. 14 · Q23(a)"
 },
 {
  "id": "written-24",
  "chapter": "Real Numbers",
  "question": "The LCM of two numbers is 2400. Which of 300, 400, 500, 600 cannot be their HCF?",
  "steps": [
   "For any two positive integers, their HCF divides their LCM.",
   "Check each candidate against 2400.",
   "2400÷300=8, ÷400=6, and ÷600=4, all integers.",
   "2400÷500=4.8, not an integer.",
   "Hence 500 cannot be their HCF."
  ],
  "hint": "For any two positive integers, their HCF divides their LCM.",
  "why": "The HCF must divide both numbers and hence also their LCM.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q36"
 },
 {
  "id": "written-117",
  "chapter": "Real Numbers",
  "question": "Prove that 2+√3 is irrational, given that √3 is irrational.",
  "steps": [
   "Assume 2+√3=r is rational.",
   "Then √3=r−2 is rational because the difference of rational numbers is rational.",
   "This contradicts the given irrationality of √3.",
   "Therefore 2+√3 is irrational."
  ],
  "hint": "Assume 2+√3=r is rational.",
  "why": "A rational shift cannot turn an irrational number into a rational number.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 16 · VSA Q17"
 },
 {
  "id": "written-124",
  "chapter": "Real Numbers",
  "question": "There are 156, 208 and 260 students in three groups. Buses must carry the same number of students and each bus carries students from only one group. Find the minimum number of buses.",
  "steps": [
   "Find HCF(156,208,260).",
   "156=3×52, 208=4×52, 260=5×52, so HCF=52.",
   "Each bus can carry 52 students.",
   "Buses needed=156/52+208/52+260/52=3+4+5=12."
  ],
  "hint": "Find HCF(156,208,260).",
  "why": "Minimize buses by maximizing the equal number of students per bus.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 16 · SA Q9"
 },
 {
  "id": "written-126",
  "chapter": "Real Numbers",
  "question": "Find the HCF and LCM of 26, 65 and 117 by prime factorisation.",
  "steps": [
   "26=2×13; 65=5×13; 117=3²×13.",
   "Common factor is 13, so HCF=13.",
   "LCM=2×5×3²×13=1170."
  ],
  "hint": "26=2×13; 65=5×13; 117=3²×13.",
  "why": "For three numbers, take primes common to all for HCF and all highest powers for LCM.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 16 · SA Q11"
 },
 {
  "id": "written-284",
  "chapter": "Real Numbers",
  "question": "Show that 5+3√2 is irrational.",
  "steps": [
   "Suppose 5+3√2=r for some rational r.",
   "Then √2=(r−5)/3, which would be rational.",
   "But √2 is irrational; contradiction.",
   "Therefore 5+3√2 is irrational."
  ],
  "hint": "Suppose 5+3√2=r for some rational r.",
  "why": "Rational numbers are closed under subtraction and division by a nonzero rational.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q7"
 },
 {
  "id": "written-132",
  "chapter": "Polynomials",
  "question": "Find the zeroes of 4x²+4x−3 and verify the relationship between the zeroes and coefficients.",
  "steps": [
   "Factor 4x²+4x−3=(2x+3)(2x−1).",
   "Zeroes are −3/2 and 1/2.",
   "Sum=−3/2+1/2=−1=−4/4.",
   "Product=(−3/2)(1/2)=−3/4=c/a."
  ],
  "hint": "Factor 4x²+4x−3=(2x+3)(2x−1).",
  "why": "Factor the quadratic and compare the root sum and product with its coefficients.",
  "marks": 3,
  "priority": "Factorisation and verification",
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q3"
 },
 {
  "id": "written-78",
  "chapter": "Polynomials",
  "question": "If α and β are zeroes of x²−x−4, find 1/α+1/β−αβ.",
  "steps": [
   "For ax²+bx+c, the sum is −b/a and the product is c/a. Here a=1, b=−1 and c=−4.",
   "α+β=1 and αβ=−4.",
   "1/α+1/β=(α+β)/(αβ)=−1/4.",
   "Subtract the product: −1/4−(−4)=15/4."
  ],
  "hint": "For ax²+bx+c, the sum is −b/a and the product is c/a. Here a=1, b=−1 and c=−4.",
  "why": "The minus sign before αβ changes the sign of the negative product.",
  "marks": 1,
  "priority": "Reciprocals and signs",
  "difficulty": "Easy",
  "source": "Practice · sum and product of zeroes"
 },
 {
  "id": "written-267",
  "chapter": "Polynomials",
  "question": "For the polynomial px²−14x+8, one zero is six times the other. Determine p.",
  "steps": [
   "Let the zeroes be t and 6t (p≠0).",
   "Sum: 7t=14/p, so t=2/p.",
   "Product: 6t²=8/p.",
   "Substitute t: 24/p²=8/p, giving p=3."
  ],
  "hint": "Let the zeroes be t and 6t (p≠0).",
  "why": "Relations between zeroes and coefficients give two equations involving t and p.",
  "marks": 2,
  "priority": "Find a coefficient from related zeroes",
  "difficulty": "Medium",
  "source": "2017 · 30/1 · Q5"
 },
 {
  "id": "written-136",
  "chapter": "Polynomials",
  "question": "If α and β are zeroes of 5x²+5x+1, find (i) α²+β² and (ii) α⁻¹+β⁻¹.",
  "steps": [
   "α+β=−5/5=−1; αβ=1/5.",
   "α²+β²=(α+β)²−2αβ=1−2/5=3/5.",
   "α⁻¹+β⁻¹=(α+β)/(αβ)=−1/(1/5)=−5."
  ],
  "hint": "α+β=−5/5=−1; αβ=1/5.",
  "why": "Both expressions depend only on the sum and product of the zeroes.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q7"
 },
 {
  "id": "written-76",
  "chapter": "Polynomials",
  "question": "The zeroes of x²+px+q are twice the zeroes of x²−5x−6. Find p.",
  "steps": [
   "Let roots of x²−5x−6 be α and β.",
   "α+β=5.",
   "New roots are 2α and 2β; their sum is 2(α+β)=10.",
   "For x²+px+q, sum of roots=−p.",
   "Thus −p=10 and p=−10."
  ],
  "hint": "Let roots of x²−5x−6 be α and β.",
  "why": "Doubling both zeroes doubles their sum.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 28 · Q3"
 },
 {
  "id": "written-77",
  "chapter": "Polynomials",
  "question": "If α and β are zeroes of 3x²−3x−7, find 1/α+1/β.",
  "steps": [
   "α+β=−(−3)/3=1.",
   "αβ=−7/3.",
   "1/α+1/β=(α+β)/(αβ)=1/(−7/3)=−3/7."
  ],
  "hint": "α+β=−(−3)/3=1.",
  "why": "Combine reciprocals before using Vieta's formula.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 28 · Q4"
 },
 {
  "id": "written-131",
  "chapter": "Polynomials",
  "question": "Find the zeroes of x²−15 and verify the relationship between the zeroes and coefficients.",
  "steps": [
   "Set x²−15=0, so x²=15.",
   "Zeroes are √15 and −√15.",
   "Sum=0=−b/a since b=0 and a=1.",
   "Product=−15=c/a since c=−15."
  ],
  "hint": "Set x²−15=0, so x²=15.",
  "why": "For ax²+bx+c, sum of zeroes is −b/a and product is c/a.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q2"
 },
 {
  "id": "written-133",
  "chapter": "Polynomials",
  "question": "If α and β are zeroes of x²+x−2, find α/β+β/α.",
  "steps": [
   "α+β=−1 and αβ=−2.",
   "α/β+β/α=(α²+β²)/(αβ).",
   "α²+β²=(α+β)²−2αβ=1+4=5.",
   "Therefore the required value is 5/(−2)=−5/2."
  ],
  "hint": "α+β=−1 and αβ=−2.",
  "why": "Convert the symmetric expression into the sum and product of zeroes.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q4"
 },
 {
  "id": "written-134",
  "chapter": "Polynomials",
  "question": "If α and β are zeroes of 6x²+x−2, find α/β+β/α.",
  "steps": [
   "α+β=−1/6 and αβ=−1/3.",
   "α²+β²=(α+β)²−2αβ=1/36+2/3=25/36.",
   "α/β+β/α=(α²+β²)/(αβ)=(25/36)/(−1/3)=−25/12."
  ],
  "hint": "α+β=−1/6 and αβ=−1/3.",
  "why": "Use Vieta's formulas rather than finding both roots separately.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q5"
 },
 {
  "id": "written-135",
  "chapter": "Polynomials",
  "question": "Find the zeroes of t²+4√3t−15 and verify the relationship between the zeroes and coefficients.",
  "steps": [
   "Factor t²+4√3t−15=(t+5√3)(t−√3).",
   "Zeroes are −5√3 and √3.",
   "Sum=−4√3, equal to −b/a.",
   "Product=−15, equal to c/a."
  ],
  "hint": "Factor t²+4√3t−15=(t+5√3)(t−√3).",
  "why": "Choose factors whose product is −15 and sum is 4√3.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 28 · SA Q6"
 },
 {
  "id": "written-80",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "Find k if the equations 3x−ky=7 and 6x+10y=3 have no solution.",
  "steps": [
   "No solution means a₁/a₂=b₁/b₂≠c₁/c₂.",
   "Here 3/6=(−k)/10, giving 1/2=−k/10.",
   "Therefore −k=5 and k=−5.",
   "The constant ratio 7/3 differs from 1/2, so the lines are parallel and distinct."
  ],
  "hint": "No solution means a₁/a₂=b₁/b₂≠c₁/c₂.",
  "why": "Parallel distinct lines have proportional x and y coefficients but different constant ratio.",
  "marks": 1,
  "priority": "Consistency and parallel lines",
  "difficulty": "Easy",
  "source": "Oswaal · p. 38 · Q1"
 },
 {
  "id": "written-29",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "A bookshop charges a fixed first-day fee and a constant amount for each additional day. Radhika pays ₹16 for 4 days and Amruta ₹22 for 6 days. Find the first-day fee.",
  "steps": [
   "Set up x+3y=16 and x+5y=22.",
   "Subtract the first equation from the second: 2y=6.",
   "Hence y=3.",
   "Substitute in x+3×3=16, giving x=7.",
   "Fixed charge is ₹7."
  ],
  "hint": "Set up x+3y=16 and x+5y=22.",
  "why": "Subtracting equations eliminates the fixed charge and isolates the per-subsequent-day cost.",
  "marks": 1,
  "priority": "Build and solve a pair from a rental problem",
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q43"
 },
 {
  "id": "written-285",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "In rectangle ABCD, AB=30 cm, AD=14 cm, CD=x+y and BC=x−y (in cm). Calculate x and y.",
  "steps": [
   "Opposite sides of a rectangle have equal lengths.",
   "x+y=30 and x−y=14.",
   "Add the equations: 2x=44, hence x=22.",
   "Substitute: y=30−22=8."
  ],
  "hint": "Opposite sides of a rectangle have equal lengths.",
  "why": "Geometry supplies the pair of linear equations; elimination solves them.",
  "marks": 2,
  "priority": "Translate a diagram into equations",
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q8",
  "diagram": "rectEquations"
 },
 {
  "id": "written-27",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "Case study: A bookshop charges a fixed amount x for the first day and y for each subsequent day. Radhika pays ₹16 for 4 days. Write her equation.",
  "steps": [
   "Four days consist of one first day and three subsequent days.",
   "Fixed charge is ₹x and subsequent charges total 3y.",
   "Thus x+3y=16."
  ],
  "hint": "Four days consist of one first day and three subsequent days.",
  "why": "Count subsequent days as total days minus one.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q41"
 },
 {
  "id": "written-47",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "The pair of equations 2x=5y+6 and 15y=6x−18 represents what type of lines?",
  "steps": [
   "Write both equations in standard form: 2x−5y−6=0 and 6x−15y−18=0.",
   "The coefficient ratios are 2/6=(−5)/(−15)=(−6)/(−18)=1/3.",
   "Since a₁/a₂=b₁/b₂=c₁/c₂, the lines are coincident."
  ],
  "hint": "Write both equations in standard form: 2x−5y−6=0 and 6x−15y−18=0.",
  "why": "All three coefficients are proportional, so the two equations describe the same line.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2023 · Delhi · p. 2 · Q7"
 },
 {
  "id": "written-59",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "Using 5x+4y=9500 and 4x+3y=7370, find the hockey prize x.",
  "steps": [
   "Multiply first equation by 3: 15x+12y=28500.",
   "Multiply second equation by 4: 16x+12y=29480.",
   "Subtract to eliminate y: x=980.",
   "Hockey prize is ₹980 per student."
  ],
  "hint": "Multiply first equation by 3: 15x+12y=28500.",
  "why": "Equalise the y coefficients before subtracting.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q36(ii)(a)"
 },
 {
  "id": "written-81",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "For which value of k does the pair 6x−7y=11 and 3x−ky=5 have no solution?",
  "steps": [
   "Write as 6x−7y−11=0 and 3x−ky−5=0.",
   "For no solution, 6/3=(−7)/(−k)≠(−11)/(−5).",
   "2=7/k gives k=7/2.",
   "The constant ratio 11/5 is not 2, so the lines are distinct."
  ],
  "hint": "Write as 6x−7y−11=0 and 3x−ky−5=0.",
  "why": "Check the constants after matching the variable coefficients.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 39 · Q11"
 },
 {
  "id": "written-82",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "If 2x+3y=15 and 3x+2y=25, find x−y.",
  "steps": [
   "Subtract the first equation from the second.",
   "(3x+2y)−(2x+3y)=25−15.",
   "x−y=10."
  ],
  "hint": "Subtract the first equation from the second.",
  "why": "Subtract the equations directly; solving x and y separately is unnecessary.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 39 · Q15"
 },
 {
  "id": "written-83",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "Solve 2x+5y=4 and 4x−5y=6.",
  "steps": [
   "Add the equations: 6x=10.",
   "Hence x=5/3.",
   "Substitute: 2(5/3)+5y=4.",
   "5y=2/3, so y=2/15.",
   "Solution: (5/3,2/15)."
  ],
  "hint": "Add the equations: 6x=10.",
  "why": "The y terms cancel immediately when the equations are added.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 40 · Q2"
 },
 {
  "id": "written-84",
  "chapter": "Pair of Linear Equations in Two Variables",
  "question": "Solve x−2y=3 and 3x−2y=8.",
  "steps": [
   "Subtract the first equation from the second: 2x=5.",
   "Therefore x=5/2.",
   "Substitute into x−2y=3: 5/2−2y=3.",
   "−2y=1/2, hence y=−1/4."
  ],
  "hint": "Subtract the first equation from the second: 2x=5.",
  "why": "Subtract equations with the same y coefficient.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 40 · Q10"
 },
 {
  "id": "written-278",
  "chapter": "Quadratic Equations",
  "question": "Two taps fill a tank together in 3 1/13 hours. On its own, one tap takes three hours longer than the other. Find their separate filling times.",
  "steps": [
   "Let the faster tap take x hours, so the slower takes x+3 hours (x>0).",
   "Combined rate: 1/x+1/(x+3)=13/40.",
   "40(2x+3)=13x(x+3).",
   "13x²−41x−120=0=(x−5)(13x+24).",
   "The positive solution x=5 gives separate times 5 h and 8 h."
  ],
  "hint": "Let the faster tap take x hours, so the slower takes x+3 hours (x>0).",
  "why": "Add filling rates, not filling times, and reject the negative root.",
  "marks": 4,
  "priority": "Add work rates and reject an invalid root",
  "difficulty": "Hard",
  "source": "2017 · 30/1 · Q22"
 },
 {
  "id": "written-144",
  "chapter": "Quadratic Equations",
  "question": "Find k for which kx²−5x+k=0 has real and equal roots.",
  "steps": [
   "D=(−5)²−4(k)(k)=25−4k².",
   "Equal roots require 25−4k²=0.",
   "k²=25/4, so k=5/2 or k=−5/2.",
   "Both values are nonzero and keep the equation quadratic."
  ],
  "hint": "D=(−5)²−4(k)(k)=25−4k².",
  "why": "The discriminant must be zero and the leading coefficient nonzero.",
  "marks": 2,
  "priority": "Equal roots and the discriminant",
  "difficulty": "Medium",
  "source": "Oswaal · p. 46 · VSA Q6"
 },
 {
  "id": "written-288",
  "chapter": "Quadratic Equations",
  "question": "A plane covers 1500 km after starting 30 minutes late. To arrive on time, its usual speed is increased by 100 km/h. Find the usual speed.",
  "steps": [
   "Let usual speed be v>0 km/h.",
   "Usual time minus actual time: 1500/v−1500/(v+100)=1/2.",
   "300000=v(v+100), so v²+100v−300000=0.",
   "Factor: (v−500)(v+600)=0.",
   "Reject −600; usual speed=500 km/h."
  ],
  "hint": "Let usual speed be v>0 km/h.",
  "why": "Time is distance divided by speed; convert 30 minutes to half an hour.",
  "marks": 3,
  "priority": "Convert time units before forming a quadratic",
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q16"
 },
 {
  "id": "written-44",
  "chapter": "Quadratic Equations",
  "question": "Find the roots of x²+3x−10=0.",
  "steps": [
   "Split the middle term: x²+5x−2x−10=0.",
   "Group: x(x+5)−2(x+5)=0.",
   "Factor: (x+5)(x−2)=0.",
   "Thus x=−5 or x=2."
  ],
  "hint": "Split the middle term: x²+5x−2x−10=0.",
  "why": "The two numbers used to split 3 must add to 3 and multiply to −10.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2023 · Delhi · p. 2 · Q2"
 },
 {
  "id": "written-55",
  "chapter": "Quadratic Equations",
  "question": "Find p for which px(x−2)+6=0 has two equal real roots.",
  "steps": [
   "Expand: px²−2px+6=0, so a=p, b=−2p, c=6.",
   "For equal real roots, discriminant b²−4ac=0.",
   "4p²−24p=4p(p−6)=0.",
   "p=0 or p=6, but p=0 makes the equation non-quadratic and impossible (6=0).",
   "Therefore p=6."
  ],
  "hint": "Expand: px²−2px+6=0, so a=p, b=−2p, c=6.",
  "why": "The leading coefficient must be nonzero for the equation to remain quadratic.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q31"
 },
 {
  "id": "written-86",
  "chapter": "Quadratic Equations",
  "question": "Solve 5x²+10x+7=0.",
  "steps": [
   "a=5, b=10, c=7.",
   "D=b²−4ac=100−140=−40.",
   "Since D<0, the equation has no real roots."
  ],
  "hint": "a=5, b=10, c=7.",
  "why": "A negative discriminant means there are no real solutions.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 46 · Q5"
 },
 {
  "id": "written-104",
  "chapter": "Quadratic Equations",
  "question": "Solve x²−2ax+(a²−b²)=0 for x.",
  "steps": [
   "Recognise x²−2ax+a²−b²=(x−a)²−b².",
   "Use difference of squares: (x−a−b)(x−a+b)=0.",
   "Therefore x=a+b or x=a−b."
  ],
  "hint": "Recognise x²−2ax+a²−b²=(x−a)²−b².",
  "why": "Complete the square and factor a difference of squares.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q5"
 },
 {
  "id": "written-111",
  "chapter": "Quadratic Equations",
  "question": "The hypotenuse of a right triangle is 6 cm more than twice its shortest side. The third side is 6 cm less than three times its shortest side. Find its dimensions.",
  "steps": [
   "Let shortest side=x, hypotenuse=2x+6, other leg=3x−6.",
   "By Pythagoras, x²+(3x−6)²=(2x+6)².",
   "Expand: x²+9x²−36x+36=4x²+24x+36.",
   "6x²−60x=0, so 6x(x−10)=0.",
   "x=10 (x=0 is invalid).",
   "Other leg=24 cm, hypotenuse=26 cm; dimensions 10,24,26 cm."
  ],
  "hint": "Let shortest side=x, hypotenuse=2x+6, other leg=3x−6.",
  "why": "Pythagoras gives a quadratic; reject lengths that are zero or negative.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 23 · Q11(b)"
 },
 {
  "id": "written-143",
  "chapter": "Quadratic Equations",
  "question": "Solve √3x²+10x+7√3=0.",
  "steps": [
   "Multiply by √3: 3x²+10√3x+21=0.",
   "Factor: (√3x+7)(√3x+3)=0.",
   "Therefore x=−7/√3=−7√3/3 or x=−3/√3=−√3."
  ],
  "hint": "Multiply by √3: 3x²+10√3x+21=0.",
  "why": "The factors multiply to √3x²+10x+7√3.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 46 · VSA Q5"
 },
 {
  "id": "written-293",
  "chapter": "Quadratic Equations",
  "question": "A boat travels at 18 km/h in still water. It takes one hour longer to travel 24 km upstream than 24 km downstream. Find the stream's speed.",
  "steps": [
   "Let the stream speed be u, with 0<u<18.",
   "24/(18−u)−24/(18+u)=1.",
   "48u=324−u², giving u²+48u−324=0.",
   "Factor: (u−6)(u+54)=0.",
   "Only u=6 km/h is physically valid."
  ],
  "hint": "Let the stream speed be u, with 0<u<18.",
  "why": "Upstream speed is reduced and downstream speed is increased by the stream's speed.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "2018 · 30/1 · Q23"
 },
 {
  "id": "written-103",
  "chapter": "Arithmetic Progressions",
  "question": "Find the sum of the first 20 terms of the AP whose nth term is aₙ=5−2n.",
  "steps": [
   "a₁=5−2(1)=3 and a₂=5−2(2)=1, so d=−2.",
   "S₂₀=20/2[2a+19d].",
   "=10[2(3)+19(−2)]=10(6−38).",
   "Therefore S₂₀=−320."
  ],
  "hint": "a₁=5−2(1)=3 and a₂=5−2(2)=1, so d=−2.",
  "why": "Substitute n=1 and n=2 before choosing the common difference. The coefficient of n gives the change per term.",
  "marks": 2,
  "priority": "Recover the common difference from the nth term",
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q4"
 },
 {
  "id": "written-102",
  "chapter": "Arithmetic Progressions",
  "question": "Find a and b if a, 7, b, 23 are in an arithmetic progression.",
  "steps": [
   "Since the four numbers are consecutive AP terms, 23−7=2d.",
   "Thus d=8.",
   "a=7−8=−1 and b=7+8=15."
  ],
  "hint": "Since the four numbers are consecutive AP terms, 23−7=2d.",
  "why": "The gap between the second and fourth terms contains two common differences.",
  "marks": 2,
  "priority": "Use equal gaps between consecutive terms",
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q3(b)"
 },
 {
  "id": "written-274",
  "chapter": "Arithmetic Progressions",
  "question": "An AP begins at 5 and ends at 45. Its total is 400. Find the number of terms and common difference.",
  "steps": [
   "Use Sₙ=n(a+l)/2.",
   "400=n(5+45)/2=25n, so n=16.",
   "45=5+(16−1)d.",
   "15d=40, so d=8/3."
  ],
  "hint": "Use Sₙ=n(a+l)/2.",
  "why": "The sum formula with known endpoints determines n before the nth-term equation determines d.",
  "marks": 3,
  "priority": "Combine first and last terms with the sum",
  "difficulty": "Medium",
  "source": "2017 · 30/1 · Q12"
 },
 {
  "id": "written-7",
  "chapter": "Arithmetic Progressions",
  "question": "Find the sum of first 20 terms of the following A.P.: 2, 8, 14, …",
  "steps": [
   "First term a=2; common difference d=8−2=6.",
   "Sₙ=n/2[2a+(n−1)d].",
   "S₂₀=20/2[2×2+19×6].",
   "=10(4+114)=1180."
  ],
  "hint": "First term a=2; common difference d=8−2=6.",
  "why": "The formula adds n terms of a constant-difference sequence without listing each term.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2020 · Delhi · p. 44 · Q25"
 },
 {
  "id": "written-17",
  "chapter": "Arithmetic Progressions",
  "question": "Which term of the A.P. 3, 15, 27, 39, … will be 120 more than its 21st term?",
  "steps": [
   "First term a=3; common difference d=12.",
   "21st term a₂₁=3+20×12=243.",
   "Required term=243+120=363.",
   "Solve 3+(n−1)12=363.",
   "12(n−1)=360, so n−1=30 and n=31.",
   "Therefore the 31st term is 120 more than the 21st term."
  ],
  "hint": "First term a=3; common difference d=12.",
  "why": "The phrase ‘120 more than its 21st term’ refers to a target term value, not to adding 120 to the term number.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2019 · Delhi · p. 60 · Q11"
 },
 {
  "id": "written-51",
  "chapter": "Arithmetic Progressions",
  "question": "Which term of the AP 65, 61, 57, 53, … is the first negative term?",
  "steps": [
   "Here a=65 and d=−4.",
   "aₙ=65+(n−1)(−4)=69−4n.",
   "For the first negative term, 69−4n<0, so n>69/4=17.25.",
   "The smallest integer n is 18.",
   "a₁₇=1>0 and a₁₈=−3<0; answer: 18th term."
  ],
  "hint": "Here a=65 and d=−4.",
  "why": "The inequality must be strict: zero is not negative.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q26(b)"
 },
 {
  "id": "written-62",
  "chapter": "Arithmetic Progressions",
  "question": "How many terms are there in an A.P. whose first and fifth terms are −14 and 2 respectively, and the last term is 62?",
  "steps": [
   "First term a=−14. The fifth term is a+4d=2.",
   "−14+4d=2, so 4d=16 and d=4.",
   "Last term aₙ=a+(n−1)d=62.",
   "−14+4(n−1)=62, so 4(n−1)=76.",
   "n−1=19 and n=20. There are 20 terms."
  ],
  "hint": "First term a=−14. The fifth term is a+4d=2.",
  "why": "Find the common difference using the fifth term, then apply the nth-term formula.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q26(a)"
 },
 {
  "id": "written-89",
  "chapter": "Arithmetic Progressions",
  "question": "Find the 20th term of the A.P. 1, 5, 9, 13, ...",
  "steps": [
   "First term a=1 and common difference d=4.",
   "a₂₀=a+19d=1+19×4.",
   "Therefore a₂₀=77."
  ],
  "hint": "First term a=1 and common difference d=4.",
  "why": "The 20th term is 19 common differences after the first.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 55 · Q4"
 },
 {
  "id": "written-101",
  "chapter": "Arithmetic Progressions",
  "question": "Which term of the AP −11/2, −3, −1/2, ... is 49/2?",
  "steps": [
   "a=−11/2 and d=−3−(−11/2)=5/2.",
   "aₙ=a+(n−1)d.",
   "49/2=−11/2+(n−1)5/2.",
   "49=−11+5(n−1), so 60=5(n−1).",
   "n−1=12, hence n=13."
  ],
  "hint": "a=−11/2 and d=−3−(−11/2)=5/2.",
  "why": "Use the difference of consecutive terms to determine d.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q3(a)"
 },
 {
  "id": "written-294",
  "chapter": "Arithmetic Progressions",
  "question": "Four consecutive terms of an AP add up to 32. Their first and fourth terms' product is to their second and third terms' product as 7:15. Find the terms.",
  "steps": [
   "Represent the terms as 8−3d, 8−d, 8+d, 8+3d (their total is 32).",
   "Products: (64−9d²) and (64−d²).",
   "15(64−9d²)=7(64−d²), so 512=128d².",
   "d²=4, so d=±2.",
   "The AP is 2,6,10,14 or its reverse, 14,10,6,2."
  ],
  "hint": "Represent the terms as 8−3d, 8−d, 8+d, 8+3d (their total is 32).",
  "why": "Symmetric terms simplify both the sum and products; the actual common difference is 2d.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "2018 · 30/1 · Q24"
 },
 {
  "id": "written-162",
  "chapter": "Triangles",
  "question": "Prove the Basic Proportionality Theorem: If a line DE is drawn parallel to BC in triangle ABC, meeting AB at D and AC at E, then AD/DB=AE/EC.",
  "steps": [
   "Given: D lies on AB, E lies on AC, and DE ∥ BC. To prove: AD/DB=AE/EC.",
   "Construction: Draw BE and CD. Draw EN ⟂ AB and DM ⟂ AC.",
   "Triangles ADE and BDE have the same altitude from E to AB, so ar(ΔADE)/ar(ΔBDE)=AD/DB.",
   "Triangles ADE and CDE have the same altitude from D to AC, so ar(ΔADE)/ar(ΔCDE)=AE/EC.",
   "Since DE ∥ BC, triangles BDE and CDE lie on the same base DE and between the same parallels DE and BC; hence their areas are equal.",
   "Therefore AD/DB=ar(ΔADE)/ar(ΔBDE)=ar(ΔADE)/ar(ΔCDE)=AE/EC."
  ],
  "hint": "Given: D lies on AB, E lies on AC, and DE ∥ BC. To prove: AD/DB=AE/EC.",
  "why": "Area ratios of triangles with a common altitude equal the ratios of their bases; triangles on the same base and between the same parallels have equal areas.",
  "marks": 5,
  "priority": "Basic Proportionality Theorem proof",
  "difficulty": "Hard",
  "source": "Oswaal · p. 79 · LA Q3 (Triangles p.79)",
  "diagram": "bpt"
 },
 {
  "id": "written-157",
  "chapter": "Triangles",
  "question": "Diagonals AC and BD of trapezium ABCD, with AB ∥ DC, intersect at O. Prove that OA/OC = OB/OD.",
  "steps": [
   "Since AB ∥ DC and AC is a transversal, ∠OAB = ∠OCD (alternate interior angles).",
   "Since AB ∥ DC and BD is a transversal, ∠OBA = ∠ODC (alternate interior angles).",
   "Therefore ΔOAB ∼ ΔOCD by the AA similarity criterion.",
   "Corresponding sides of similar triangles are proportional: OA/OC = OB/OD."
  ],
  "hint": "Since AB ∥ DC and AC is a transversal, ∠OAB = ∠OCD (alternate interior angles).",
  "why": "Identify the two triangles formed by the intersecting diagonals, then use parallel lines to establish AA similarity.",
  "marks": 2,
  "priority": "AA similarity with parallel lines",
  "difficulty": "Medium",
  "source": "Oswaal · p. 78 · Q7 (Triangles p.78)"
 },
 {
  "id": "written-261",
  "chapter": "Triangles",
  "question": "Given ΔABC∼ΔPQR, let M and N be the midpoints of AB and PQ respectively. Show that ΔAMC∼ΔPNR and ΔCMB∼ΔRNQ.",
  "steps": [
   "Similarity gives AB/PQ=AC/PR=BC/QR and ∠A=∠P, ∠B=∠Q.",
   "AM=AB/2 and PN=PQ/2, so AM/PN=AB/PQ=AC/PR.",
   "∠MAC=∠NPR. By SAS, ΔAMC∼ΔPNR.",
   "BM=AB/2 and QN=PQ/2, giving BM/QN=BC/QR.",
   "∠CBM=∠RQN. By SAS, ΔCMB∼ΔRNQ."
  ],
  "hint": "Similarity gives AB/PQ=AC/PR=BC/QR and ∠A=∠P, ∠B=∠Q.",
  "why": "The halves of proportional corresponding sides remain proportional.",
  "marks": 5,
  "priority": "Use similarity with midpoints",
  "difficulty": "Hard",
  "source": "2026 · 30/1/1 · Q34(B)",
  "diagram": "medians",
  "diagramData": {}
 },
 {
  "id": "written-32",
  "chapter": "Triangles",
  "question": "In a trapezium ABCD, AB∥CD, AB=5 cm and CD=10 cm. Diagonals intersect at O. Find the ratio of perimeters of triangles AOB and COD.",
  "steps": [
   "Since AB∥CD, ∠ABO=∠CDO and ∠BAO=∠DCO (alternate interior angles).",
   "Also ∠AOB=∠COD (vertically opposite angles).",
   "Thus ΔAOB∼ΔCOD by AA similarity.",
   "Corresponding sides AB:CD=5:10=1:2.",
   "Perimeters of similar triangles have the same ratio, 1:2."
  ],
  "hint": "Since AB∥CD, ∠ABO=∠CDO and ∠BAO=∠DCO (alternate interior angles).",
  "why": "Similarity preserves the ratio of every corresponding length, including the total perimeter.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 36 · Q48"
 },
 {
  "id": "written-39",
  "chapter": "Triangles",
  "question": "In ΔABC, PQ∥BC. If PB=6 cm, AP=4 cm and AQ=8 cm, find AC.",
  "steps": [
   "AP=4 cm and PB=6 cm, so AB=10 cm.",
   "Since PQ∥BC, ΔAPQ∼ΔABC.",
   "Hence AP/AB=AQ/AC.",
   "4/10=8/AC, giving AC=8×10/4=20 cm."
  ],
  "hint": "AP=4 cm and PB=6 cm, so AB=10 cm.",
  "why": "A segment parallel to a triangle's side creates a smaller similar triangle.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2023 · Delhi · p. 3 · Q16"
 },
 {
  "id": "written-66",
  "chapter": "Triangles",
  "question": "D is a point on BC of triangle ABC such that ∠ADC=∠BAC. Prove CA²=CB×CD.",
  "steps": [
   "Since D lies on BC, ∠ACD=∠BCA.",
   "Given ∠ADC=∠BAC.",
   "Therefore ΔADC∼ΔBAC by AA similarity.",
   "Hence AC/BC=CD/AC, so AC²=BC×CD."
  ],
  "hint": "Since D lies on BC, ∠ACD=∠BCA.",
  "why": "Matching two angles establishes similarity; the required product follows from proportional corresponding sides.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q33(a)",
  "diagram": "triangleD"
 },
 {
  "id": "written-150",
  "chapter": "Triangles",
  "question": "In triangles ABC and DEF, AB/DE = BC/FD. Which additional condition makes the triangles similar? (A) ∠A=∠D (B) ∠B=∠D (C) ∠B=∠E (D) ∠A=∠F",
  "steps": [
   "The given proportional sides AB and BC meet at vertex B.",
   "The corresponding sides DE and FD meet at vertex D.",
   "For SAS similarity, the included angles must be equal.",
   "Thus ∠B=∠D; answer (B)."
  ],
  "hint": "The given proportional sides AB and BC meet at vertex B.",
  "why": "SAS similarity requires proportional pairs of sides and equality of their included angles.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 76 · Q11"
 },
 {
  "id": "written-151",
  "chapter": "Triangles",
  "question": "In triangle ABC, D lies on AB and E on AC, with DE ∥ BC. If AD=3 cm, AB=7 cm and EC=3 cm, find AE.",
  "steps": [
   "By the Basic Proportionality Theorem, AD/AB=AE/AC.",
   "Let AE=x; then AC=x+3.",
   "3/7=x/(x+3).",
   "3x+9=7x, so x=9/4=2.25 cm.",
   "Answer: 2.25 cm."
  ],
  "hint": "By the Basic Proportionality Theorem, AD/AB=AE/AC.",
  "why": "A parallel segment divides the other two sides in the same ratio.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 76 · Q12"
 },
 {
  "id": "written-154",
  "chapter": "Triangles",
  "question": "In triangle ABC, DE ∥ BC, AD=2 units, DB=3 units, AE=3 units and EC=x units. Find x.",
  "steps": [
   "By the Basic Proportionality Theorem, AD/DB=AE/EC.",
   "2/3=3/x.",
   "Cross-multiply: 2x=9.",
   "Hence x=9/2=4.5 units."
  ],
  "hint": "By the Basic Proportionality Theorem, AD/DB=AE/EC.",
  "why": "Parallel lines divide two sides proportionally.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 76 · Q15"
 },
 {
  "id": "written-163",
  "chapter": "Triangles",
  "question": "In triangles ABC and PQR, AB/PQ=BC/QR and median AD is proportional to median PM in the same ratio: AB/PQ=BC/QR=AD/PM. Prove ΔABC ∼ ΔPQR.",
  "steps": [
   "Since AD and PM are medians, BD=BC/2 and QM=QR/2.",
   "Thus BD/QM=BC/QR=AB/PQ=AD/PM.",
   "Therefore ΔABD ∼ ΔPQM by SSS similarity (AB↔PQ, BD↔QM, AD↔PM).",
   "Hence ∠ABD=∠PQM.",
   "Since D lies on BC and M lies on QR, ∠ABC=∠PQR.",
   "Now AB/PQ=BC/QR and their included angles ∠ABC and ∠PQR are equal.",
   "Therefore ΔABC ∼ ΔPQR by SAS similarity."
  ],
  "hint": "Since AD and PM are medians, BD=BC/2 and QM=QR/2.",
  "why": "Use the medians to establish SSS similarity of the smaller triangles, then SAS similarity of the original triangles.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Oswaal · p. 79 · LA Q4 (Triangles p.79)"
 },
 {
  "id": "written-147",
  "chapter": "Coordinate Geometry",
  "question": "Find the ratio in which the line joining the points (5, 3) and (−1, 6) is divided by the y-axis.",
  "steps": [
   "The dividing point is on the y-axis, so its x-coordinate is 0.",
   "If the ratio is m:n, the section formula gives 0=[m(−1)+n(5)]/(m+n).",
   "Therefore −m+5n=0, so m:n=5:1.",
   "The y-axis divides the segment internally in the ratio 5:1."
  ],
  "hint": "The dividing point is on the y-axis, so its x-coordinate is 0.",
  "why": "Use the x-coordinate condition x=0 in the section formula.",
  "marks": 3,
  "priority": "Section formula with an axis constraint",
  "difficulty": "Medium",
  "source": "Oswaal · p. 66 · Q4"
 },
 {
  "id": "written-275",
  "chapter": "Coordinate Geometry",
  "question": "The point P=(24/11,y) divides the segment joining A=(2,−2) and B=(3,7) internally. Determine the ratio AP:PB and y.",
  "steps": [
   "Let AP:PB=m:n.",
   "Section formula: (3m+2n)/(m+n)=24/11.",
   "33m+22n=24m+24n, so 9m=2n and m:n=2:9.",
   "y=[2(7)+9(−2)]/11=−4/11."
  ],
  "hint": "Let AP:PB=m:n.",
  "why": "The two coordinates of an internal division point use the same ratio.",
  "marks": 3,
  "priority": "Find a ratio and an unknown coordinate",
  "difficulty": "Medium",
  "source": "2017 · 30/1 · Q15"
 },
 {
  "id": "written-287",
  "chapter": "Coordinate Geometry",
  "question": "A parallelogram has vertices A=(−2,1), B=(a,0), C=(4,b), D=(1,2) in order. Find a and b, then calculate all four side lengths.",
  "steps": [
   "A parallelogram's diagonals bisect each other.",
   "Midpoint AC=(1,(1+b)/2); midpoint BD=((a+1)/2,1).",
   "Equate coordinates: a=1, b=1.",
   "AB=√[(1+2)²+(0−1)²]=√10; BC=√[(4−1)²+(1−0)²]=√10.",
   "Opposite sides of a parallelogram are equal, so CD=AB=√10 and DA=BC=√10. All four sides measure √10 units."
  ],
  "hint": "A parallelogram's diagonals bisect each other.",
  "why": "Midpoint equality determines missing coordinates; the distance formula identifies equal adjacent sides.",
  "marks": 3,
  "priority": "Use the midpoint property of diagonals",
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q15",
  "diagram": "parallelogram2018"
 },
 {
  "id": "written-19",
  "chapter": "Coordinate Geometry",
  "question": "Find the coordinates of point A if AB is a diameter of a circle with centre (−2, 2) and B=(3, 4).",
  "steps": [
   "The centre of a circle is the midpoint of a diameter.",
   "Let A=(x,y). Then ((x+3)/2,(y+4)/2)=(−2,2).",
   "(x+3)/2=−2 gives x+3=−4 and x=−7.",
   "(y+4)/2=2 gives y+4=4 and y=0.",
   "Thus A=(−7,0)."
  ],
  "hint": "The centre of a circle is the midpoint of a diameter.",
  "why": "The midpoint formula can be reversed to find the missing endpoint of a diameter.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2019 · Delhi · p. 60 · Q1"
 },
 {
  "id": "written-20",
  "chapter": "Coordinate Geometry",
  "question": "The line segment joining P(−3, 2) and Q(5, 7) is divided by the y-axis in what ratio?",
  "steps": [
   "Let the ratio be k:1. The x-coordinate of the dividing point on the y-axis is 0.",
   "By section formula, 0=(5k−3)/(k+1).",
   "Thus 5k−3=0 and k=3/5.",
   "The ratio is 3:5."
  ],
  "hint": "Let the ratio be k:1. The x-coordinate of the dividing point on the y-axis is 0.",
  "why": "The y-axis contains points with x=0. Use only the x-coordinate in the section formula.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q32"
 },
 {
  "id": "written-91",
  "chapter": "Coordinate Geometry",
  "question": "A point on the x-axis divides the line segment joining A(2,−3) and B(5,6) in the ratio 1:2. Find the point.",
  "steps": [
   "By the section formula for AP:PB=1:2, x=(1×5+2×2)/3=3.",
   "y=(1×6+2×(−3))/3=0.",
   "Therefore the point is (3,0), which lies on the x-axis."
  ],
  "hint": "By the section formula for AP:PB=1:2, x=(1×5+2×2)/3=3.",
  "why": "The y-coordinate must be zero for any point on the x-axis.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 64 · Q2"
 },
 {
  "id": "written-93",
  "chapter": "Coordinate Geometry",
  "question": "A(1,2), B(4,3), C(6,6) are consecutive vertices of parallelogram ABCD. Determine D.",
  "steps": [
   "For parallelogram ABCD, A+C=B+D.",
   "Hence D=A+C−B.",
   "x=1+6−4=3; y=2+6−3=5.",
   "D=(3,5)."
  ],
  "hint": "For parallelogram ABCD, A+C=B+D.",
  "why": "Opposite vertices have the same diagonal midpoint.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 64 · Q11"
 },
 {
  "id": "written-99",
  "chapter": "Coordinate Geometry",
  "question": "The endpoints of a diameter are A(x,−8) and B(7,4), and the centre is (3,−2). Find x.",
  "steps": [
   "The centre is the midpoint of the diameter.",
   "From x-coordinates: (x+7)/2=3.",
   "Thus x+7=6 and x=−1.",
   "Check y-coordinates: (−8+4)/2=−2, matching the given centre."
  ],
  "hint": "The centre is the midpoint of the diameter.",
  "why": "Check both midpoint coordinates to verify the result.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 64 · Q20"
 },
 {
  "id": "written-148",
  "chapter": "Coordinate Geometry",
  "question": "P(−2, 5) and Q(3, 2) are two points. Find the coordinates of point R on line segment PQ such that PR=2QR.",
  "steps": [
   "PR:RQ=2:1.",
   "Using the internal section formula, R=((2×3+1×(−2))/3,(2×2+1×5)/3).",
   "R=(4/3,3)."
  ],
  "hint": "PR:RQ=2:1.",
  "why": "Since R is on the segment, use internal division, not external division.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 66 · Q5"
 },
 {
  "id": "written-149",
  "chapter": "Coordinate Geometry",
  "question": "If Q(0, 1) is equidistant from P(5, −3) and R(x, 6), find the values of x.",
  "steps": [
   "QP²=(0−5)²+(1−(−3))²=25+16=41.",
   "QR²=(0−x)²+(1−6)²=x²+25.",
   "Equate: x²+25=41, so x²=16.",
   "Therefore x=4 or x=−4."
  ],
  "hint": "QP²=(0−5)²+(1−(−3))²=25+16=41.",
  "why": "Equidistant means squared distances are equal; both signs satisfy the condition.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 66 · Q7"
 },
 {
  "id": "written-203",
  "chapter": "Introduction to Trigonometry",
  "question": "Prove that (1+sec θ−tan θ)/(1+sec θ+tan θ) = (1−sin θ)/cos θ, wherever defined.",
  "steps": [
   "Rewrite sec θ=1/cos θ and tan θ=sin θ/cos θ.",
   "The left side becomes (cos θ+1−sin θ)/(cos θ+1+sin θ).",
   "Multiply numerator and denominator by (1−sin θ).",
   "To verify directly, cross-multiply the proposed equality: cos θ(cos θ+1−sin θ)=(1−sin θ)(cos θ+1+sin θ).",
   "The left side is cos²θ+cos θ−sin θ cos θ.",
   "The right side is cos θ−sin θ cos θ+1−sin²θ, equal to the left side since 1−sin²θ=cos²θ.",
   "Thus the identity holds wherever both sides are defined."
  ],
  "hint": "Rewrite sec θ=1/cos θ and tan θ=sin θ/cos θ.",
  "why": "Cross-multiply and use 1−sin²θ=cos²θ.",
  "marks": 3,
  "priority": "Prove an identity using secant and tangent",
  "difficulty": "Hard",
  "source": "Oswaal · p. 102 · SA Q2"
 },
 {
  "id": "written-195",
  "chapter": "Introduction to Trigonometry",
  "question": "If tan A=3/4 and A is acute, find cos A.",
  "steps": [
   "Choose a right triangle with opposite side 3 and adjacent side 4.",
   "Hypotenuse=√(3²+4²)=5.",
   "cos A=adjacent/hypotenuse=4/5."
  ],
  "hint": "Choose a right triangle with opposite side 3 and adjacent side 4.",
  "why": "Use a 3–4–5 right triangle.",
  "marks": 1,
  "priority": "Reconstruct a right triangle from a ratio",
  "difficulty": "Easy",
  "source": "Oswaal · p. 100 · MCQ Q15"
 },
 {
  "id": "written-208",
  "chapter": "Introduction to Trigonometry",
  "question": "Prove that (1 + sin θ)/(1 − sin θ) − (1 − sin θ)/(1 + sin θ) = 4tan θ sec θ, wherever defined.",
  "steps": [
   "Combine the two fractions over (1−sinθ)(1+sinθ)=1−sin²θ=cos²θ.",
   "The numerator is (1+sinθ)²−(1−sinθ)²=4sinθ.",
   "Thus LHS=4sinθ/cos²θ.",
   "Write 4sinθ/cos²θ=4(sinθ/cosθ)(1/cosθ)=4tanθ secθ."
  ],
  "hint": "Combine the two fractions over (1−sinθ)(1+sinθ)=1−sin²θ=cos²θ.",
  "why": "Use the difference of two squares in the denominator and expand the numerator.",
  "marks": 3,
  "priority": "Simplify using the Pythagorean identity",
  "difficulty": "Medium",
  "source": "Oswaal · p. 102 · SA Q6"
 },
 {
  "id": "written-26",
  "chapter": "Introduction to Trigonometry",
  "question": "If secθ+tanθ=p, express tanθ in terms of p.",
  "steps": [
   "Use (secθ+tanθ)(secθ−tanθ)=sec²θ−tan²θ=1.",
   "Therefore secθ−tanθ=1/p.",
   "Subtract: (secθ+tanθ)−(secθ−tanθ)=p−1/p.",
   "2tanθ=(p²−1)/p.",
   "Hence tanθ=(p²−1)/(2p)."
  ],
  "hint": "Use (secθ+tanθ)(secθ−tanθ)=sec²θ−tan²θ=1.",
  "why": "The conjugate product is 1 because sec²θ−tan²θ=1.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q39"
 },
 {
  "id": "written-53",
  "chapter": "Introduction to Trigonometry",
  "question": "Prove that sec A(1−sin A)(sec A+tan A)=1.",
  "steps": [
   "Rewrite sec A+tan A=(1+sin A)/cos A and sec A=1/cos A.",
   "LHS=(1−sin A)(1+sin A)/cos² A.",
   "Using (1−sin A)(1+sin A)=1−sin² A=cos² A, LHS=1.",
   "Hence proved (where the expressions are defined)."
  ],
  "hint": "Rewrite sec A+tan A=(1+sin A)/cos A and sec A=1/cos A.",
  "why": "Conjugate factors turn into 1−sin² A, which equals cos² A.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q29(b)"
 },
 {
  "id": "written-191",
  "chapter": "Introduction to Trigonometry",
  "question": "If sin θ = cos θ, where 0°<θ<90°, find sec θ × sin θ.",
  "steps": [
   "sin θ=cos θ implies θ=45° in the first quadrant.",
   "sec θ × sin θ=sin θ/cos θ=tan θ.",
   "tan45°=1."
  ],
  "hint": "sin θ=cos θ implies θ=45° in the first quadrant.",
  "why": "Recognise equal sine and cosine in the acute-angle range.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 100 · MCQ Q6"
 },
 {
  "id": "written-193",
  "chapter": "Introduction to Trigonometry",
  "question": "If 2tan A=3, evaluate (4sin A+3cos A)/(4sin A−3cos A).",
  "steps": [
   "tan A=3/2.",
   "Divide numerator and denominator by cos A to obtain (4tan A+3)/(4tan A−3).",
   "Substitute: (4×3/2+3)/(4×3/2−3)=(6+3)/(6−3)=9/3=3."
  ],
  "hint": "tan A=3/2.",
  "why": "Convert the expression to tan A by dividing by cos A.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 100 · MCQ Q12"
 },
 {
  "id": "written-194",
  "chapter": "Introduction to Trigonometry",
  "question": "Evaluate (3/4)tan²30°−sec²45°+sin²60°.",
  "steps": [
   "tan²30°=1/3, sec²45°=2 and sin²60°=3/4.",
   "Substitute: (3/4)×(1/3)−2+3/4.",
   "=1/4−2+3/4=1−2=−1."
  ],
  "hint": "tan²30°=1/3, sec²45°=2 and sin²60°=3/4.",
  "why": "Use exact standard-angle trigonometric values.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 100 · MCQ Q13"
 },
 {
  "id": "written-197",
  "chapter": "Introduction to Trigonometry",
  "question": "Evaluate 2sin²30° sec60° + tan²60°.",
  "steps": [
   "sin30°=1/2, sec60°=2 and tan60°=√3.",
   "2sin²30° sec60°=2×(1/4)×2=1.",
   "tan²60°=(√3)²=3.",
   "Answer=1+3=4."
  ],
  "hint": "sin30°=1/2, sec60°=2 and tan60°=√3.",
  "why": "Substitute exact trigonometric values or solve the angle equations within the stated domain.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 101 · VSA Q3"
 },
 {
  "id": "written-207",
  "chapter": "Introduction to Trigonometry",
  "question": "Prove that (1/cos θ − cos θ)(1/sin θ − sin θ) = 1/(tan θ + cot θ), wherever defined.",
  "steps": [
   "1/cosθ−cosθ=(1−cos²θ)/cosθ=sin²θ/cosθ.",
   "Similarly 1/sinθ−sinθ=cos²θ/sinθ.",
   "Their product is (sin²θ/cosθ)(cos²θ/sinθ)=sinθ cosθ.",
   "tanθ+cotθ=sinθ/cosθ+cosθ/sinθ=(sin²θ+cos²θ)/(sinθ cosθ)=1/(sinθ cosθ).",
   "Therefore 1/(tanθ+cotθ)=sinθ cosθ, equal to the left side."
  ],
  "hint": "1/cosθ−cosθ=(1−cos²θ)/cosθ=sin²θ/cosθ.",
  "why": "Rewrite the differences using sin²θ+cos²θ=1.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 102 · SA Q5"
 },
 {
  "id": "written-65",
  "chapter": "Some Applications of Trigonometry",
  "question": "From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 30°. Find the height of the cable tower.",
  "steps": [
   "Let the horizontal separation be x metres and the tower height be H metres.",
   "From the building top, the angle of depression to the tower foot is 30°.",
   "tan30°=7/x, so x=7√3 m.",
   "The tower rises H−7 metres above the building top.",
   "tan60°=(H−7)/x, so H−7=x√3=7√3×√3=21.",
   "Therefore H=28 m."
  ],
  "hint": "Let the horizontal separation be x metres and the tower height be H metres.",
  "why": "Use the lower right triangle to find horizontal distance, then the upper triangle to find the extra tower height.",
  "marks": 5,
  "priority": "Combine elevation and depression",
  "difficulty": "Hard",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q37(b)",
  "diagram": "buildingTower"
 },
 {
  "id": "written-109",
  "chapter": "Some Applications of Trigonometry",
  "question": "Two men stand on opposite sides of a 75 m cliff. Their angles of elevation to its top are 30° and 60°. Find the distance between the men.",
  "steps": [
   "Let the distances from the cliff's foot be x and y.",
   "tan30°=75/x, so x=75√3.",
   "tan60°=75/y, so y=75/√3=25√3.",
   "They stand on opposite sides, so total distance=x+y=100√3 m (≈173.2 m)."
  ],
  "hint": "Let the distances from the cliff's foot be x and y.",
  "why": "Add the two horizontal distances because the men are on opposite sides.",
  "marks": 3,
  "priority": "Opposite-side distances",
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 23 · Q9",
  "diagram": "cliffOpposite"
 },
 {
  "id": "written-296",
  "chapter": "Some Applications of Trigonometry",
  "question": "A lighthouse is 100 m high. From its top, two ships on the same side in a straight line have depression angles 30° and 45°. Find the distance between them. Take √3=1.732.",
  "steps": [
   "Let O be the lighthouse foot and P its top.",
   "The far ship's distance from O is 100/tan 30°=100√3 m.",
   "The near ship's distance is 100/tan 45°=100 m.",
   "Because both ships are on the same side, separation=100√3−100=73.2 m."
  ],
  "hint": "Let O be the lighthouse foot and P its top.",
  "why": "Use subtraction for two observers on the same side, unlike opposite-side diagrams.",
  "marks": 4,
  "priority": "Two angles of depression",
  "difficulty": "Hard",
  "source": "2018 · 30/1 · Q29",
  "diagram": "lighthouseShips"
 },
 {
  "id": "written-64",
  "chapter": "Some Applications of Trigonometry",
  "question": "A man on top of a 75 m tower observes two cars approaching the tower on the same side at angles of depression 30° and 60°. Find the distance between the cars (use √3=1.73).",
  "steps": [
   "Let the horizontal distances of the farther and nearer cars from the tower be x and y respectively.",
   "Angles of depression equal the corresponding angles of elevation.",
   "tan30°=75/x, so x=75√3 m.",
   "tan60°=75/y, so y=75/√3=25√3 m.",
   "Distance between cars=x−y=50√3 m.",
   "Using √3=1.73, distance=50×1.73=86.5 m."
  ],
  "hint": "Let the horizontal distances of the farther and nearer cars from the tower be x and y respectively.",
  "why": "The 30° car is farther away than the 60° car; subtract their distances from the same tower.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q37(a)",
  "diagram": "towerCars"
 },
 {
  "id": "written-211",
  "chapter": "Some Applications of Trigonometry",
  "question": "The tops of two poles of heights 20 m and 28 m are connected by a wire inclined at 30° to the horizontal. Find the length of the wire and the distance between the poles.",
  "steps": [
   "Difference in pole heights=28−20=8 m.",
   "The wire is the hypotenuse of a right triangle with vertical side 8 m and angle 30° to the horizontal.",
   "sin30°=8/L, so L=8/(1/2)=16 m.",
   "cos30°=d/16, so d=16×√3/2=8√3 m."
  ],
  "hint": "Difference in pole heights=28−20=8 m.",
  "why": "The vertical side is the difference between the pole heights, not either full pole height.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 111 · SA Q2"
 },
 {
  "id": "written-212",
  "chapter": "Some Applications of Trigonometry",
  "question": "Two poles of equal height stand on opposite sides of a road 48 m wide. From a point between them on the road, their tops have angles of elevation 45° and 30°. Find the height of the poles and the distances of the point from each pole.",
  "steps": [
   "Let the point be x metres from the pole seen at 45°, so the other pole is 48−x metres away.",
   "For the first pole, tan45°=h/x, hence h=x.",
   "For the second pole, tan30°=h/(48−x), hence 48−x=√3h.",
   "Since x=h, 48=h(1+√3), giving h=48/(1+√3)=24(√3−1) m.",
   "Distances are 24(√3−1) m and 48−24(√3−1)=24(3−√3) m."
  ],
  "hint": "Let the point be x metres from the pole seen at 45°, so the other pole is 48−x metres away.",
  "why": "Equal heights produce two tangent equations; the two horizontal distances add to the road width.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 111 · SA Q4"
 },
 {
  "id": "written-214",
  "chapter": "Some Applications of Trigonometry",
  "question": "From the top of a 15 m high building, the angle of elevation of the top of a tower is 30°. From the bottom of the same building, the angle of elevation of the top of the tower is 60°. Find the height of the tower and the distance between tower and building.",
  "steps": [
   "Let the tower height be H metres and the horizontal distance be d metres.",
   "From the building foot, tan60°=H/d, hence H=√3d.",
   "From the building top, tan30°=(H−15)/d, hence H−15=d/√3.",
   "Substitute d=H/√3 into the second equation: H−15=H/3.",
   "Thus 2H/3=15, so H=22.5 m.",
   "Then d=H/√3=22.5/√3=7.5√3 m."
  ],
  "hint": "Let the tower height be H metres and the horizontal distance be d metres.",
  "why": "Use two right triangles with the same horizontal distance and different vertical heights.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Oswaal · p. 111 · LA Q2"
 },
 {
  "id": "written-219",
  "chapter": "Some Applications of Trigonometry",
  "question": "From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed at the top of a 30 m high building are 30° and 60° respectively. Find the height of the transmission tower. (Use √3 = 1.73.)",
  "steps": [
   "Let x be the horizontal distance from the observation point to the building, and h the transmission tower's height.",
   "tan30°=30/x, so x=30√3 m.",
   "tan60°=(30+h)/x, hence 30+h=√3×30√3=90.",
   "Therefore h=90−30=60 m."
  ],
  "hint": "Let x be the horizontal distance from the observation point to the building, and h the transmission tower's height.",
  "why": "The bottom of the transmission tower is the top of the building, 30 m above ground.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 112 · SA Q8"
 },
 {
  "id": "written-260",
  "chapter": "Some Applications of Trigonometry",
  "question": "A vertical antenna has foot P, upper point A and lower point B. O is 6 m from P; angles BOP and AOP are 30° and 60°. Find (i) OB, (ii) OA, (iii) AB or area of ΔOPB.",
  "steps": [
   "(i) cos30°=6/OB, hence OB=12/√3=4√3 m.",
   "(ii) cos60°=6/OA, so OA=12 m.",
   "PB=6tan30°=2√3 m; PA=6tan60°=6√3 m.",
   "(iii A) AB=PA−PB=4√3 m.",
   "(iii B) Area ΔOPB=½×6×2√3=6√3 m²."
  ],
  "hint": "(i) cos30°=6/OB, hence OB=12/√3=4√3 m.",
  "why": "The two right triangles share their horizontal leg. Subtract their vertical legs to find AB.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "2026 · 30/1/1 · Q37",
  "diagram": "radioTower",
  "diagramData": {}
 },
 {
  "id": "written-281",
  "chapter": "Some Applications of Trigonometry",
  "question": "An aeroplane is 300 m above a river. The angles of depression to two opposite banks are 45° and 60°. The plane's vertical projection lies between the banks. Find the river width.",
  "steps": [
   "Let O be the vertical projection, A and B the banks, and P the plane.",
   "Depression angles equal the corresponding elevation angles.",
   "tan 45°=300/AO, so AO=300 m.",
   "tan 60°=300/OB, so OB=300/√3=100√3 m.",
   "Width=AO+OB=300+100√3≈473.2 m."
  ],
  "hint": "Let O be the vertical projection, A and B the banks, and P the plane.",
  "why": "Opposite-side horizontal distances add; the common altitude is perpendicular to the ground.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "2017 · 30/1 · Q27",
  "diagram": "riverDepression"
 },
 {
  "id": "written-280",
  "chapter": "Circles",
  "question": "Prove that two tangent segments drawn from the same external point to a circle are equal in length.",
  "steps": [
   "Let PA and PB be tangents at A and B with centre O.",
   "Draw OA, OB and OP. The radii meet their tangents at right angles.",
   "OA=OB (radii), OP is common, and ∠OAP=∠OBP=90°.",
   "Hence ΔOAP ≅ ΔOBP by RHS congruence.",
   "By corresponding parts, PA=PB."
  ],
  "hint": "Let PA and PB be tangents at A and B with centre O.",
  "why": "Right-angled triangles with equal hypotenuse and one equal leg are congruent.",
  "marks": 4,
  "priority": "Equal tangents proof",
  "difficulty": "Hard",
  "source": "2017 · 30/1 · Q24",
  "diagram": "equalTangentsProof"
 },
 {
  "id": "written-189",
  "chapter": "Circles",
  "question": "PQ and LM are parallel tangents to a circle with centre O. Another tangent at C meets PQ at A and LM at B. Prove that ∠AOB=90°.",
  "steps": [
   "Let the parallel tangents touch the circle at D and E.",
   "From A, AD and AC are tangents, so AO bisects the angle between AD and AC.",
   "From B, BE and BC are tangents, so BO bisects the angle between BE and BC.",
   "Since PQ ∥ LM and AB is a transversal, the interior angles ∠DAB and ∠ABE are supplementary.",
   "The angle at A between AO and AB equals half of ∠DAB, and the angle at B between BA and BO equals half of ∠ABE.",
   "Thus ∠OAB+∠ABO=90°.",
   "By the angle sum of ΔAOB, ∠AOB=90°."
  ],
  "hint": "Let the parallel tangents touch the circle at D and E.",
  "why": "The centre-to-external-point lines bisect angles between pairs of tangents.",
  "marks": 3,
  "priority": "Angle bisectors and parallel tangents",
  "difficulty": "Hard",
  "source": "Oswaal · p. 92 · Q9 (Competency)",
  "diagram": "parallelThirdTangent"
 },
 {
  "id": "written-270",
  "chapter": "Circles",
  "question": "A circle touches all four sides of quadrilateral ABCD. Prove that AB+CD=BC+AD.",
  "steps": [
   "Let the touchpoints on AB, BC, CD, DA be P, Q, R, S.",
   "From the same external vertex: AP=AS, BP=BQ, CQ=CR and DR=DS.",
   "AB+CD=(AP+BP)+(CR+DR).",
   "Substitute equal segments: AS+BQ+CQ+DS=AD+BC."
  ],
  "hint": "Let the touchpoints on AB, BC, CD, DA be P, Q, R, S.",
  "why": "Equal lengths of two tangents from each vertex allow opposite side sums to be regrouped.",
  "marks": 2,
  "priority": "Apply equal tangents to a quadrilateral",
  "difficulty": "Medium",
  "source": "2017 · 30/1 · Q8",
  "diagram": "circumscribedQuad"
 },
 {
  "id": "written-52",
  "chapter": "Circles",
  "question": "Prove that the angle between two tangents from an external point is supplementary to the angle subtended at the centre by the line joining the points of contact.",
  "steps": [
   "Let PA and PB be tangents from P to the circle with centre O.",
   "OA⊥PA and OB⊥PB, so ∠OAP=∠OBP=90°.",
   "In quadrilateral OAPB, ∠AOB+∠APB+90°+90°=360°.",
   "Therefore ∠AOB+∠APB=180°, so the two angles are supplementary."
  ],
  "hint": "Let PA and PB be tangents from P to the circle with centre O.",
  "why": "The two right angles arise from the radius–tangent theorem.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q28"
 },
 {
  "id": "written-54",
  "chapter": "Circles",
  "question": "Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle that touches the smaller circle.",
  "steps": [
   "A tangent to the smaller circle is perpendicular to its radius at contact.",
   "The distance from the common centre to the chord is therefore 3 cm.",
   "Half-chord length=√(5²−3²)=√16=4 cm.",
   "Full chord length=2×4=8 cm."
  ],
  "hint": "A tangent to the smaller circle is perpendicular to its radius at contact.",
  "why": "The radius, perpendicular distance and half-chord form a right triangle.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q30"
 },
 {
  "id": "written-112",
  "chapter": "Circles",
  "question": "A tangent XAY touches a circle at A. The centre is O and ∠ABO=40°. Find ∠BAY. B lies on the circle and ∠BAY is acute.",
  "steps": [
   "OA=OB (radii), so base angles ∠OAB=∠ABO=40°.",
   "Radius OA is perpendicular to tangent AY, so ∠OAY=90°.",
   "From the diagram ray AB lies between AO and AY.",
   "Thus ∠BAY=90°−40°=50°."
  ],
  "hint": "OA=OB (radii), so base angles ∠OAB=∠ABO=40°.",
  "why": "Use the isosceles triangle formed by two radii and the radius–tangent perpendicularity.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q2(b)",
  "diagram": "tangentCircle"
 },
 {
  "id": "written-137",
  "chapter": "Circles",
  "question": "AB is the diameter of a circle with centre O. BC is tangent at B. OP bisects chord AD, and ∠AOP=60°. Find ∠ACB. Here C lies on AD extended beyond D.",
  "steps": [
   "OP bisects chord AD, so OP⊥AD and ∠OPA=90°.",
   "In triangle AOP, ∠OAP=180°−90°−60°=30°.",
   "Since A,P,D,C lie on one straight line, ∠BAC=30°.",
   "BC is tangent at B and OB lies along BA, so ∠ABC=90°.",
   "In triangle ABC, ∠ACB=180°−90°−30°=60°."
  ],
  "hint": "OP bisects chord AD, so OP⊥AD and ∠OPA=90°.",
  "why": "A line from the centre to a chord's midpoint is perpendicular to the chord; a tangent is perpendicular to the radius at contact.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q2(a)",
  "diagram": "tangentCircle"
 },
 {
  "id": "written-166",
  "chapter": "Circles",
  "question": "A quadrilateral PQRS circumscribes a circle, touching PQ, QR, RS and SP at A, B, C and D. Which side equals PA+CS? (A) QR (B) PR (C) PS (D) PQ",
  "steps": [
   "Tangents from the same external point are equal: PA=PD and CS=SD.",
   "Thus PA+CS=PD+DS=PS.",
   "Correct option: (C) PS."
  ],
  "hint": "Tangents from the same external point are equal: PA=PD and CS=SD.",
  "why": "Use the radius–tangent perpendicularity or equal-tangents theorem as appropriate.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 87 · MCQ Q7"
 },
 {
  "id": "written-172",
  "chapter": "Circles",
  "question": "AB and AC are tangents to a circle with centre O from point A. If ∠BAC=65°, find ∠BOC.",
  "steps": [
   "Radii to tangent points are perpendicular to the tangents: ∠ABO=∠ACO=90°.",
   "The interior angles of quadrilateral ABOC sum to 360°.",
   "∠BOC=360°−90°−90°−65°=115°."
  ],
  "hint": "Radii to tangent points are perpendicular to the tangents: ∠ABO=∠ACO=90°.",
  "why": "Join the centre to the two points of contact and use the angle sum of a quadrilateral.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Oswaal · p. 89 · VSA Q1"
 },
 {
  "id": "written-266",
  "chapter": "Circles",
  "question": "External point P has tangents PA and PB to a circle of radius a, centred at O. If ∠APB=60°, calculate OP.",
  "steps": [
   "OA ⟂ PA and OB ⟂ PB; PA=PB.",
   "Right triangles OAP and OBP are congruent by RHS, so ∠APO=30°.",
   "In ΔOAP, sin 30°=OA/OP=a/OP.",
   "Hence OP=2a."
  ],
  "hint": "OA ⟂ PA and OB ⟂ PB; PA=PB.",
  "why": "The line from the external point to the centre bisects the angle between its tangents.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "2017 · 30/1 · Q2",
  "diagram": "tangents60"
 },
 {
  "id": "written-248",
  "chapter": "Areas Related to Circles",
  "question": "Two non-overlapping car wipers each sweep a 120° sector with a 21 cm blade. Determine the combined swept area.",
  "steps": [
   "Each blade is the radius of one sector, r=21 cm.",
   "Area per wiper=(120/360)π×21²=147π cm².",
   "For two wipers, area=294π=924 cm² (π=22/7)."
  ],
  "hint": "Each blade is the radius of one sector, r=21 cm.",
  "why": "The two swept areas can be added because they do not overlap.",
  "marks": 3,
  "priority": "Combine two swept sectors",
  "difficulty": "Medium",
  "source": "Oswaal · p. 123 · SA Q4",
  "diagram": "wipers",
  "diagramData": {
   "r": "21 cm",
   "angle": 120
  }
 },
 {
  "id": "written-251",
  "chapter": "Areas Related to Circles",
  "question": "A chord of a 14 cm radius circle subtends 90° at its centre. Calculate the minor segment area.",
  "steps": [
   "Sector area=(90/360)×(22/7)×14²=154 cm².",
   "The triangle has perpendicular radii 14 cm and 14 cm, so area=½×14×14=98 cm².",
   "Minor segment area=154−98=56 cm²."
  ],
  "hint": "Sector area=(90/360)×(22/7)×14²=154 cm².",
  "why": "A right-angled central triangle makes the segment calculation especially efficient.",
  "marks": 3,
  "priority": "Subtract a right triangle from a sector",
  "difficulty": "Medium",
  "source": "Oswaal · p. 123 · SA Q7",
  "diagram": "segment",
  "diagramData": {
   "r": "14 cm",
   "angle": 90
  }
 },
 {
  "id": "written-247",
  "chapter": "Areas Related to Circles",
  "question": "A circle has radius 10 cm. A chord subtends 60° at its centre. Calculate the minor segment's area using π=3.14 and √3=1.73.",
  "steps": [
   "The sector occupies 60/360=1/6 of the circle.",
   "Sector area=100×3.14/6=52.333… cm².",
   "The central triangle is equilateral (two radii and a 60° included angle). Its area=(√3/4)×10²=43.25 cm².",
   "Minor segment=52.333…−43.25≈9.08 cm²."
  ],
  "hint": "The sector occupies 60/360=1/6 of the circle.",
  "why": "The curved segment is what remains after subtracting the triangle from the sector.",
  "marks": 3,
  "priority": "Calculate a circular segment",
  "difficulty": "Medium",
  "source": "Oswaal · p. 122 · SA Q2",
  "diagram": "segment",
  "diagramData": {
   "r": "10 cm",
   "angle": 60
  }
 },
 {
  "id": "written-4",
  "chapter": "Areas Related to Circles",
  "question": "The minute hand of a clock is 84 cm long. Find the distance moved by its tip in 10 minutes (take π=22/7).",
  "steps": [
   "The tip moves along a circle of radius 84 cm.",
   "In 10 minutes it covers 10/60=1/6 of the circumference.",
   "Distance=(1/6)×2π×84=28π cm.",
   "Using π=22/7, distance=88 cm."
  ],
  "hint": "The tip moves along a circle of radius 84 cm.",
  "why": "Distance travelled is an arc length, not the straight-line displacement between the two tip positions.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 34 · Q16"
 },
 {
  "id": "written-249",
  "chapter": "Areas Related to Circles",
  "question": "A circle of radius 6 cm has a minor sector of central angle 60°. Find both sector areas using π=3.14.",
  "steps": [
   "Total circle area=3.14×6²=113.04 cm².",
   "Minor sector=(60/360)×113.04=18.84 cm².",
   "Major sector=113.04−18.84=94.20 cm²."
  ],
  "hint": "Total circle area=3.14×6²=113.04 cm².",
  "why": "The two sectors together form the full circle.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 123 · SA Q5",
  "diagram": "sector",
  "diagramData": {
   "r": "6 cm",
   "angle": 60
  }
 },
 {
  "id": "written-250",
  "chapter": "Areas Related to Circles",
  "question": "A horse is tied at a corner of a 20 m square lawn by a 6 m rope. The rope is lengthened by 5.5 m. How much additional lawn can it reach?",
  "steps": [
   "New radius=6+5.5=11.5 m, which is less than the lawn side.",
   "At a corner the grazing region is a quarter-circle.",
   "Additional area=π/4×(11.5²−6²)=π/4×96.25=24.0625π m².",
   "Using π=3.14, this is approximately 75.56 m²."
  ],
  "hint": "New radius=6+5.5=11.5 m, which is less than the lawn side.",
  "why": "Subtract the smaller reachable quarter-circle from the larger one.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 123 · SA Q6",
  "diagram": "grazing",
  "diagramData": {}
 },
 {
  "id": "written-252",
  "chapter": "Areas Related to Circles",
  "question": "In right triangle ABC with AB=6 cm, BC=8 cm and AC=10 cm, remove three radius-2 cm sectors centred at the vertices. Find the area left.",
  "steps": [
   "6²+8²=10², so angle B=90°.",
   "Triangle area=½×6×8=24 cm².",
   "Its three internal angles total 180°, so the removed sectors total (180/360)π×2²=2π cm².",
   "Remaining area=24−2π≈17.72 cm² (π=3.14)."
  ],
  "hint": "6²+8²=10², so angle B=90°.",
  "why": "All three small sectors share the same radius; their angles add to 180°.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 123 · SA Q8",
  "diagram": "triangleSectors",
  "diagramData": {}
 },
 {
  "id": "written-259",
  "chapter": "Areas Related to Circles",
  "question": "A circular wire ornament of diameter 35 cm contains five diameters, making ten equal sectors. Find (i) radius, (ii) circumference, (iii) total wire length or area per sector. Take π=22/7.",
  "steps": [
   "(i) Radius=35/2=17.5 cm.",
   "(ii) Circumference=(22/7)×35=110 cm.",
   "(iii A) Total wire=110+5×35=285 cm.",
   "(iii B) Each sector is 1/10 of the circle, so area=(22/7)×17.5²/10=96.25 cm²."
  ],
  "hint": "(i) Radius=35/2=17.5 cm.",
  "why": "Do not count twenty radii separately in addition to the five diameters.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "2026 · 30/1/1 · Q38",
  "diagram": "brooch",
  "diagramData": {}
 },
 {
  "id": "written-276",
  "chapter": "Areas Related to Circles",
  "question": "Two concentric circles have radii 21 cm and 42 cm. A 60° wedge is removed from the ring. Calculate the area of the remaining shaded 300° annular sector. Use π=22/7.",
  "steps": [
   "The remaining angle is 360°−60°=300°.",
   "Area=(300/360)π(42²−21²).",
   "=(5/6)×22/7×(1764−441).",
   "=(5/6)×22/7×1323=3465 cm²."
  ],
  "hint": "The remaining angle is 360°−60°=300°.",
  "why": "Subtract the inner sector from the outer sector, or use the same fraction of the annular area.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "2017 · 30/1 · Q17",
  "diagram": "annulusMajor"
 },
 {
  "id": "written-290",
  "chapter": "Areas Related to Circles",
  "question": "A square has side 12 cm. From each corner, a quadrant of radius 6 cm is drawn inside the square. Find the central area not covered by the four quadrants (π=3.14).",
  "steps": [
   "Square area=12²=144 cm².",
   "The four non-overlapping quadrants together have area π×6²=36π.",
   "Central area=144−36×3.14=144−113.04=30.96 cm²."
  ],
  "hint": "Square area=12²=144 cm².",
  "why": "Four quadrants of equal radius form one full circle in total area.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q20",
  "diagram": "squareQuadrants"
 },
 {
  "id": "written-255",
  "chapter": "Surface Areas and Volumes",
  "question": "A tent consists of a cylinder of radius 21 m and height 5 m, topped by a cone of height 20 m. The cylindrical fabric costs ₹60/m², and the cone's PVC fabric costs ₹70/m². Find the areas and costs separately.",
  "steps": [
   "Cone slant height=√(21²+20²)=29 m.",
   "Cone fabric area=πrl=609π m²=1914 m² (π=22/7).",
   "PVC cost=1914×70=₹133,980.",
   "Cylinder fabric area=2πrh=210π m²=660 m².",
   "White fabric cost=660×60=₹39,600.",
   "If π=3.14 is required instead, areas are 1912.26 m² and 659.4 m², and costs are ₹133,858.20 and ₹39,564."
  ],
  "hint": "Cone slant height=√(21²+20²)=29 m.",
  "why": "Only the exposed curved surfaces require fabric; the shared circle and open floor are excluded.",
  "marks": 5,
  "priority": "Separate the curved surfaces of a tent",
  "difficulty": "Hard",
  "source": "Oswaal · p. 131 · LA Q2",
  "diagram": "tent",
  "diagramData": {
   "r": "21 m",
   "h": "5 m",
   "coneH": "20 m",
   "slant": "29 m"
  }
 },
 {
  "id": "written-258",
  "chapter": "Surface Areas and Volumes",
  "question": "A capsule-shaped solid consists of a cylinder and two hemispherical ends. It is 20 cm long and 7 cm in diameter. Find the volume (π=22/7).",
  "steps": [
   "Radius=7/2=3.5 cm.",
   "Cylinder length=20−2×3.5=13 cm.",
   "Cylinder volume=(22/7)×3.5²×13=500.5 cm³.",
   "Two hemispheres form a full sphere: volume=(4/3)×(22/7)×3.5³=539/3 cm³.",
   "Total volume=500.5+539/3=4081/6≈680.17 cm³."
  ],
  "hint": "Radius=7/2=3.5 cm.",
  "why": "Use the cylindrical length, not the total length, in πr²h.",
  "marks": 3,
  "priority": "Combine cylinder and hemisphere volumes",
  "difficulty": "Medium",
  "source": "2026 · 30/1/1 · Q30",
  "diagram": "capsule",
  "diagramData": {
   "d": "7 cm",
   "total": "20 cm",
   "h": "13 cm"
  }
 },
 {
  "id": "written-291",
  "chapter": "Surface Areas and Volumes",
  "question": "A wooden cylinder of height 10 cm and radius 3.5 cm has a hemispherical cavity of radius 3.5 cm scooped out of each circular end. Find the total exposed surface area using π=22/7.",
  "steps": [
   "The cylinder's lateral area is 2πrh=2×22/7×3.5×10=220 cm².",
   "Each hemispherical cavity adds its curved area 2πr².",
   "Two cavities contribute 4×22/7×(3.5)²=154 cm².",
   "No flat end discs remain; total exposed area=220+154=374 cm²."
  ],
  "hint": "The cylinder's lateral area is 2πrh=2×22/7×3.5×10=220 cm².",
  "why": "A hollowed surface is still exposed, even though material is removed.",
  "marks": 3,
  "priority": "Count exposed surfaces after carving",
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q21",
  "diagram": "cylinderCavities"
 },
 {
  "id": "written-56",
  "chapter": "Surface Areas and Volumes",
  "question": "A model is a cylinder with two cones attached at its ends. Its diameter is 3 cm, total length 12 cm and each cone has height 2 cm. Find the volume of air inside.",
  "steps": [
   "Radius r=3/2=1.5 cm.",
   "Cylinder height=12−2−2=8 cm.",
   "Cylinder volume=πr²h=π×(1.5)²×8=18π cm³.",
   "Two cones volume=2×(πr²×2/3)=3π cm³.",
   "Total volume=21π=66 cm³ using π=22/7."
  ],
  "hint": "Radius r=3/2=1.5 cm.",
  "why": "Add the volumes of the three solids, using the same radius throughout.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q34",
  "diagram": "doubleCone"
 },
 {
  "id": "written-254",
  "chapter": "Surface Areas and Volumes",
  "question": "A cone has radius 3 cm and height 12 cm. Ice cream fills five-sixths of its volume and forms a hemisphere above the rim. Find the total ice-cream volume (π=3.14).",
  "steps": [
   "Full cone volume=(1/3)π×3²×12=36π cm³.",
   "Filled cone volume=(5/6)×36π=30π cm³.",
   "Hemisphere volume=(2/3)π×3³=18π cm³.",
   "Total=48π=150.72 cm³."
  ],
  "hint": "Full cone volume=(1/3)π×3²×12=36π cm³.",
  "why": "Add the hemisphere to only the filled fraction of the cone.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 131 · SA Q2",
  "diagram": "iceCream",
  "diagramData": {
   "r": "3 cm",
   "h": "12 cm"
  }
 },
 {
  "id": "written-256",
  "chapter": "Surface Areas and Volumes",
  "question": "A wooden toy combines a cone and a hemisphere of equal radius 4.2 cm. The total height is 10.2 cm. Find its volume and external surface area.",
  "steps": [
   "Cone height=10.2−4.2=6 cm.",
   "Slant height=√(4.2²+6²)=√53.64≈7.324 cm.",
   "Volume=πr²h/3+2πr³/3=35.28π+49.392π=84.672π cm³ (≈266.11 using 22/7).",
   "External area=πrl+2πr²=π(4.2√53.64+35.28) cm² (≈207.6 cm² using 22/7)."
  ],
  "hint": "Cone height=10.2−4.2=6 cm.",
  "why": "The circular join is internal, so it contributes no external surface area.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Oswaal · p. 131 · LA Q3",
  "diagram": "coneHemisphere",
  "diagramData": {
   "r": "4.2 cm",
   "h": "6 cm",
   "total": "10.2 cm"
  }
 },
 {
  "id": "written-257",
  "chapter": "Surface Areas and Volumes",
  "question": "A cylindrical coffee cup has diameter 7 cm and height 14 cm, and a hemispherical cup has diameter 21 cm. Find (i) the cylinder's base area, (ii) either the hemisphere's capacity or cylinder's capacity, and (iii) the cylinder's curved surface area. Use π=22/7.",
  "steps": [
   "Cylinder r=3.5 cm; hemisphere R=10.5 cm.",
   "(i) Base area=π×3.5²=38.5 cm².",
   "(ii, option A) Hemisphere capacity=(2/3)×(22/7)×10.5³=2425.5 cm³.",
   "(ii, option B) Cylinder capacity=38.5×14=539 cm³.",
   "(iii) Curved surface area=2π×3.5×14=308 cm²."
  ],
  "hint": "Cylinder r=3.5 cm; hemisphere R=10.5 cm.",
  "why": "Read the diameter carefully and distinguish base area, volume and curved area.",
  "marks": 4,
  "difficulty": "Hard",
  "source": "Oswaal · p. 133 · Case Q1",
  "diagram": "cups",
  "diagramData": {}
 },
 {
  "id": "written-262",
  "chapter": "Surface Areas and Volumes",
  "question": "A room comprises a cylindrical section with a hemispherical roof. The cylinder's height is twice its radius. Its capacity is 1408/21 m³. Determine the cylindrical height (π=22/7).",
  "steps": [
   "Let the common radius be r and cylindrical height 2r.",
   "Volume=πr²(2r)+(2/3)πr³=(8/3)πr³.",
   "(8/3)×(22/7)r³=1408/21, so r³=8.",
   "r=2 m; the cylindrical height is 4 m. The entire room is 6 m tall."
  ],
  "hint": "Let the common radius be r and cylindrical height 2r.",
  "why": "Express every unknown length in terms of one radius before solving the volume equation.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "2025 · 30/1/1 · Q30",
  "diagram": "dome",
  "diagramData": {
   "r": "r",
   "h": "2r"
  }
 },
 {
  "id": "written-264",
  "chapter": "Surface Areas and Volumes",
  "question": "A solid sphere is split into two solid hemispheres. What is the ratio of its original surface area to the combined total surface area of both halves?",
  "steps": [
   "Original sphere area=4πr².",
   "Each hemisphere has total area=3πr², including the flat base.",
   "Combined total=6πr²; ratio=4:6=2:3."
  ],
  "hint": "Original sphere area=4πr².",
  "why": "Splitting creates two additional circular faces.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "2024 · 30/1/1 · Q13",
  "diagram": "sphereHalves",
  "diagramData": {}
 },
 {
  "id": "written-265",
  "chapter": "Surface Areas and Volumes",
  "question": "Find the volume of the largest right circular cone carved from a cube of side 2 cm, with its base on a face and apex on the opposite face.",
  "steps": [
   "The circular base has largest possible diameter 2 cm, hence radius 1 cm.",
   "The height is the edge length, 2 cm.",
   "V=πr²h/3=2π/3 cm³."
  ],
  "hint": "The circular base has largest possible diameter 2 cm, hence radius 1 cm.",
  "why": "The base circle must fit inside the square face of the cube.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "2024 · 30/1/1 · Q15",
  "diagram": "cubeCone",
  "diagramData": {}
 },
 {
  "id": "written-223",
  "chapter": "Statistics",
  "question": "The mean of the grouped distribution with classes 0–10, 10–20, 20–30, 30–40, 40–50 and frequencies 5, 18, 15, f, 6 is 25. Find f.",
  "steps": [
   "Class marks are 5,15,25,35,45.",
   "Σf=5+18+15+f+6=44+f.",
   "Σfx=5×5+18×15+15×25+35f+6×45=940+35f.",
   "Mean=Σfx/Σf gives 25=(940+35f)/(44+f).",
   "25(44+f)=940+35f, so 1100+25f=940+35f.",
   "160=10f, hence f=16."
  ],
  "hint": "Class marks are 5,15,25,35,45.",
  "why": "Express the grouped mean in terms of the unknown frequency and solve the resulting linear equation.",
  "marks": 3,
  "priority": "Missing frequency from the mean",
  "difficulty": "Medium",
  "source": "Oswaal · p. 142 · SA Q2"
 },
 {
  "id": "written-222",
  "chapter": "Statistics",
  "question": "Marks obtained by 100 students (out of 50) are grouped into 0–10, 10–20, 20–30, 30–40, 40–50 with frequencies 12, 23, 34, 25, 6. Find the mean marks.",
  "steps": [
   "The class marks are 5, 15, 25, 35, 45.",
   "Multiply frequencies by class marks: 12×5=60; 23×15=345; 34×25=850; 25×35=875; 6×45=270.",
   "Σfx=60+345+850+875+270=2400 and Σf=100.",
   "Mean=Σfx/Σf=2400/100=24 marks."
  ],
  "hint": "The class marks are 5, 15, 25, 35, 45.",
  "why": "Use class midpoints as representative values for each grouped interval.",
  "marks": 3,
  "priority": "Use class marks and weighted frequencies",
  "difficulty": "Medium",
  "source": "Oswaal · p. 142 · SA Q1"
 },
 {
  "id": "written-297",
  "chapter": "Statistics",
  "question": "For classes 11–13, 13–15, 15–17, 17–19, 19–21, 21–23, 23–25 with frequencies 3, 6, 9, 13, f, 5, 4 respectively, the mean is 18. Find the missing frequency f.",
  "steps": [
   "Class marks are 12, 14, 16, 18, 20, 22, 24.",
   "Sum of known frequencies=40, hence Σfᵢ=40+f.",
   "Sum of fᵢxᵢ=36+84+144+234+20f+110+96=704+20f.",
   "(704+20f)/(40+f)=18.",
   "704+20f=720+18f, so f=8."
  ],
  "hint": "Class marks are 12, 14, 16, 18, 20, 22, 24.",
  "why": "For grouped data, mean is the weighted average of the class marks. The unknown frequency changes both numerator and denominator.",
  "marks": 4,
  "priority": "Build a frequency equation",
  "difficulty": "Hard",
  "source": "2018 · 30/1 · Q30"
 },
 {
  "id": "written-57",
  "chapter": "Statistics",
  "question": "For 200 families, milk expenditure classes ₹1000–1500, 1500–2000, 2000–2500, 2500–3000, 3000–3500, 3500–4000, 4000–4500, 4500–5000 have frequencies 24,40,33,x,30,22,16,7. Find x, median and mean.",
  "steps": [
   "Known frequencies sum to 24+40+33+30+22+16+7=172, so x=200−172=28.",
   "Cumulative frequencies: 24,64,97,125,155,177,193,200. N/2=100 lies in ₹2500–3000.",
   "Median=l+[(N/2−cf)/f]h=2500+[(100−97)/28]×500≈₹2553.57.",
   "Class marks are 1250,1750,2250,2750,3250,3750,4250,4750.",
   "Σ(f×class mark)=24×1250+40×1750+33×2250+28×2750+30×3250+22×3750+16×4250+7×4750=532500.",
   "Mean=532500/200=₹2662.50."
  ],
  "hint": "Known frequencies sum to 24+40+33+30+22+16+7=172, so x=200−172=28.",
  "why": "The unknown frequency is fixed by the total number of families; grouped mean uses frequency-weighted class marks.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Solved Papers · 2023 · Delhi · p. 4 · Q35"
 },
 {
  "id": "written-105",
  "chapter": "Statistics",
  "question": "The grouped frequency distribution has classes 0–15, 15–30, 30–45, 45–60, 60–75, 75–90 with frequencies 10, 7, x, 15, 10, 12. If its mode is 55, find x.",
  "steps": [
   "The modal class is 45–60, with frequency f₁=15; the preceding frequency f₀=x and following frequency f₂=10.",
   "Here l=45 and h=15.",
   "Mode=l+[(f₁−f₀)/(2f₁−f₀−f₂)]h.",
   "55=45+[(15−x)/(30−x−10)]×15.",
   "10(20−x)=15(15−x), so 200−10x=225−15x.",
   "5x=25, hence x=5."
  ],
  "hint": "The modal class is 45–60, with frequency f₁=15; the preceding frequency f₀=x and following frequency f₂=10.",
  "why": "The modal class is 45–60 because it contains the mode 55; do not confuse the unknown frequency with the modal frequency.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 22 · Q6"
 },
 {
  "id": "written-106",
  "chapter": "Statistics",
  "question": "Heights (cm) 130–135, 135–140, 140–145, 145–150, 150–155, 155–160 have frequencies 4, 11, 12, 7, 10, 6. Find the median.",
  "steps": [
   "Total N=50; cumulative frequencies are 4,15,27,34,44,50.",
   "N/2=25, so the median class is 140–145.",
   "Use l=140, cf=15, f=12, h=5.",
   "Median=140+[(25−15)/12]×5=140+25/6≈144.17 cm."
  ],
  "hint": "Total N=50; cumulative frequencies are 4,15,27,34,44,50.",
  "why": "Median class is the first class whose cumulative frequency exceeds N/2.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 23 · Q7"
 },
 {
  "id": "written-108",
  "chapter": "Statistics",
  "question": "Find the mean using the assumed mean method for classes 0–5, 5–10, 10–15, 15–20, 20–25 with frequencies 8,7,10,13,12.",
  "steps": [
   "Class marks are 2.5,7.5,12.5,17.5,22.5.",
   "Choose assumed mean A=12.5; deviations are −10,−5,0,5,10.",
   "Σf=50; Σfd=8(−10)+7(−5)+10(0)+13(5)+12(10)=70.",
   "Mean=A+Σfd/Σf=12.5+70/50=13.9."
  ],
  "hint": "Class marks are 2.5,7.5,12.5,17.5,22.5.",
  "why": "Assumed mean reduces arithmetic without changing the result.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Solved Papers · 2022 · Delhi Term II · p. 23 · Q8(b)"
 },
 {
  "id": "written-220",
  "chapter": "Statistics",
  "question": "A student counted cars passing a spot over 100 periods of 3 minutes. Number of cars 0–10, 10–20, 20–30, 30–40, 40–50, 50–60, 60–70, 70–80 have frequencies 7, 14, 13, 12, 20, 11, 15, 8 respectively. Find the mode, mean and median.",
  "steps": [
   "Total frequency N=7+14+13+12+20+11+15+8=100.",
   "Class marks are 5,15,25,35,45,55,65,75. Products fᵢxᵢ are 35,210,325,420,900,605,975,600; their sum is 4070.",
   "Mean=Σfᵢxᵢ/N=4070/100=40.7 cars.",
   "Cumulative frequencies are 7,21,34,46,66,77,92,100. N/2=50 lies in the 40–50 class.",
   "Median=l+[(N/2−cf)/f]h=40+[(50−46)/20]×10=42 cars.",
   "The modal class is 40–50, with f₁=20, f₀=12, f₂=11, l=40, h=10.",
   "Mode=l+[(f₁−f₀)/(2f₁−f₀−f₂)]h=40+(8/17)×10≈44.71 cars."
  ],
  "hint": "Total frequency N=7+14+13+12+20+11+15+8=100.",
  "why": "Compute grouped-data mean using class marks; identify median and modal classes before applying their respective formulas.",
  "marks": 5,
  "difficulty": "Hard",
  "source": "Oswaal · p. 143 · LA Q1"
 },
 {
  "id": "written-226",
  "chapter": "Statistics",
  "question": "A table shows daily exercise time (minutes) for 100 students: 0–10: x, 10–20: 24, 20–30: 32, 30–40: 21, 40–50: y, 50–60: 5. The median is 26.25 minutes. Find x and y and compare their frequencies.",
  "steps": [
   "Total frequency is 100, so x+24+32+21+y+5=100 and x+y=18.",
   "The median class is 20–30; l=20, f=32, h=10, cumulative frequency before it is x+24.",
   "Apply median formula: 26.25=20+[(50−x−24)/32]×10.",
   "6.25=(26−x)×10/32, so 26−x=20 and x=6.",
   "Then y=18−6=12, so y=2x: twice as many students exercise 40–50 minutes as 0–10 minutes."
  ],
  "hint": "Total frequency is 100, so x+24+32+21+y+5=100 and x+y=18.",
  "why": "Use both the total frequency and the grouped-data median equation to determine the two missing frequencies.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 144 · Competency MCQ Q3"
 },
 {
  "id": "written-292",
  "chapter": "Statistics",
  "question": "Monthly salaries (in thousands of rupees) are grouped in intervals 5–10, 10–15, 15–20, 20–25, 25–30, 30–35, 35–40, 40–45, 45–50, with respective frequencies 49, 133, 63, 15, 6, 7, 4, 2, 1. Find the median salary.",
  "steps": [
   "Total frequency N=280, so N/2=140.",
   "Cumulative frequencies begin 49, 182, 245, …; median class is 10–15.",
   "l=10, cf=49, f=133 and h=5.",
   "Median=10+[(140−49)/133]×5=13.4210526 thousand rupees.",
   "Median salary ≈₹13,421.05."
  ],
  "hint": "Total frequency N=280, so N/2=140.",
  "why": "The median class is the first class whose cumulative frequency reaches half the observations.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "2018 · 30/1 · Q22"
 },
 {
  "id": "written-282",
  "chapter": "Probability",
  "question": "Two fair six-sided dice are rolled. Find the probability that (i) their sum is even, and (ii) their product is even.",
  "steps": [
   "There are 6×6=36 equally likely ordered outcomes.",
   "An even sum requires both odd or both even: 3×3+3×3=18 outcomes. P(even sum)=18/36=1/2.",
   "The product is odd only when both dice are odd: 3×3=9 outcomes.",
   "P(even product)=1−9/36=3/4."
  ],
  "hint": "There are 6×6=36 equally likely ordered outcomes.",
  "why": "Parity and the complement rule avoid listing every dice pair.",
  "marks": 4,
  "priority": "Compare sum and product events",
  "difficulty": "Hard",
  "source": "2017 · 30/1 · Q29"
 },
 {
  "id": "written-235",
  "chapter": "Probability",
  "question": "In a pack of 52 playing cards one card is lost. From the remaining cards, a card is drawn at random. Find the probability that the drawn card is the queen of hearts, if the lost card is black.",
  "steps": [
   "The lost card is black, so the red queen of hearts remains.",
   "There are 51 cards left and exactly one queen of hearts.",
   "P(queen of hearts)=1/51."
  ],
  "hint": "The lost card is black, so the red queen of hearts remains.",
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "marks": 2,
  "priority": "Update the sample space after a card is lost",
  "difficulty": "Medium",
  "source": "Oswaal · p. 154 · VSA Q1"
 },
 {
  "id": "written-234",
  "chapter": "Probability",
  "question": "Three coins are tossed simultaneously. Find the probability of getting at most one tail.",
  "steps": [
   "Three coins have 2³=8 equally likely outcomes.",
   "At most one tail means zero tails (HHH) or exactly one tail (THH,HTH,HHT).",
   "Favourable outcomes=4.",
   "Probability=4/8=1/2."
  ],
  "hint": "Three coins have 2³=8 equally likely outcomes.",
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "marks": 1,
  "priority": "Enumerate equally likely coin outcomes",
  "difficulty": "Easy",
  "source": "Oswaal · p. 152 · MCQ Q12"
 },
 {
  "id": "written-2",
  "chapter": "Probability",
  "question": "A box contains 90 discs, numbered from 1 to 90. If one disc is drawn at random, find the probability that the number is divisible by 3.",
  "steps": [
   "Total equally likely outcomes=90.",
   "Multiples of 3 from 1 to 90 are 3,6,…,90, giving 90÷3=30 outcomes.",
   "P(divisible by 3)=30/90=1/3."
  ],
  "hint": "Total equally likely outcomes=90.",
  "why": "Count the favourable numbers by dividing the largest multiple by 3, then divide by the total number of discs.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2023 · Outside Delhi · p. 14 · Q16"
 },
 {
  "id": "written-9",
  "chapter": "Probability",
  "question": "If a fair coin is tossed twice, find the probability of getting at most one head.",
  "steps": [
   "List the equally likely outcomes: HH, HT, TH, TT.",
   "At most one head means zero or one head: HT, TH, TT.",
   "Favourable outcomes=3; total outcomes=4.",
   "Required probability=3/4."
  ],
  "hint": "List the equally likely outcomes: HH, HT, TH, TT.",
  "why": "‘At most one’ includes both zero and one. HH is the only outcome to exclude.",
  "marks": 2,
  "difficulty": "Medium",
  "source": "Solved Papers · 2023 · Delhi · p. 3 · Q24"
 },
 {
  "id": "written-23",
  "chapter": "Probability",
  "question": "A die is rolled twice. Find the probability that 5 does not come up either time.",
  "steps": [
   "Each roll has 5 favourable faces out of 6: {1,2,3,4,6}.",
   "The two rolls are independent.",
   "P(no 5 on either roll)=(5/6)×(5/6)=25/36."
  ],
  "hint": "Each roll has 5 favourable faces out of 6: {1,2,3,4,6}.",
  "why": "For independent rolls, multiply the probability of avoiding 5 on each roll.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2022 · Term I · p. 35 · Q35"
 },
 {
  "id": "written-40",
  "chapter": "Probability",
  "question": "A card is drawn at random from a well-shuffled pack of 52 cards. Find the probability that the card drawn is not an ace.",
  "steps": [
   "A standard deck has 52 cards, including 4 aces.",
   "Non-ace cards=52−4=48.",
   "Probability=48/52=12/13."
  ],
  "hint": "A standard deck has 52 cards, including 4 aces.",
  "why": "The source book says 'not an ace', not 'not a face card'. Count the four aces and subtract from 52.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Solved Papers · 2023 · Delhi · p. 3 · Q18"
 },
 {
  "id": "written-227",
  "chapter": "Probability",
  "question": "Two dice are rolled together. Find the probability of getting a sum of 2, 3 or 5.",
  "steps": [
   "There are 6×6=36 equally likely ordered outcomes.",
   "Sum 2: (1,1), giving 1 outcome; sum 3: (1,2),(2,1), giving 2 outcomes.",
   "Sum 5: (1,4),(2,3),(3,2),(4,1), giving 4 outcomes.",
   "Favourable outcomes=1+2+4=7, so probability=7/36."
  ],
  "hint": "There are 6×6=36 equally likely ordered outcomes.",
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 150 · MCQ Q1"
 },
 {
  "id": "written-231",
  "chapter": "Probability",
  "question": "A box contains cards numbered from 6 to 55 inclusive. A card is drawn at random. Find the probability that its number is a perfect square.",
  "steps": [
   "Total cards=55−6+1=50.",
   "Perfect squares in the range: 9,16,25,36,49 (5 cards).",
   "P(perfect square)=5/50=1/10."
  ],
  "hint": "Total cards=55−6+1=50.",
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "marks": 1,
  "difficulty": "Easy",
  "source": "Oswaal · p. 152 · MCQ Q5"
 },
 {
  "id": "written-237",
  "chapter": "Probability",
  "question": "Twenty cards numbered from 1 to 20 are mixed thoroughly and one card is drawn at random. Find the probability that the number on the card is a multiple of 3 or 5.",
  "steps": [
   "Multiples of 3: 3,6,9,12,15,18 (6 numbers).",
   "Multiples of 5: 5,10,15,20 (4 numbers).",
   "15 appears in both lists, so favourable count=6+4−1=9.",
   "Total cards=20, hence P=9/20."
  ],
  "hint": "Multiples of 3: 3,6,9,12,15,18 (6 numbers).",
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "marks": 3,
  "difficulty": "Medium",
  "source": "Oswaal · p. 154 · SA Q1"
 }
];
export const chapters=[...new Set(written.map(q=>q.chapter))];
for(const q of written){
 q.written=true;
 q.q=q.question;
 q.options=['I got it right','I need more practice'];
 q.answer=0;
}
export const questions=chapters.flatMap(c=>[...written,...warmups].filter(q=>q.chapter===c));
export function addFigure(q,heading){
 if(!q.diagram)return;
 const fig=window.boardMathsDiagram(q);
 if(fig){fig.style.cssText='background:white;color:#18314f;margin:12px auto;padding:8px;border-radius:12px;text-align:center;font-size:.85rem';heading.after(fig)}
}
