// Original Chemingo question bank. Answer keys are server-side content.
export const metadata = {
  "id": "atomic-size",
  "title": "Atomic & Ionic Size",
  "version": 3,
  "language": "en",
  "status": "question-bank-draft",
  "audience": "Foundation-level Cambridge International AS Chemistry students",
  "delivery": "Each level: studyNotes, guided questions in teachingStep order, then practice comparisons.",
  "statisticsIntegration": "Required when implementing the playable unit; register atomic-size in the teacher aggregation before release.",
  "scopeNotes": [
    "Qualitative main-group comparisons only; no numerical-radius memorisation.",
    "Exclude neutral noble gases from radius ordering because radius definitions differ.",
    "Isoelectronic electron-count exercises may use monatomic ions only; size ordering uses matched electron arrangements.",
    "Do not generalise the cation/anion rule beyond an atom and its own ion.",
    "Do not apply a single decreasing ionic-radius trend across the cation-to-anion jump."
  ],
  "sources": [
    {
      "title": "Chemguide: Atomic and ionic radius",
      "url": "https://www.chemguide.co.uk/atoms/properties/atradius.html"
    },
    {
      "title": "Cambridge 9701 syllabus 2025–2027, learning outcome 1.1.7",
      "url": "https://pastpapers.co/caie/A-Level/Chemistry-9701/Syllabus%20%26%20Specimen/9701_y25-27_sy.pdf"
    }
  ],
  "edition": "Curated half-length edition: 70 questions, 10 per level. Original stable question IDs retained.",
  "pairComparisonInput": "Two-particle radius comparisons use exactly the two particle symbols as choices and submit immediately on one tap. Other MCQs retain select-then-check."
};

export const levels = [
  {
    "id": "atomic-down-group",
    "title": "Atomic radius · down a group",
    "description": "Count occupied electron shells before comparing atoms.",
    "studyNotes": [
      {
        "title": "What does radius mean?",
        "body": "Radius describes the size of an atom, from its nucleus towards the outer electron cloud. This unit compares sizes qualitatively, not exact distances.",
        "example": "A larger electron cloud means a larger atomic radius."
      },
      {
        "title": "Down a group",
        "body": "Atoms lower in the same group have an additional occupied electron shell. Greater distance and increased shielding outweigh the greater nuclear charge.",
        "example": "Li (2,1) < Na (2,8,1) < K (2,8,8,1)."
      }
    ],
    "questions": [
      {
        "id": "atomic-down-group-guide-1",
        "type": "mcq",
        "prompt": "Na has electron arrangement 2,8,1. How many shells are occupied?",
        "options": [
          {
            "value": "a",
            "text": "1"
          },
          {
            "value": "b",
            "text": "2"
          },
          {
            "value": "c",
            "text": "11"
          },
          {
            "value": "d",
            "text": "3"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "3",
        "note": "There are three entries in 2,8,1, so three shells are occupied.",
        "topic": "atomic-down-group",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "atomic-down-group-guide-4",
        "type": "mcq",
        "prompt": "Which statement describes shielding?",
        "options": [
          {
            "value": "a",
            "text": "Inner electrons reduce the attraction felt by outer electrons."
          },
          {
            "value": "b",
            "text": "Neutrons repel outer electrons."
          },
          {
            "value": "c",
            "text": "Protons prevent electrons from entering shells."
          },
          {
            "value": "d",
            "text": "Outer electrons remove protons."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Inner electrons reduce the attraction felt by outer electrons.",
        "note": "Inner electrons shield outer electrons from some of the positive nuclear charge.",
        "topic": "atomic-down-group",
        "phase": "guided",
        "teachingStep": 2
      },
      {
        "id": "atomic-down-group-guide-5",
        "type": "mcq",
        "prompt": "Why is K larger than Na even though K has more protons?",
        "options": [
          {
            "value": "a",
            "text": "More protons always make an atom larger."
          },
          {
            "value": "b",
            "text": "K has fewer occupied shells."
          },
          {
            "value": "c",
            "text": "K has no nuclear attraction."
          },
          {
            "value": "d",
            "text": "K has an additional occupied shell and more shielding."
          }
        ],
        "answers": [
          "d"
        ],
        "display": "K has an additional occupied shell and more shielding.",
        "note": "The additional shell and greater shielding dominate this down-group comparison.",
        "topic": "atomic-down-group",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "atomic-down-group-practice-01",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Li or Na?",
        "answers": [
          "Na"
        ],
        "display": "Na",
        "note": "Na is lower in the same group. Its additional occupied shell(s), greater outer-electron distance and increased shielding give a larger radius.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "Li",
              "element": "Li",
              "protons": 3,
              "electrons": 3,
              "charge": 0
            },
            {
              "symbol": "Na",
              "element": "Na",
              "protons": 11,
              "electrons": 11,
              "charge": 0
            }
          ],
          "larger": "Na"
        },
        "options": [
          {
            "value": "Li",
            "text": "Li"
          },
          {
            "value": "Na",
            "text": "Na"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-down-group-practice-06",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Ca or Mg?",
        "answers": [
          "Mg"
        ],
        "display": "Mg",
        "note": "Ca is lower in the same group. Its additional occupied shell(s), greater outer-electron distance and increased shielding give a larger radius.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "Ca",
              "element": "Ca",
              "protons": 20,
              "electrons": 20,
              "charge": 0
            },
            {
              "symbol": "Mg",
              "element": "Mg",
              "protons": 12,
              "electrons": 12,
              "charge": 0
            }
          ],
          "larger": "Ca"
        },
        "options": [
          {
            "value": "Ca",
            "text": "Ca"
          },
          {
            "value": "Mg",
            "text": "Mg"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-down-group-practice-08",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: F or Cl?",
        "answers": [
          "F"
        ],
        "display": "F",
        "note": "Cl is lower in the same group. Its additional occupied shell(s), greater outer-electron distance and increased shielding give a larger radius.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "F",
              "element": "F",
              "protons": 9,
              "electrons": 9,
              "charge": 0
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            }
          ],
          "larger": "Cl"
        },
        "options": [
          {
            "value": "F",
            "text": "F"
          },
          {
            "value": "Cl",
            "text": "Cl"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-down-group-practice-09",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Br or Cl?",
        "answers": [
          "Br"
        ],
        "display": "Br",
        "note": "Br is lower in the same group. Its additional occupied shell(s), greater outer-electron distance and increased shielding give a larger radius.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "Br",
              "element": "Br",
              "protons": 35,
              "electrons": 35,
              "charge": 0
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            }
          ],
          "larger": "Br"
        },
        "options": [
          {
            "value": "Br",
            "text": "Br"
          },
          {
            "value": "Cl",
            "text": "Cl"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-down-group-practice-12",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: O or S?",
        "answers": [
          "O"
        ],
        "display": "O",
        "note": "S is lower in the same group. Its additional occupied shell(s), greater outer-electron distance and increased shielding give a larger radius.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "O",
              "element": "O",
              "protons": 8,
              "electrons": 8,
              "charge": 0
            },
            {
              "symbol": "S",
              "element": "S",
              "protons": 16,
              "electrons": 16,
              "charge": 0
            }
          ],
          "larger": "S"
        },
        "options": [
          {
            "value": "O",
            "text": "O"
          },
          {
            "value": "S",
            "text": "S"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-down-group-practice-13",
        "type": "mcq",
        "prompt": "Which order is correct, from largest to smallest radius?",
        "options": [
          {
            "value": "a",
            "text": "Li > Na > K"
          },
          {
            "value": "b",
            "text": "Na > K > Li"
          },
          {
            "value": "c",
            "text": "K > Li > Na"
          },
          {
            "value": "d",
            "text": "K > Na > Li"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "K > Na > Li",
        "note": "Down Group 1 the occupied-shell count increases, so K > Na > Li.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "K",
              "element": "K",
              "protons": 19,
              "electrons": 19,
              "charge": 0
            },
            {
              "symbol": "Na",
              "element": "Na",
              "protons": 11,
              "electrons": 11,
              "charge": 0
            },
            {
              "symbol": "Li",
              "element": "Li",
              "protons": 3,
              "electrons": 3,
              "charge": 0
            }
          ],
          "descending": [
            "K",
            "Na",
            "Li"
          ]
        }
      },
      {
        "id": "atomic-down-group-practice-14",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "Cl < F < Br < I"
          },
          {
            "value": "b",
            "text": "F < Cl < I < Br"
          },
          {
            "value": "c",
            "text": "F < Cl < Br < I"
          },
          {
            "value": "d",
            "text": "I < Br < Cl < F"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "F < Cl < Br < I",
        "note": "Down Group 17 the radius increases: I > Br > Cl > F.",
        "topic": "atomic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "I",
              "element": "I",
              "protons": 53,
              "electrons": 53,
              "charge": 0
            },
            {
              "symbol": "Br",
              "element": "Br",
              "protons": 35,
              "electrons": 35,
              "charge": 0
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            },
            {
              "symbol": "F",
              "element": "F",
              "protons": 9,
              "electrons": 9,
              "charge": 0
            }
          ],
          "descending": [
            "I",
            "Br",
            "Cl",
            "F"
          ]
        }
      }
    ]
  },
  {
    "id": "atomic-across-period",
    "title": "Atomic radius · across a period",
    "description": "Compare nuclear attraction when atoms have the same number of occupied shells.",
    "studyNotes": [
      {
        "title": "Across a period",
        "body": "Across a main-group period, proton number increases while electrons are added to the same principal shell. Inner-shell shielding is similar; the increasing effective nuclear attraction pulls the outer electrons closer.",
        "example": "Na > Mg > Al across Period 3."
      },
      {
        "title": "Choose the rule first",
        "body": "Compare shell count first. If atoms are in the same period, compare nuclear attraction. Do not apply “more protons means smaller” to every pair of elements.",
        "example": "Na is larger than Mg, but K is larger than Na."
      }
    ],
    "questions": [
      {
        "id": "atomic-across-period-guide-1",
        "type": "mcq",
        "prompt": "Na is 2,8,1 and Mg is 2,8,2. What is the same?",
        "options": [
          {
            "value": "a",
            "text": "Their electron number"
          },
          {
            "value": "b",
            "text": "Their mass number"
          },
          {
            "value": "c",
            "text": "Their number of occupied shells"
          },
          {
            "value": "d",
            "text": "Their proton number"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Their number of occupied shells",
        "note": "Both atoms have three occupied shells.",
        "topic": "atomic-across-period",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "atomic-across-period-guide-4",
        "type": "mcq",
        "prompt": "What happens to inner-shell shielding from Na to Mg?",
        "options": [
          {
            "value": "a",
            "text": "It becomes zero."
          },
          {
            "value": "b",
            "text": "An entirely new inner shell appears."
          },
          {
            "value": "c",
            "text": "There are no inner electrons."
          },
          {
            "value": "d",
            "text": "It remains approximately similar."
          }
        ],
        "answers": [
          "d"
        ],
        "display": "It remains approximately similar.",
        "note": "Both have a 1s²2s²2p⁶ inner core. Outer-shell screening is not zero, but increasing nuclear attraction dominates.",
        "topic": "atomic-across-period",
        "phase": "guided",
        "teachingStep": 2
      },
      {
        "id": "atomic-across-period-guide-5",
        "type": "mcq",
        "prompt": "Why is Mg smaller than Na?",
        "options": [
          {
            "value": "a",
            "text": "Mg has an extra occupied shell."
          },
          {
            "value": "b",
            "text": "Mg has no electrons."
          },
          {
            "value": "c",
            "text": "Greater nuclear attraction pulls electrons in the same outer shell closer."
          },
          {
            "value": "d",
            "text": "Mg has fewer protons."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Greater nuclear attraction pulls electrons in the same outer shell closer.",
        "note": "Mg has more protons, the same number of occupied shells and similar inner-shell shielding, so it is smaller.",
        "topic": "atomic-across-period",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "atomic-across-period-practice-02",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Al or Mg?",
        "answers": [
          "Al"
        ],
        "display": "Al",
        "note": "Both are in Period 3. Al has more protons with the same occupied-shell count and similar inner-shell shielding; greater nuclear attraction makes Al smaller.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Al",
              "element": "Al",
              "protons": 13,
              "electrons": 13,
              "charge": 0
            },
            {
              "symbol": "Mg",
              "element": "Mg",
              "protons": 12,
              "electrons": 12,
              "charge": 0
            }
          ],
          "larger": "Mg"
        },
        "options": [
          {
            "value": "Al",
            "text": "Al"
          },
          {
            "value": "Mg",
            "text": "Mg"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-across-period-practice-04",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Si or Al?",
        "answers": [
          "Si"
        ],
        "display": "Si",
        "note": "Both are in Period 3. Si has more protons with the same occupied-shell count and similar inner-shell shielding; greater nuclear attraction makes Si smaller.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Si",
              "element": "Si",
              "protons": 14,
              "electrons": 14,
              "charge": 0
            },
            {
              "symbol": "Al",
              "element": "Al",
              "protons": 13,
              "electrons": 13,
              "charge": 0
            }
          ],
          "larger": "Al"
        },
        "options": [
          {
            "value": "Si",
            "text": "Si"
          },
          {
            "value": "Al",
            "text": "Al"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-across-period-practice-07",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Cl or S?",
        "answers": [
          "S"
        ],
        "display": "S",
        "note": "Both are in Period 3. Cl has more protons with the same occupied-shell count and similar inner-shell shielding; greater nuclear attraction makes Cl smaller.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            },
            {
              "symbol": "S",
              "element": "S",
              "protons": 16,
              "electrons": 16,
              "charge": 0
            }
          ],
          "larger": "S"
        },
        "options": [
          {
            "value": "Cl",
            "text": "Cl"
          },
          {
            "value": "S",
            "text": "S"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-across-period-practice-08",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Na or Cl?",
        "answers": [
          "Cl"
        ],
        "display": "Cl",
        "note": "Both are in Period 3. Cl has more protons with the same occupied-shell count and similar inner-shell shielding; greater nuclear attraction makes Cl smaller.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Na",
              "element": "Na",
              "protons": 11,
              "electrons": 11,
              "charge": 0
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            }
          ],
          "larger": "Na"
        },
        "options": [
          {
            "value": "Na",
            "text": "Na"
          },
          {
            "value": "Cl",
            "text": "Cl"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-across-period-practice-11",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: O or N?",
        "answers": [
          "N"
        ],
        "display": "N",
        "note": "Both are in Period 2. O has more protons with the same occupied-shell count and similar inner-shell shielding; greater nuclear attraction makes O smaller.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "O",
              "element": "O",
              "protons": 8,
              "electrons": 8,
              "charge": 0
            },
            {
              "symbol": "N",
              "element": "N",
              "protons": 7,
              "electrons": 7,
              "charge": 0
            }
          ],
          "larger": "N"
        },
        "options": [
          {
            "value": "O",
            "text": "O"
          },
          {
            "value": "N",
            "text": "N"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atomic-across-period-practice-13",
        "type": "mcq",
        "prompt": "Which order is correct, from largest to smallest radius?",
        "options": [
          {
            "value": "a",
            "text": "Mg > Na > Al"
          },
          {
            "value": "b",
            "text": "Na > Al > Mg"
          },
          {
            "value": "c",
            "text": "Na > Mg > Al"
          },
          {
            "value": "d",
            "text": "Al > Mg > Na"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Na > Mg > Al",
        "note": "Across Period 3 increasing nuclear attraction contracts the electron cloud: Na > Mg > Al.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Na",
              "element": "Na",
              "protons": 11,
              "electrons": 11,
              "charge": 0
            },
            {
              "symbol": "Mg",
              "element": "Mg",
              "protons": 12,
              "electrons": 12,
              "charge": 0
            },
            {
              "symbol": "Al",
              "element": "Al",
              "protons": 13,
              "electrons": 13,
              "charge": 0
            }
          ],
          "descending": [
            "Na",
            "Mg",
            "Al"
          ]
        }
      },
      {
        "id": "atomic-across-period-practice-14",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "F < O < C < N"
          },
          {
            "value": "b",
            "text": "F < O < N < C"
          },
          {
            "value": "c",
            "text": "C < N < O < F"
          },
          {
            "value": "d",
            "text": "O < F < N < C"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "F < O < N < C",
        "note": "These Period 2 atoms have the same occupied-shell count. Increasing nuclear attraction gives C > N > O > F.",
        "topic": "atomic-across-period",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "C",
              "element": "C",
              "protons": 6,
              "electrons": 6,
              "charge": 0
            },
            {
              "symbol": "N",
              "element": "N",
              "protons": 7,
              "electrons": 7,
              "charge": 0
            },
            {
              "symbol": "O",
              "element": "O",
              "protons": 8,
              "electrons": 8,
              "charge": 0
            },
            {
              "symbol": "F",
              "element": "F",
              "protons": 9,
              "electrons": 9,
              "charge": 0
            }
          ],
          "descending": [
            "C",
            "N",
            "O",
            "F"
          ]
        }
      }
    ]
  },
  {
    "id": "atom-and-own-ion",
    "title": "An atom and its own ion",
    "description": "Keep proton number fixed; track electron loss or gain.",
    "studyNotes": [
      {
        "title": "Forming a cation",
        "body": "An atom loses electrons to form its cation. Proton number stays unchanged. The cation is smaller; common main-group cations also lose their original outer occupied shell.",
        "example": "Na (2,8,1) → Na⁺ (2,8) + e⁻."
      },
      {
        "title": "Forming an anion",
        "body": "An atom gains electrons to form its anion. Proton number stays unchanged. Added repulsion and reduced attraction per electron allow the electron cloud to expand.",
        "example": "Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8). The occupied-shell count stays at three."
      },
      {
        "title": "A rule with a boundary",
        "body": "Compare an ion with its own atom here. The sign of an ion alone does not decide the relative sizes of ions of different elements.",
        "example": "Na⁺ is smaller than Na. Do not conclude that every cation is smaller than every anion."
      }
    ],
    "questions": [
      {
        "id": "atom-and-own-ion-guide-1",
        "type": "mcq",
        "prompt": "Na becomes Na⁺ by:",
        "options": [
          {
            "value": "a",
            "text": "Losing one proton"
          },
          {
            "value": "b",
            "text": "Gaining one proton"
          },
          {
            "value": "c",
            "text": "Losing one electron"
          },
          {
            "value": "d",
            "text": "Gaining one electron"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Losing one electron",
        "note": "A positive ion has fewer electrons than protons. Sodium loses one electron.",
        "topic": "atom-and-own-ion",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "atom-and-own-ion-guide-3",
        "type": "pair_choice",
        "prompt": "Na is 2,8,1 and Na⁺ is 2,8. Which is smaller?",
        "options": [
          {
            "value": "Na⁺",
            "text": "Na⁺"
          },
          {
            "value": "Na",
            "text": "Na"
          }
        ],
        "answers": [
          "Na⁺"
        ],
        "display": "Na⁺",
        "note": "Na⁺ has lost its original outer occupied shell and is smaller.",
        "topic": "atom-and-own-ion",
        "phase": "guided",
        "teachingStep": 2,
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-guide-4",
        "type": "mcq",
        "prompt": "Cl is 2,8,7 and Cl⁻ is 2,8,8. How many occupied shells does Cl⁻ have?",
        "options": [
          {
            "value": "a",
            "text": "4"
          },
          {
            "value": "b",
            "text": "2"
          },
          {
            "value": "c",
            "text": "18"
          },
          {
            "value": "d",
            "text": "3"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "3",
        "note": "The added electron enters the existing third shell, not a new fourth shell.",
        "topic": "atom-and-own-ion",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "atom-and-own-ion-guide-5",
        "type": "mcq",
        "prompt": "Why is Cl⁻ larger than Cl?",
        "options": [
          {
            "value": "a",
            "text": "Cl⁻ always gains a new occupied shell."
          },
          {
            "value": "b",
            "text": "Negative charge removes the nucleus."
          },
          {
            "value": "c",
            "text": "An extra electron increases repulsion while proton number stays the same."
          },
          {
            "value": "d",
            "text": "Cl⁻ has an extra proton."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "An extra electron increases repulsion while proton number stays the same.",
        "note": "The nucleus is unchanged. Extra electron repulsion expands the electron cloud.",
        "topic": "atom-and-own-ion",
        "phase": "guided",
        "teachingStep": 4
      },
      {
        "id": "atom-and-own-ion-practice-01",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Li or Li⁺?",
        "answers": [
          "Li"
        ],
        "display": "Li",
        "note": "Li and Li⁺ have the same proton number. Li⁺ forms by losing 1 electron(s), including all electrons in the original outer occupied shell, so it is smaller.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "Li",
              "element": "Li",
              "protons": 3,
              "electrons": 3,
              "charge": 0
            },
            {
              "symbol": "Li⁺",
              "element": "Li",
              "protons": 3,
              "electrons": 2,
              "charge": 1
            }
          ],
          "larger": "Li"
        },
        "options": [
          {
            "value": "Li",
            "text": "Li"
          },
          {
            "value": "Li⁺",
            "text": "Li⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-practice-04",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Mg²⁺ or Mg?",
        "answers": [
          "Mg²⁺"
        ],
        "display": "Mg²⁺",
        "note": "Mg and Mg²⁺ have the same proton number. Mg²⁺ forms by losing 2 electron(s), including all electrons in the original outer occupied shell, so it is smaller.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "Mg²⁺",
              "element": "Mg",
              "protons": 12,
              "electrons": 10,
              "charge": 2
            },
            {
              "symbol": "Mg",
              "element": "Mg",
              "protons": 12,
              "electrons": 12,
              "charge": 0
            }
          ],
          "larger": "Mg"
        },
        "options": [
          {
            "value": "Mg²⁺",
            "text": "Mg²⁺"
          },
          {
            "value": "Mg",
            "text": "Mg"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-practice-06",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Al³⁺ or Al?",
        "answers": [
          "Al³⁺"
        ],
        "display": "Al³⁺",
        "note": "Al and Al³⁺ have the same proton number. Al³⁺ forms by losing 3 electron(s), including all electrons in the original outer occupied shell, so it is smaller.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "Al³⁺",
              "element": "Al",
              "protons": 13,
              "electrons": 10,
              "charge": 3
            },
            {
              "symbol": "Al",
              "element": "Al",
              "protons": 13,
              "electrons": 13,
              "charge": 0
            }
          ],
          "larger": "Al"
        },
        "options": [
          {
            "value": "Al³⁺",
            "text": "Al³⁺"
          },
          {
            "value": "Al",
            "text": "Al"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-practice-07",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: O or O²⁻?",
        "answers": [
          "O²⁻"
        ],
        "display": "O²⁻",
        "note": "O and O²⁻ have the same proton number. O²⁻ has 2 extra electron(s) in the same outer shell. Increased electron repulsion expands the cloud, so the anion is larger.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "O",
              "element": "O",
              "protons": 8,
              "electrons": 8,
              "charge": 0
            },
            {
              "symbol": "O²⁻",
              "element": "O",
              "protons": 8,
              "electrons": 10,
              "charge": -2
            }
          ],
          "larger": "O²⁻"
        },
        "options": [
          {
            "value": "O",
            "text": "O"
          },
          {
            "value": "O²⁻",
            "text": "O²⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-practice-08",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: F⁻ or F?",
        "answers": [
          "F"
        ],
        "display": "F",
        "note": "F and F⁻ have the same proton number. F⁻ has 1 extra electron(s) in the same outer shell. Increased electron repulsion expands the cloud, so the anion is larger.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "F⁻",
              "element": "F",
              "protons": 9,
              "electrons": 10,
              "charge": -1
            },
            {
              "symbol": "F",
              "element": "F",
              "protons": 9,
              "electrons": 9,
              "charge": 0
            }
          ],
          "larger": "F⁻"
        },
        "options": [
          {
            "value": "F⁻",
            "text": "F⁻"
          },
          {
            "value": "F",
            "text": "F"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "atom-and-own-ion-practice-10",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Cl⁻ or Cl?",
        "answers": [
          "Cl"
        ],
        "display": "Cl",
        "note": "Cl and Cl⁻ have the same proton number. Cl⁻ has 1 extra electron(s) in the same outer shell. Increased electron repulsion expands the cloud, so the anion is larger.",
        "topic": "atom-and-own-ion",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            }
          ],
          "larger": "Cl⁻"
        },
        "options": [
          {
            "value": "Cl⁻",
            "text": "Cl⁻"
          },
          {
            "value": "Cl",
            "text": "Cl"
          }
        ],
        "instructions": "Tap one particle to answer."
      }
    ]
  },
  {
    "id": "ionic-down-group",
    "title": "Ionic radius · down a group",
    "description": "Compare ions with the same charge in the same group.",
    "studyNotes": [
      {
        "title": "Same group and charge",
        "body": "For comparable ions down a group, additional occupied shells increase ionic radius. Nuclear charge alone cannot decide the comparison.",
        "example": "Li⁺ (2) < Na⁺ (2,8) < K⁺ (2,8,8)."
      },
      {
        "title": "Both signs follow the down-group trend",
        "body": "The same shell-count reasoning works for a series of anions with the same charge.",
        "example": "F⁻ (2,8) < Cl⁻ (2,8,8)."
      }
    ],
    "questions": [
      {
        "id": "ionic-down-group-guide-1",
        "type": "mcq",
        "prompt": "Li⁺ has 2 electrons and Na⁺ has 10. Which has more occupied shells?",
        "options": [
          {
            "value": "a",
            "text": "They have the same number."
          },
          {
            "value": "b",
            "text": "Neither has occupied shells."
          },
          {
            "value": "c",
            "text": "Na⁺"
          },
          {
            "value": "d",
            "text": "Li⁺"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Na⁺",
        "note": "Li⁺ occupies shell 1; Na⁺ occupies shells 1 and 2.",
        "topic": "ionic-down-group",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "ionic-down-group-guide-3",
        "type": "pair_choice",
        "prompt": "F⁻ is 2,8 and Cl⁻ is 2,8,8. Which is larger?",
        "options": [
          {
            "value": "Cl⁻",
            "text": "Cl⁻"
          },
          {
            "value": "F⁻",
            "text": "F⁻"
          }
        ],
        "answers": [
          "Cl⁻"
        ],
        "display": "Cl⁻",
        "note": "Cl⁻ has an extra occupied shell and is larger.",
        "topic": "ionic-down-group",
        "phase": "guided",
        "teachingStep": 2,
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-guide-4",
        "type": "mcq",
        "prompt": "Which comparison can use the same-group, same-charge rule directly?",
        "options": [
          {
            "value": "a",
            "text": "Na⁺ and Cl⁻"
          },
          {
            "value": "b",
            "text": "Na and Na⁺"
          },
          {
            "value": "c",
            "text": "O²⁻ and Na⁺"
          },
          {
            "value": "d",
            "text": "Mg²⁺ and Ca²⁺"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "Mg²⁺ and Ca²⁺",
        "note": "Mg²⁺ and Ca²⁺ are ions of Group 2 elements with the same charge.",
        "topic": "ionic-down-group",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "ionic-down-group-practice-02",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: K⁺ or Na⁺?",
        "answers": [
          "Na⁺"
        ],
        "display": "Na⁺",
        "note": "These ions have the same charge and come from the same group. K⁺ has more occupied shells; greater distance and shielding make its radius larger.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "K⁺",
              "element": "K",
              "protons": 19,
              "electrons": 18,
              "charge": 1
            },
            {
              "symbol": "Na⁺",
              "element": "Na",
              "protons": 11,
              "electrons": 10,
              "charge": 1
            }
          ],
          "larger": "K⁺"
        },
        "options": [
          {
            "value": "K⁺",
            "text": "K⁺"
          },
          {
            "value": "Na⁺",
            "text": "Na⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-practice-05",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Mg²⁺ or Ca²⁺?",
        "answers": [
          "Ca²⁺"
        ],
        "display": "Ca²⁺",
        "note": "These ions have the same charge and come from the same group. Ca²⁺ has more occupied shells; greater distance and shielding make its radius larger.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "Mg²⁺",
              "element": "Mg",
              "protons": 12,
              "electrons": 10,
              "charge": 2
            },
            {
              "symbol": "Ca²⁺",
              "element": "Ca",
              "protons": 20,
              "electrons": 18,
              "charge": 2
            }
          ],
          "larger": "Ca²⁺"
        },
        "options": [
          {
            "value": "Mg²⁺",
            "text": "Mg²⁺"
          },
          {
            "value": "Ca²⁺",
            "text": "Ca²⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-practice-07",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Be²⁺ or Mg²⁺?",
        "answers": [
          "Mg²⁺"
        ],
        "display": "Mg²⁺",
        "note": "These ions have the same charge and come from the same group. Mg²⁺ has more occupied shells; greater distance and shielding make its radius larger.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "Be²⁺",
              "element": "Be",
              "protons": 4,
              "electrons": 2,
              "charge": 2
            },
            {
              "symbol": "Mg²⁺",
              "element": "Mg",
              "protons": 12,
              "electrons": 10,
              "charge": 2
            }
          ],
          "larger": "Mg²⁺"
        },
        "options": [
          {
            "value": "Be²⁺",
            "text": "Be²⁺"
          },
          {
            "value": "Mg²⁺",
            "text": "Mg²⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-practice-09",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Br⁻ or Cl⁻?",
        "answers": [
          "Br⁻"
        ],
        "display": "Br⁻",
        "note": "These ions have the same charge and come from the same group. Br⁻ has more occupied shells; greater distance and shielding make its radius larger.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "Br⁻",
              "element": "Br",
              "protons": 35,
              "electrons": 36,
              "charge": -1
            },
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            }
          ],
          "larger": "Br⁻"
        },
        "options": [
          {
            "value": "Br⁻",
            "text": "Br⁻"
          },
          {
            "value": "Cl⁻",
            "text": "Cl⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-practice-12",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: O²⁻ or S²⁻?",
        "answers": [
          "O²⁻"
        ],
        "display": "O²⁻",
        "note": "These ions have the same charge and come from the same group. S²⁻ has more occupied shells; greater distance and shielding make its radius larger.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "O²⁻",
              "element": "O",
              "protons": 8,
              "electrons": 10,
              "charge": -2
            },
            {
              "symbol": "S²⁻",
              "element": "S",
              "protons": 16,
              "electrons": 18,
              "charge": -2
            }
          ],
          "larger": "S²⁻"
        },
        "options": [
          {
            "value": "O²⁻",
            "text": "O²⁻"
          },
          {
            "value": "S²⁻",
            "text": "S²⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "ionic-down-group-practice-13",
        "type": "mcq",
        "prompt": "Which order is correct, from largest to smallest radius?",
        "options": [
          {
            "value": "a",
            "text": "Na⁺ > K⁺ > Li⁺"
          },
          {
            "value": "b",
            "text": "K⁺ > Li⁺ > Na⁺"
          },
          {
            "value": "c",
            "text": "K⁺ > Na⁺ > Li⁺"
          },
          {
            "value": "d",
            "text": "Li⁺ > Na⁺ > K⁺"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "K⁺ > Na⁺ > Li⁺",
        "note": "The occupied-shell count increases from Li⁺ to Na⁺ to K⁺, so K⁺ > Na⁺ > Li⁺.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "K⁺",
              "element": "K",
              "protons": 19,
              "electrons": 18,
              "charge": 1
            },
            {
              "symbol": "Na⁺",
              "element": "Na",
              "protons": 11,
              "electrons": 10,
              "charge": 1
            },
            {
              "symbol": "Li⁺",
              "element": "Li",
              "protons": 3,
              "electrons": 2,
              "charge": 1
            }
          ],
          "descending": [
            "K⁺",
            "Na⁺",
            "Li⁺"
          ]
        }
      },
      {
        "id": "ionic-down-group-practice-14",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "F⁻ < Cl⁻ < I⁻ < Br⁻"
          },
          {
            "value": "b",
            "text": "F⁻ < Cl⁻ < Br⁻ < I⁻"
          },
          {
            "value": "c",
            "text": "I⁻ < Br⁻ < Cl⁻ < F⁻"
          },
          {
            "value": "d",
            "text": "Cl⁻ < F⁻ < Br⁻ < I⁻"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "F⁻ < Cl⁻ < Br⁻ < I⁻",
        "note": "For these Group 17 anions, additional occupied shells give I⁻ > Br⁻ > Cl⁻ > F⁻.",
        "topic": "ionic-down-group",
        "phase": "practice",
        "comparison": {
          "rule": "ionic-group",
          "species": [
            {
              "symbol": "I⁻",
              "element": "I",
              "protons": 53,
              "electrons": 54,
              "charge": -1
            },
            {
              "symbol": "Br⁻",
              "element": "Br",
              "protons": 35,
              "electrons": 36,
              "charge": -1
            },
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            },
            {
              "symbol": "F⁻",
              "element": "F",
              "protons": 9,
              "electrons": 10,
              "charge": -1
            }
          ],
          "descending": [
            "I⁻",
            "Br⁻",
            "Cl⁻",
            "F⁻"
          ]
        }
      }
    ]
  },
  {
    "id": "isoelectronic-recognition",
    "title": "Isoelectronic · count first",
    "description": "Count electrons and recognise equal electron arrangements before comparing size.",
    "studyNotes": [
      {
        "title": "Count electrons",
        "body": "Number of electrons = proton number − signed ionic charge. Positive ions have lost electrons; negative ions have gained them.",
        "example": "Mg²⁺: 12 − 2 = 10 electrons. O²⁻: 8 − (−2) = 10 electrons."
      },
      {
        "title": "Isoelectronic species",
        "body": "For the monatomic ground-state species in this unit, isoelectronic species have the same electron number and electron arrangement. They may have different proton numbers and charges.",
        "example": "O²⁻, F⁻, Na⁺, Mg²⁺ and Al³⁺ all have 10 electrons, arranged 2,8."
      },
      {
        "title": "Equal electrons do not mean equal sizes",
        "body": "An isoelectronic set has different nuclear charges. The stronger nucleus pulls the shared electron arrangement closer.",
        "example": "Na⁺ and Mg²⁺ both have 10 electrons but do not have equal radii."
      }
    ],
    "questions": [
      {
        "id": "isoelectronic-recognition-guide-1",
        "type": "mcq",
        "prompt": "Na has atomic number 11. How many electrons does Na⁺ have?",
        "options": [
          {
            "value": "a",
            "text": "12"
          },
          {
            "value": "b",
            "text": "1"
          },
          {
            "value": "c",
            "text": "10"
          },
          {
            "value": "d",
            "text": "11"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "10",
        "note": "Na⁺ has lost one electron: 11 − 1 = 10.",
        "topic": "isoelectronic-recognition",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "isoelectronic-recognition-guide-2",
        "type": "mcq",
        "prompt": "O has atomic number 8. How many electrons does O²⁻ have?",
        "options": [
          {
            "value": "a",
            "text": "2"
          },
          {
            "value": "b",
            "text": "10"
          },
          {
            "value": "c",
            "text": "6"
          },
          {
            "value": "d",
            "text": "8"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "10",
        "note": "O²⁻ has gained two electrons: 8 + 2 = 10.",
        "topic": "isoelectronic-recognition",
        "phase": "guided",
        "teachingStep": 2
      },
      {
        "id": "isoelectronic-recognition-guide-3",
        "type": "mcq",
        "prompt": "Which statement defines isoelectronic monatomic species in this unit?",
        "options": [
          {
            "value": "a",
            "text": "The same electron number and electron arrangement"
          },
          {
            "value": "b",
            "text": "The same proton number only"
          },
          {
            "value": "c",
            "text": "The same charge only"
          },
          {
            "value": "d",
            "text": "The same radius only"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "The same electron number and electron arrangement",
        "note": "Their electron numbers and ground-state arrangements match; their nuclei can differ.",
        "topic": "isoelectronic-recognition",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "isoelectronic-recognition-guide-5",
        "type": "mcq",
        "prompt": "F⁻ and Cl⁻ both have charge −1. Are they isoelectronic?",
        "options": [
          {
            "value": "a",
            "text": "Yes: all anions are isoelectronic."
          },
          {
            "value": "b",
            "text": "No: no two ions can be isoelectronic."
          },
          {
            "value": "c",
            "text": "No: F⁻ has 10 electrons and Cl⁻ has 18."
          },
          {
            "value": "d",
            "text": "Yes: the same charge guarantees the same electron number."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "No: F⁻ has 10 electrons and Cl⁻ has 18.",
        "note": "Equal charge is not enough. Count electrons using proton number and charge.",
        "topic": "isoelectronic-recognition",
        "phase": "guided",
        "teachingStep": 4
      },
      {
        "id": "isoelectronic-recognition-count-03",
        "type": "mcq",
        "prompt": "Mg has atomic number 12. How many electrons does Mg²⁺ have?",
        "options": [
          {
            "value": "a",
            "text": "2"
          },
          {
            "value": "b",
            "text": "10"
          },
          {
            "value": "c",
            "text": "12"
          },
          {
            "value": "d",
            "text": "14"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "10",
        "note": "Mg²⁺ has 12 protons. It has lost 2 electron(s): 12 − 2 = 10.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "electronCount": {
          "symbol": "Mg²⁺",
          "element": "Mg",
          "protons": 12,
          "electrons": 10,
          "charge": 2
        }
      },
      {
        "id": "isoelectronic-recognition-count-04",
        "type": "mcq",
        "prompt": "Al has atomic number 13. How many electrons does Al³⁺ have?",
        "options": [
          {
            "value": "a",
            "text": "10"
          },
          {
            "value": "b",
            "text": "13"
          },
          {
            "value": "c",
            "text": "16"
          },
          {
            "value": "d",
            "text": "3"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "10",
        "note": "Al³⁺ has 13 protons. It has lost 3 electron(s): 13 − 3 = 10.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "electronCount": {
          "symbol": "Al³⁺",
          "element": "Al",
          "protons": 13,
          "electrons": 10,
          "charge": 3
        }
      },
      {
        "id": "isoelectronic-recognition-count-09",
        "type": "mcq",
        "prompt": "Ca has atomic number 20. How many electrons does Ca²⁺ have?",
        "options": [
          {
            "value": "a",
            "text": "20"
          },
          {
            "value": "b",
            "text": "22"
          },
          {
            "value": "c",
            "text": "2"
          },
          {
            "value": "d",
            "text": "18"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "18",
        "note": "Ca²⁺ has 20 protons. It has lost 2 electron(s): 20 − 2 = 18.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "electronCount": {
          "symbol": "Ca²⁺",
          "element": "Ca",
          "protons": 20,
          "electrons": 18,
          "charge": 2
        }
      },
      {
        "id": "isoelectronic-recognition-count-11",
        "type": "mcq",
        "prompt": "S has atomic number 16. How many electrons does S²⁻ have?",
        "options": [
          {
            "value": "a",
            "text": "14"
          },
          {
            "value": "b",
            "text": "2"
          },
          {
            "value": "c",
            "text": "18"
          },
          {
            "value": "d",
            "text": "16"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "18",
        "note": "S²⁻ has 16 protons. It has gained 2 electron(s): 16 + 2 = 18.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "electronCount": {
          "symbol": "S²⁻",
          "element": "S",
          "protons": 16,
          "electrons": 18,
          "charge": -2
        }
      },
      {
        "id": "isoelectronic-recognition-pair-01",
        "type": "mcq",
        "prompt": "Are O²⁻ (Z = 8) and Mg²⁺ (Z = 12) isoelectronic?",
        "options": [
          {
            "value": "a",
            "text": "Yes"
          },
          {
            "value": "b",
            "text": "No"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Yes",
        "note": "O²⁻ has 10 electrons; Mg²⁺ has 10. Both have the same ground-state electron arrangement.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "isoelectronicCheck": [
          {
            "symbol": "O²⁻",
            "element": "O",
            "protons": 8,
            "electrons": 10,
            "charge": -2
          },
          {
            "symbol": "Mg²⁺",
            "element": "Mg",
            "protons": 12,
            "electrons": 10,
            "charge": 2
          }
        ]
      },
      {
        "id": "isoelectronic-recognition-pair-02",
        "type": "mcq",
        "prompt": "Are Na⁺ (Z = 11) and K⁺ (Z = 19) isoelectronic?",
        "options": [
          {
            "value": "a",
            "text": "No"
          },
          {
            "value": "b",
            "text": "Yes"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "No",
        "note": "Na⁺ has 10 electrons; K⁺ has 18. Their electron counts differ, so they are not isoelectronic.",
        "topic": "isoelectronic-recognition",
        "phase": "practice",
        "isoelectronicCheck": [
          {
            "symbol": "Na⁺",
            "element": "Na",
            "protons": 11,
            "electrons": 10,
            "charge": 1
          },
          {
            "symbol": "K⁺",
            "element": "K",
            "protons": 19,
            "electrons": 18,
            "charge": 1
          }
        ]
      }
    ]
  },
  {
    "id": "isoelectronic-size",
    "title": "Isoelectronic · compare radii",
    "description": "For equal electron arrangements, more protons means a smaller radius.",
    "studyNotes": [
      {
        "title": "Check before comparing",
        "body": "First verify the electron counts. Only then apply the isoelectronic comparison rule.",
        "example": "Na⁺: 11 − 1 = 10. Mg²⁺: 12 − 2 = 10."
      },
      {
        "title": "Use proton number",
        "body": "In an isoelectronic series, electron arrangement and shielding are broadly comparable. More protons produce stronger nuclear attraction and a smaller radius.",
        "example": "O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺."
      },
      {
        "title": "Do not use ion charge alone",
        "body": "For isoelectronic ions, compare actual proton numbers. The shortcut about nuclear charge is conditional on equal electron arrangements.",
        "example": "K⁺ is larger than Na⁺ despite having more protons because they are not isoelectronic."
      }
    ],
    "questions": [
      {
        "id": "isoelectronic-size-guide-1",
        "type": "mcq",
        "prompt": "Na⁺ and Mg²⁺ each have 10 electrons. Which has more protons?",
        "options": [
          {
            "value": "a",
            "text": "Mg²⁺ (12)"
          },
          {
            "value": "b",
            "text": "Na⁺ (11)"
          },
          {
            "value": "c",
            "text": "Both have 10 protons."
          },
          {
            "value": "d",
            "text": "Both have 2 protons."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Mg²⁺ (12)",
        "note": "Mg has atomic number 12; Na has atomic number 11. Ion formation does not change these numbers.",
        "topic": "isoelectronic-size",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "isoelectronic-size-guide-3",
        "type": "pair_choice",
        "prompt": "Which is smaller: Na⁺ or Mg²⁺?",
        "options": [
          {
            "value": "Mg²⁺",
            "text": "Mg²⁺"
          },
          {
            "value": "Na⁺",
            "text": "Na⁺"
          }
        ],
        "answers": [
          "Mg²⁺"
        ],
        "display": "Mg²⁺",
        "note": "Both have 10 electrons, but Mg²⁺ has more protons, so it is smaller.",
        "topic": "isoelectronic-size",
        "phase": "guided",
        "teachingStep": 2,
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-guide-4",
        "type": "pair_choice",
        "prompt": "O²⁻ and F⁻ each have 10 electrons. Which is larger?",
        "options": [
          {
            "value": "O²⁻",
            "text": "O²⁻"
          },
          {
            "value": "F⁻",
            "text": "F⁻"
          }
        ],
        "answers": [
          "O²⁻"
        ],
        "display": "O²⁻",
        "note": "O²⁻ has 8 protons and F⁻ has 9. The weaker nuclear attraction makes O²⁻ larger.",
        "topic": "isoelectronic-size",
        "phase": "guided",
        "teachingStep": 3,
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-guide-5",
        "type": "mcq",
        "prompt": "Can the isoelectronic rule be used directly for Na⁺ and K⁺?",
        "options": [
          {
            "value": "a",
            "text": "No: their electron numbers differ."
          },
          {
            "value": "b",
            "text": "Yes: both have charge +1."
          },
          {
            "value": "c",
            "text": "Yes: all ions have 10 electrons."
          },
          {
            "value": "d",
            "text": "No: they have different mass numbers."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "No: their electron numbers differ.",
        "note": "Na⁺ has 10 electrons; K⁺ has 18. Use their same-group shell-count comparison instead.",
        "topic": "isoelectronic-size",
        "phase": "guided",
        "teachingStep": 4
      },
      {
        "id": "isoelectronic-size-practice-04",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Na⁺ or F⁻?",
        "answers": [
          "Na⁺"
        ],
        "display": "Na⁺",
        "note": "Both ions have 10 electrons. Na⁺ has 11 protons; F⁻ has 9. F⁻ has fewer protons, weaker nuclear attraction and the larger radius.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "Na⁺",
              "element": "Na",
              "protons": 11,
              "electrons": 10,
              "charge": 1
            },
            {
              "symbol": "F⁻",
              "element": "F",
              "protons": 9,
              "electrons": 10,
              "charge": -1
            }
          ],
          "larger": "F⁻"
        },
        "options": [
          {
            "value": "Na⁺",
            "text": "Na⁺"
          },
          {
            "value": "F⁻",
            "text": "F⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-practice-05",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: O²⁻ or Mg²⁺?",
        "answers": [
          "O²⁻"
        ],
        "display": "O²⁻",
        "note": "Both ions have 10 electrons. O²⁻ has 8 protons; Mg²⁺ has 12. O²⁻ has fewer protons, weaker nuclear attraction and the larger radius.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "O²⁻",
              "element": "O",
              "protons": 8,
              "electrons": 10,
              "charge": -2
            },
            {
              "symbol": "Mg²⁺",
              "element": "Mg",
              "protons": 12,
              "electrons": 10,
              "charge": 2
            }
          ],
          "larger": "O²⁻"
        },
        "options": [
          {
            "value": "O²⁻",
            "text": "O²⁻"
          },
          {
            "value": "Mg²⁺",
            "text": "Mg²⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-practice-09",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: K⁺ or Ca²⁺?",
        "answers": [
          "K⁺"
        ],
        "display": "K⁺",
        "note": "Both ions have 18 electrons. K⁺ has 19 protons; Ca²⁺ has 20. K⁺ has fewer protons, weaker nuclear attraction and the larger radius.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "K⁺",
              "element": "K",
              "protons": 19,
              "electrons": 18,
              "charge": 1
            },
            {
              "symbol": "Ca²⁺",
              "element": "Ca",
              "protons": 20,
              "electrons": 18,
              "charge": 2
            }
          ],
          "larger": "K⁺"
        },
        "options": [
          {
            "value": "K⁺",
            "text": "K⁺"
          },
          {
            "value": "Ca²⁺",
            "text": "Ca²⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-practice-10",
        "type": "pair_choice",
        "prompt": "Which has the smaller radius: Cl⁻ or S²⁻?",
        "answers": [
          "Cl⁻"
        ],
        "display": "Cl⁻",
        "note": "Both ions have 18 electrons. Cl⁻ has 17 protons; S²⁻ has 16. S²⁻ has fewer protons, weaker nuclear attraction and the larger radius.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            },
            {
              "symbol": "S²⁻",
              "element": "S",
              "protons": 16,
              "electrons": 18,
              "charge": -2
            }
          ],
          "larger": "S²⁻"
        },
        "options": [
          {
            "value": "Cl⁻",
            "text": "Cl⁻"
          },
          {
            "value": "S²⁻",
            "text": "S²⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "isoelectronic-size-practice-15",
        "type": "mcq",
        "prompt": "Which order is correct, from largest to smallest radius?",
        "options": [
          {
            "value": "a",
            "text": "F⁻ > O²⁻ > Na⁺"
          },
          {
            "value": "b",
            "text": "O²⁻ > Na⁺ > F⁻"
          },
          {
            "value": "c",
            "text": "O²⁻ > F⁻ > Na⁺"
          },
          {
            "value": "d",
            "text": "Na⁺ > F⁻ > O²⁻"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "O²⁻ > F⁻ > Na⁺",
        "note": "All have 10 electrons. In largest-to-smallest order, proton number increases: O²⁻: 8, F⁻: 9, Na⁺: 11. Stronger nuclear attraction contracts the electron cloud.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "O²⁻",
              "element": "O",
              "protons": 8,
              "electrons": 10,
              "charge": -2
            },
            {
              "symbol": "F⁻",
              "element": "F",
              "protons": 9,
              "electrons": 10,
              "charge": -1
            },
            {
              "symbol": "Na⁺",
              "element": "Na",
              "protons": 11,
              "electrons": 10,
              "charge": 1
            }
          ],
          "descending": [
            "O²⁻",
            "F⁻",
            "Na⁺"
          ]
        }
      },
      {
        "id": "isoelectronic-size-practice-18",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "Cl⁻ < K⁺ < Ca²⁺"
          },
          {
            "value": "b",
            "text": "K⁺ < Ca²⁺ < Cl⁻"
          },
          {
            "value": "c",
            "text": "Ca²⁺ < Cl⁻ < K⁺"
          },
          {
            "value": "d",
            "text": "Ca²⁺ < K⁺ < Cl⁻"
          }
        ],
        "answers": [
          "d"
        ],
        "display": "Ca²⁺ < K⁺ < Cl⁻",
        "note": "All have 18 electrons. In largest-to-smallest order, proton number increases: Cl⁻: 17, K⁺: 19, Ca²⁺: 20. Stronger nuclear attraction contracts the electron cloud.",
        "topic": "isoelectronic-size",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            },
            {
              "symbol": "K⁺",
              "element": "K",
              "protons": 19,
              "electrons": 18,
              "charge": 1
            },
            {
              "symbol": "Ca²⁺",
              "element": "Ca",
              "protons": 20,
              "electrons": 18,
              "charge": 2
            }
          ],
          "descending": [
            "Cl⁻",
            "K⁺",
            "Ca²⁺"
          ]
        }
      }
    ]
  },
  {
    "id": "radius-mixed",
    "title": "Mixed comparisons · choose your rule",
    "description": "Select the right rule before comparing or ordering radii.",
    "studyNotes": [
      {
        "title": "A decision route",
        "body": "1. Atom and its own ion? Track electron loss/gain. 2. Same group and charge? Compare shells. 3. Same-period atoms? Compare nuclear attraction. 4. Isoelectronic ions? Compare proton number.",
        "example": "For Mg²⁺ and O²⁻, count 10 electrons each, then compare 12 and 8 protons."
      },
      {
        "title": "A change across Period 3 ions",
        "body": "Na⁺, Mg²⁺ and Al³⁺ have 10 electrons. P³⁻, S²⁻ and Cl⁻ have 18. The jump to an extra occupied shell means one uninterrupted decreasing trend is inappropriate.",
        "example": "Use Al³⁺ < P³⁻ to recognise the shell-count jump; compare members within each isoelectronic set separately."
      }
    ],
    "questions": [
      {
        "id": "radius-mixed-guide-2",
        "type": "mcq",
        "prompt": "For O²⁻ and Mg²⁺, what should you check first?",
        "options": [
          {
            "value": "a",
            "text": "Whether both charges are positive"
          },
          {
            "value": "b",
            "text": "Whether both symbols have one letter"
          },
          {
            "value": "c",
            "text": "Whether their electron counts are equal"
          },
          {
            "value": "d",
            "text": "Whether their masses are equal"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Whether their electron counts are equal",
        "note": "O²⁻ and Mg²⁺ each have 10 electrons. Then compare their proton numbers.",
        "topic": "radius-mixed",
        "phase": "guided",
        "teachingStep": 1
      },
      {
        "id": "radius-mixed-guide-3",
        "type": "mcq",
        "prompt": "Why is P³⁻ much larger than Al³⁺ in the Period 3 simple-ion comparison?",
        "options": [
          {
            "value": "a",
            "text": "Negative ions have no nuclear attraction."
          },
          {
            "value": "b",
            "text": "P³⁻ has three occupied shells; Al³⁺ has two."
          },
          {
            "value": "c",
            "text": "P³⁻ has fewer protons than Al³⁺."
          },
          {
            "value": "d",
            "text": "All Period 3 ions have the same electron arrangement."
          }
        ],
        "answers": [
          "b"
        ],
        "display": "P³⁻ has three occupied shells; Al³⁺ has two.",
        "note": "Al³⁺ has 10 electrons (2,8); P³⁻ has 18 (2,8,8). The extra occupied shell produces a size jump.",
        "topic": "radius-mixed",
        "phase": "guided",
        "teachingStep": 2
      },
      {
        "id": "radius-mixed-guide-4",
        "type": "mcq",
        "prompt": "Which statement is safe to use?",
        "options": [
          {
            "value": "a",
            "text": "In an isoelectronic series, greater proton number gives a smaller radius."
          },
          {
            "value": "b",
            "text": "Every positive ion is smaller than every negative ion."
          },
          {
            "value": "c",
            "text": "More electrons always means a larger radius."
          },
          {
            "value": "d",
            "text": "More protons always means a smaller radius."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "In an isoelectronic series, greater proton number gives a smaller radius.",
        "note": "Electron arrangement and shell count must be controlled before using the nuclear-charge comparison.",
        "topic": "radius-mixed",
        "phase": "guided",
        "teachingStep": 3
      },
      {
        "id": "radius-mixed-practice-01",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Na or K?",
        "answers": [
          "K"
        ],
        "display": "K",
        "note": "K has an additional occupied shell compared with Na.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-group",
          "species": [
            {
              "symbol": "Na",
              "element": "Na",
              "protons": 11,
              "electrons": 11,
              "charge": 0
            },
            {
              "symbol": "K",
              "element": "K",
              "protons": 19,
              "electrons": 19,
              "charge": 0
            }
          ],
          "larger": "K"
        },
        "options": [
          {
            "value": "Na",
            "text": "Na"
          },
          {
            "value": "K",
            "text": "K"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "radius-mixed-practice-03",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Cl or Cl⁻?",
        "answers": [
          "Cl⁻"
        ],
        "display": "Cl⁻",
        "note": "The added electron increases repulsion without changing proton number.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            },
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            }
          ],
          "larger": "Cl⁻"
        },
        "options": [
          {
            "value": "Cl",
            "text": "Cl"
          },
          {
            "value": "Cl⁻",
            "text": "Cl⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "radius-mixed-practice-07",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Ca²⁺ or K⁺?",
        "answers": [
          "K⁺"
        ],
        "display": "K⁺",
        "note": "Both have 18 electrons; K⁺ has 19 protons and Ca²⁺ has 20.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "Ca²⁺",
              "element": "Ca",
              "protons": 20,
              "electrons": 18,
              "charge": 2
            },
            {
              "symbol": "K⁺",
              "element": "K",
              "protons": 19,
              "electrons": 18,
              "charge": 1
            }
          ],
          "larger": "K⁺"
        },
        "options": [
          {
            "value": "Ca²⁺",
            "text": "Ca²⁺"
          },
          {
            "value": "K⁺",
            "text": "K⁺"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "radius-mixed-practice-09",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: Si or Cl?",
        "answers": [
          "Si"
        ],
        "display": "Si",
        "note": "Both have three occupied shells; Cl has greater nuclear attraction and is smaller.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "atomic-period",
          "species": [
            {
              "symbol": "Si",
              "element": "Si",
              "protons": 14,
              "electrons": 14,
              "charge": 0
            },
            {
              "symbol": "Cl",
              "element": "Cl",
              "protons": 17,
              "electrons": 17,
              "charge": 0
            }
          ],
          "larger": "Si"
        },
        "options": [
          {
            "value": "Si",
            "text": "Si"
          },
          {
            "value": "Cl",
            "text": "Cl"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "radius-mixed-practice-11",
        "type": "pair_choice",
        "prompt": "Which has the larger radius: S or S²⁻?",
        "answers": [
          "S²⁻"
        ],
        "display": "S²⁻",
        "note": "S²⁻ has two extra electrons in the same outer shell, increasing repulsion.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "own-ion",
          "species": [
            {
              "symbol": "S",
              "element": "S",
              "protons": 16,
              "electrons": 16,
              "charge": 0
            },
            {
              "symbol": "S²⁻",
              "element": "S",
              "protons": 16,
              "electrons": 18,
              "charge": -2
            }
          ],
          "larger": "S²⁻"
        },
        "options": [
          {
            "value": "S",
            "text": "S"
          },
          {
            "value": "S²⁻",
            "text": "S²⁻"
          }
        ],
        "instructions": "Tap one particle to answer."
      },
      {
        "id": "radius-mixed-practice-14",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "Na⁺ < Al³⁺ < O²⁻"
          },
          {
            "value": "b",
            "text": "Al³⁺ < O²⁻ < Na⁺"
          },
          {
            "value": "c",
            "text": "Al³⁺ < Na⁺ < O²⁻"
          },
          {
            "value": "d",
            "text": "O²⁻ < Na⁺ < Al³⁺"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Al³⁺ < Na⁺ < O²⁻",
        "note": "All have 10 electrons. Increasing proton number gives O²⁻ > Na⁺ > Al³⁺.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "isoelectronic",
          "species": [
            {
              "symbol": "O²⁻",
              "element": "O",
              "protons": 8,
              "electrons": 10,
              "charge": -2
            },
            {
              "symbol": "Na⁺",
              "element": "Na",
              "protons": 11,
              "electrons": 10,
              "charge": 1
            },
            {
              "symbol": "Al³⁺",
              "element": "Al",
              "protons": 13,
              "electrons": 10,
              "charge": 3
            }
          ],
          "descending": [
            "O²⁻",
            "Na⁺",
            "Al³⁺"
          ]
        }
      },
      {
        "id": "radius-mixed-practice-16",
        "type": "mcq",
        "prompt": "Which order is correct, from smallest to largest radius?",
        "options": [
          {
            "value": "a",
            "text": "Li⁺ < F⁻ < Cl⁻"
          },
          {
            "value": "b",
            "text": "Cl⁻ < F⁻ < Li⁺"
          },
          {
            "value": "c",
            "text": "F⁻ < Li⁺ < Cl⁻"
          },
          {
            "value": "d",
            "text": "Li⁺ < Cl⁻ < F⁻"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Li⁺ < F⁻ < Cl⁻",
        "note": "Cl⁻ has three occupied shells, F⁻ has two, and Li⁺ has one. The large shell-count differences give this ordering.",
        "topic": "radius-mixed",
        "phase": "practice",
        "comparison": {
          "rule": "shell-count",
          "species": [
            {
              "symbol": "Cl⁻",
              "element": "Cl",
              "protons": 17,
              "electrons": 18,
              "charge": -1
            },
            {
              "symbol": "F⁻",
              "element": "F",
              "protons": 9,
              "electrons": 10,
              "charge": -1
            },
            {
              "symbol": "Li⁺",
              "element": "Li",
              "protons": 3,
              "electrons": 2,
              "charge": 1
            }
          ],
          "descending": [
            "Cl⁻",
            "F⁻",
            "Li⁺"
          ]
        }
      }
    ]
  }
];
