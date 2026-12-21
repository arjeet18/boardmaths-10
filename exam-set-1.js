export default [
 {
  "id": "paper-212",
  "chapter": "Some Applications of Trigonometry",
  "marks": 3,
  "question": "Two poles of equal height stand on opposite sides of a road 48 m wide. From a point between them on the road, their tops have angles of elevation 45° and 30°. Find the height of the poles and the distances of the point from each pole.",
  "solution": [
   "Let the point be x metres from the pole seen at 45°, so the other pole is 48−x metres away.",
   "For the first pole, tan45°=h/x, hence h=x.",
   "For the second pole, tan30°=h/(48−x), hence 48−x=√3h.",
   "Since x=h, 48=h(1+√3), giving h=48/(1+√3)=24(√3−1) m.",
   "Distances are 24(√3−1) m and 48−24(√3−1)=24(3−√3) m."
  ],
  "why": "Equal heights produce two tangent equations; the two horizontal distances add to the road width.",
  "sourceType": "Oswaal · PDF p. 111",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q4",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-214",
  "chapter": "Some Applications of Trigonometry",
  "marks": 5,
  "question": "From the top of a 15 m high building, the angle of elevation of the top of a tower is 30°. From the bottom of the same building, the angle of elevation of the top of the tower is 60°. Find the height of the tower and the distance between tower and building.",
  "solution": [
   "Let the tower height be H metres and the horizontal distance be d metres.",
   "From the building foot, tan60°=H/d, hence H=√3d.",
   "From the building top, tan30°=(H−15)/d, hence H−15=d/√3.",
   "Substitute d=H/√3 into the second equation: H−15=H/3.",
   "Thus 2H/3=15, so H=22.5 m.",
   "Then d=H/√3=22.5/√3=7.5√3 m."
  ],
  "why": "Use two right triangles with the same horizontal distance and different vertical heights.",
  "sourceType": "Oswaal · PDF p. 111",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "LA Q2",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-219",
  "chapter": "Some Applications of Trigonometry",
  "marks": 3,
  "question": "From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed at the top of a 30 m high building are 30° and 60° respectively. Find the height of the transmission tower. (Use √3 = 1.73.)",
  "solution": [
   "Let x be the horizontal distance from the observation point to the building, and h the transmission tower's height.",
   "tan30°=30/x, so x=30√3 m.",
   "tan60°=(30+h)/x, hence 30+h=√3×30√3=90.",
   "Therefore h=90−30=60 m."
  ],
  "why": "The bottom of the transmission tower is the top of the building, 30 m above ground.",
  "sourceType": "Oswaal · PDF p. 112",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q8",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-260",
  "chapter": "Some Applications of Trigonometry",
  "marks": 4,
  "question": "A vertical antenna has foot P, upper point A and lower point B. O is 6 m from P; angles BOP and AOP are 30° and 60°. Find (i) OB, (ii) OA, (iii) AB or area of ΔOPB.",
  "solution": [
   "(i) cos30°=6/OB, hence OB=12/√3=4√3 m.",
   "(ii) cos60°=6/OA, so OA=12 m.",
   "PB=6tan30°=2√3 m; PA=6tan60°=6√3 m.",
   "(iii A) AB=PA−PB=4√3 m.",
   "(iii B) Area ΔOPB=½×6×2√3=6√3 m²."
  ],
  "why": "The two right triangles share their horizontal leg. Subtract their vertical legs to find AB.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2026",
  "sourceQuestion": "37",
  "kind": "paper",
  "priority": false,
  "diagram": "radioTower",
  "diagramData": {}
 },
 {
  "id": "paper-281",
  "chapter": "Some Applications of Trigonometry",
  "marks": 4,
  "question": "An aeroplane is 300 m above a river. The angles of depression to two opposite banks are 45° and 60°. The plane's vertical projection lies between the banks. Find the river width.",
  "solution": [
   "Let O be the vertical projection, A and B the banks, and P the plane.",
   "Depression angles equal the corresponding elevation angles.",
   "tan 45°=300/AO, so AO=300 m.",
   "tan 60°=300/OB, so OB=300/√3=100√3 m.",
   "Width=AO+OB=300+100√3≈473.2 m."
  ],
  "why": "Opposite-side horizontal distances add; the common altitude is perpendicular to the ground.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "27",
  "kind": "paper",
  "priority": false,
  "diagram": "riverDepression"
 },
 {
  "id": "paper-280",
  "chapter": "Circles",
  "marks": 4,
  "question": "Prove that two tangent segments drawn from the same external point to a circle are equal in length.",
  "solution": [
   "Let PA and PB be tangents at A and B with centre O.",
   "Draw OA, OB and OP. The radii meet their tangents at right angles.",
   "OA=OB (radii), OP is common, and ∠OAP=∠OBP=90°.",
   "Hence ΔOAP ≅ ΔOBP by RHS congruence.",
   "By corresponding parts, PA=PB."
  ],
  "why": "Right-angled triangles with equal hypotenuse and one equal leg are congruent.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "24",
  "kind": "paper",
  "priority": true,
  "diagram": "equalTangentsProof"
 },
 {
  "id": "paper-189",
  "chapter": "Circles",
  "marks": 3,
  "question": "PQ and LM are parallel tangents to a circle with centre O. Another tangent at C meets PQ at A and LM at B. Prove that ∠AOB=90°.",
  "solution": [
   "Let the parallel tangents touch the circle at D and E.",
   "From A, AD and AC are tangents, so AO bisects the angle between AD and AC.",
   "From B, BE and BC are tangents, so BO bisects the angle between BE and BC.",
   "Since PQ ∥ LM and AB is a transversal, the interior angles ∠DAB and ∠ABE are supplementary.",
   "The angle at A between AO and AB equals half of ∠DAB, and the angle at B between BA and BO equals half of ∠ABE.",
   "Thus ∠OAB+∠ABO=90°.",
   "By the angle sum of ΔAOB, ∠AOB=90°."
  ],
  "why": "The centre-to-external-point lines bisect angles between pairs of tangents.",
  "sourceType": "Oswaal · PDF p. 92",
  "sourceYear": "Book year 2022",
  "sourceQuestion": "9 (Competency)",
  "kind": "book",
  "priority": true,
  "diagram": "parallelThirdTangent"
 },
 {
  "id": "paper-270",
  "chapter": "Circles",
  "marks": 2,
  "question": "A circle touches all four sides of quadrilateral ABCD. Prove that AB+CD=BC+AD.",
  "solution": [
   "Let the touchpoints on AB, BC, CD, DA be P, Q, R, S.",
   "From the same external vertex: AP=AS, BP=BQ, CQ=CR and DR=DS.",
   "AB+CD=(AP+BP)+(CR+DR).",
   "Substitute equal segments: AS+BQ+CQ+DS=AD+BC."
  ],
  "why": "Equal lengths of two tangents from each vertex allow opposite side sums to be regrouped.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "8",
  "kind": "paper",
  "priority": true,
  "diagram": "circumscribedQuad"
 },
 {
  "id": "paper-52",
  "chapter": "Circles",
  "marks": 3,
  "question": "Prove that the angle between two tangents from an external point is supplementary to the angle subtended at the centre by the line joining the points of contact.",
  "solution": [
   "Let PA and PB be tangents from P to the circle with centre O.",
   "OA⊥PA and OB⊥PB, so ∠OAP=∠OBP=90°.",
   "In quadrilateral OAPB, ∠AOB+∠APB+90°+90°=360°.",
   "Therefore ∠AOB+∠APB=180°, so the two angles are supplementary."
  ],
  "why": "The two right angles arise from the radius–tangent theorem.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "28",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-54",
  "chapter": "Circles",
  "marks": 3,
  "question": "Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle that touches the smaller circle.",
  "solution": [
   "A tangent to the smaller circle is perpendicular to its radius at contact.",
   "The distance from the common centre to the chord is therefore 3 cm.",
   "Half-chord length=√(5²−3²)=√16=4 cm.",
   "Full chord length=2×4=8 cm."
  ],
  "why": "The radius, perpendicular distance and half-chord form a right triangle.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "30",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-112",
  "chapter": "Circles",
  "marks": 2,
  "question": "A tangent XAY touches a circle at A. The centre is O and ∠ABO=40°. Find ∠BAY. B lies on the circle and ∠BAY is acute.",
  "solution": [
   "OA=OB (radii), so base angles ∠OAB=∠ABO=40°.",
   "Radius OA is perpendicular to tangent AY, so ∠OAY=90°.",
   "From the diagram ray AB lies between AO and AY.",
   "Thus ∠BAY=90°−40°=50°."
  ],
  "why": "Use the isosceles triangle formed by two radii and the radius–tangent perpendicularity.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "2(b)",
  "kind": "paper",
  "priority": false,
  "diagram": "tangentCircle"
 },
 {
  "id": "paper-137",
  "chapter": "Circles",
  "marks": 2,
  "question": "AB is the diameter of a circle with centre O. BC is tangent at B. OP bisects chord AD, and ∠AOP=60°. Find ∠ACB. Here C lies on AD extended beyond D.",
  "solution": [
   "OP bisects chord AD, so OP⊥AD and ∠OPA=90°.",
   "In triangle AOP, ∠OAP=180°−90°−60°=30°.",
   "Since A,P,D,C lie on one straight line, ∠BAC=30°.",
   "BC is tangent at B and OB lies along BA, so ∠ABC=90°.",
   "In triangle ABC, ∠ACB=180°−90°−30°=60°."
  ],
  "why": "A line from the centre to a chord's midpoint is perpendicular to the chord; a tangent is perpendicular to the radius at contact.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "2(a)",
  "kind": "paper",
  "priority": false,
  "diagram": "tangentCircle"
 },
 {
  "id": "paper-166",
  "chapter": "Circles",
  "marks": 1,
  "question": "A quadrilateral PQRS circumscribes a circle, touching PQ, QR, RS and SP at A, B, C and D. Which side equals PA+CS? (A) QR (B) PR (C) PS (D) PQ",
  "solution": [
   "Tangents from the same external point are equal: PA=PD and CS=SD.",
   "Thus PA+CS=PD+DS=PS.",
   "Correct option: (C) PS."
  ],
  "why": "Use the radius–tangent perpendicularity or equal-tangents theorem as appropriate.",
  "sourceType": "Oswaal · PDF p. 87",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q7",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-172",
  "chapter": "Circles",
  "marks": 2,
  "question": "AB and AC are tangents to a circle with centre O from point A. If ∠BAC=65°, find ∠BOC.",
  "solution": [
   "Radii to tangent points are perpendicular to the tangents: ∠ABO=∠ACO=90°.",
   "The interior angles of quadrilateral ABOC sum to 360°.",
   "∠BOC=360°−90°−90°−65°=115°."
  ],
  "why": "Join the centre to the two points of contact and use the angle sum of a quadrilateral.",
  "sourceType": "Oswaal · PDF p. 89",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "VSA Q1",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-266",
  "chapter": "Circles",
  "marks": 1,
  "question": "External point P has tangents PA and PB to a circle of radius a, centred at O. If ∠APB=60°, calculate OP.",
  "solution": [
   "OA ⟂ PA and OB ⟂ PB; PA=PB.",
   "Right triangles OAP and OBP are congruent by RHS, so ∠APO=30°.",
   "In ΔOAP, sin 30°=OA/OP=a/OP.",
   "Hence OP=2a."
  ],
  "why": "The line from the external point to the centre bisects the angle between its tangents.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "2",
  "kind": "paper",
  "priority": false,
  "diagram": "tangents60"
 },
 {
  "id": "paper-248",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "Two non-overlapping car wipers each sweep a 120° sector with a 21 cm blade. Determine the combined swept area.",
  "solution": [
   "Each blade is the radius of one sector, r=21 cm.",
   "Area per wiper=(120/360)π×21²=147π cm².",
   "For two wipers, area=294π=924 cm² (π=22/7)."
  ],
  "why": "The two swept areas can be added because they do not overlap.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q4",
  "kind": "book",
  "priority": true,
  "diagram": "wipers",
  "diagramData": {
   "r": "21 cm",
   "angle": 120
  }
 },
 {
  "id": "paper-251",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "A chord of a 14 cm radius circle subtends 90° at its centre. Calculate the minor segment area.",
  "solution": [
   "Sector area=(90/360)×(22/7)×14²=154 cm².",
   "The triangle has perpendicular radii 14 cm and 14 cm, so area=½×14×14=98 cm².",
   "Minor segment area=154−98=56 cm²."
  ],
  "why": "A right-angled central triangle makes the segment calculation especially efficient.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q7",
  "kind": "book",
  "priority": true,
  "diagram": "segment",
  "diagramData": {
   "r": "14 cm",
   "angle": 90
  }
 },
 {
  "id": "paper-247",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "A circle has radius 10 cm. A chord subtends 60° at its centre. Calculate the minor segment's area using π=3.14 and √3=1.73.",
  "solution": [
   "The sector occupies 60/360=1/6 of the circle.",
   "Sector area=100×3.14/6=52.333… cm².",
   "The central triangle is equilateral (two radii and a 60° included angle). Its area=(√3/4)×10²=43.25 cm².",
   "Minor segment=52.333…−43.25≈9.08 cm²."
  ],
  "why": "The curved segment is what remains after subtracting the triangle from the sector.",
  "sourceType": "Oswaal · PDF p. 122",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": true,
  "diagram": "segment",
  "diagramData": {
   "r": "10 cm",
   "angle": 60
  }
 },
 {
  "id": "paper-4",
  "chapter": "Areas Related to Circles",
  "marks": 1,
  "question": "The minute hand of a clock is 84 cm long. Find the distance moved by its tip in 10 minutes (take π=22/7).",
  "solution": [
   "The tip moves along a circle of radius 84 cm.",
   "In 10 minutes it covers 10/60=1/6 of the circumference.",
   "Distance=(1/6)×2π×84=28π cm.",
   "Using π=22/7, distance=88 cm."
  ],
  "why": "Distance travelled is an arc length, not the straight-line displacement between the two tip positions.",
  "sourceType": "Solved Papers · Term I · PDF p. 34",
  "sourceYear": "2022",
  "sourceQuestion": "16",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-249",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "A circle of radius 6 cm has a minor sector of central angle 60°. Find both sector areas using π=3.14.",
  "solution": [
   "Total circle area=3.14×6²=113.04 cm².",
   "Minor sector=(60/360)×113.04=18.84 cm².",
   "Major sector=113.04−18.84=94.20 cm²."
  ],
  "why": "The two sectors together form the full circle.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q5",
  "kind": "book",
  "priority": false,
  "diagram": "sector",
  "diagramData": {
   "r": "6 cm",
   "angle": 60
  }
 },
 {
  "id": "paper-250",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "A horse is tied at a corner of a 20 m square lawn by a 6 m rope. The rope is lengthened by 5.5 m. How much additional lawn can it reach?",
  "solution": [
   "New radius=6+5.5=11.5 m, which is less than the lawn side.",
   "At a corner the grazing region is a quarter-circle.",
   "Additional area=π/4×(11.5²−6²)=π/4×96.25=24.0625π m².",
   "Using π=3.14, this is approximately 75.56 m²."
  ],
  "why": "Subtract the smaller reachable quarter-circle from the larger one.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q6",
  "kind": "book",
  "priority": false,
  "diagram": "grazing",
  "diagramData": {}
 },
 {
  "id": "paper-252",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "In right triangle ABC with AB=6 cm, BC=8 cm and AC=10 cm, remove three radius-2 cm sectors centred at the vertices. Find the area left.",
  "solution": [
   "6²+8²=10², so angle B=90°.",
   "Triangle area=½×6×8=24 cm².",
   "Its three internal angles total 180°, so the removed sectors total (180/360)π×2²=2π cm².",
   "Remaining area=24−2π≈17.72 cm² (π=3.14)."
  ],
  "why": "All three small sectors share the same radius; their angles add to 180°.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "",
  "sourceQuestion": "SA Q8",
  "kind": "book",
  "priority": false,
  "diagram": "triangleSectors",
  "diagramData": {}
 },
 {
  "id": "paper-259",
  "chapter": "Areas Related to Circles",
  "marks": 4,
  "question": "A circular wire ornament of diameter 35 cm contains five diameters, making ten equal sectors. Find (i) radius, (ii) circumference, (iii) total wire length or area per sector. Take π=22/7.",
  "solution": [
   "(i) Radius=35/2=17.5 cm.",
   "(ii) Circumference=(22/7)×35=110 cm.",
   "(iii A) Total wire=110+5×35=285 cm.",
   "(iii B) Each sector is 1/10 of the circle, so area=(22/7)×17.5²/10=96.25 cm²."
  ],
  "why": "Do not count twenty radii separately in addition to the five diameters.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2026",
  "sourceQuestion": "38",
  "kind": "paper",
  "priority": false,
  "diagram": "brooch",
  "diagramData": {}
 },
 {
  "id": "paper-276",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "Two concentric circles have radii 21 cm and 42 cm. A 60° wedge is removed from the ring. Calculate the area of the remaining shaded 300° annular sector. Use π=22/7.",
  "solution": [
   "The remaining angle is 360°−60°=300°.",
   "Area=(300/360)π(42²−21²).",
   "=(5/6)×22/7×(1764−441).",
   "=(5/6)×22/7×1323=3465 cm²."
  ],
  "why": "Subtract the inner sector from the outer sector, or use the same fraction of the annular area.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "17",
  "kind": "paper",
  "priority": false,
  "diagram": "annulusMajor"
 },
 {
  "id": "paper-290",
  "chapter": "Areas Related to Circles",
  "marks": 3,
  "question": "A square has side 12 cm. From each corner, a quadrant of radius 6 cm is drawn inside the square. Find the central area not covered by the four quadrants (π=3.14).",
  "solution": [
   "Square area=12²=144 cm².",
   "The four non-overlapping quadrants together have area π×6²=36π.",
   "Central area=144−36×3.14=144−113.04=30.96 cm²."
  ],
  "why": "Four quadrants of equal radius form one full circle in total area.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "20",
  "kind": "paper",
  "priority": false,
  "diagram": "squareQuadrants"
 },
 {
  "id": "paper-255",
  "chapter": "Surface Areas and Volumes",
  "marks": 5,
  "question": "A tent consists of a cylinder of radius 21 m and height 5 m, topped by a cone of height 20 m. The cylindrical fabric costs ₹60/m², and the cone's PVC fabric costs ₹70/m². Find the areas and costs separately.",
  "solution": [
   "Cone slant height=√(21²+20²)=29 m.",
   "Cone fabric area=πrl=609π m²=1914 m² (π=22/7).",
   "PVC cost=1914×70=₹133,980.",
   "Cylinder fabric area=2πrh=210π m²=660 m².",
   "White fabric cost=660×60=₹39,600.",
   "If π=3.14 is required instead, areas are 1912.26 m² and 659.4 m², and costs are ₹133,858.20 and ₹39,564."
  ],
  "why": "Only the exposed curved surfaces require fabric; the shared circle and open floor are excluded.",
  "sourceType": "Oswaal · PDF p. 131",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q2",
  "kind": "book",
  "priority": true,
  "diagram": "tent",
  "diagramData": {
   "r": "21 m",
   "h": "5 m",
   "coneH": "20 m",
   "slant": "29 m"
  }
 },
 {
  "id": "paper-258",
  "chapter": "Surface Areas and Volumes",
  "marks": 3,
  "question": "A capsule-shaped solid consists of a cylinder and two hemispherical ends. It is 20 cm long and 7 cm in diameter. Find the volume (π=22/7).",
  "solution": [
   "Radius=7/2=3.5 cm.",
   "Cylinder length=20−2×3.5=13 cm.",
   "Cylinder volume=(22/7)×3.5²×13=500.5 cm³.",
   "Two hemispheres form a full sphere: volume=(4/3)×(22/7)×3.5³=539/3 cm³.",
   "Total volume=500.5+539/3=4081/6≈680.17 cm³."
  ],
  "why": "Use the cylindrical length, not the total length, in πr²h.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2026",
  "sourceQuestion": "30",
  "kind": "paper",
  "priority": true,
  "diagram": "capsule",
  "diagramData": {
   "d": "7 cm",
   "total": "20 cm",
   "h": "13 cm"
  }
 },
 {
  "id": "paper-291",
  "chapter": "Surface Areas and Volumes",
  "marks": 3,
  "question": "A wooden cylinder of height 10 cm and radius 3.5 cm has a hemispherical cavity of radius 3.5 cm scooped out of each circular end. Find the total exposed surface area using π=22/7.",
  "solution": [
   "The cylinder's lateral area is 2πrh=2×22/7×3.5×10=220 cm².",
   "Each hemispherical cavity adds its curved area 2πr².",
   "Two cavities contribute 4×22/7×(3.5)²=154 cm².",
   "No flat end discs remain; total exposed area=220+154=374 cm²."
  ],
  "why": "A hollowed surface is still exposed, even though material is removed.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "21",
  "kind": "paper",
  "priority": true,
  "diagram": "cylinderCavities"
 },
 {
  "id": "paper-56",
  "chapter": "Surface Areas and Volumes",
  "marks": 5,
  "question": "A model is a cylinder with two cones attached at its ends. Its diameter is 3 cm, total length 12 cm and each cone has height 2 cm. Find the volume of air inside.",
  "solution": [
   "Radius r=3/2=1.5 cm.",
   "Cylinder height=12−2−2=8 cm.",
   "Cylinder volume=πr²h=π×(1.5)²×8=18π cm³.",
   "Two cones volume=2×(πr²×2/3)=3π cm³.",
   "Total volume=21π=66 cm³ using π=22/7."
  ],
  "why": "Add the volumes of the three solids, using the same radius throughout.",
  "sourceType": "Paper 30/4/1 · Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "34",
  "kind": "paper",
  "priority": false,
  "diagram": "doubleCone"
 },
 {
  "id": "paper-254",
  "chapter": "Surface Areas and Volumes",
  "marks": 3,
  "question": "A cone has radius 3 cm and height 12 cm. Ice cream fills five-sixths of its volume and forms a hemisphere above the rim. Find the total ice-cream volume (π=3.14).",
  "solution": [
   "Full cone volume=(1/3)π×3²×12=36π cm³.",
   "Filled cone volume=(5/6)×36π=30π cm³.",
   "Hemisphere volume=(2/3)π×3³=18π cm³.",
   "Total=48π=150.72 cm³."
  ],
  "why": "Add the hemisphere to only the filled fraction of the cone.",
  "sourceType": "Oswaal · PDF p. 131",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": false,
  "diagram": "iceCream",
  "diagramData": {
   "r": "3 cm",
   "h": "12 cm"
  }
 },
 {
  "id": "paper-256",
  "chapter": "Surface Areas and Volumes",
  "marks": 5,
  "question": "A wooden toy combines a cone and a hemisphere of equal radius 4.2 cm. The total height is 10.2 cm. Find its volume and external surface area.",
  "solution": [
   "Cone height=10.2−4.2=6 cm.",
   "Slant height=√(4.2²+6²)=√53.64≈7.324 cm.",
   "The solid volumes add. The shared base is internal, so include only the two curved surfaces when painting.",
   "Volume=πr²h/3+2πr³/3=35.28π+49.392π=84.672π cm³ (≈266.11 using 22/7).",
   "External area=πrl+2πr²=π(4.2√53.64+35.28) cm² (≈207.6 cm² using 22/7)."
  ],
  "why": "The circular join is internal, so it contributes no external surface area.",
  "sourceType": "Oswaal · PDF p. 131",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q3",
  "kind": "book",
  "priority": false,
  "diagram": "coneHemisphere",
  "diagramData": {
   "r": "4.2 cm",
   "h": "6 cm",
   "total": "10.2 cm"
  }
 },
 {
  "id": "paper-257",
  "chapter": "Surface Areas and Volumes",
  "marks": 4,
  "question": "A cylindrical coffee cup has diameter 7 cm and height 14 cm, and a hemispherical cup has diameter 21 cm. Find (i) the cylinder's base area, (ii) either the hemisphere's capacity or cylinder's capacity, and (iii) the cylinder's curved surface area. Use π=22/7.",
  "solution": [
   "Cylinder r=3.5 cm; hemisphere R=10.5 cm.",
   "(i) Base area=π×3.5²=38.5 cm².",
   "(ii, option A) Hemisphere capacity=(2/3)×(22/7)×10.5³=2425.5 cm³.",
   "(ii, option B) Cylinder capacity=38.5×14=539 cm³.",
   "(iii) Curved surface area=2π×3.5×14=308 cm²."
  ],
  "why": "Read the diameter carefully and distinguish base area, volume and curved area.",
  "sourceType": "Oswaal · PDF p. 133",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "Case Q1",
  "kind": "book",
  "priority": false,
  "diagram": "cups",
  "diagramData": {}
 },
 {
  "id": "paper-262",
  "chapter": "Surface Areas and Volumes",
  "marks": 3,
  "question": "A room comprises a cylindrical section with a hemispherical roof. The cylinder's height is twice its radius. Its capacity is 1408/21 m³. Determine the cylindrical height (π=22/7).",
  "solution": [
   "Let the common radius be r and cylindrical height 2r.",
   "Volume=πr²(2r)+(2/3)πr³=(8/3)πr³.",
   "(8/3)×(22/7)r³=1408/21, so r³=8.",
   "r=2 m; the cylindrical height is 4 m. The entire room is 6 m tall."
  ],
  "why": "Express every unknown length in terms of one radius before solving the volume equation.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2025",
  "sourceQuestion": "30",
  "kind": "paper",
  "priority": false,
  "diagram": "dome",
  "diagramData": {
   "r": "r",
   "h": "2r"
  }
 },
 {
  "id": "paper-264",
  "chapter": "Surface Areas and Volumes",
  "marks": 1,
  "question": "A solid sphere is split into two solid hemispheres. What is the ratio of its original surface area to the combined total surface area of both halves?",
  "solution": [
   "Original sphere area=4πr².",
   "Each hemisphere has total area=3πr², including the flat base.",
   "Combined total=6πr²; ratio=4:6=2:3."
  ],
  "why": "Splitting creates two additional circular faces.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2024",
  "sourceQuestion": "13",
  "kind": "paper",
  "priority": false,
  "diagram": "sphereHalves",
  "diagramData": {}
 },
 {
  "id": "paper-265",
  "chapter": "Surface Areas and Volumes",
  "marks": 1,
  "question": "Find the volume of the largest right circular cone carved from a cube of side 2 cm, with its base on a face and apex on the opposite face.",
  "solution": [
   "The circular base has largest possible diameter 2 cm, hence radius 1 cm.",
   "The height is the edge length, 2 cm.",
   "V=πr²h/3=2π/3 cm³."
  ],
  "why": "The base circle must fit inside the square face of the cube.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2024",
  "sourceQuestion": "15",
  "kind": "paper",
  "priority": false,
  "diagram": "cubeCone",
  "diagramData": {}
 },
 {
  "id": "paper-223",
  "chapter": "Statistics",
  "marks": 3,
  "question": "The mean of the grouped distribution with classes 0–10, 10–20, 20–30, 30–40, 40–50 and frequencies 5, 18, 15, f, 6 is 25. Find f.",
  "solution": [
   "Class marks are 5,15,25,35,45.",
   "Σf=5+18+15+f+6=44+f.",
   "Σfx=5×5+18×15+15×25+35f+6×45=940+35f.",
   "Mean=Σfx/Σf gives 25=(940+35f)/(44+f).",
   "25(44+f)=940+35f, so 1100+25f=940+35f.",
   "160=10f, hence f=16."
  ],
  "why": "Express the grouped mean in terms of the unknown frequency and solve the resulting linear equation.",
  "sourceType": "Oswaal · PDF p. 142",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q2",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-222",
  "chapter": "Statistics",
  "marks": 3,
  "question": "Marks obtained by 100 students (out of 50) are grouped into 0–10, 10–20, 20–30, 30–40, 40–50 with frequencies 12, 23, 34, 25, 6. Find the mean marks.",
  "solution": [
   "The class marks are 5, 15, 25, 35, 45.",
   "Multiply frequencies by class marks: 12×5=60; 23×15=345; 34×25=850; 25×35=875; 6×45=270.",
   "Σfx=60+345+850+875+270=2400 and Σf=100.",
   "Mean=Σfx/Σf=2400/100=24 marks."
  ],
  "why": "Use class midpoints as representative values for each grouped interval.",
  "sourceType": "Oswaal · PDF p. 142",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q1",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-297",
  "chapter": "Statistics",
  "marks": 4,
  "question": "For classes 11–13, 13–15, 15–17, 17–19, 19–21, 21–23, 23–25 with frequencies 3, 6, 9, 13, f, 5, 4 respectively, the mean is 18. Find the missing frequency f.",
  "solution": [
   "Class marks are 12, 14, 16, 18, 20, 22, 24.",
   "Sum of known frequencies=40, hence Σfᵢ=40+f.",
   "Sum of fᵢxᵢ=36+84+144+234+20f+110+96=704+20f.",
   "(704+20f)/(40+f)=18.",
   "704+20f=720+18f, so f=8."
  ],
  "why": "For grouped data, mean is the weighted average of the class marks. The unknown frequency changes both numerator and denominator.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "30",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-57",
  "chapter": "Statistics",
  "marks": 5,
  "question": "For 200 families, milk expenditure classes ₹1000–1500, 1500–2000, 2000–2500, 2500–3000, 3000–3500, 3500–4000, 4000–4500, 4500–5000 have frequencies 24,40,33,x,30,22,16,7. Find x, median and mean.",
  "solution": [
   "Known frequencies sum to 24+40+33+30+22+16+7=172, so x=200−172=28.",
   "Cumulative frequencies: 24,64,97,125,155,177,193,200. N/2=100 lies in ₹2500–3000.",
   "Median=l+[(N/2−cf)/f]h=2500+[(100−97)/28]×500≈₹2553.57.",
   "Class marks are 1250,1750,2250,2750,3250,3750,4250,4750.",
   "Σ(f×class mark)=24×1250+40×1750+33×2250+28×2750+30×3250+22×3750+16×4250+7×4750=532500.",
   "Mean=532500/200=₹2662.50."
  ],
  "why": "The unknown frequency is fixed by the total number of families; grouped mean uses frequency-weighted class marks.",
  "sourceType": "Solved Papers · Delhi · PDF p. 4",
  "sourceYear": "2023",
  "sourceQuestion": "35",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-105",
  "chapter": "Statistics",
  "marks": 2,
  "question": "The grouped frequency distribution has classes 0–15, 15–30, 30–45, 45–60, 60–75, 75–90 with frequencies 10, 7, x, 15, 10, 12. If its mode is 55, find x.",
  "solution": [
   "The modal class is 45–60, with frequency f₁=15; the preceding frequency f₀=x and following frequency f₂=10.",
   "Here l=45 and h=15.",
   "Mode=l+[(f₁−f₀)/(2f₁−f₀−f₂)]h.",
   "55=45+[(15−x)/(30−x−10)]×15.",
   "10(20−x)=15(15−x), so 200−10x=225−15x.",
   "5x=25, hence x=5."
  ],
  "why": "The modal class is 45–60 because it contains the mode 55; do not confuse the unknown frequency with the modal frequency.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 22",
  "sourceYear": "2022",
  "sourceQuestion": "6",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-106",
  "chapter": "Statistics",
  "marks": 3,
  "question": "Heights (cm) 130–135, 135–140, 140–145, 145–150, 150–155, 155–160 have frequencies 4, 11, 12, 7, 10, 6. Find the median.",
  "solution": [
   "Total N=50; cumulative frequencies are 4,15,27,34,44,50.",
   "N/2=25, so the median class is 140–145.",
   "Use l=140, cf=15, f=12, h=5.",
   "Median=140+[(25−15)/12]×5=140+25/6≈144.17 cm."
  ],
  "why": "Median class is the first class whose cumulative frequency exceeds N/2.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 23",
  "sourceYear": "2022",
  "sourceQuestion": "7",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-108",
  "chapter": "Statistics",
  "marks": 3,
  "question": "Find the mean using the assumed mean method for classes 0–5, 5–10, 10–15, 15–20, 20–25 with frequencies 8,7,10,13,12.",
  "solution": [
   "Class marks are 2.5,7.5,12.5,17.5,22.5.",
   "Choose assumed mean A=12.5; deviations are −10,−5,0,5,10.",
   "Σf=50; Σfd=8(−10)+7(−5)+10(0)+13(5)+12(10)=70.",
   "Mean=A+Σfd/Σf=12.5+70/50=13.9."
  ],
  "why": "Assumed mean reduces arithmetic without changing the result.",
  "sourceType": "Solved Papers · Delhi Term II · PDF p. 23",
  "sourceYear": "2022",
  "sourceQuestion": "8(b)",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-220",
  "chapter": "Statistics",
  "marks": 5,
  "question": "A student counted cars passing a spot over 100 periods of 3 minutes. Number of cars 0–10, 10–20, 20–30, 30–40, 40–50, 50–60, 60–70, 70–80 have frequencies 7, 14, 13, 12, 20, 11, 15, 8 respectively. Find the mode, mean and median.",
  "solution": [
   "Total frequency N=7+14+13+12+20+11+15+8=100.",
   "Class marks are 5,15,25,35,45,55,65,75. Products fᵢxᵢ are 35,210,325,420,900,605,975,600; their sum is 4070.",
   "Mean=Σfᵢxᵢ/N=4070/100=40.7 cars.",
   "Cumulative frequencies are 7,21,34,46,66,77,92,100. N/2=50 lies in the 40–50 class.",
   "Median=l+[(N/2−cf)/f]h=40+[(50−46)/20]×10=42 cars.",
   "The modal class is 40–50, with f₁=20, f₀=12, f₂=11, l=40, h=10.",
   "Mode=l+[(f₁−f₀)/(2f₁−f₀−f₂)]h=40+(8/17)×10≈44.71 cars."
  ],
  "why": "Compute grouped-data mean using class marks; identify median and modal classes before applying their respective formulas.",
  "sourceType": "Oswaal · PDF p. 143",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q1",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-226",
  "chapter": "Statistics",
  "marks": 1,
  "question": "A table shows daily exercise time (minutes) for 100 students: 0–10: x, 10–20: 24, 20–30: 32, 30–40: 21, 40–50: y, 50–60: 5. The median is 26.25 minutes. Find x and y and compare their frequencies.",
  "solution": [
   "Total frequency is 100, so x+24+32+21+y+5=100 and x+y=18.",
   "The median class is 20–30; l=20, f=32, h=10, cumulative frequency before it is x+24.",
   "Apply median formula: 26.25=20+[(50−x−24)/32]×10.",
   "6.25=(26−x)×10/32, so 26−x=20 and x=6.",
   "Then y=18−6=12, so y=2x: twice as many students exercise 40–50 minutes as 0–10 minutes."
  ],
  "why": "Use both the total frequency and the grouped-data median equation to determine the two missing frequencies.",
  "sourceType": "Oswaal · PDF p. 144",
  "sourceYear": "Book year 2022",
  "sourceQuestion": "Competency MCQ Q3",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-292",
  "chapter": "Statistics",
  "marks": 3,
  "question": "Monthly salaries (in thousands of rupees) are grouped in intervals 5–10, 10–15, 15–20, 20–25, 25–30, 30–35, 35–40, 40–45, 45–50, with respective frequencies 49, 133, 63, 15, 6, 7, 4, 2, 1. Find the median salary.",
  "solution": [
   "Total frequency N=280, so N/2=140.",
   "Cumulative frequencies begin 49, 182, 245, …; median class is 10–15.",
   "l=10, cf=49, f=133 and h=5.",
   "Median=10+[(140−49)/133]×5=13.4210526 thousand rupees.",
   "Median salary ≈₹13,421.05."
  ],
  "why": "The median class is the first class whose cumulative frequency reaches half the observations.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "22",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-282",
  "chapter": "Probability",
  "marks": 4,
  "question": "Two fair six-sided dice are rolled. Find the probability that (i) their sum is even, and (ii) their product is even.",
  "solution": [
   "There are 6×6=36 equally likely ordered outcomes.",
   "An even sum requires both odd or both even: 3×3+3×3=18 outcomes. P(even sum)=18/36=1/2.",
   "The product is odd only when both dice are odd: 3×3=9 outcomes.",
   "P(even product)=1−9/36=3/4."
  ],
  "why": "Parity and the complement rule avoid listing every dice pair.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "29",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-235",
  "chapter": "Probability",
  "marks": 2,
  "question": "In a pack of 52 playing cards one card is lost. From the remaining cards, a card is drawn at random. Find the probability that the drawn card is the queen of hearts, if the lost card is black.",
  "solution": [
   "The lost card is black, so the red queen of hearts remains.",
   "There are 51 cards left and exactly one queen of hearts.",
   "P(queen of hearts)=1/51."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 154",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "VSA Q1",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-234",
  "chapter": "Probability",
  "marks": 1,
  "question": "Three coins are tossed simultaneously. Find the probability of getting at most one tail.",
  "solution": [
   "Three coins have 2³=8 equally likely outcomes.",
   "At most one tail means zero tails (HHH) or exactly one tail (THH,HTH,HHT).",
   "Favourable outcomes=4.",
   "Probability=4/8=1/2."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 152",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q12",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-2",
  "chapter": "Probability",
  "marks": 1,
  "question": "A box contains 90 discs, numbered from 1 to 90. If one disc is drawn at random, find the probability that the number is divisible by 3.",
  "solution": [
   "Total equally likely outcomes=90.",
   "Multiples of 3 from 1 to 90 are 3,6,…,90, giving 90÷3=30 outcomes.",
   "P(divisible by 3)=30/90=1/3."
  ],
  "why": "Count the favourable numbers by dividing the largest multiple by 3, then divide by the total number of discs.",
  "sourceType": "Solved Papers · Outside Delhi · PDF p. 14",
  "sourceYear": "2023",
  "sourceQuestion": "16",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-9",
  "chapter": "Probability",
  "marks": 2,
  "question": "If a fair coin is tossed twice, find the probability of getting at most one head.",
  "solution": [
   "List the equally likely outcomes: HH, HT, TH, TT.",
   "At most one head means zero or one head: HT, TH, TT.",
   "Favourable outcomes=3; total outcomes=4.",
   "Required probability=3/4."
  ],
  "why": "‘At most one’ includes both zero and one. HH is the only outcome to exclude.",
  "sourceType": "Solved Papers · Delhi · PDF p. 3",
  "sourceYear": "2023",
  "sourceQuestion": "24",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-23",
  "chapter": "Probability",
  "marks": 1,
  "question": "A die is rolled twice. Find the probability that 5 does not come up either time.",
  "solution": [
   "Each roll has 5 favourable faces out of 6: {1,2,3,4,6}.",
   "The two rolls are independent.",
   "P(no 5 on either roll)=(5/6)×(5/6)=25/36."
  ],
  "why": "For independent rolls, multiply the probability of avoiding 5 on each roll.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "35",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-40",
  "chapter": "Probability",
  "marks": 1,
  "question": "A card is drawn at random from a well-shuffled pack of 52 cards. Find the probability that the card drawn is not an ace.",
  "solution": [
   "A standard deck has 52 cards, including 4 aces.",
   "Non-ace cards=52−4=48.",
   "Probability=48/52=12/13."
  ],
  "why": "The source book says 'not an ace', not 'not a face card'. Count the four aces and subtract from 52.",
  "sourceType": "Solved Papers · Delhi · PDF p. 3",
  "sourceYear": "2023",
  "sourceQuestion": "18",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-227",
  "chapter": "Probability",
  "marks": 1,
  "question": "Two dice are rolled together. Find the probability of getting a sum of 2, 3 or 5.",
  "solution": [
   "There are 6×6=36 equally likely ordered outcomes.",
   "Sum 2: (1,1), giving 1 outcome; sum 3: (1,2),(2,1), giving 2 outcomes.",
   "Sum 5: (1,4),(2,3),(3,2),(4,1), giving 4 outcomes.",
   "Favourable outcomes=1+2+4=7, so probability=7/36."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 150",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "MCQ Q1",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-231",
  "chapter": "Probability",
  "marks": 1,
  "question": "A box contains cards numbered from 6 to 55 inclusive. A card is drawn at random. Find the probability that its number is a perfect square.",
  "solution": [
   "Total cards=55−6+1=50.",
   "Perfect squares in the range: 9,16,25,36,49 (5 cards).",
   "P(perfect square)=5/50=1/10."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 152",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "MCQ Q5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-237",
  "chapter": "Probability",
  "marks": 3,
  "question": "Twenty cards numbered from 1 to 20 are mixed thoroughly and one card is drawn at random. Find the probability that the number on the card is a multiple of 3 or 5.",
  "solution": [
   "Multiples of 3: 3,6,9,12,15,18 (6 numbers).",
   "Multiples of 5: 5,10,15,20 (4 numbers).",
   "15 appears in both lists, so favourable count=6+4−1=9.",
   "Total cards=20, hence P=9/20."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 154",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q1",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-3",
  "chapter": "Real Numbers",
  "marks": 1,
  "question": "What is the exponent of 5 in the prime factorisation of 3750?",
  "solution": [
   "3750=375×10.",
   "375=3×125=3×5³ and 10=2×5.",
   "Thus 3750=2×3×5⁴.",
   "The exponent of 5 is 4."
  ],
  "why": "The exponent counts how many times a prime appears as a factor, not its numerical contribution.",
  "sourceType": "Solved Papers · Term I · PDF p. 34",
  "sourceYear": "2022",
  "sourceQuestion": "1",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-6",
  "chapter": "Real Numbers",
  "marks": 1,
  "question": "Calculate the HCF and LCM of 12, 21 and 15, respectively.",
  "solution": [
   "Prime factors: 12=2²×3, 21=3×7, 15=3×5.",
   "HCF=3.",
   "LCM=2²×3×5×7=420."
  ],
  "why": "For three integers, the HCF uses common prime factors at their lowest powers; the LCM uses every prime at its highest power.",
  "sourceType": "Board paper · 30/1/1",
  "sourceYear": "2020",
  "sourceQuestion": "5",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-13",
  "chapter": "Real Numbers",
  "marks": 1,
  "question": "If a and b are two coprime numbers, then what is the HCF of a² and b²?",
  "solution": [
   "Coprime means HCF(a,b)=1.",
   "No prime divides both a and b.",
   "Squaring changes the powers of existing prime factors but introduces no new prime factors.",
   "Thus HCF(a²,b²)=1."
  ],
  "why": "Powers of coprime numbers remain coprime because their prime-factor sets stay disjoint.",
  "sourceType": "Solved Papers · Term I · PDF p. 34",
  "sourceYear": "2022",
  "sourceQuestion": "27",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-43",
  "chapter": "Real Numbers",
  "marks": 1,
  "question": "Find the ratio of the HCF to the LCM of the least composite number and the least prime number.",
  "solution": [
   "Least composite number=4; least prime number=2.",
   "HCF(4,2)=2 and LCM(4,2)=4.",
   "Ratio HCF:LCM=2:4=1:2."
  ],
  "why": "Use 4 as the smallest composite number; 1 is neither prime nor composite.",
  "sourceType": "Solved Papers · Delhi · PDF p. 2",
  "sourceYear": "2023",
  "sourceQuestion": "1",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-118",
  "chapter": "Real Numbers",
  "marks": 2,
  "question": "Find the HCF and LCM of 96 and 120 by prime factorisation.",
  "solution": [
   "96=2⁵×3 and 120=2³×3×5.",
   "HCF uses the smaller exponents: 2³×3=24.",
   "LCM uses the larger exponents: 2⁵×3×5=480.",
   "Check: 24×480=96×120=11520."
  ],
  "why": "Prime exponents for HCF are minima and for LCM are maxima.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "VSA Q18",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-119",
  "chapter": "Real Numbers",
  "marks": 2,
  "question": "Given that √2 is irrational, prove that 5−2√2 is irrational.",
  "solution": [
   "Suppose 5−2√2=r is rational.",
   "Then 2√2=5−r is rational.",
   "Divide by 2: √2=(5−r)/2 is rational.",
   "This contradicts the irrationality of √2, so 5−2√2 is irrational."
  ],
  "why": "Rearrange the expression to isolate the known irrational number.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "VSA Q19",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-120",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Prove that √3 is irrational.",
  "solution": [
   "Assume √3=a/b in lowest terms, where b≠0.",
   "Squaring: 3b²=a²; hence 3 divides a.",
   "Write a=3k. Then 3b²=9k², so b²=3k² and 3 divides b.",
   "Both a and b are divisible by 3, contradicting lowest terms.",
   "Thus √3 is irrational."
  ],
  "why": "A prime divisor of a perfect square must divide its square root.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q1",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-123",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Prove that (2−√3)/5 is irrational, given that √3 is irrational.",
  "solution": [
   "Suppose (2−√3)/5=r is rational.",
   "Multiply by 5: 2−√3=5r.",
   "Rearrange: √3=2−5r, which is rational.",
   "This contradicts the given irrationality of √3.",
   "Thus (2−√3)/5 is irrational."
  ],
  "why": "Multiplying a rational by 5 and subtracting it from 2 remains rational.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "SA Q5",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-128",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Find by prime factorisation the LCM and HCF of 18180 and 7575.",
  "solution": [
   "18180=2²×3²×5×101.",
   "7575=3×5²×101.",
   "HCF=3×5×101=1515.",
   "LCM=2²×3²×5²×101=90900.",
   "Check HCF×LCM=18180×7575."
  ],
  "why": "Select minimum and maximum prime exponents, respectively.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q13",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-129",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Three bells ring at intervals of 6, 12 and 18 minutes. If all ring together at 6 a.m., when will they next ring together?",
  "solution": [
   "6=2×3; 12=2²×3; 18=2×3².",
   "LCM=2²×3²=36 minutes.",
   "Next common ringing time is 6:36 a.m."
  ],
  "why": "Use LCM for events that repeat at fixed intervals.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q14",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-130",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "At a national art convention, 60 students prefer music, 84 dance and 108 handicrafts. They must be divided into the fewest equal-size groups, each group containing students of one art form. Find the groups for each activity and total rooms if one room is allocated per group.",
  "solution": [
   "HCF(60,84,108)=12.",
   "Music groups=60/12=5.",
   "Dance groups=84/12=7.",
   "Handicrafts groups=108/12=9.",
   "Total groups and rooms=5+7+9=21."
  ],
  "why": "Largest common group size minimizes the number of groups.",
  "sourceType": "Oswaal · PDF p. 16",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "SA Q15",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-286",
  "chapter": "Real Numbers",
  "marks": 3,
  "question": "Using prime factorisation, calculate the HCF and LCM of 404 and 96, then check that their product equals the product of the two numbers.",
  "solution": [
   "404=2²×101; 96=2⁵×3.",
   "HCF=2²=4.",
   "LCM=2⁵×3×101=9696.",
   "4×9696=38784=404×96."
  ],
  "why": "Common prime factors use the minimum exponent; the LCM uses maximum exponents.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2018",
  "sourceQuestion": "13",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-16",
  "chapter": "Probability",
  "marks": 1,
  "question": "A die is thrown once. What is the probability of getting an even prime number?",
  "solution": [
   "Possible die results: 1,2,3,4,5,6.",
   "The only even prime is 2.",
   "Favourable outcomes=1 and total outcomes=6.",
   "Probability=1/6."
  ],
  "why": "2 is the only even prime; every other even number is divisible by 2 and is composite.",
  "sourceType": "Solved Papers · Delhi · PDF p. 43",
  "sourceYear": "2020",
  "sourceQuestion": "20",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-34",
  "chapter": "Probability",
  "marks": 1,
  "question": "Two dice are thrown together. Find the probability that the difference between the numbers on their upper faces is 3.",
  "solution": [
   "There are 6×6=36 equally likely ordered outcomes.",
   "The pairs with absolute difference 3 are (1,4),(2,5),(3,6),(4,1),(5,2),(6,3).",
   "Favourable outcomes=6.",
   "Probability=6/36=1/6."
  ],
  "why": "The two dice are distinguishable as ordered outcomes; count both directions of each difference.",
  "sourceType": "Solved Papers · Delhi · PDF p. 3",
  "sourceYear": "2023",
  "sourceQuestion": "11",
  "kind": "paper",
  "priority": true
 },
 {
  "id": "paper-229",
  "chapter": "Probability",
  "marks": 1,
  "question": "One card is drawn at random from a well-shuffled deck of 52 playing cards. Find the probability that it is a red ace.",
  "solution": [
   "There are two red suits: hearts and diamonds.",
   "Each red suit has one ace, giving 2 red aces.",
   "P(red ace)=2/52=1/26."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 152",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "MCQ Q3",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-233",
  "chapter": "Probability",
  "marks": 1,
  "question": "A bag contains 100 cards numbered from 1 to 100. Find the probability that a randomly drawn card bears a perfect cube.",
  "solution": [
   "Perfect cubes from 1 to 100 are 1,8,27,64.",
   "There are 4 favourable cards out of 100.",
   "P(perfect cube)=4/100=1/25."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 152",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q11",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-236",
  "chapter": "Probability",
  "marks": 2,
  "question": "A bag contains 4 red, 3 blue and 2 yellow balls. One ball is drawn at random. Find the probability that the ball is (i) red and (ii) yellow.",
  "solution": [
   "Total balls=4+3+2=9.",
   "P(red)=4/9.",
   "P(yellow)=2/9."
  ],
  "why": "Count equally likely favourable outcomes and divide by the total number of outcomes.",
  "sourceType": "Oswaal · PDF p. 154",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "VSA Q2",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-238",
  "chapter": "Probability",
  "marks": 1,
  "question": "A letter of the English alphabet is chosen at random. Find the probability that the letter is a consonant.",
  "solution": [
   "There are 26 letters in the English alphabet.",
   "There are 5 vowels (A,E,I,O,U), so consonants=26−5=21.",
   "Probability=21/26."
  ],
  "why": "Identify equally likely outcomes and apply the correct probability or complement rule.",
  "sourceType": "Oswaal · PDF p. 153",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q16",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-239",
  "chapter": "Probability",
  "marks": 1,
  "question": "A number is chosen at random from −2, −1, 0, 1, 2. Find the probability that x²<2.",
  "solution": [
   "All five numbers are equally likely.",
   "x²<2 holds for −1,0,1, but not −2 or 2.",
   "Probability=3/5."
  ],
  "why": "Identify equally likely outcomes and apply the correct probability or complement rule.",
  "sourceType": "Oswaal · PDF p. 153",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q17",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-242",
  "chapter": "Probability",
  "marks": 1,
  "question": "A number is selected at random from 1,2,3,…,25. Find the probability that it is prime.",
  "solution": [
   "Prime numbers up to 25 are 2,3,5,7,11,13,17,19,23.",
   "There are 9 primes and 25 equally likely numbers.",
   "Probability=9/25."
  ],
  "why": "Identify equally likely outcomes and apply the correct probability or complement rule.",
  "sourceType": "Oswaal · PDF p. 153",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "MCQ Q22",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-246",
  "chapter": "Probability",
  "marks": 1,
  "question": "Assertion: In a two-player tennis match, if Sania wins with probability 0.79, Ashnam wins with probability 0.21. Reason: The probabilities of complementary events sum to 1. Decide whether the reason explains the assertion.",
  "solution": [
   "Assume the match has exactly one winner, either Sania or Ashnam.",
   "P(Ashnam wins)=1−P(Sania wins)=1−0.79=0.21.",
   "The complementary-events rule is true and explains the assertion.",
   "Answer: both are true and the reason correctly explains the assertion (A)."
  ],
  "why": "Identify equally likely outcomes and apply the correct probability or complement rule.",
  "sourceType": "Oswaal · PDF p. 153",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "Assertion–Reason Q3",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-5",
  "chapter": "Areas Related to Circles",
  "marks": 1,
  "question": "Find the area of a square that can be inscribed in a circle of area 144π cm².",
  "solution": [
   "πr²=144π, so r=12 cm.",
   "The diameter is 24 cm and equals the square's diagonal.",
   "For a square, diagonal²=2×side².",
   "Area=side²=24²/2=288 cm²."
  ],
  "why": "The diagonal of an inscribed square passes through the circle's centre and equals its diameter.",
  "sourceType": "Solved Papers · Term I · PDF p. 34",
  "sourceYear": "2022",
  "sourceQuestion": "28",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-22",
  "chapter": "Areas Related to Circles",
  "marks": 1,
  "question": "The perimeter of a circle is half the perimeter of a square. Find the ratio of the area of the circle to the area of the square (π=22/7).",
  "solution": [
   "Let the radius of the circle be r and the side of the square be s.",
   "2πr=(1/2)×4s=2s, so s=πr.",
   "Area ratio=πr²:s²=πr²:π²r²=1:π.",
   "Using π=22/7, ratio=7:22."
  ],
  "why": "The perimeter condition connects the square's side with the circle's radius before areas are compared.",
  "sourceType": "Solved Papers · Term I · PDF p. 35",
  "sourceYear": "2022",
  "sourceQuestion": "34",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-71",
  "chapter": "Areas Related to Circles",
  "marks": 1,
  "question": "Find the area of a semicircle of diameter d.",
  "solution": [
   "Radius r=d/2.",
   "Area of a semicircle=(1/2)πr².",
   "Substitute r=d/2: area=(1/2)π(d/2)²=πd²/8."
  ],
  "why": "A semicircle is half of a circle, and the radius is half the diameter.",
  "sourceType": "Solved Papers · Delhi · PDF p. 2",
  "sourceYear": "2023",
  "sourceQuestion": "5",
  "kind": "paper",
  "priority": false
 },
 {
  "id": "paper-253",
  "chapter": "Areas Related to Circles",
  "marks": 5,
  "question": "For a radius-14 cm circle, a chord subtends an angle of 60° at the centre. Calculate both minor and major segment areas.",
  "solution": [
   "A full turn is 360°, so this sector occupies 60/360=1/6 of the circle.",
   "Sector area=(60/360)×π×14²=98π/3 cm².",
   "The central triangle is equilateral of side 14 cm; area=49√3 cm².",
   "Minor segment=98π/3−49√3 cm².",
   "Major segment=196π−(98π/3−49√3)=490π/3+49√3 cm²."
  ],
  "why": "Subtract the central triangle from its sector; then subtract the minor segment from the whole circle.",
  "sourceType": "Oswaal · PDF p. 123",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "LA Q2",
  "kind": "book",
  "priority": true,
  "diagram": "segment",
  "diagramData": {
   "r": "14 cm",
   "angle": 60
  }
 },
 {
  "id": "paper-283",
  "chapter": "Areas Related to Circles",
  "marks": 4,
  "question": "A 21 cm by 14 cm rectangle has a semicircle cut inward from one of its 14 cm sides, with that side as the semicircle's diameter. Calculate the shaded area's area and its perimeter. Use π=22/7.",
  "solution": [
   "The semicircle radius is 14/2=7 cm.",
   "Remaining area=21×14−½π×7²=294−77=217 cm².",
   "The boundary has two sides of 21 cm, one of 14 cm and the curved semicircular arc.",
   "Perimeter=21+21+14+π×7=56+22=78 cm."
  ],
  "why": "Removed area is subtracted; the removed straight diameter is replaced by the curved arc in the perimeter.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "30",
  "kind": "paper",
  "priority": false,
  "diagram": "notchedRectangle"
 },
 {
  "id": "paper-87",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Which term of the progression 20, 17, 14, 11, ... is its first negative term?",
  "solution": [
   "a=20, d=−3.",
   "aₙ=20+(n−1)(−3)=23−3n.",
   "For aₙ<0, 23−3n<0, hence n>23/3.",
   "Smallest integer n is 8.",
   "a₇=2 and a₈=−1, so the 8th term is first negative."
  ],
  "why": "Use a strict inequality because zero is not negative.",
  "sourceType": "Oswaal · PDF p. 55",
  "sourceYear": "Book year 2024",
  "sourceQuestion": "1",
  "kind": "book",
  "priority": true
 },
 {
  "id": "paper-88",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "Which term of the A.P. 3, 8, 13, 18, ... is 78?",
  "solution": [
   "a=3, d=5.",
   "aₙ=3+(n−1)5=5n−2.",
   "Set 5n−2=78.",
   "5n=80, so n=16."
  ],
  "why": "Apply the nth-term formula aₙ=a+(n−1)d.",
  "sourceType": "Oswaal · PDF p. 55",
  "sourceYear": "Book year 2023",
  "sourceQuestion": "2",
  "kind": "book",
  "priority": false
 },
 {
  "id": "paper-268",
  "chapter": "Arithmetic Progressions",
  "marks": 2,
  "question": "For the AP 20, 19¼, 18½, 17¾, …, determine which term is the first strictly negative term.",
  "solution": [
   "a=20 and d=−3/4.",
   "aₙ=20−3(n−1)/4.",
   "aₙ<0 gives 80<3(n−1), so n>83/3≈27.67.",
   "The smallest integer n is 28. Check: a₂₇=½ and a₂₈=−¼."
  ],
  "why": "When finding the first negative term, solve the strict inequality and choose the first integer satisfying it.",
  "sourceType": "Board paper · 30/1",
  "sourceYear": "2017",
  "sourceQuestion": "6",
  "kind": "paper",
  "priority": false
 }
];
