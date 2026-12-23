// Original Chemingo IE bank; keep answer keys on the server.
export const metadata = {
  "id": "ionisation",
  "title": "Ionisation Energy",
  "version": 1,
  "language": "en",
  "audience": "Foundation-level Cambridge International AS Chemistry",
  "scope": "9701 (2025–2027) 1.4.1–1.4.8; ground-state atoms/ions, hydrogen to krypton only.",
  "assessment": "MCQ/text/equation answers are automatically marked. Free short answers receive a model answer and marking points; stored as ungraded, excluded from automatic accuracy.",
  "sourceDeck": {
    "path": "/Users/tsinglan-school/Desktop/QLS/AS/1 Atomic structure/New 1.4 Ionisation energy.pptx",
    "slides": [
      16,
      17,
      18,
      19,
      21,
      22,
      23,
      24,
      25,
      27,
      29
    ]
  },
  "sources": [
    {
      "title": "Cambridge 9701 syllabus 2025–2027, section 1.4 and data section",
      "url": "https://pastpapers.co/caie/A-Level/Chemistry-9701/Syllabus%20%26%20Specimen/9701_y25-27_sy.pdf"
    }
  ]
};
export const levels = [
  {
    "id": "ie-meaning",
    "title": "What is first ionisation energy?",
    "description": "Build the definition one piece at a time.",
    "studyNotes": [
      {
        "title": "Remove an electron",
        "body": "Ionisation here means removing an electron, not adding one. The attraction to the positive nucleus must be overcome.",
        "example": "Na(g) → Na⁺(g) + e⁻"
      },
      {
        "title": "The full first-IE definition",
        "body": "First ionisation energy is the energy required to remove one electron from each atom in one mole of gaseous atoms, forming one mole of gaseous 1+ ions. All species start in their ground state.",
        "example": "Remember: energy; one electron from each atom; one mole; gaseous atoms; gaseous 1+ ions."
      },
      {
        "title": "Units and sign",
        "body": "Molar ionisation energies are positive and are normally expressed in kJ mol⁻¹. Energy is supplied to separate an electron from the nucleus.",
        "example": "The equation shows one particle; the molar value refers to one mole of such events."
      }
    ],
    "sourceSlides": [
      16
    ],
    "syllabus": [
      1,
      2,
      5
    ],
    "questions": [
      {
        "id": "ie-meaning-01",
        "type": "mcq",
        "prompt": "In first ionisation, an atom:",
        "display": "Loses one electron",
        "note": "An electron is removed; the nucleus is unchanged.",
        "phase": "guided",
        "syllabus": [
          1,
          2,
          5
        ],
        "teachingStep": 1,
        "options": [
          {
            "value": "a",
            "text": "Gains one electron"
          },
          {
            "value": "b",
            "text": "Loses one proton"
          },
          {
            "value": "c",
            "text": "Gains one neutron"
          },
          {
            "value": "d",
            "text": "Loses one electron"
          }
        ],
        "answers": [
          "d"
        ]
      },
      {
        "id": "ie-meaning-02",
        "type": "text",
        "prompt": "In the IE₁ definition, atoms must be in the ____ state.",
        "display": "gaseous",
        "note": "Use gaseous atoms, not solid or aqueous atoms.",
        "phase": "guided",
        "syllabus": [
          1,
          2,
          5
        ],
        "teachingStep": 2,
        "answers": [
          "gaseous",
          "gas"
        ]
      },
      {
        "id": "ie-meaning-03",
        "type": "text",
        "prompt": "First IE removes one electron from each atom in ____ mole of atoms.",
        "display": "one",
        "note": "The definition describes one electron per atom in one mole of gaseous atoms.",
        "phase": "guided",
        "syllabus": [
          1,
          2,
          5
        ],
        "teachingStep": 3,
        "answers": [
          "one",
          "1"
        ]
      },
      {
        "id": "ie-meaning-04",
        "type": "mcq",
        "prompt": "Which equation represents the first ionisation of sodium?",
        "display": "Na(g) → Na⁺(g) + e⁻",
        "note": "The starting species must be a gaseous atom; one electron is lost.",
        "phase": "practice",
        "syllabus": [
          1,
          2,
          5
        ],
        "options": [
          {
            "value": "a",
            "text": "Na(g) → Na⁺(g) + e⁻"
          },
          {
            "value": "b",
            "text": "Na(s) → Na⁺(g) + e⁻"
          },
          {
            "value": "c",
            "text": "Na⁺(g) → Na²⁺(g) + e⁻"
          },
          {
            "value": "d",
            "text": "Na(g) + e⁻ → Na⁻(g)"
          }
        ],
        "answers": [
          "a"
        ]
      },
      {
        "id": "ie-meaning-05",
        "type": "text",
        "prompt": "Complete: Mg(g) → ____ + e⁻. Include the state symbol.",
        "display": "Mg⁺(g)",
        "note": "Losing one electron from a neutral Mg atom forms gaseous Mg⁺.",
        "phase": "practice",
        "syllabus": [
          1,
          2,
          5
        ],
        "answers": [
          "Mg⁺(g)",
          "Mg+(g)",
          "Mg^+(g)",
          "Mg1+(g)"
        ]
      },
      {
        "id": "ie-meaning-06",
        "type": "mcq",
        "prompt": "What is the usual unit of molar ionisation energy?",
        "display": "kJ mol⁻¹",
        "note": "It is energy per mole of electron-removal events.",
        "phase": "practice",
        "syllabus": [
          1,
          2,
          5
        ],
        "options": [
          {
            "value": "a",
            "text": "g mol⁻¹"
          },
          {
            "value": "b",
            "text": "dm³ mol⁻¹"
          },
          {
            "value": "c",
            "text": "kJ mol⁻¹"
          },
          {
            "value": "d",
            "text": "mol dm⁻³"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-meaning-07",
        "type": "text",
        "prompt": "Energy must be supplied for ionisation, so IE values are ____.",
        "display": "positive",
        "note": "Removing an electron requires energy to overcome its attraction to the nucleus.",
        "phase": "practice",
        "syllabus": [
          1,
          2,
          5
        ],
        "answers": [
          "positive",
          "+"
        ]
      },
      {
        "id": "ie-meaning-08",
        "type": "short_answer",
        "prompt": "Define first ionisation energy.",
        "display": "The energy required to remove one electron from each atom in one mole of gaseous atoms to form one mole of gaseous 1+ ions.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          1,
          2,
          5
        ],
        "markingPoints": [
          "Energy required to remove one electron from each atom.",
          "One mole of gaseous atoms.",
          "Formation of one mole of gaseous 1+ ions."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Start: The energy required to remove…"
      }
    ]
  },
  {
    "id": "ie-attraction",
    "title": "What controls IE?",
    "description": "Link nuclear charge, distance and shielding to electron removal.",
    "studyNotes": [
      {
        "title": "Attraction",
        "body": "The positive nucleus attracts negatively charged electrons. Stronger attraction means more energy is required to remove an electron.",
        "example": "Stronger attraction → higher IE."
      },
      {
        "title": "Compare one factor at a time",
        "body": "At comparable distance and shielding, greater nuclear charge increases attraction. Greater electron–nucleus distance or greater shielding reduces attraction.",
        "example": "More inner-shell shielding → weaker attraction → lower IE, if other factors are comparable."
      },
      {
        "title": "Keep the nucleus fixed during ionisation",
        "body": "Removing an electron does not change proton number. A more positively charged ion attracts its remaining electrons more strongly.",
        "example": "Mg and Mg⁺ both have 12 protons."
      }
    ],
    "sourceSlides": [
      17,
      18,
      19
    ],
    "syllabus": [
      4,
      5,
      6
    ],
    "questions": [
      {
        "id": "ie-attraction-01",
        "type": "mcq",
        "prompt": "What attraction must be overcome during ionisation?",
        "display": "Attraction between the nucleus and the electron",
        "note": "Ionisation separates a negative electron from a positive nucleus.",
        "phase": "guided",
        "syllabus": [
          4,
          5,
          6
        ],
        "teachingStep": 1,
        "options": [
          {
            "value": "a",
            "text": "Attraction between two neutrons"
          },
          {
            "value": "b",
            "text": "Attraction between two nuclei"
          },
          {
            "value": "c",
            "text": "Attraction between two positive ions"
          },
          {
            "value": "d",
            "text": "Attraction between the nucleus and the electron"
          }
        ],
        "answers": [
          "d"
        ]
      },
      {
        "id": "ie-attraction-02",
        "type": "text",
        "prompt": "Stronger attraction to the removed electron means a ____ IE.",
        "display": "higher",
        "note": "More energy is needed to overcome stronger attraction.",
        "phase": "guided",
        "syllabus": [
          4,
          5,
          6
        ],
        "teachingStep": 2,
        "answers": [
          "higher",
          "greater",
          "larger"
        ]
      },
      {
        "id": "ie-attraction-03",
        "type": "mcq",
        "prompt": "What is shielding by inner electrons?",
        "display": "Inner electrons reduce the nuclear attraction felt by an outer electron.",
        "note": "Inner electrons screen an outer electron from part of the nuclear charge.",
        "phase": "guided",
        "syllabus": [
          4,
          5,
          6
        ],
        "teachingStep": 3,
        "options": [
          {
            "value": "a",
            "text": "The nucleus loses all its protons."
          },
          {
            "value": "b",
            "text": "Inner electrons reduce the nuclear attraction felt by an outer electron."
          },
          {
            "value": "c",
            "text": "Neutrons remove the nuclear charge."
          },
          {
            "value": "d",
            "text": "Outer electrons turn into protons."
          }
        ],
        "answers": [
          "b"
        ]
      },
      {
        "id": "ie-attraction-04",
        "type": "text",
        "prompt": "If distance and shielding are comparable, increasing nuclear charge makes IE ____.",
        "display": "higher",
        "note": "The stronger positive nucleus holds the electron more strongly.",
        "phase": "practice",
        "syllabus": [
          4,
          5,
          6
        ],
        "answers": [
          "higher",
          "greater",
          "larger",
          "increase"
        ]
      },
      {
        "id": "ie-attraction-05",
        "type": "text",
        "prompt": "If other factors are comparable, moving an electron further from the nucleus makes it ____ to remove.",
        "display": "easier",
        "note": "Greater distance reduces nuclear attraction.",
        "phase": "practice",
        "syllabus": [
          4,
          5,
          6
        ],
        "answers": [
          "easier"
        ]
      },
      {
        "id": "ie-attraction-06",
        "type": "mcq",
        "prompt": "If other factors are comparable, greater shielding gives:",
        "display": "Lower IE",
        "note": "Greater shielding weakens the attraction to the outer electron.",
        "phase": "practice",
        "syllabus": [
          4,
          5,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "No nuclear attraction in any atom"
          },
          {
            "value": "b",
            "text": "A negative IE"
          },
          {
            "value": "c",
            "text": "Lower IE"
          },
          {
            "value": "d",
            "text": "Higher IE"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-attraction-07",
        "type": "text",
        "prompt": "Mg has 12 protons. How many protons does Mg⁺ have?",
        "display": "12",
        "note": "Only an electron has been removed; proton number remains unchanged.",
        "phase": "practice",
        "syllabus": [
          4,
          5,
          6
        ],
        "answers": [
          "12",
          "twelve"
        ]
      },
      {
        "id": "ie-attraction-08",
        "type": "short_answer",
        "prompt": "Why does an electron closer to the nucleus usually need more energy to remove, if shielding is comparable?",
        "display": "It experiences stronger attraction to the positive nucleus, so more energy is needed to remove it.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          4,
          5,
          6
        ],
        "markingPoints": [
          "Shorter distance gives stronger nuclear attraction.",
          "More energy is required to overcome this attraction."
        ],
        "marks": 2,
        "assessment": "ungraded-model-answer",
        "hint": "Use: closer → stronger attraction → …"
      }
    ]
  },
  {
    "id": "ie-across",
    "title": "IE across a period",
    "description": "Explain the general increase before learning the exceptions.",
    "studyNotes": [
      {
        "title": "A general trend",
        "body": "First IE generally increases from left to right across a period. It does not increase at every single step.",
        "example": "Na generally has a lower IE₁ than Cl."
      },
      {
        "title": "The reasoning chain",
        "body": "Proton number increases. Electrons enter the same principal shell, with similar inner-shell shielding. Greater effective nuclear attraction holds the outer electron more strongly.",
        "example": "Nuclear charge increases → stronger attraction → more energy required."
      },
      {
        "title": "Use “similar”, not “zero”",
        "body": "Inner-shell shielding changes little across a main-group period. Electrons still repel one another; shielding has not disappeared.",
        "example": "Na and Mg both have the same neon-like inner core."
      }
    ],
    "sourceSlides": [
      17,
      27
    ],
    "syllabus": [
      3,
      5,
      6
    ],
    "questions": [
      {
        "id": "ie-across-01",
        "type": "text",
        "prompt": "First IE generally ____ across a period from left to right.",
        "display": "increases",
        "note": "There is a general rise, with specific dips at the subshell and electron-pairing exceptions.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 1,
        "answers": [
          "increases",
          "increase",
          "rises"
        ]
      },
      {
        "id": "ie-across-02",
        "type": "mcq",
        "prompt": "Across Period 3, added electrons mainly enter:",
        "display": "The same principal electron shell",
        "note": "From Na to Ar the outer electrons are added to shell 3.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 2,
        "options": [
          {
            "value": "a",
            "text": "The nucleus"
          },
          {
            "value": "b",
            "text": "No occupied shell"
          },
          {
            "value": "c",
            "text": "The same principal electron shell"
          },
          {
            "value": "d",
            "text": "A new principal shell for every element"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-across-03",
        "type": "text",
        "prompt": "Across a period, inner-shell shielding stays approximately ____.",
        "display": "similar",
        "note": "The inner occupied shells remain the same; this does not mean there is no shielding.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 3,
        "answers": [
          "similar",
          "constant",
          "the same",
          "unchanged"
        ]
      },
      {
        "id": "ie-across-04",
        "type": "text",
        "prompt": "Which has the higher IE₁: Na or Mg? ____",
        "display": "Mg",
        "note": "Mg has greater nuclear charge, similar inner shielding and the same outer principal shell.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "Mg",
          "magnesium"
        ]
      },
      {
        "id": "ie-across-05",
        "type": "text",
        "prompt": "Which has the higher IE₁: Si or P? ____",
        "display": "P",
        "note": "Both remove a 3p electron; increasing nuclear attraction gives P a higher first IE.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "P",
          "phosphorus"
        ]
      },
      {
        "id": "ie-across-06",
        "type": "mcq",
        "prompt": "Which claim is correct?",
        "display": "IE₁ generally increases across a period, with exceptions.",
        "note": "The overall trend includes the Be/B, N/O, Mg/Al and P/S dips.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "Shielding is zero across a period."
          },
          {
            "value": "b",
            "text": "Every new element starts a new electron shell."
          },
          {
            "value": "c",
            "text": "IE₁ generally increases across a period, with exceptions."
          },
          {
            "value": "d",
            "text": "IE₁ always increases at every step."
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-across-07",
        "type": "text",
        "prompt": "Complete: nuclear charge increases → stronger attraction → ____ energy is needed.",
        "display": "more",
        "note": "A stronger nuclear attraction makes removal harder.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "more",
          "greater"
        ]
      },
      {
        "id": "ie-across-08",
        "type": "short_answer",
        "prompt": "Explain why Mg has a higher first IE than Na.",
        "display": "Mg has greater nuclear charge. The outer electrons occupy the same principal shell and experience similar inner-shell shielding, so Mg attracts its outer electron more strongly and more energy is needed.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "markingPoints": [
          "Mg has greater nuclear charge.",
          "Same principal shell and similar inner-shell shielding.",
          "Stronger attraction means more energy is required."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Use: nuclear charge → shell/shielding → attraction → energy."
      }
    ]
  },
  {
    "id": "ie-down",
    "title": "IE down a group",
    "description": "Explain why extra shells outweigh the greater nuclear charge.",
    "studyNotes": [
      {
        "title": "A general decrease",
        "body": "First IE generally decreases down a group. Atoms gain occupied shells; the outer electron is further away and more shielded.",
        "example": "Li has a higher IE₁ than Na; Na has a higher IE₁ than K."
      },
      {
        "title": "Resolve the apparent conflict",
        "body": "Nuclear charge increases down the group too. Increased distance and shielding outweigh this, so attraction to the removed outer electron is weaker.",
        "example": "Do not explain the decrease by claiming that proton number falls."
      }
    ],
    "sourceSlides": [
      18,
      19
    ],
    "syllabus": [
      3,
      5,
      6
    ],
    "questions": [
      {
        "id": "ie-down-01",
        "type": "text",
        "prompt": "First IE generally ____ down a group.",
        "display": "decreases",
        "note": "An outer electron is generally easier to remove further down the group.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 1,
        "answers": [
          "decreases",
          "decrease",
          "falls"
        ]
      },
      {
        "id": "ie-down-02",
        "type": "text",
        "prompt": "Down a group, the outer electron is ____ from the nucleus.",
        "display": "further",
        "note": "An additional occupied shell increases the outer-electron distance.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 2,
        "answers": [
          "further",
          "farther",
          "further away"
        ]
      },
      {
        "id": "ie-down-03",
        "type": "mcq",
        "prompt": "Down a group, inner-shell shielding generally:",
        "display": "Increases",
        "note": "Additional inner occupied shells increase shielding.",
        "phase": "guided",
        "syllabus": [
          3,
          5,
          6
        ],
        "teachingStep": 3,
        "options": [
          {
            "value": "a",
            "text": "Removes protons from the nucleus"
          },
          {
            "value": "b",
            "text": "Increases"
          },
          {
            "value": "c",
            "text": "Decreases to zero"
          },
          {
            "value": "d",
            "text": "Remains exactly zero"
          }
        ],
        "answers": [
          "b"
        ]
      },
      {
        "id": "ie-down-04",
        "type": "text",
        "prompt": "Which has the higher IE₁: Li or Na? ____",
        "display": "Li",
        "note": "Li has fewer occupied shells, less shielding and a closer outer electron.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "Li",
          "lithium"
        ]
      },
      {
        "id": "ie-down-05",
        "type": "text",
        "prompt": "Which has the lower IE₁: Mg or Ca? ____",
        "display": "Ca",
        "note": "The removed electron in Ca is further away and more shielded.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "Ca",
          "calcium"
        ]
      },
      {
        "id": "ie-down-06",
        "type": "mcq",
        "prompt": "Why does greater nuclear charge not make K harder to ionise than Na?",
        "display": "The increased distance and shielding outweigh the greater nuclear charge.",
        "note": "The balance of factors, not proton number alone, decides the trend.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "K has no nuclear charge."
          },
          {
            "value": "b",
            "text": "K has fewer occupied shells."
          },
          {
            "value": "c",
            "text": "The increased distance and shielding outweigh the greater nuclear charge."
          },
          {
            "value": "d",
            "text": "K has fewer protons than Na."
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-down-07",
        "type": "text",
        "prompt": "Complete: more shielding → ____ attraction → lower IE.",
        "display": "weaker",
        "note": "Weaker attraction means less energy is required to remove the outer electron.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "answers": [
          "weaker",
          "less",
          "reduced"
        ]
      },
      {
        "id": "ie-down-08",
        "type": "short_answer",
        "prompt": "Explain why Na has a lower first IE than Li.",
        "display": "Na has an additional occupied shell. Its outer electron is further from the nucleus and more shielded. These effects outweigh the greater nuclear charge, so attraction is weaker and less energy is required.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          3,
          5,
          6
        ],
        "markingPoints": [
          "Additional occupied shell and greater electron–nucleus distance.",
          "More shielding outweighs the greater nuclear charge.",
          "Weaker attraction means less energy is required."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Use: more shells → distance/shielding → weaker attraction → lower IE."
      }
    ]
  },
  {
    "id": "ie-subshell-dip",
    "title": "Exceptions · a new p subshell",
    "description": "Explain Be/B and Mg/Al using the electron removed.",
    "studyNotes": [
      {
        "title": "Identify the electron",
        "body": "Be ends in 2s²; B ends in 2s²2p¹. Mg ends in 3s²; Al ends in 3s²3p¹. Remove the highest-energy occupied electron first.",
        "example": "The first electron removed from B is in 2p; from Al it is in 3p."
      },
      {
        "title": "Explain the dip",
        "body": "In these comparisons, the p electron is higher in energy and more shielded/less penetrating than the s electron in the same principal shell. It is easier to remove, outweighing the greater nuclear charge.",
        "example": "IE₁(B) < IE₁(Be); IE₁(Al) < IE₁(Mg)."
      },
      {
        "title": "Shell versus subshell",
        "body": "2s and 2p are different subshells of principal shell 2; 3s and 3p belong to shell 3.",
        "example": "Al does not have an extra occupied principal shell compared with Mg."
      }
    ],
    "sourceSlides": [
      21,
      22,
      24
    ],
    "syllabus": [
      3,
      6
    ],
    "questions": [
      {
        "id": "ie-subshell-dip-01",
        "type": "text",
        "prompt": "B: 1s²2s²2p¹. The first removed electron is in the ____ subshell.",
        "display": "2p",
        "note": "The 2p electron is higher in energy than the occupied 2s electrons.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 1,
        "answers": [
          "2p"
        ]
      },
      {
        "id": "ie-subshell-dip-02",
        "type": "mcq",
        "prompt": "Compared with Be’s 2s electron, B’s 2p electron is:",
        "display": "Higher in energy and easier to remove",
        "note": "The 2p electron is less penetrating/more shielded and is more easily removed.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 2,
        "options": [
          {
            "value": "a",
            "text": "A proton"
          },
          {
            "value": "b",
            "text": "Lower in energy and always harder to remove"
          },
          {
            "value": "c",
            "text": "Higher in energy and easier to remove"
          },
          {
            "value": "d",
            "text": "In a completely new principal shell"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-subshell-dip-03",
        "type": "text",
        "prompt": "Which has the lower IE₁: Be or B? ____",
        "display": "B",
        "note": "B loses a higher-energy 2p electron, giving a dip despite its greater nuclear charge.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 3,
        "answers": [
          "B",
          "boron"
        ]
      },
      {
        "id": "ie-subshell-dip-04",
        "type": "text",
        "prompt": "Al: [Ne]3s²3p¹. The first removed electron is in the ____ subshell.",
        "display": "3p",
        "note": "Al loses its 3p electron, whereas Mg loses a 3s electron.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "answers": [
          "3p"
        ]
      },
      {
        "id": "ie-subshell-dip-05",
        "type": "text",
        "prompt": "Which has the higher IE₁: Mg or Al? ____",
        "display": "Mg",
        "note": "Mg’s removed 3s electron is held more strongly than Al’s higher-energy, more shielded 3p electron.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "answers": [
          "Mg",
          "magnesium"
        ]
      },
      {
        "id": "ie-subshell-dip-06",
        "type": "mcq",
        "prompt": "Why is “Al has an extra occupied principal shell” incorrect?",
        "display": "Mg and Al both have three occupied principal shells.",
        "note": "Al adds an electron to a different subshell of the same third principal shell.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "Al has no 3p electron."
          },
          {
            "value": "b",
            "text": "Mg loses a neutron."
          },
          {
            "value": "c",
            "text": "Mg and Al both have three occupied principal shells."
          },
          {
            "value": "d",
            "text": "Mg and Al have the same proton number."
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-subshell-dip-07",
        "type": "text",
        "prompt": "The Be/B and Mg/Al dips involve a change from an s subshell to a ____ subshell.",
        "display": "p",
        "note": "This is a subshell-energy effect, rather than the paired-p-electron explanation.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "answers": [
          "p"
        ]
      },
      {
        "id": "ie-subshell-dip-08",
        "type": "short_answer",
        "prompt": "Explain why Al has a lower first IE than Mg.",
        "display": "Al loses a 3p electron, whereas Mg loses a 3s electron. The 3p electron is higher in energy and more shielded/less penetrating, so it is easier to remove despite Al’s greater nuclear charge.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "markingPoints": [
          "Identify Al 3p versus Mg 3s.",
          "3p electron is higher in energy and more shielded/less penetrating.",
          "Easier removal outweighs the greater nuclear charge."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Start: The electron removed from Al is in…"
      }
    ]
  },
  {
    "id": "ie-pairing-dip",
    "title": "Exceptions · paired electrons",
    "description": "Explain N/O and P/S using repulsion within one orbital.",
    "studyNotes": [
      {
        "title": "Fill p orbitals singly first",
        "body": "A p subshell has three orbitals. In a ground-state p³ arrangement the electrons occupy three separate orbitals with parallel spins; p⁴ contains one pair.",
        "example": "N 2p: [↑] [↑] [↑]; O 2p: [↑↓] [↑] [↑]."
      },
      {
        "title": "Electron-pair repulsion",
        "body": "The removed electron from O comes from a doubly occupied 2p orbital. Repulsion between that pair helps removal. The same reasoning applies to P 3p³ and S 3p⁴.",
        "example": "IE₁(O) < IE₁(N); IE₁(S) < IE₁(P)."
      },
      {
        "title": "Give the mechanism",
        "body": "“Half-filled is stable” alone does not explain the dip. Identify the paired electrons, their repulsion and easier removal.",
        "example": "The nucleus still attracts the removed electron; repulsion does not eliminate that attraction."
      }
    ],
    "sourceSlides": [
      23,
      25,
      27
    ],
    "syllabus": [
      3,
      6
    ],
    "questions": [
      {
        "id": "ie-pairing-dip-01",
        "type": "mcq",
        "prompt": "How many p orbitals contain a pair in O: 2p⁴?",
        "display": "One",
        "note": "The arrangement is one pair and two single electrons across the three p orbitals.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 1,
        "options": [
          {
            "value": "a",
            "text": "Zero"
          },
          {
            "value": "b",
            "text": "Two"
          },
          {
            "value": "c",
            "text": "Three"
          },
          {
            "value": "d",
            "text": "One"
          }
        ],
        "answers": [
          "d"
        ]
      },
      {
        "id": "ie-pairing-dip-02",
        "type": "text",
        "prompt": "Two electrons in the same orbital ____ one another.",
        "display": "repel",
        "note": "Both are negatively charged; their repulsion makes one easier to remove.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 2,
        "answers": [
          "repel"
        ]
      },
      {
        "id": "ie-pairing-dip-03",
        "type": "text",
        "prompt": "Which has the lower IE₁: N or O? ____",
        "display": "O",
        "note": "O loses a paired 2p electron; pair repulsion outweighs the increased nuclear charge.",
        "phase": "guided",
        "syllabus": [
          3,
          6
        ],
        "teachingStep": 3,
        "answers": [
          "O",
          "oxygen"
        ]
      },
      {
        "id": "ie-pairing-dip-04",
        "type": "mcq",
        "prompt": "Which diagram represents the ground-state 3p³ arrangement of P?",
        "display": "[↑] [↑] [↑]",
        "note": "The three p electrons occupy separate orbitals before pairing, with parallel spins.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "[↑] [↑] [↑]"
          },
          {
            "value": "b",
            "text": "[↑↓] [↑] [ ]"
          },
          {
            "value": "c",
            "text": "[↑↓] [↑↓] [ ]"
          },
          {
            "value": "d",
            "text": "[↑↓] [↑] [↑]"
          }
        ],
        "answers": [
          "a"
        ]
      },
      {
        "id": "ie-pairing-dip-05",
        "type": "text",
        "prompt": "Which has the higher IE₁: P or S? ____",
        "display": "P",
        "note": "S loses a paired 3p electron, which is easier to remove because of electron-pair repulsion.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "answers": [
          "P",
          "phosphorus"
        ]
      },
      {
        "id": "ie-pairing-dip-06",
        "type": "mcq",
        "prompt": "The N/O dip is mainly explained by:",
        "display": "Repulsion between paired electrons in one 2p orbital",
        "note": "Both removed electrons are 2p electrons; the difference is pairing, not a new subshell.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "O having fewer protons"
          },
          {
            "value": "b",
            "text": "O losing a 3p electron"
          },
          {
            "value": "c",
            "text": "Repulsion between paired electrons in one 2p orbital"
          },
          {
            "value": "d",
            "text": "O gaining a new principal shell"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-pairing-dip-07",
        "type": "text",
        "prompt": "Complete: paired-electron repulsion makes removal ____ and first IE lower.",
        "display": "easier",
        "note": "The repulsion assists removal of one of the paired electrons.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "answers": [
          "easier"
        ]
      },
      {
        "id": "ie-pairing-dip-08",
        "type": "short_answer",
        "prompt": "Explain why S has a lower first IE than P.",
        "display": "P has 3p³ with singly occupied p orbitals; S has 3p⁴ with a pair in one orbital. Repulsion within that pair makes an electron easier to remove from S, despite its greater nuclear charge.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          3,
          6
        ],
        "markingPoints": [
          "P has singly occupied 3p orbitals; S has a paired 3p orbital.",
          "Repulsion between the paired electrons.",
          "Easier removal despite S’s greater nuclear charge."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Use: 3p³ versus 3p⁴ → pair repulsion → easier removal."
      }
    ]
  },
  {
    "id": "ie-successive",
    "title": "Successive IE · follow the charges",
    "description": "Write the correct gaseous ion and explain large jumps.",
    "studyNotes": [
      {
        "title": "One electron per step",
        "body": "The second IE removes one electron from a gaseous 1+ ion, not two electrons at once from a neutral atom. The nth step starts with a gaseous (n−1)+ ion.",
        "example": "Mg⁺(g) → Mg²⁺(g) + e⁻"
      },
      {
        "title": "Increasing values",
        "body": "Successive ionisation energies increase as electrons are removed from an increasingly positive ion. Proton number stays fixed; the remaining electrons are attracted more strongly.",
        "example": "IE₂(Mg) > IE₁(Mg)."
      },
      {
        "title": "The big jump",
        "body": "A particularly large jump occurs when the next electron must be removed from a lower principal shell, closer to the nucleus with less shielding.",
        "example": "For Mg, the major early jump is between IE₂ and IE₃: two outer electrons have already been removed."
      }
    ],
    "sourceSlides": [
      29
    ],
    "syllabus": [
      2,
      4,
      5,
      6
    ],
    "questions": [
      {
        "id": "ie-successive-01",
        "type": "text",
        "prompt": "Complete the second-ionisation equation: Mg⁺(g) → ____ + e⁻.",
        "display": "Mg²⁺(g)",
        "note": "The 1+ ion loses one further electron to form a 2+ ion.",
        "phase": "guided",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "teachingStep": 1,
        "answers": [
          "Mg²⁺(g)",
          "Mg2+(g)",
          "Mg^2+(g)"
        ]
      },
      {
        "id": "ie-successive-02",
        "type": "mcq",
        "prompt": "Which equation is the third ionisation of Al?",
        "display": "Al²⁺(g) → Al³⁺(g) + e⁻",
        "note": "Third IE is a single-electron removal from a gaseous 2+ ion.",
        "phase": "guided",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "teachingStep": 2,
        "options": [
          {
            "value": "a",
            "text": "Al³⁺(g) → Al⁴⁺(g) + e⁻"
          },
          {
            "value": "b",
            "text": "Al²⁺(aq) → Al³⁺(aq) + e⁻"
          },
          {
            "value": "c",
            "text": "Al²⁺(g) → Al³⁺(g) + e⁻"
          },
          {
            "value": "d",
            "text": "Al(g) → Al³⁺(g) + 3e⁻"
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-successive-03",
        "type": "text",
        "prompt": "For one element, successive IE values generally ____.",
        "display": "increase",
        "note": "The increasingly positive ion holds remaining electrons more strongly.",
        "phase": "guided",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "teachingStep": 3,
        "answers": [
          "increase",
          "increases",
          "rise"
        ]
      },
      {
        "id": "ie-successive-04",
        "type": "equation",
        "prompt": "Write the equation for the second ionisation of Na. Include state symbols.",
        "display": "Na⁺(g) → Na²⁺(g) + e⁻",
        "note": "Start from a gaseous 1+ ion; remove one electron and form a gaseous 2+ ion.",
        "phase": "practice",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "answers": [
          "Na⁺(g) → Na²⁺(g) + e⁻",
          "Na+(g) -> Na2+(g) + e-",
          "Na^+(g) -> Na^2+(g) + e-"
        ]
      },
      {
        "id": "ie-successive-05",
        "type": "text",
        "prompt": "The fourth ionisation starts from an ion with charge ____.",
        "display": "3+",
        "note": "At step four, three electrons have already been removed.",
        "phase": "practice",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "answers": [
          "3+",
          "+3",
          "³⁺"
        ]
      },
      {
        "id": "ie-successive-06",
        "type": "mcq",
        "prompt": "Why is IE₂(Mg) greater than IE₁(Mg)?",
        "display": "An electron is removed from a positively charged ion in the second step.",
        "note": "Proton number stays the same. After electron loss, the remaining electrons are held more strongly.",
        "phase": "practice",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "options": [
          {
            "value": "a",
            "text": "Two electrons are removed together in the second step."
          },
          {
            "value": "b",
            "text": "The second step starts from solid Mg."
          },
          {
            "value": "c",
            "text": "An electron is removed from a positively charged ion in the second step."
          },
          {
            "value": "d",
            "text": "A proton is added before the second step."
          }
        ],
        "answers": [
          "c"
        ]
      },
      {
        "id": "ie-successive-07",
        "type": "text",
        "prompt": "Mg has IE₁ = 736, IE₂ = 1450 and IE₃ = 7740 kJ mol⁻¹. The big jump is between IE____ and IE____.",
        "display": "2,3",
        "note": "IE₃ removes an electron from the inner second shell after the two 3s electrons have been removed.",
        "phase": "practice",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "answers": [
          "2,3",
          "2 and 3",
          "2 3",
          "2–3",
          "2-3"
        ]
      },
      {
        "id": "ie-successive-08",
        "type": "short_answer",
        "prompt": "Why is the jump from IE₂ to IE₃ for Mg so large?",
        "display": "After two electrons are removed, Mg²⁺ has no electrons in shell 3. The third electron is removed from shell 2, closer to the nucleus and less shielded, so much more energy is needed.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          2,
          4,
          5,
          6
        ],
        "markingPoints": [
          "The third electron comes from a lower principal shell.",
          "It is closer to the nucleus and less shielded.",
          "Stronger attraction means much more energy is required."
        ],
        "marks": 3,
        "assessment": "ungraded-model-answer",
        "hint": "Use: inner shell → distance/shielding → attraction → energy."
      }
    ]
  },
  {
    "id": "ie-data",
    "title": "Read the jump · find the structure",
    "description": "Use successive data to infer outer electrons, configuration and group.",
    "studyNotes": [
      {
        "title": "Count removals before the jump",
        "body": "For a main-group element, an early large jump after removing n outer-shell electrons indicates n outer electrons. Use Group 1, 2, then 13–18 for three to eight outer electrons.",
        "example": "A jump between IE₃ and IE₄ indicates three outer electrons: Group 13, not Group 3."
      },
      {
        "title": "Do not guess the period",
        "body": "The first large jump alone gives outer-electron count, not the period. To locate the period you need the occupied-shell count or additional identifying information.",
        "example": "A jump after IE₂ can fit Be, Mg or Ca. Their periods differ."
      },
      {
        "title": "Read a complete schematic sequence",
        "body": "If all electron removals and shell-boundary jumps are supplied for a main-group atom, read shell populations from outside in, then reverse them. Schematic data below illustrate patterns, not measured values.",
        "example": "An 11-electron atom with shell-boundary jumps after removals 1 and 9 has outside-in populations 1,8,2: arrangement 2,8,1."
      }
    ],
    "sourceSlides": [
      29
    ],
    "syllabus": [
      7,
      8,
      4
    ],
    "questions": [
      {
        "id": "ie-data-01",
        "type": "mcq",
        "prompt": "A main-group element has a large jump between IE₂ and IE₃. How many outer-shell electrons does it have?",
        "display": "2",
        "note": "Two outer electrons are removed before the next electron comes from an inner shell.",
        "phase": "guided",
        "syllabus": [
          7,
          8,
          4
        ],
        "teachingStep": 1,
        "options": [
          {
            "value": "a",
            "text": "1"
          },
          {
            "value": "b",
            "text": "3"
          },
          {
            "value": "c",
            "text": "8"
          },
          {
            "value": "d",
            "text": "2"
          }
        ],
        "answers": [
          "d"
        ]
      },
      {
        "id": "ie-data-02",
        "type": "text",
        "prompt": "A main-group element has three outer electrons. Its modern group number is ____.",
        "display": "13",
        "note": "Three outer electrons correspond to Group 13 for a main-group element.",
        "phase": "guided",
        "syllabus": [
          7,
          8,
          4
        ],
        "teachingStep": 2,
        "answers": [
          "13",
          "Group 13",
          "group13"
        ]
      },
      {
        "id": "ie-data-03",
        "type": "mcq",
        "prompt": "A jump after IE₂ alone tells you the element’s period:",
        "display": "It does not determine the period.",
        "note": "The first jump identifies two outer electrons. Be, Mg and Ca are in different periods.",
        "phase": "guided",
        "syllabus": [
          7,
          8,
          4
        ],
        "teachingStep": 3,
        "options": [
          {
            "value": "a",
            "text": "It must be Period 4."
          },
          {
            "value": "b",
            "text": "It does not determine the period."
          },
          {
            "value": "c",
            "text": "It must be Period 2."
          },
          {
            "value": "d",
            "text": "It must be Period 3."
          }
        ],
        "answers": [
          "b"
        ]
      },
      {
        "id": "ie-data-04",
        "type": "text",
        "prompt": "A main-group element has IE values 494, 4560, 6940 kJ mol⁻¹. The first large jump indicates Group ____.",
        "display": "1",
        "note": "The large jump occurs after the first electron is removed, indicating one outer electron.",
        "phase": "practice",
        "syllabus": [
          7,
          8,
          4
        ],
        "answers": [
          "1",
          "Group 1",
          "group1"
        ]
      },
      {
        "id": "ie-data-05",
        "type": "text",
        "prompt": "A main-group atom has three occupied shells and a large jump between IE₂ and IE₃. Give its shell arrangement.",
        "display": "2,8,2",
        "note": "Two outer electrons and three occupied shells identify the Mg-like arrangement 2,8,2.",
        "phase": "practice",
        "syllabus": [
          7,
          8,
          4
        ],
        "answers": [
          "2,8,2",
          "2 8 2",
          "2.8.2"
        ]
      },
      {
        "id": "ie-data-06",
        "type": "text",
        "prompt": "A neutral main-group atom has 11 electrons. Its complete schematic successive-IE pattern has shell-boundary jumps after removals 1 and 9. Give its shell arrangement.",
        "display": "2,8,1",
        "note": "The outside-in populations are 1, then 8, then 2. Reverse them to give 2,8,1.",
        "phase": "practice",
        "syllabus": [
          7,
          8,
          4
        ],
        "answers": [
          "2,8,1",
          "2 8 1",
          "2.8.1"
        ],
        "data": {
          "kind": "schematic-shell-boundaries",
          "totalElectrons": 11,
          "boundariesAfter": [
            1,
            9
          ],
          "shellArrangement": [
            2,
            8,
            1
          ]
        }
      },
      {
        "id": "ie-data-07",
        "type": "text",
        "prompt": "A neutral main-group atom has 12 electrons. Shell-boundary jumps in its complete schematic IE sequence occur after removals 2 and 10. Write its full subshell electron configuration.",
        "display": "1s²2s²2p⁶3s²",
        "note": "The shell populations are 2,8,2, giving 1s²2s²2p⁶3s².",
        "phase": "practice",
        "syllabus": [
          7,
          8,
          4
        ],
        "answers": [
          "1s²2s²2p⁶3s²",
          "1s2 2s2 2p6 3s2",
          "1s^2 2s^2 2p^6 3s^2"
        ],
        "data": {
          "kind": "schematic-shell-boundaries",
          "totalElectrons": 12,
          "boundariesAfter": [
            2,
            10
          ],
          "shellArrangement": [
            2,
            8,
            2
          ]
        }
      },
      {
        "id": "ie-data-08",
        "type": "short_answer",
        "prompt": "A main-group atom has three occupied shells and a large jump between IE₃ and IE₄. State its group and period, and explain the group.",
        "display": "Group 13, Period 3. Three electrons are removed before the jump, so there are three outer electrons. Three occupied shells identify Period 3.",
        "note": "Compare your explanation with the model answer and the marking points.",
        "phase": "practice",
        "syllabus": [
          7,
          8,
          4
        ],
        "markingPoints": [
          "Group 13: three outer electrons removed before the jump.",
          "Period 3: three occupied shells."
        ],
        "marks": 2,
        "assessment": "ungraded-model-answer",
        "hint": "Give: group; period; one reason for each."
      }
    ]
  }
];
