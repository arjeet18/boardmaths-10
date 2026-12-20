export const geometryProofLibrary = [
  {
    "id": "geometry-proof-01",
    "chapter": "Triangles",
    "topic": "BPT direct application",
    "question": "In △ABC, D lies on AB, E on AC and DE ∥ BC. Given AD = 5 cm, DB = 3 cm and AE = 10 cm, find EC.",
    "steps": [
      "Given: DE∥BC.",
      "BPT: AD/DB=AE/EC.",
      "5/3=10/EC.",
      "Cross-multiply: 5EC=30.",
      "EC=6 cm."
    ],
    "answer": "6 cm",
    "tip": "Use pieces AD and DB, not AB by mistake.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-02",
    "chapter": "Triangles",
    "topic": "Converse of BPT",
    "question": "D lies on AB and E lies on AC. AD=4, DB=6, AE=8, EC=12. Prove DE∥BC.",
    "steps": [
      "Compute AD/DB=4/6=2/3.",
      "Compute AE/EC=8/12=2/3.",
      "The ratios are equal.",
      "By the converse of the Basic Proportionality Theorem, DE∥BC."
    ],
    "answer": "DE∥BC",
    "tip": "State the converse, not just the original BPT.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-03",
    "chapter": "Triangles",
    "topic": "Similarity by AA",
    "question": "In △ABC and △PQR, ∠A=∠P=50° and ∠B=∠Q=70°. Prove similarity and find ∠R.",
    "steps": [
      "Two corresponding angles are equal.",
      "Therefore △ABC∼△PQR by AA similarity.",
      "In △PQR, ∠R=180°−50°−70°.",
      "∠R=60°."
    ],
    "answer": "△ABC∼△PQR; ∠R=60°",
    "tip": "The matching order of vertices matters.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-04",
    "chapter": "Triangles",
    "topic": "Similarity side scale",
    "question": "△ABC∼△DEF. AB=9, BC=12, DE=6. Find EF.",
    "steps": [
      "AB corresponds to DE; BC corresponds to EF.",
      "Write AB/DE=BC/EF.",
      "9/6=12/EF.",
      "Cross-multiply: 9EF=72.",
      "EF=8."
    ],
    "answer": "8",
    "tip": "Match sides using the written triangle order.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-05",
    "chapter": "Triangles",
    "topic": "Perimeters of similar triangles",
    "question": "Two similar triangles have corresponding sides 5 cm and 8 cm. If the larger perimeter is 56 cm, find the smaller perimeter.",
    "steps": [
      "Each smaller side is 5/8 of its corresponding larger side.",
      "Adding all three side lengths preserves this factor.",
      "The smaller perimeter is 56 × 5/8 = 35 cm."
    ],
    "answer": "35 cm",
    "tip": "Keep the corresponding sides in the same order.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-06",
    "chapter": "Triangles",
    "topic": "SSS similarity",
    "question": "△ABC has sides AB = 9, BC = 12 and CA = 15 cm. △PQR has PQ = 6, QR = 8 and RP = 10 cm. Prove similarity and identify the angle equal to ∠ABC.",
    "steps": [
      "AB/PQ = 9/6 = 3/2.",
      "BC/QR = 12/8 = 3/2 and CA/RP = 15/10 = 3/2.",
      "All three corresponding side ratios agree. Hence △ABC ∼ △PQR by SSS.",
      "Corresponding angles give ∠ABC = ∠PQR."
    ],
    "answer": "△ABC ∼ △PQR and ∠ABC = ∠PQR",
    "tip": "Match the three sides before naming corresponding vertices.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-07",
    "chapter": "Triangles",
    "topic": "Altitude to hypotenuse",
    "question": "In right △ABC, ∠A=90°, AD⊥BC, BD=4 cm and DC=9 cm. Find AD.",
    "steps": [
      "∠BDA = ∠ADC = 90°.",
      "∠BAD and ∠ACD both complement ∠DAC. Hence △BDA ∼ △ADC by AA.",
      "BD/AD = AD/DC, giving AD² = BD × DC.",
      "Substitute AD²=4×9=36.",
      "Take the positive square root.",
      "AD=6 cm."
    ],
    "answer": "6 cm",
    "tip": "This altitude identity follows from similarity of the smaller triangles.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-08",
    "chapter": "Triangles",
    "topic": "Median and midpoint",
    "question": "In △ABC, D is midpoint of BC. If B=(−2,4) and C=(8,−6), find D.",
    "steps": [
      "D is midpoint of BC.",
      "Use D=((xB+xC)/2,(yB+yC)/2).",
      "D=((−2+8)/2,(4−6)/2).",
      "D=(3,−1)."
    ],
    "answer": "(3,−1)",
    "tip": "Midpoint is the average of corresponding coordinates.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-09",
    "chapter": "Triangles",
    "topic": "5-mark BPT proof",
    "question": "In △ABC, D∈AB and E∈AC, DE∥BC. Prove AD/DB=AE/EC.",
    "steps": [
      "Join BE and CD.",
      "△ADE and △BDE have the same altitude from E to AB, so [ADE]/[BDE]=AD/DB.",
      "△ADE and △CDE have the same altitude from D to AC, so [ADE]/[CDE]=AE/EC.",
      "△BDE and △CDE share base DE and lie between the same parallels DE and BC, so [BDE]=[CDE].",
      "Substitute the equal areas into the two ratios.",
      "Hence AD/DB=AE/EC. Proved."
    ],
    "answer": "AD/DB=AE/EC",
    "tip": "Always explain equal areas between the same parallels.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-10",
    "chapter": "Triangles",
    "topic": "5-mark SAS similarity proof",
    "question": "In △ABC, D lies between B and C, AD⊥BC, and AD²=BD×DC. Prove ∠BAC=90°.",
    "steps": [
      "From AD²=BD×DC, obtain BD/AD=AD/DC.",
      "In △BDA and △ADC, included angles ∠BDA and ∠ADC are both 90°.",
      "By SAS similarity, △BDA∼△ADC.",
      "Thus ∠BAD=∠ACD.",
      "In △ADC, ∠ACD+∠DAC=90°.",
      "Therefore ∠BAD+∠DAC=90°.",
      "Hence ∠BAC=90°. Proved."
    ],
    "answer": "∠BAC=90°",
    "tip": "A converse proof must derive the right angle from the given product relation.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-11",
    "chapter": "Circles",
    "topic": "Radius and tangent",
    "question": "Circle centre O has radius 5 cm. External point P has OP=13 cm. Find tangent length PA.",
    "steps": [
      "OA⊥PA at tangent point A.",
      "△OAP is right-angled at A.",
      "PA²=OP²−OA²=13²−5².",
      "PA²=169−25=144.",
      "PA=12 cm."
    ],
    "answer": "12 cm",
    "tip": "A tangent is perpendicular to the radius at contact.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-12",
    "chapter": "Circles",
    "topic": "Equal tangent lengths",
    "question": "From P, PA and PB touch a circle. PA=4x−3 and PB=2x+9. Find x.",
    "steps": [
      "Tangents drawn from one external point are equal.",
      "4x−3=2x+9.",
      "2x=12.",
      "x=6."
    ],
    "answer": "6",
    "tip": "Equal tangents must start at the same external point.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-13",
    "chapter": "Circles",
    "topic": "Tangent quadrilateral",
    "question": "ABCD is a quadrilateral circumscribing a circle. AB=8, BC=12 and CD=10. Find DA.",
    "steps": [
      "For a tangential quadrilateral, sums of opposite sides are equal.",
      "AB+CD=BC+DA.",
      "8+10=12+DA.",
      "DA=6."
    ],
    "answer": "6",
    "tip": "This property requires all four sides to touch one circle.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-14",
    "chapter": "Circles",
    "topic": "Two tangent angle",
    "question": "PA and PB are tangents to a circle with centre O. If ∠APB=70°, find ∠AOB.",
    "steps": [
      "OA⊥PA and OB⊥PB.",
      "Quadrilateral OAPB has angles 90°,90°,70°, and ∠AOB.",
      "Their sum is 360°.",
      "∠AOB=360°−90°−90°−70°=110°."
    ],
    "answer": "110°",
    "tip": "Angle between tangents and central angle add to 180°.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-15",
    "chapter": "Circles",
    "topic": "Tangent–chord reasoning",
    "question": "A tangent touches a circle at A. Radius OA makes an angle of 35° with chord AB. Find angle between tangent and chord AB.",
    "steps": [
      "The tangent at A is perpendicular to radius OA.",
      "Thus angle between tangent and radius is 90°.",
      "Given angle between OA and chord AB is 35°.",
      "The acute angle between tangent and chord is 90°−35°=55°."
    ],
    "answer": "55°",
    "tip": "Specify the acute angle; two lines also form a supplementary obtuse angle.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-16",
    "chapter": "Circles",
    "topic": "Tangents from external point proof",
    "question": "Prove that tangents PA and PB from an external point P to a circle with centre O have equal lengths.",
    "steps": [
      "Join OA, OB and OP.",
      "OA⊥PA and OB⊥PB (radius–tangent theorem).",
      "OA=OB because both are radii.",
      "OP is common to right triangles OAP and OBP.",
      "Therefore △OAP≅△OBP by RHS congruence.",
      "Hence PA=PB by corresponding parts of congruent triangles."
    ],
    "answer": "PA=PB",
    "tip": "RHS requires a right angle, equal hypotenuse and one equal leg.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-17",
    "chapter": "Circles",
    "topic": "Tangent quadrilateral proof",
    "question": "Prove AB+CD=BC+DA for quadrilateral ABCD circumscribing a circle.",
    "steps": [
      "Let the circle touch AB,BC,CD,DA at P,Q,R,S respectively.",
      "From A: AP=AS. From B: BP=BQ.",
      "From C: CQ=CR. From D: DR=DS.",
      "AB+CD=(AP+PB)+(CR+RD).",
      "Replace AP→AS, PB→BQ, CR→CQ, RD→DS.",
      "AB+CD=(AS+SD)+(BQ+QC)=AD+BC. Proved."
    ],
    "answer": "AB+CD=BC+DA",
    "tip": "Label four contact points and pair tangent segments from the same vertex.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-18",
    "chapter": "Circles",
    "topic": "5-mark tangent and radius",
    "question": "From P, PA and PB touch a circle of radius 8 cm. OP=17 cm. Find PA, PB and the area of △OAP.",
    "steps": [
      "OA⊥PA, so △OAP is right-angled.",
      "PA²=OP²−OA²=17²−8²=289−64=225.",
      "PA=15 cm.",
      "Tangents from P are equal, so PB=PA=15 cm.",
      "Area of right △OAP=(1/2)×OA×PA.",
      "Area=(1/2)×8×15=60 cm²."
    ],
    "answer": "PA=PB=15 cm; area=60 cm²",
    "tip": "Don't use OP as the perpendicular height.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-19",
    "chapter": "Triangles",
    "topic": "Thales/BPT mixed",
    "question": "In △ABC, D lies on AB, E lies on AC, DE∥BC. AB=15, AD=9 and AC=20. Find AE and EC.",
    "steps": [
      "Since DE∥BC, △ADE∼△ABC by AA.",
      "AD/AB=AE/AC.",
      "9/15=AE/20.",
      "AE=12.",
      "EC=AC−AE=20−12=8."
    ],
    "answer": "AE=12; EC=8",
    "tip": "For whole sides use AD/AB=AE/AC; for segments use AD/DB=AE/EC.",
    "marks": 3,
    "sourceType": "Original guided practice — not a PYQ"
  },
  {
    "id": "geometry-proof-20",
    "chapter": "Circles",
    "topic": "Proof with angle bisector",
    "question": "Two tangents PA and PB touch a circle with centre O at A and B. Prove OP bisects ∠APB.",
    "steps": [
      "Join OA and OB.",
      "OA⊥PA and OB⊥PB.",
      "OA=OB (radii) and OP is common.",
      "△OAP≅△OBP by RHS.",
      "Corresponding angles ∠APO and ∠OPB are equal.",
      "Therefore OP bisects ∠APB."
    ],
    "answer": "∠APO=∠OPB",
    "tip": "Do not assume symmetry from the picture; prove congruence.",
    "marks": 5,
    "sourceType": "Original guided practice — not a PYQ"
  }
];
