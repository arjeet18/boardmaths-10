export const guidedGeometryPYQs=[
  {
    "num": "Q23",
    "topic": "Coordinate Geometry",
    "marks": 2,
    "question": "A circle has centre (2a, a−7), passes through (11,−9), and has diameter 10√2 units. Find all values of a.",
    "diagram": "<svg viewBox=\"0 0 360 230\" role=\"img\" aria-label=\"Circle with centre O and a point P on its circumference\"><circle cx=\"165\" cy=\"112\" r=\"79\" fill=\"#eef2ff\" stroke=\"#4356c4\" stroke-width=\"3\"/><path d=\"M165 112L232 154\" stroke=\"#f07b45\" stroke-width=\"4\"/><circle cx=\"165\" cy=\"112\" r=\"5\" fill=\"#4356c4\"/><circle cx=\"232\" cy=\"154\" r=\"5\" fill=\"#f07b45\"/><g fill=\"#1e2f5b\" font-size=\"16\" font-weight=\"700\"><text x=\"76\" y=\"110\">O(2a,a−7)</text><text x=\"238\" y=\"157\">P(11,−9)</text><text x=\"190\" y=\"121\">5√2</text></g></svg>",
    "clue": "The distance from the centre to a point on the circle is the radius.",
    "steps": [
      [
        "Convert diameter to radius",
        "Radius = (10√2)/2 = 5√2."
      ],
      [
        "Apply the distance formula",
        "(2a−11)²+(a+2)²=(5√2)²=50."
      ],
      [
        "Expand carefully",
        "4a²−44a+121+a²+4a+4=50 ⇒ 5a²−40a+75=0."
      ],
      [
        "Factor",
        "Divide by 5: a²−8a+15=(a−3)(a−5)=0."
      ],
      [
        "Answer",
        "a=3 or a=5. Both give a radius of 5√2."
      ]
    ],
    "trap": "Do not use the diameter as the radius."
  },
  {
    "num": "Q24",
    "topic": "Similar Triangles",
    "marks": 2,
    "question": "Triangles ABC and PQR are similar. AB=6 cm, BC=4 cm, AC=8 cm and PR=6 cm. Find PQ+QR.",
    "diagram": "<svg viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"Triangle ABC similar to smaller triangle PQR\"><path d=\"M28 184L92 36L184 184Z M217 184L262 82L329 184Z\" stroke=\"#4356c4\" stroke-width=\"3\" fill=\"#eef2ff\"/><g fill=\"#1e2f5b\" font-size=\"16\" font-weight=\"700\"><text x=\"88\" y=\"27\">A</text><text x=\"15\" y=\"201\">B</text><text x=\"185\" y=\"201\">C</text><text x=\"257\" y=\"74\">P</text><text x=\"205\" y=\"202\">Q</text><text x=\"332\" y=\"202\">R</text><text x=\"45\" y=\"103\">6</text><text x=\"98\" y=\"205\">4</text><text x=\"145\" y=\"102\">8</text><text x=\"309\" y=\"119\">6</text></g></svg>",
    "clue": "Read correspondence in order: A↔P, B↔Q, C↔R.",
    "steps": [
      [
        "Match the sides",
        "AC corresponds to PR, AB to PQ, and BC to QR."
      ],
      [
        "Find scale factor",
        "PR/AC=6/8=3/4."
      ],
      [
        "Find PQ",
        "PQ=(3/4)×AB=(3/4)×6=4.5 cm."
      ],
      [
        "Find QR",
        "QR=(3/4)×BC=(3/4)×4=3 cm."
      ],
      [
        "Answer",
        "PQ+QR=4.5+3=7.5 cm."
      ]
    ],
    "trap": "Do not match sides by how the triangles look; use the similarity order."
  },
  {
    "num": "Q25",
    "topic": "Circles",
    "marks": 2,
    "question": "A person at P is 26 m from the centre O of a circular ground. Tangents PA and PB each have length 10 m. Find the circle's radius.",
    "diagram": "<svg viewBox=\"0 0 360 230\" role=\"img\" aria-label=\"Right triangle OAP with radius perpendicular to tangent AP\"><circle cx=\"130\" cy=\"112\" r=\"76\" fill=\"#eef2ff\" stroke=\"#4356c4\" stroke-width=\"3\"/><path d=\"M130 112L190 66L286 192L130 112\" stroke=\"#4356c4\" stroke-width=\"3\" fill=\"none\"/><path d=\"M180 74L190 87L204 76\" stroke=\"#ef824c\" stroke-width=\"3\" fill=\"none\"/><g fill=\"#1e2f5b\" font-size=\"17\" font-weight=\"700\"><text x=\"110\" y=\"110\">O</text><text x=\"181\" y=\"55\">A</text><text x=\"291\" y=\"202\">P</text><text x=\"200\" y=\"122\">10 m</text><text x=\"185\" y=\"177\">26 m</text><text x=\"134\" y=\"72\">r</text></g></svg>",
    "clue": "A radius drawn to the point of tangency is perpendicular to the tangent.",
    "steps": [
      [
        "Mark the right angle",
        "OA⊥PA, so △OAP is right-angled at A."
      ],
      [
        "Identify hypotenuse",
        "OP=26 m is the hypotenuse, and PA=10 m."
      ],
      [
        "Apply Pythagoras",
        "OA²=OP²−PA²=26²−10²."
      ],
      [
        "Calculate",
        "OA²=676−100=576."
      ],
      [
        "Answer",
        "OA=√576=24 m."
      ]
    ],
    "trap": "The 26 m segment is the hypotenuse, not the radius."
  },
  {
    "num": "Q33",
    "topic": "Triangles · 5-mark proof",
    "marks": 5,
    "question": "In parallelogram ABCD, E lies on BC. Diagonal BD intersects AE at F. Prove DF×EF=FB×FA.",
    "diagram": "<svg viewBox=\"0 0 360 250\" role=\"img\" aria-label=\"Parallelogram ABCD with E on BC, line AE and diagonal BD intersect at F\"><path d=\"M45 40L250 40L310 210L105 210Z\" fill=\"#eef2ff\" stroke=\"#4356c4\" stroke-width=\"3\"/><path d=\"M45 40L280 125 M250 40L105 210\" stroke=\"#ef7d45\" stroke-width=\"3\"/><circle cx=\"201.7\" cy=\"96.7\" r=\"4\" fill=\"#273ca9\"/><g fill=\"#1e2f5b\" font-size=\"16\" font-weight=\"700\"><text x=\"29\" y=\"33\">A</text><text x=\"253\" y=\"33\">B</text><text x=\"313\" y=\"228\">C</text><text x=\"91\" y=\"231\">D</text><text x=\"287\" y=\"127\">E</text><text x=\"188\" y=\"91\">F</text></g></svg>",
    "clue": "AD∥BE, and the lines AE and BD intersect at F. That creates two similar triangles.",
    "steps": [
      [
        "Choose triangles",
        "Compare △AFD and △EFB."
      ],
      [
        "First angle equality",
        "∠AFD=∠EFB (vertically opposite angles)."
      ],
      [
        "Second angle equality",
        "∠FAD=∠FEB (alternate interior angles, since AD∥BE)."
      ],
      [
        "Prove similarity",
        "△AFD∼△EFB by AA similarity."
      ],
      [
        "Write corresponding sides",
        "DF/FB=AF/FE."
      ],
      [
        "Cross-multiply",
        "DF×FE=FB×AF, so DF×EF=FB×FA. Hence proved."
      ]
    ],
    "trap": "The diagram must put E on BC and F at the actual intersection of AE and BD; never infer similarity from appearance."
  }
];
