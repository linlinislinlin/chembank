// Teacher-approved bank: 100 core questions plus two ICE-table/calculation pairs. Publication authorised; local preview state remains separate.
export const levels = [
  {
    "id": "dynamic-equilibrium",
    "title": "Dynamic Equilibrium",
    "description": "Understand equilibrium, then predict the shift.",
    "questions": [
      {
        "id": "eq-001",
        "number": 1,
        "type": "mcq",
        "prompt": "At dynamic equilibrium, the forward and reverse reactions:",
        "note": "Both reactions continue at equilibrium.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "options": [
          {
            "value": "a",
            "text": "both continue"
          },
          {
            "value": "b",
            "text": "occur only once"
          },
          {
            "value": "c",
            "text": "both stop"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "both continue"
      },
      {
        "id": "eq-002",
        "number": 2,
        "type": "word_bank",
        "prompt": "Complete the statement about reaction rates.",
        "note": "Equal rates keep the composition constant.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "steps": [
          "At equilibrium, the forward and reverse reaction rates are {{1}}."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "increasing"
          },
          {
            "id": "w1",
            "text": "equal"
          },
          {
            "id": "w2",
            "text": "zero"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "equal"
      },
      {
        "id": "eq-003",
        "number": 3,
        "type": "mcq",
        "prompt": "At equilibrium, the concentrations of reactants and products:",
        "note": "Concentrations remain constant, but need not be equal.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "options": [
          {
            "value": "a",
            "text": "remain constant"
          },
          {
            "value": "b",
            "text": "must be equal"
          },
          {
            "value": "c",
            "text": "must be zero"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "remain constant"
      },
      {
        "id": "eq-004",
        "number": 4,
        "type": "word_bank",
        "prompt": "Describe a closed system.",
        "note": "A closed system does not exchange matter with its surroundings.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "steps": [
          "Substances cannot {{1}} or {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "react"
          },
          {
            "id": "w4",
            "text": "collide"
          },
          {
            "id": "w1",
            "text": "enter"
          },
          {
            "id": "w2",
            "text": "escape"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "enter; escape",
        "equivalentGroups": [
          [
            "w1",
            "w2"
          ]
        ]
      },
      {
        "id": "eq-005",
        "number": 5,
        "type": "mcq",
        "prompt": "Why do concentrations remain constant at equilibrium?",
        "note": "Each substance is formed and consumed at equal rates.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "options": [
          {
            "value": "a",
            "text": "All reactants have been used up."
          },
          {
            "value": "b",
            "text": "The particles stop moving."
          },
          {
            "value": "c",
            "text": "The forward and reverse reaction rates are equal."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "The forward and reverse reaction rates are equal."
      },
      {
        "id": "eq-006",
        "number": 6,
        "type": "pair_choice",
        "prompt": "An equilibrium shifts to the right.\nWhich side is favoured?",
        "note": "A rightward shift favours products.",
        "phase": "practice",
        "sectionId": "equilibrium-basics",
        "options": [
          {
            "value": "a",
            "text": "Reactants"
          },
          {
            "value": "b",
            "text": "Products"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Products"
      },
      {
        "id": "eq-007",
        "number": 7,
        "type": "word_bank",
        "prompt": "Complete Le Chatelier’s principle.",
        "note": "The shift opposes the imposed change.",
        "phase": "practice",
        "sectionId": "concentration",
        "steps": [
          "When a system at equilibrium is disturbed, it shifts to {{1}} the change."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "ignore"
          },
          {
            "id": "w1",
            "text": "oppose"
          },
          {
            "id": "w2",
            "text": "increase"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "oppose"
      },
      {
        "id": "eq-008",
        "number": 8,
        "type": "pair_choice",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nMore N₂ is added at constant temperature and volume.\nWhich way does the equilibrium shift?",
        "note": "The forward reaction consumes the added nitrogen.",
        "phase": "practice",
        "sectionId": "concentration",
        "options": [
          {
            "value": "a",
            "text": "Left"
          },
          {
            "value": "b",
            "text": "Right"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Right"
      },
      {
        "id": "eq-009",
        "number": 9,
        "type": "pair_choice",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nSome NH₃ is removed at constant temperature and volume.\nWhich way does the equilibrium shift?",
        "note": "The forward reaction replaces some removed ammonia.",
        "phase": "practice",
        "sectionId": "concentration",
        "options": [
          {
            "value": "a",
            "text": "Right"
          },
          {
            "value": "b",
            "text": "Left"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Right"
      },
      {
        "id": "eq-010",
        "number": 10,
        "type": "pair_choice",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nMore NH₃ is added at constant temperature and volume.\nWhich way does the equilibrium shift?",
        "note": "The reverse reaction consumes some added ammonia.",
        "phase": "practice",
        "sectionId": "concentration",
        "options": [
          {
            "value": "a",
            "text": "Left"
          },
          {
            "value": "b",
            "text": "Right"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Left"
      },
      {
        "id": "eq-011",
        "number": 11,
        "type": "mcq",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nHow many moles of gas are shown on each side?",
        "note": "Left: 1 + 3 = 4 mol. Right: 2 mol.",
        "phase": "practice",
        "sectionId": "pressure",
        "options": [
          {
            "value": "a",
            "text": "Left: 4; right: 4"
          },
          {
            "value": "b",
            "text": "Left: 4; right: 2"
          },
          {
            "value": "c",
            "text": "Left: 2; right: 4"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Left: 4; right: 2"
      },
      {
        "id": "eq-012",
        "number": 12,
        "type": "pair_choice",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nThe mixture is compressed at constant temperature.\nWhich way does the equilibrium shift?",
        "note": "The product side contains fewer moles of gas.",
        "phase": "practice",
        "sectionId": "pressure",
        "options": [
          {
            "value": "a",
            "text": "Left"
          },
          {
            "value": "b",
            "text": "Right"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Right"
      },
      {
        "id": "eq-013",
        "number": 13,
        "type": "word_bank",
        "prompt": "Explain the effect of higher pressure.",
        "note": "A shift to fewer gas moles opposes compression.",
        "phase": "practice",
        "sectionId": "pressure",
        "steps": [
          "Higher pressure favours the side with {{1}} moles of gas."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "equal"
          },
          {
            "id": "w1",
            "text": "fewer"
          },
          {
            "id": "w2",
            "text": "more"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "fewer"
      },
      {
        "id": "eq-014",
        "number": 14,
        "type": "mcq",
        "prompt": "H₂(g) + I₂(g) ⇌ 2HI(g)\nThe mixture is compressed at constant temperature.\nWhat happens to the equilibrium position?",
        "note": "Both sides contain 2 mol of gas as written.",
        "phase": "practice",
        "sectionId": "pressure",
        "options": [
          {
            "value": "a",
            "text": "It does not change."
          },
          {
            "value": "b",
            "text": "It shifts left."
          },
          {
            "value": "c",
            "text": "It shifts right."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "It does not change."
      },
      {
        "id": "eq-015",
        "number": 15,
        "type": "pair_choice",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nThe forward reaction is exothermic.\nThe temperature increases.\nWhich way does the equilibrium shift?",
        "note": "The endothermic reverse reaction is favoured.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "options": [
          {
            "value": "a",
            "text": "Right"
          },
          {
            "value": "b",
            "text": "Left"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Left"
      },
      {
        "id": "eq-016",
        "number": 16,
        "type": "word_bank",
        "prompt": "Complete the temperature rule.",
        "note": "The favoured direction absorbs heat.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "steps": [
          "Increasing temperature favours the {{1}} reaction."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "faster"
          },
          {
            "id": "w1",
            "text": "endothermic"
          },
          {
            "id": "w2",
            "text": "exothermic"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "endothermic"
      },
      {
        "id": "eq-017",
        "number": 17,
        "type": "pair_choice",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nThe forward reaction is endothermic.\nThe temperature increases.\nWhich way does the equilibrium shift?",
        "note": "Heating favours the endothermic forward reaction.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "options": [
          {
            "value": "a",
            "text": "Right"
          },
          {
            "value": "b",
            "text": "Left"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Right"
      },
      {
        "id": "eq-018",
        "number": 18,
        "type": "mcq",
        "prompt": "A catalyst is added at constant temperature.\nWhat happens to the equilibrium yield?",
        "note": "A catalyst does not change the equilibrium position.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "options": [
          {
            "value": "a",
            "text": "It increases."
          },
          {
            "value": "b",
            "text": "It decreases."
          },
          {
            "value": "c",
            "text": "It does not change."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "It does not change."
      },
      {
        "id": "eq-019",
        "number": 19,
        "type": "mcq",
        "prompt": "A catalyst helps a reaction mixture reach equilibrium:",
        "note": "Both forward and reverse reactions are faster.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "options": [
          {
            "value": "a",
            "text": "more slowly"
          },
          {
            "value": "b",
            "text": "with no reverse reaction"
          },
          {
            "value": "c",
            "text": "faster"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "faster"
      },
      {
        "id": "eq-020",
        "number": 20,
        "type": "word_bank",
        "prompt": "Explain the effect of a catalyst.",
        "note": "A catalyst changes the time to equilibrium, not the equilibrium position.",
        "phase": "practice",
        "sectionId": "temperature-catalyst",
        "steps": [
          "A catalyst increases the rates of both the {{1}} and {{2}} reactions.",
          "It does not change the equilibrium {{3}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          },
          {
            "id": "3"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "position"
          },
          {
            "id": "w4",
            "text": "concentration"
          },
          {
            "id": "w5",
            "text": "temperature"
          },
          {
            "id": "w1",
            "text": "forward"
          },
          {
            "id": "w2",
            "text": "reverse"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "answers": [
          ""
        ],
        "display": "forward; reverse; position",
        "equivalentGroups": [
          [
            "w1",
            "w2"
          ]
        ]
      }
    ],
    "sections": [
      {
        "id": "equilibrium-basics",
        "title": "What makes equilibrium dynamic?",
        "graphic": "dynamic",
        "studyNotes": [
          {
            "title": "Reactions keep going.",
            "body": "At dynamic equilibrium, forward and reverse reactions continue at equal rates.",
            "example": "Equal rates do not mean equal concentrations."
          },
          {
            "title": "Constant, not necessarily equal.",
            "body": "Each reactant and product concentration stays constant in a closed system. Matter cannot enter or escape.",
            "example": "Particles continue moving and reacting."
          }
        ]
      },
      {
        "id": "concentration",
        "title": "Changing concentration",
        "graphic": "shift",
        "studyNotes": [
          {
            "title": "Oppose the change.",
            "body": "An equilibrium shifts to oppose a change imposed on it. Adding a reactant favours its consumption; removing a product favours its replacement.",
            "example": "Right → products. Left → reactants."
          }
        ]
      },
      {
        "id": "pressure",
        "title": "Changing pressure",
        "graphic": "pressure",
        "studyNotes": [
          {
            "title": "Count gas coefficients.",
            "body": "At constant temperature, compression favours the side with fewer moles of gas. Only count gaseous species.",
            "example": "Equal gas totals on both sides → no shift on compression."
          }
        ]
      },
      {
        "id": "temperature-catalyst",
        "title": "Temperature and catalysts",
        "graphic": "temperature",
        "studyNotes": [
          {
            "title": "Heat favours the endothermic direction.",
            "body": "Increasing temperature favours the endothermic reaction. Decreasing temperature favours the exothermic reaction.",
            "example": "Use the enthalpy of the FORWARD reaction to identify each direction."
          },
          {
            "title": "A faster journey, the same destination.",
            "body": "A catalyst speeds up both directions. Equilibrium is reached faster, but its position and equilibrium yield stay unchanged.",
            "example": "A catalyst does not change K."
          }
        ]
      }
    ]
  },
  {
    "id": "industrial-equilibria",
    "title": "Haber & Contact Processes",
    "description": "Balance yield, rate and industrial cost.",
    "questions": [
      {
        "id": "eq-021",
        "number": 21,
        "type": "mcq",
        "prompt": "Which substance is made by the Haber process?",
        "note": "The Haber process makes ammonia.",
        "phase": "practice",
        "sectionId": "haber-feedstock",
        "options": [
          {
            "value": "a",
            "text": "NH₃"
          },
          {
            "value": "b",
            "text": "H₂SO₄"
          },
          {
            "value": "c",
            "text": "HNO₃"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "NH₃"
      },
      {
        "id": "eq-022",
        "number": 22,
        "type": "numeric",
        "prompt": "N₂(g) + ___ H₂(g) ⇌ 2NH₃(g)\nEnter the missing coefficient.",
        "note": "Balance both nitrogen and hydrogen atoms.",
        "phase": "practice",
        "sectionId": "haber-feedstock",
        "numericAnswer": 3,
        "answers": [
          "3"
        ],
        "display": "3",
        "unit": "",
        "conversion": true,
        "precision": "exact conversion"
      },
      {
        "id": "eq-023",
        "number": 23,
        "type": "mcq",
        "prompt": "What is the main industrial source of nitrogen for the Haber process?",
        "note": "Air is an abundant source of nitrogen.",
        "phase": "practice",
        "sectionId": "haber-feedstock",
        "options": [
          {
            "value": "a",
            "text": "Limestone"
          },
          {
            "value": "b",
            "text": "Air"
          },
          {
            "value": "c",
            "text": "Water"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Air"
      },
      {
        "id": "eq-024",
        "number": 24,
        "type": "mcq",
        "prompt": "A common industrial source of hydrogen is:",
        "note": "Steam reforming of methane is a common industrial source.",
        "phase": "practice",
        "sectionId": "haber-feedstock",
        "options": [
          {
            "value": "a",
            "text": "methane reacting with steam"
          },
          {
            "value": "b",
            "text": "filtering air"
          },
          {
            "value": "c",
            "text": "heating limestone"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "methane reacting with steam"
      },
      {
        "id": "eq-025",
        "number": 25,
        "type": "pair_choice",
        "prompt": "The Haber reaction is exothermic.\nWhich temperature gives a higher equilibrium yield of NH₃?",
        "note": "Lower temperature favours the exothermic forward reaction.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "Higher temperature"
          },
          {
            "value": "b",
            "text": "Lower temperature"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Lower temperature"
      },
      {
        "id": "eq-026",
        "number": 26,
        "type": "mcq",
        "prompt": "Why is a very low temperature not used in the Haber process?",
        "note": "A high equilibrium yield is not useful if production is too slow.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "The catalyst is used up immediately."
          },
          {
            "value": "b",
            "text": "The reaction is too slow."
          },
          {
            "value": "c",
            "text": "No ammonia can form."
          }
        ],
        "answers": [
          "b"
        ],
        "display": "The reaction is too slow."
      },
      {
        "id": "eq-027",
        "number": 27,
        "type": "mcq",
        "prompt": "A typical Haber process temperature is approximately:",
        "note": "Around 450 °C balances rate and yield.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "45 °C"
          },
          {
            "value": "b",
            "text": "450 °C"
          },
          {
            "value": "c",
            "text": "4500 °C"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "450 °C"
      },
      {
        "id": "eq-028",
        "number": 28,
        "type": "word_bank",
        "prompt": "Explain the compromise temperature.",
        "note": "Industrial conditions balance reaction rate and equilibrium yield.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "steps": [
          "A compromise temperature gives a reasonable reaction {{1}} and an acceptable equilibrium {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "colour"
          },
          {
            "id": "w4",
            "text": "volume"
          },
          {
            "id": "w1",
            "text": "rate"
          },
          {
            "id": "w2",
            "text": "yield"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "rate; yield"
      },
      {
        "id": "eq-029",
        "number": 29,
        "type": "pair_choice",
        "prompt": "For the Haber equilibrium, which pressure favours ammonia formation?",
        "note": "The forward reaction reduces gas moles from 4 to 2.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "Lower pressure"
          },
          {
            "value": "b",
            "text": "Higher pressure"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Higher pressure"
      },
      {
        "id": "eq-030",
        "number": 30,
        "type": "mcq",
        "prompt": "Why is an extremely high Haber pressure not used?",
        "note": "Higher pressure requires stronger equipment and more compression energy.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "It increases equipment and energy costs."
          },
          {
            "value": "b",
            "text": "It prevents all collisions."
          },
          {
            "value": "c",
            "text": "It stops the forward reaction."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "It increases equipment and energy costs."
      },
      {
        "id": "eq-031",
        "number": 31,
        "type": "mcq",
        "prompt": "Which catalyst is used in the Haber process?",
        "note": "The Haber process uses iron.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "Nickel"
          },
          {
            "value": "b",
            "text": "Vanadium(V) oxide"
          },
          {
            "value": "c",
            "text": "Iron"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Iron"
      },
      {
        "id": "eq-032",
        "number": 32,
        "type": "mcq",
        "prompt": "How is ammonia separated from the reaction mixture?",
        "note": "Cooling condenses ammonia while the unreacted gases can be recycled.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "options": [
          {
            "value": "a",
            "text": "By filtering the hot gases"
          },
          {
            "value": "b",
            "text": "By cooling and condensing it"
          },
          {
            "value": "c",
            "text": "By adding an indicator"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "By cooling and condensing it"
      },
      {
        "id": "eq-033",
        "number": 33,
        "type": "word_bank",
        "prompt": "Complete the recycling statement.",
        "note": "Recycling improves overall use of the raw materials.",
        "phase": "practice",
        "sectionId": "haber-conditions",
        "steps": [
          "Unreacted nitrogen and hydrogen are {{1}} to reduce waste."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "neutralised"
          },
          {
            "id": "w1",
            "text": "recycled"
          },
          {
            "id": "w2",
            "text": "discarded"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "recycled"
      },
      {
        "id": "eq-034",
        "number": 34,
        "type": "mcq",
        "prompt": "Which equation shows the key reversible reaction in the Contact process?",
        "note": "SO₂ is oxidised to SO₃.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)"
          },
          {
            "value": "b",
            "text": "CaCO₃(s) → CaO(s) + CO₂(g)"
          },
          {
            "value": "c",
            "text": "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)"
      },
      {
        "id": "eq-035",
        "number": 35,
        "type": "mcq",
        "prompt": "Which catalyst is used to convert SO₂ to SO₃?",
        "note": "Vanadium(V) oxide is V₂O₅.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "NaOH"
          },
          {
            "value": "b",
            "text": "Fe"
          },
          {
            "value": "c",
            "text": "V₂O₅"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "V₂O₅"
      },
      {
        "id": "eq-036",
        "number": 36,
        "type": "mcq",
        "prompt": "A typical temperature for converting SO₂ to SO₃ is approximately:",
        "note": "Around 450 °C gives a suitable rate and yield.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "450 °C"
          },
          {
            "value": "b",
            "text": "25 °C"
          },
          {
            "value": "c",
            "text": "2500 °C"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "450 °C"
      },
      {
        "id": "eq-037",
        "number": 37,
        "type": "mcq",
        "prompt": "Why is a pressure close to atmospheric pressure used in the Contact process?",
        "note": "Higher pressure favours SO₃ but the additional yield does not justify the cost.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "Higher pressure would always reduce the SO₃ yield."
          },
          {
            "value": "b",
            "text": "Pressure can never affect this equilibrium."
          },
          {
            "value": "c",
            "text": "A high conversion is already possible, so much higher pressure is not economical."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "A high conversion is already possible, so much higher pressure is not economical."
      },
      {
        "id": "eq-038",
        "number": 38,
        "type": "mcq",
        "prompt": "SO₃ is first absorbed in:",
        "note": "SO₃ and concentrated H₂SO₄ form oleum.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "liquid ammonia"
          },
          {
            "value": "b",
            "text": "concentrated sulfuric acid"
          },
          {
            "value": "c",
            "text": "sodium chloride solution"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "concentrated sulfuric acid"
      },
      {
        "id": "eq-039",
        "number": 39,
        "type": "mcq",
        "prompt": "Why is SO₃ not added directly to water in the industrial process?",
        "note": "Direct hydration forms a difficult-to-collect sulfuric acid mist.",
        "phase": "practice",
        "sectionId": "contact",
        "options": [
          {
            "value": "a",
            "text": "The reaction produces a fine acid mist that is difficult to collect."
          },
          {
            "value": "b",
            "text": "SO₃ cannot react with water."
          },
          {
            "value": "c",
            "text": "Water converts SO₃ into sulfur."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "The reaction produces a fine acid mist that is difficult to collect."
      },
      {
        "id": "eq-040",
        "number": 40,
        "type": "word_bank",
        "prompt": "Match each process to its catalyst.",
        "note": "Both catalysts increase rates without changing equilibrium constants.",
        "phase": "practice",
        "sectionId": "contact",
        "steps": [
          "The Haber process uses {{1}}.",
          "The Contact process uses {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "copper"
          },
          {
            "id": "w4",
            "text": "sodium chloride"
          },
          {
            "id": "w1",
            "text": "iron"
          },
          {
            "id": "w2",
            "text": "vanadium(V) oxide"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "iron; vanadium(V) oxide"
      }
    ],
    "sections": [
      {
        "id": "haber-feedstock",
        "title": "Making ammonia",
        "graphic": "haber",
        "studyNotes": [
          {
            "title": "Nitrogen + hydrogen ⇌ ammonia.",
            "body": "The Haber process supplies ammonia for fertilisers. Nitrogen comes from air; hydrogen is commonly made from methane and steam.",
            "example": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)"
          }
        ]
      },
      {
        "id": "haber-conditions",
        "title": "Choosing Haber conditions",
        "graphic": "haber",
        "studyNotes": [
          {
            "title": "Yield and rate are different.",
            "body": "The forward reaction is exothermic. Lower temperature gives a higher equilibrium yield, but the reaction is slower.",
            "example": "Around 450 °C is a compromise temperature."
          },
          {
            "title": "Pressure has a cost.",
            "body": "Higher pressure favours ammonia because gas moles decrease. Around 200 atm is typical; extreme pressures increase equipment and energy costs.",
            "example": "Iron speeds up reaching equilibrium; it does not increase equilibrium yield."
          },
          {
            "title": "Separate and recycle.",
            "body": "Cool the mixture to condense ammonia. Recycle unreacted nitrogen and hydrogen.",
            "example": "Removing product and recycling feedstock improve overall production."
          }
        ]
      },
      {
        "id": "contact",
        "title": "Making sulfuric acid",
        "graphic": "contact",
        "studyNotes": [
          {
            "title": "Make sulfur trioxide.",
            "body": "The key reversible reaction is the exothermic oxidation of SO₂ to SO₃. Use V₂O₅ and around 450 °C.",
            "example": "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)"
          },
          {
            "title": "A high conversion without extreme pressure.",
            "body": "A pressure close to atmospheric pressure is economical because conversion is already high.",
            "example": "SO₃ is absorbed in concentrated sulfuric acid to make oleum, then diluted."
          },
          {
            "title": "Avoid acid mist.",
            "body": "Direct reaction of SO₃ with water is vigorous and forms a fine sulfuric acid mist that is hard to collect.",
            "example": "Use concentrated sulfuric acid for the first absorption step."
          }
        ]
      }
    ]
  },
  {
    "id": "kc-kp",
    "title": "Kc, Kp & ICE Tables",
    "description": "Find equilibrium amounts, then concentrations or partial pressures.",
    "questions": [
      {
        "id": "eq-041",
        "number": 41,
        "type": "mcq",
        "prompt": "Which concentrations are used to calculate Kc?",
        "note": "Kc is evaluated using equilibrium concentrations.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "options": [
          {
            "value": "a",
            "text": "Any concentrations during the reaction"
          },
          {
            "value": "b",
            "text": "Initial concentrations"
          },
          {
            "value": "c",
            "text": "Equilibrium concentrations"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Equilibrium concentrations"
      },
      {
        "id": "eq-042",
        "number": 42,
        "type": "mcq",
        "prompt": "H₂(g) + I₂(g) ⇌ 2HI(g)\nWhich Kc expression is correct?",
        "note": "Products over reactants; coefficients become powers.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "options": [
          {
            "value": "a",
            "text": "[HI]² / ([H₂][I₂])"
          },
          {
            "value": "b",
            "text": "[H₂][I₂] / [HI]²"
          },
          {
            "value": "c",
            "text": "2[HI] / ([H₂] + [I₂])"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "[HI]² / ([H₂][I₂])"
      },
      {
        "id": "eq-043",
        "number": 43,
        "type": "numeric",
        "prompt": "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nKc = [NH₃]² / ([N₂][H₂]ˣ)\nEnter the missing exponent x.",
        "note": "The coefficient of H₂ is 3.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "numericAnswer": 3,
        "answers": [
          "3"
        ],
        "display": "3",
        "unit": "",
        "conversion": true,
        "precision": "exact conversion"
      },
      {
        "id": "eq-044",
        "number": 44,
        "type": "mcq",
        "prompt": "CaCO₃(s) ⇌ CaO(s) + CO₂(g)\nWhich Kc expression is correct?",
        "note": "Pure solids are omitted.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "options": [
          {
            "value": "a",
            "text": "1 / [CO₂]"
          },
          {
            "value": "b",
            "text": "[CO₂]"
          },
          {
            "value": "c",
            "text": "[CaO][CO₂] / [CaCO₃]"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "[CO₂]"
      },
      {
        "id": "eq-045",
        "number": 45,
        "type": "mcq",
        "prompt": "Kc = [HI]² / ([H₂][I₂])\nConcentration unit: mol dm⁻³\nWhat are the units of Kc?",
        "note": "The concentration units cancel completely.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "options": [
          {
            "value": "a",
            "text": "No units"
          },
          {
            "value": "b",
            "text": "mol dm⁻³"
          },
          {
            "value": "c",
            "text": "dm³ mol⁻¹"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "No units"
      },
      {
        "id": "eq-046",
        "number": 46,
        "type": "mcq",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nKc = [NO₂]² / [N₂O₄]\nConcentration unit: mol dm⁻³\nWhat are the units of Kc?",
        "note": "One concentration unit remains after cancellation.",
        "phase": "practice",
        "sectionId": "kc-expressions",
        "options": [
          {
            "value": "a",
            "text": "dm³ mol⁻¹"
          },
          {
            "value": "b",
            "text": "No units"
          },
          {
            "value": "c",
            "text": "mol dm⁻³"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "mol dm⁻³"
      },
      {
        "id": "eq-047",
        "number": 47,
        "type": "mcq",
        "prompt": "For a given reaction, a very large K value indicates that equilibrium strongly favours:",
        "note": "A very large K indicates a product-favoured equilibrium.",
        "phase": "practice",
        "sectionId": "changing-k",
        "options": [
          {
            "value": "a",
            "text": "neither side under all conditions"
          },
          {
            "value": "b",
            "text": "products"
          },
          {
            "value": "c",
            "text": "reactants"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "products"
      },
      {
        "id": "eq-048",
        "number": 48,
        "type": "pair_choice",
        "prompt": "A reaction has a very large Kc.\nMust it reach equilibrium quickly?",
        "note": "K describes equilibrium composition, not reaction speed.",
        "phase": "practice",
        "sectionId": "changing-k",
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
          "b"
        ],
        "display": "No"
      },
      {
        "id": "eq-049",
        "number": 49,
        "type": "mcq",
        "prompt": "For a given reaction, which change can change Kc?",
        "note": "The equilibrium constant depends on temperature.",
        "phase": "practice",
        "sectionId": "changing-k",
        "options": [
          {
            "value": "a",
            "text": "Adding a catalyst"
          },
          {
            "value": "b",
            "text": "Adding more reactant at constant temperature"
          },
          {
            "value": "c",
            "text": "Temperature"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Temperature"
      },
      {
        "id": "eq-050",
        "number": 50,
        "type": "pair_choice",
        "prompt": "The forward reaction is exothermic.\nThe temperature increases.\nWhat happens to K?",
        "note": "Heating favours reactants, so K decreases.",
        "phase": "practice",
        "sectionId": "changing-k",
        "options": [
          {
            "value": "a",
            "text": "Increases"
          },
          {
            "value": "b",
            "text": "Decreases"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Decreases"
      },
      {
        "id": "eq-051",
        "number": 51,
        "type": "pair_choice",
        "prompt": "The forward reaction is endothermic.\nThe temperature increases.\nWhat happens to K?",
        "note": "Heating favours products, so K increases.",
        "phase": "practice",
        "sectionId": "changing-k",
        "options": [
          {
            "value": "a",
            "text": "Decreases"
          },
          {
            "value": "b",
            "text": "Increases"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Increases"
      },
      {
        "id": "eq-052",
        "number": 52,
        "type": "mcq",
        "prompt": "The pressure changes at constant temperature.\nWhat happens to Kp?",
        "note": "Pressure changes can change composition but not K at fixed temperature.",
        "phase": "practice",
        "sectionId": "changing-k",
        "options": [
          {
            "value": "a",
            "text": "It decreases."
          },
          {
            "value": "b",
            "text": "It remains unchanged."
          },
          {
            "value": "c",
            "text": "It increases."
          }
        ],
        "answers": [
          "b"
        ],
        "display": "It remains unchanged."
      },
      {
        "id": "eq-053",
        "number": 53,
        "type": "word_bank",
        "prompt": "Complete the definition of partial pressure.",
        "note": "The same volume and temperature must be specified.",
        "phase": "practice",
        "sectionId": "kp-expressions",
        "steps": [
          "The pressure a gas would exert alone in the same {{1}} at the same {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "mass"
          },
          {
            "id": "w4",
            "text": "concentration"
          },
          {
            "id": "w1",
            "text": "volume"
          },
          {
            "id": "w2",
            "text": "temperature"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "volume; temperature"
      },
      {
        "id": "eq-054",
        "number": 54,
        "type": "mcq",
        "prompt": "Which expression gives the partial pressure of gas A?",
        "note": "Multiply the mole fraction by total pressure.",
        "phase": "practice",
        "sectionId": "kp-expressions",
        "options": [
          {
            "value": "a",
            "text": "p(A) = x(A) × total pressure"
          },
          {
            "value": "b",
            "text": "p(A) = x(A) / total pressure"
          },
          {
            "value": "c",
            "text": "p(A) = total pressure / x(A)"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "p(A) = x(A) × total pressure"
      },
      {
        "id": "eq-055",
        "number": 55,
        "type": "mcq",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nWhich Kp expression is correct?",
        "note": "Use equilibrium partial pressures and stoichiometric powers.",
        "phase": "practice",
        "sectionId": "kp-expressions",
        "options": [
          {
            "value": "a",
            "text": "p(N₂O₄) / p(NO₂)²"
          },
          {
            "value": "b",
            "text": "p(NO₂) + p(N₂O₄)"
          },
          {
            "value": "c",
            "text": "p(NO₂)² / p(N₂O₄)"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "p(NO₂)² / p(N₂O₄)"
      },
      {
        "id": "eq-056",
        "number": 56,
        "type": "mcq",
        "prompt": "Kp = p(NO₂)² / p(N₂O₄)\nPressure unit: kPa\nWhat are the units of Kp?",
        "note": "kPa² divided by kPa leaves kPa.",
        "phase": "practice",
        "sectionId": "kp-expressions",
        "options": [
          {
            "value": "a",
            "text": "No units"
          },
          {
            "value": "b",
            "text": "kPa"
          },
          {
            "value": "c",
            "text": "kPa⁻¹"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "kPa"
      },
      {
        "id": "eq-057",
        "number": 57,
        "type": "numeric",
        "prompt": "Amount of substance: 0.0600 mol\nSolution volume: 0.200 dm³\n\nCalculate the concentration.",
        "note": "c = n/V = 0.0600/0.200 = 0.300 mol dm⁻³.",
        "phase": "practice",
        "sectionId": "kc-ice",
        "numericAnswer": 0.3,
        "answers": [
          "0.3"
        ],
        "display": "0.3 mol dm⁻³",
        "unit": "mol dm⁻³",
        "conversion": false,
        "precision": "3 significant figures"
      },
      {
        "id": "eq-101",
        "number": "101",
        "type": "ice_table",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nInitial N₂O₄: 0.100 mol\nInitial NO₂: 0 mol\nEquilibrium N₂O₄: 0.0800 mol\nFlask volume: 0.500 dm³\n\nComplete the ICE table and the equilibrium concentration row.",
        "note": "N₂O₄ decreases by 0.0200 mol. NO₂ increases by twice this amount. Divide equilibrium moles by 0.500 dm³.",
        "phase": "practice",
        "sectionId": "kc-ice",
        "answers": [
          ""
        ],
        "display": "C: −0.0200, +0.0400 mol; E(NO₂): 0.0400 mol; concentrations: 0.160, 0.0800 mol dm⁻³",
        "ice": {
          "headers": [
            "N₂O₄",
            "NO₂"
          ],
          "rows": [
            {
              "label": "I / mol",
              "cells": [
                "0.100",
                "0"
              ]
            },
            {
              "label": "C / mol",
              "cells": [
                {
                  "id": "c-n2o4"
                },
                {
                  "id": "c-no2"
                }
              ],
              "kind": "change"
            },
            {
              "label": "E / mol",
              "cells": [
                "0.0800",
                {
                  "id": "e-no2"
                }
              ]
            },
            {
              "label": "Equilibrium conc. / mol dm⁻³",
              "cells": [
                {
                  "id": "conc-n2o4"
                },
                {
                  "id": "conc-no2"
                }
              ]
            }
          ],
          "cells": [
            {
              "id": "c-n2o4",
              "label": "C / mol · N₂O₄"
            },
            {
              "id": "c-no2",
              "label": "C / mol · NO₂"
            },
            {
              "id": "e-no2",
              "label": "E / mol · NO₂"
            },
            {
              "id": "conc-n2o4",
              "label": "Equilibrium conc. / mol dm⁻³ · N₂O₄"
            },
            {
              "id": "conc-no2",
              "label": "Equilibrium conc. / mol dm⁻³ · NO₂"
            }
          ]
        },
        "cellAnswers": {
          "c-n2o4": -0.02,
          "c-no2": 0.04,
          "e-no2": 0.04,
          "conc-n2o4": 0.16,
          "conc-no2": 0.08
        }
      },
      {
        "id": "eq-102",
        "number": "102",
        "type": "numeric",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nInitial N₂O₄: 0.100 mol\nInitial NO₂: 0 mol\nEquilibrium N₂O₄: 0.0800 mol\nFlask volume: 0.500 dm³\n\nUse the completed table to calculate Kc.",
        "note": "Kc = (0.0800)² / 0.160 = 0.0400 mol dm⁻³.",
        "phase": "practice",
        "sectionId": "kc-ice",
        "numericAnswer": 0.04,
        "answers": [
          "0.04"
        ],
        "display": "0.04 mol dm⁻³",
        "unit": "mol dm⁻³",
        "conversion": false,
        "precision": "3 significant figures",
        "table": {
          "headers": [
            "",
            "N₂O₄",
            "NO₂"
          ],
          "rows": [
            [
              "E / mol",
              "0.0800",
              "0.0400"
            ],
            [
              "Equilibrium conc. / mol dm⁻³",
              "0.160",
              "0.0800"
            ]
          ]
        }
      },
      {
        "id": "eq-058",
        "number": 58,
        "type": "numeric",
        "prompt": "H₂(g) + I₂(g) ⇌ 2HI(g)\nAt equilibrium:\n[H₂] = 0.200 mol dm⁻³\n[I₂] = 0.200 mol dm⁻³\n[HI] = 0.800 mol dm⁻³\n\nCalculate Kc.",
        "note": "Kc = 0.800² / (0.200 × 0.200) = 16.0.",
        "phase": "practice",
        "sectionId": "kc-ice",
        "numericAnswer": 16,
        "answers": [
          "16"
        ],
        "display": "16 no units",
        "unit": "no units",
        "conversion": false,
        "precision": "3 significant figures",
        "independent": true
      },
      {
        "id": "eq-059",
        "number": 59,
        "type": "numeric",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nInitially: 0.100 mol of N₂O₄ and no NO₂\nFlask volume: 1.00 dm³\nAt equilibrium: 0.0600 mol of N₂O₄ remains\n\nCalculate Kc.",
        "note": "N₂O₄ consumed = 0.0400 mol, so NO₂ formed = 0.0800 mol. Kc = 0.0800² / 0.0600 = 0.107 mol dm⁻³.",
        "phase": "practice",
        "sectionId": "kc-ice",
        "numericAnswer": 0.10666666666666667,
        "answers": [
          "0.10666666666666667"
        ],
        "display": "0.1067 mol dm⁻³",
        "unit": "mol dm⁻³",
        "conversion": false,
        "precision": "3 significant figures",
        "independent": true
      },
      {
        "id": "eq-103",
        "number": "103",
        "type": "ice_table",
        "prompt": "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)\nInitially:\nSO₂: 2.00 mol\nO₂: 1.00 mol\nSO₃: 0 mol\nAt equilibrium, SO₃: 1.00 mol\nTotal equilibrium pressure: 10.0 atm\n\nComplete the ICE table and the equilibrium partial-pressure row.",
        "note": "For 1.00 mol of SO₃ formed, 1.00 mol of SO₂ and 0.500 mol of O₂ react. Total equilibrium amount = 2.50 mol. Multiply each mole fraction by 10.0 atm.",
        "phase": "practice",
        "sectionId": "kp-ice",
        "answers": [
          ""
        ],
        "display": "C: −1.00, −0.500, +1.00 mol; E: 1.00, 0.500, 1.00 mol; partial pressures: 4.00, 2.00, 4.00 atm",
        "ice": {
          "headers": [
            "SO₂",
            "O₂",
            "SO₃"
          ],
          "rows": [
            {
              "label": "I / mol",
              "cells": [
                "2.00",
                "1.00",
                "0"
              ]
            },
            {
              "label": "C / mol",
              "cells": [
                {
                  "id": "c-so2"
                },
                {
                  "id": "c-o2"
                },
                {
                  "id": "c-so3"
                }
              ],
              "kind": "change"
            },
            {
              "label": "E / mol",
              "cells": [
                {
                  "id": "e-so2"
                },
                {
                  "id": "e-o2"
                },
                "1.00"
              ]
            },
            {
              "label": "Equilibrium partial pressure / atm",
              "cells": [
                {
                  "id": "p-so2"
                },
                {
                  "id": "p-o2"
                },
                {
                  "id": "p-so3"
                }
              ]
            }
          ],
          "cells": [
            {
              "id": "c-so2",
              "label": "C / mol · SO₂"
            },
            {
              "id": "c-o2",
              "label": "C / mol · O₂"
            },
            {
              "id": "c-so3",
              "label": "C / mol · SO₃"
            },
            {
              "id": "e-so2",
              "label": "E / mol · SO₂"
            },
            {
              "id": "e-o2",
              "label": "E / mol · O₂"
            },
            {
              "id": "p-so2",
              "label": "Equilibrium partial pressure / atm · SO₂"
            },
            {
              "id": "p-o2",
              "label": "Equilibrium partial pressure / atm · O₂"
            },
            {
              "id": "p-so3",
              "label": "Equilibrium partial pressure / atm · SO₃"
            }
          ]
        },
        "cellAnswers": {
          "c-so2": -1,
          "c-o2": -0.5,
          "c-so3": 1,
          "e-so2": 1,
          "e-o2": 0.5,
          "p-so2": 4,
          "p-o2": 2,
          "p-so3": 4
        }
      },
      {
        "id": "eq-104",
        "number": "104",
        "type": "numeric",
        "prompt": "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)\nInitially:\nSO₂: 2.00 mol\nO₂: 1.00 mol\nSO₃: 0 mol\nAt equilibrium, SO₃: 1.00 mol\nTotal equilibrium pressure: 10.0 atm\n\nUse the completed table to calculate Kp.",
        "note": "Kp = 4.00² / (4.00² × 2.00) = 0.500 atm⁻¹.",
        "phase": "practice",
        "sectionId": "kp-ice",
        "numericAnswer": 0.5,
        "answers": [
          "0.5"
        ],
        "display": "0.5 atm⁻¹",
        "unit": "atm⁻¹",
        "conversion": false,
        "precision": "3 significant figures",
        "table": {
          "headers": [
            "",
            "SO₂",
            "O₂",
            "SO₃"
          ],
          "rows": [
            [
              "E / mol",
              "1.00",
              "0.500",
              "1.00"
            ],
            [
              "Equilibrium partial pressure / atm",
              "4.00",
              "2.00",
              "4.00"
            ]
          ]
        }
      },
      {
        "id": "eq-060",
        "number": 60,
        "type": "numeric",
        "prompt": "N₂O₄(g) ⇌ 2NO₂(g)\nAt equilibrium:\nN₂O₄: 1.00 mol\nNO₂: 2.00 mol\nTotal pressure: 90.0 kPa\n\nCalculate Kp.",
        "note": "Total = 3.00 mol; p(N₂O₄) = 30.0 kPa and p(NO₂) = 60.0 kPa. Kp = 60.0² / 30.0 = 120 kPa.",
        "phase": "practice",
        "sectionId": "kp-ice",
        "numericAnswer": 120,
        "answers": [
          "120"
        ],
        "display": "120 kPa",
        "unit": "kPa",
        "conversion": false,
        "precision": "3 significant figures",
        "independent": true
      }
    ],
    "sections": [
      {
        "id": "kc-expressions",
        "title": "Writing Kc expressions",
        "graphic": "kc",
        "studyNotes": [
          {
            "title": "Use equilibrium concentrations.",
            "body": "Products go above reactants. Each concentration is raised to its balanced-equation coefficient. Omit pure solids.",
            "example": "For H₂ + I₂ ⇌ 2HI: Kc = [HI]² / ([H₂][I₂])."
          },
          {
            "title": "Find the units from the expression.",
            "body": "Insert mol dm⁻³ for each concentration and simplify. Units depend on the equation as written.",
            "example": "[concentration]² / [concentration] gives mol dm⁻³."
          }
        ]
      },
      {
        "id": "changing-k",
        "title": "What K tells us",
        "graphic": "changing-k",
        "studyNotes": [
          {
            "title": "Composition, not speed.",
            "body": "For a given reaction, a very large K indicates that products are favoured. It does not tell you how fast equilibrium is reached.",
            "example": "K = 1 does not generally mean equal amounts of all species."
          },
          {
            "title": "Temperature changes K.",
            "body": "At constant temperature, changing pressure, concentration or adding a catalyst does not change K. Heating decreases K for an exothermic forward reaction and increases K for an endothermic one.",
            "example": "A shift in equilibrium composition does not always mean K changes."
          }
        ]
      },
      {
        "id": "kp-expressions",
        "title": "Partial pressures and Kp",
        "graphic": "kp",
        "studyNotes": [
          {
            "title": "One gas in a mixture.",
            "body": "A partial pressure is the pressure a gas would exert alone in the same volume at the same temperature.",
            "example": "Partial pressure = mole fraction × total pressure."
          },
          {
            "title": "Use one pressure unit.",
            "body": "Kp uses equilibrium gas partial pressures, each raised to its coefficient. Omit pure solids.",
            "example": "Use kPa, Pa or atm consistently; derive the Kp units from the expression."
          }
        ]
      },
      {
        "id": "kc-ice",
        "title": "Kc: ICE → concentration",
        "graphic": "ice",
        "studyNotes": [
          {
            "title": "Keep the ICE table in moles.",
            "body": "I = Initial; C = Change; E = Equilibrium. Use coefficient ratios for the changes. For each species, E = I + C.",
            "example": "Worked answers show − for consumption and + for formation. In the C row, either sign or no sign is accepted if the magnitude is correct."
          },
          {
            "title": "Add a concentration row.",
            "body": "Divide each equilibrium amount by the flask volume in dm³. Use these concentrations in Kc.",
            "example": "Concentration / mol dm⁻³ = equilibrium amount / mol ÷ volume / dm³."
          }
        ]
      },
      {
        "id": "kp-ice",
        "title": "Kp: ICE → partial pressure",
        "graphic": "ice",
        "studyNotes": [
          {
            "title": "Start with equilibrium moles.",
            "body": "Use the same ICE method. Then add all equilibrium gas amounts to find the equilibrium total.",
            "example": "Do not use the initial total after gas moles have changed."
          },
          {
            "title": "Add a partial-pressure row.",
            "body": "For each gas, divide its equilibrium moles by the equilibrium total, then multiply by total pressure.",
            "example": "Use the partial pressures in Kp. Keep the pressure units consistent."
          }
        ]
      }
    ]
  },
  {
    "id": "acid-base",
    "title": "Acids, Bases & Salt Solutions",
    "description": "Follow the proton and predict the pH.",
    "questions": [
      {
        "id": "eq-061",
        "number": 61,
        "type": "word_bank",
        "prompt": "Define a Brønsted–Lowry acid.",
        "note": "A Brønsted–Lowry acid donates H⁺.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "steps": [
          "An acid is a proton {{1}}."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "indicator"
          },
          {
            "id": "w1",
            "text": "donor"
          },
          {
            "id": "w2",
            "text": "acceptor"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "donor"
      },
      {
        "id": "eq-062",
        "number": 62,
        "type": "word_bank",
        "prompt": "Define a Brønsted–Lowry base.",
        "note": "A Brønsted–Lowry base accepts H⁺.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "steps": [
          "A base is a proton {{1}}."
        ],
        "blanks": [
          {
            "id": "1"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "catalyst"
          },
          {
            "id": "w1",
            "text": "acceptor"
          },
          {
            "id": "w2",
            "text": "donor"
          }
        ],
        "answerOrder": [
          "w1"
        ],
        "answers": [
          ""
        ],
        "display": "acceptor"
      },
      {
        "id": "eq-063",
        "number": 63,
        "type": "pair_choice",
        "prompt": "HCl + H₂O → H₃O⁺ + Cl⁻\nWhich reactant donates a proton?",
        "note": "HCl loses a proton to form Cl⁻.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "options": [
          {
            "value": "a",
            "text": "H₂O"
          },
          {
            "value": "b",
            "text": "HCl"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "HCl"
      },
      {
        "id": "eq-064",
        "number": 64,
        "type": "pair_choice",
        "prompt": "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻\nWhich reactant accepts a proton?",
        "note": "NH₃ gains H⁺ to form NH₄⁺.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "options": [
          {
            "value": "a",
            "text": "NH₃"
          },
          {
            "value": "b",
            "text": "H₂O"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "NH₃"
      },
      {
        "id": "eq-065",
        "number": 65,
        "type": "mcq",
        "prompt": "Which feature allows NH₃ to accept H⁺?",
        "note": "The lone pair forms a coordinate bond to H⁺.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "options": [
          {
            "value": "a",
            "text": "A positive charge on nitrogen"
          },
          {
            "value": "b",
            "text": "A lone pair on nitrogen"
          },
          {
            "value": "c",
            "text": "An ionic bond"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "A lone pair on nitrogen"
      },
      {
        "id": "eq-066",
        "number": 66,
        "type": "text",
        "prompt": "What is the conjugate base of HCl?",
        "note": "Remove one H⁺ from HCl to form Cl⁻.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "answers": [
          "Cl⁻",
          "Cl-"
        ],
        "display": "Cl⁻"
      },
      {
        "id": "eq-067",
        "number": 67,
        "type": "text",
        "prompt": "What is the conjugate acid of NH₃?",
        "note": "Add one H⁺ to NH₃ to form NH₄⁺.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "answers": [
          "NH₄⁺",
          "NH4+"
        ],
        "display": "NH₄⁺"
      },
      {
        "id": "eq-068",
        "number": 68,
        "type": "mcq",
        "prompt": "Which pair is a conjugate acid–base pair?",
        "note": "Conjugate pairs differ by exactly one proton.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "options": [
          {
            "value": "a",
            "text": "NH₃ / OH⁻"
          },
          {
            "value": "b",
            "text": "CH₃COOH / CH₃COO⁻"
          },
          {
            "value": "c",
            "text": "HCl / NaOH"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "CH₃COOH / CH₃COO⁻"
      },
      {
        "id": "eq-069",
        "number": 69,
        "type": "word_bank",
        "prompt": "Describe the two roles of water.",
        "note": "Water can behave as either a Brønsted–Lowry acid or base.",
        "phase": "practice",
        "sectionId": "proton-transfer",
        "steps": [
          "Water can {{1}} a proton or {{2}} a proton."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "destroy"
          },
          {
            "id": "w4",
            "text": "neutralise"
          },
          {
            "id": "w1",
            "text": "donate"
          },
          {
            "id": "w2",
            "text": "accept"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "donate; accept",
        "equivalentGroups": [
          [
            "w1",
            "w2"
          ]
        ]
      },
      {
        "id": "eq-070",
        "number": 70,
        "type": "mcq",
        "prompt": "A strong acid in dilute aqueous solution:",
        "note": "Strong acids ionise essentially completely in dilute aqueous solution.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "only partially ionises"
          },
          {
            "value": "b",
            "text": "does not form ions"
          },
          {
            "value": "c",
            "text": "ionises essentially completely"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "ionises essentially completely"
      },
      {
        "id": "eq-071",
        "number": 71,
        "type": "mcq",
        "prompt": "A weak acid in aqueous solution:",
        "note": "Weakness describes partial ionisation.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "cannot react with a base"
          },
          {
            "value": "b",
            "text": "only partially ionises"
          },
          {
            "value": "c",
            "text": "always has a low concentration"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "only partially ionises"
      },
      {
        "id": "eq-072",
        "number": 72,
        "type": "mcq",
        "prompt": "Which statement is correct?",
        "note": "Strength is about ionisation; concentration is amount per volume.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "A weak acid must be dilute."
          },
          {
            "value": "b",
            "text": "A strong acid must be concentrated."
          },
          {
            "value": "c",
            "text": "Acid strength and concentration describe different things."
          }
        ],
        "answers": [
          "c"
        ],
        "display": "Acid strength and concentration describe different things."
      },
      {
        "id": "eq-073",
        "number": 73,
        "type": "pair_choice",
        "prompt": "HCl and CH₃COOH have the same concentration and temperature.\nWhich has the lower pH?",
        "note": "HCl ionises more completely and produces a higher H⁺ concentration.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "CH₃COOH"
          },
          {
            "value": "b",
            "text": "HCl"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "HCl"
      },
      {
        "id": "eq-074",
        "number": 74,
        "type": "pair_choice",
        "prompt": "Dilute HCl and CH₃COOH solutions have the same concentration and temperature.\nWhich has the greater electrical conductivity?",
        "note": "HCl has a greater concentration of mobile ions.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "HCl"
          },
          {
            "value": "b",
            "text": "CH₃COOH"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "HCl"
      },
      {
        "id": "eq-075",
        "number": 75,
        "type": "mcq",
        "prompt": "Water is added to an ethanoic acid solution.\nWhat happens?",
        "note": "On dilution, percentage ionisation increases, but [H⁺] decreases.",
        "phase": "practice",
        "sectionId": "strength",
        "options": [
          {
            "value": "a",
            "text": "Its percentage ionisation increases and its pH increases."
          },
          {
            "value": "b",
            "text": "Its percentage ionisation decreases and its pH decreases."
          },
          {
            "value": "c",
            "text": "Its percentage ionisation increases and its pH decreases."
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Its percentage ionisation increases and its pH increases."
      },
      {
        "id": "eq-076",
        "number": 76,
        "type": "mcq",
        "prompt": "At 25 °C, an aqueous solution of NaCl is approximately:",
        "note": "Na⁺ and Cl⁻ do not appreciably alter the acid–base balance of water.",
        "phase": "practice",
        "sectionId": "salt-solutions",
        "options": [
          {
            "value": "a",
            "text": "neutral"
          },
          {
            "value": "b",
            "text": "alkaline"
          },
          {
            "value": "c",
            "text": "acidic"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "neutral"
      },
      {
        "id": "eq-077",
        "number": 77,
        "type": "mcq",
        "prompt": "At 25 °C, an aqueous solution of NH₄Cl is:",
        "note": "NH₄⁺ reacts with water to form H₃O⁺.",
        "phase": "practice",
        "sectionId": "salt-solutions",
        "options": [
          {
            "value": "a",
            "text": "alkaline"
          },
          {
            "value": "b",
            "text": "acidic"
          },
          {
            "value": "c",
            "text": "neutral"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "acidic"
      },
      {
        "id": "eq-078",
        "number": 78,
        "type": "word_bank",
        "prompt": "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺",
        "note": "NH₄⁺ donates H⁺, making the solution acidic.",
        "phase": "practice",
        "sectionId": "salt-solutions",
        "steps": [
          "NH₄⁺ acts as an {{1}}.",
          "It {{2}} a proton to water."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "base"
          },
          {
            "id": "w4",
            "text": "accepts"
          },
          {
            "id": "w1",
            "text": "acid"
          },
          {
            "id": "w2",
            "text": "donates"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "acid; donates"
      },
      {
        "id": "eq-079",
        "number": 79,
        "type": "word_bank",
        "prompt": "CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻",
        "note": "Ethanoate accepts a proton and forms OH⁻.",
        "phase": "practice",
        "sectionId": "salt-solutions",
        "steps": [
          "CH₃COO⁻ {{1}} a proton from water.",
          "The solution becomes {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "donates"
          },
          {
            "id": "w4",
            "text": "acidic"
          },
          {
            "id": "w1",
            "text": "accepts"
          },
          {
            "id": "w2",
            "text": "alkaline"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "accepts; alkaline"
      },
      {
        "id": "eq-080",
        "number": 80,
        "type": "pair_choice",
        "prompt": "A salt is formed from a weak acid and a weak base.\nMust its aqueous solution be neutral?",
        "note": "Compare the relative strengths; do not assume a neutral pH.",
        "phase": "practice",
        "sectionId": "salt-solutions",
        "options": [
          {
            "value": "a",
            "text": "Yes, always"
          },
          {
            "value": "b",
            "text": "No, it depends on the relative acid and base strengths"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "No, it depends on the relative acid and base strengths"
      }
    ],
    "sections": [
      {
        "id": "proton-transfer",
        "title": "Follow the proton",
        "graphic": "acid",
        "studyNotes": [
          {
            "title": "Donor or acceptor?",
            "body": "A Brønsted–Lowry acid donates a proton. A base accepts a proton, using a lone pair to form a bond to H⁺.",
            "example": "Follow H⁺ transfer rather than judging by charge."
          },
          {
            "title": "Conjugate pairs differ by one H⁺.",
            "body": "An acid loses H⁺ to form its conjugate base. A base gains H⁺ to form its conjugate acid.",
            "example": "Water can donate or accept H⁺, depending on the other reactant."
          }
        ]
      },
      {
        "id": "strength",
        "title": "Strength is not concentration",
        "graphic": "strength",
        "studyNotes": [
          {
            "title": "Strong and weak describe ionisation.",
            "body": "A strong acid ionises essentially completely in dilute water. A weak acid only partially ionises. Concentrated and dilute describe the amount per volume.",
            "example": "A weak acid can be concentrated; a strong acid can be dilute."
          },
          {
            "title": "Compare like with like.",
            "body": "At the same concentration and temperature, dilute HCl has more H⁺ and greater conductivity than ethanoic acid.",
            "example": "Diluting a weak acid increases its percentage ionisation, but decreases [H⁺], so pH rises."
          }
        ]
      },
      {
        "id": "salt-solutions",
        "title": "Why are some salts acidic or alkaline?",
        "graphic": "salt",
        "studyNotes": [
          {
            "title": "Look at the ions in water.",
            "body": "NaCl is approximately neutral. NH₄⁺ donates H⁺ to water, making ammonium salts acidic. CH₃COO⁻ accepts H⁺ from water, making ethanoate salts alkaline.",
            "example": "NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺"
          },
          {
            "title": "Weak acid + weak base: compare strengths.",
            "body": "A salt from a weak acid and a weak base is not automatically neutral. Its pH depends on the relative acid and base strengths.",
            "example": "CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻"
          }
        ]
      }
    ]
  },
  {
    "id": "titration",
    "title": "Titration Curves & Indicators",
    "description": "Read the curve, choose an indicator and calculate.",
    "questions": [
      {
        "id": "eq-081",
        "number": 81,
        "type": "mcq",
        "prompt": "A standard solution has a known:",
        "note": "A standard solution has an accurately known concentration.",
        "phase": "practice",
        "sectionId": "equivalence",
        "options": [
          {
            "value": "a",
            "text": "concentration"
          },
          {
            "value": "b",
            "text": "colour only"
          },
          {
            "value": "c",
            "text": "temperature only"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "concentration"
      },
      {
        "id": "eq-082",
        "number": 82,
        "type": "mcq",
        "prompt": "The equivalence point is reached when:",
        "note": "Use the balanced reaction ratio, not equal volumes.",
        "phase": "practice",
        "sectionId": "equivalence",
        "options": [
          {
            "value": "a",
            "text": "equal volumes have always been mixed"
          },
          {
            "value": "b",
            "text": "the pH must be 7"
          },
          {
            "value": "c",
            "text": "the acid and base have reacted in the exact stoichiometric ratio"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "the acid and base have reacted in the exact stoichiometric ratio"
      },
      {
        "id": "eq-083",
        "number": 83,
        "type": "mcq",
        "prompt": "The indicator end-point is identified by:",
        "note": "The visible colour change marks the indicator end-point.",
        "phase": "practice",
        "sectionId": "equivalence",
        "options": [
          {
            "value": "a",
            "text": "the solution always reaching pH 7"
          },
          {
            "value": "b",
            "text": "an observed colour change"
          },
          {
            "value": "c",
            "text": "all the liquid evaporating"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "an observed colour change"
      },
      {
        "id": "eq-084",
        "number": 84,
        "type": "mcq",
        "prompt": "HCl is titrated with NaOH at 25 °C.\nThe pH at the equivalence point is approximately:",
        "note": "The strong acid/strong base salt solution is approximately neutral.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "7"
          },
          {
            "value": "b",
            "text": "below 7"
          },
          {
            "value": "c",
            "text": "above 7"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "7",
        "figure": {
          "kind": "titration",
          "curve": "strong-up"
        }
      },
      {
        "id": "eq-085",
        "number": 85,
        "type": "mcq",
        "prompt": "CH₃COOH is titrated with NaOH at 25 °C.\nThe pH at the equivalence point is:",
        "note": "CH₃COO⁻ reacts with water to produce OH⁻.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "equal to 7"
          },
          {
            "value": "b",
            "text": "above 7"
          },
          {
            "value": "c",
            "text": "below 7"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "above 7",
        "figure": {
          "kind": "titration",
          "curve": "weak-up"
        }
      },
      {
        "id": "eq-086",
        "number": 86,
        "type": "mcq",
        "prompt": "NH₃ is titrated with HCl at 25 °C.\nThe pH at the equivalence point is:",
        "note": "NH₄⁺ reacts with water to produce H₃O⁺.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "above 7"
          },
          {
            "value": "b",
            "text": "below 7"
          },
          {
            "value": "c",
            "text": "equal to 7"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "below 7",
        "figure": {
          "kind": "titration",
          "curve": "weak-base-down"
        }
      },
      {
        "id": "eq-087",
        "number": 87,
        "type": "pair_choice",
        "prompt": "NaOH is added to HCl.\nDoes the pH generally increase or decrease?",
        "note": "Added alkali consumes acid, then is present in excess.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "Decrease"
          },
          {
            "value": "b",
            "text": "Increase"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Increase"
      },
      {
        "id": "eq-088",
        "number": 88,
        "type": "pair_choice",
        "prompt": "HCl is added to NaOH.\nDoes the pH generally increase or decrease?",
        "note": "Added acid consumes alkali, then is present in excess.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "Increase"
          },
          {
            "value": "b",
            "text": "Decrease"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Decrease"
      },
      {
        "id": "eq-089",
        "number": 89,
        "type": "pair_choice",
        "prompt": "The initial solution is acidic.\nThe pH rises as NaOH is added.\nThe equivalence-point pH is above 7.\nWhich acid is most likely present initially?",
        "note": "A weak acid titrated with a strong base has an alkaline equivalence point.",
        "phase": "practice",
        "sectionId": "curves",
        "options": [
          {
            "value": "a",
            "text": "HCl"
          },
          {
            "value": "b",
            "text": "CH₃COOH"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "CH₃COOH",
        "figure": {
          "kind": "titration",
          "curve": "weak-up"
        }
      },
      {
        "id": "eq-090",
        "number": 90,
        "type": "word_bank",
        "prompt": "Explain why a weak acid–weak base indicator end-point is difficult to identify.",
        "note": "Without a sharp pH change, the colour change is gradual.",
        "phase": "practice",
        "sectionId": "curves",
        "steps": [
          "There is no {{1}} pH change near the equivalence point.",
          "The end-point is difficult to identify {{2}}."
        ],
        "blanks": [
          {
            "id": "1"
          },
          {
            "id": "2"
          }
        ],
        "wordBank": [
          {
            "id": "w3",
            "text": "neutral"
          },
          {
            "id": "w4",
            "text": "slowly"
          },
          {
            "id": "w1",
            "text": "sharp"
          },
          {
            "id": "w2",
            "text": "accurately"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "answers": [
          ""
        ],
        "display": "sharp; accurately"
      },
      {
        "id": "eq-091",
        "number": 91,
        "type": "mcq",
        "prompt": "An acid–base indicator works because its two forms have different:",
        "note": "The acid and conjugate-base forms have different colours.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "numbers of atoms only"
          },
          {
            "value": "b",
            "text": "temperatures"
          },
          {
            "value": "c",
            "text": "colours"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "colours"
      },
      {
        "id": "eq-092",
        "number": 92,
        "type": "pair_choice",
        "prompt": "HIn(aq) ⇌ H⁺(aq) + In⁻(aq)\nHIn: red\nIn⁻: yellow\nMore acid is added.\nWhich colour is favoured?",
        "note": "Added H⁺ shifts the equilibrium left, favouring red HIn.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "Red"
          },
          {
            "value": "b",
            "text": "Yellow"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Red"
      },
      {
        "id": "eq-093",
        "number": 93,
        "type": "pair_choice",
        "prompt": "HIn(aq) ⇌ H⁺(aq) + In⁻(aq)\nHIn: red\nIn⁻: yellow\nAn alkali removes H⁺.\nWhich colour is favoured?",
        "note": "Removing H⁺ shifts the equilibrium right, favouring yellow In⁻.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "Yellow"
          },
          {
            "value": "b",
            "text": "Red"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Yellow"
      },
      {
        "id": "eq-094",
        "number": 94,
        "type": "mcq",
        "prompt": "A suitable indicator should change colour:",
        "note": "A small titrant addition should produce a complete, clear colour change.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "only at pH 7"
          },
          {
            "value": "b",
            "text": "at the initial pH"
          },
          {
            "value": "c",
            "text": "within the steep section of the titration curve"
          }
        ],
        "answers": [
          "c"
        ],
        "display": "within the steep section of the titration curve"
      },
      {
        "id": "eq-095",
        "number": 95,
        "type": "mcq",
        "prompt": "CH₃COOH is titrated with NaOH.\nSteep pH-change region: 7.5–11.0\nWhich indicator is more suitable?",
        "note": "Phenolphthalein changes colour within the given steep region.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "Methyl orange: pH 3.2–4.4"
          },
          {
            "value": "b",
            "text": "Phenolphthalein: pH 8.2–10.0"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "Phenolphthalein: pH 8.2–10.0"
      },
      {
        "id": "eq-096",
        "number": 96,
        "type": "mcq",
        "prompt": "NH₃ is titrated with HCl.\nSteep pH-change region: 3.5–7.5\nWhich indicator is more suitable?",
        "note": "Methyl red changes colour within the given steep region.",
        "phase": "practice",
        "sectionId": "indicators",
        "options": [
          {
            "value": "a",
            "text": "Methyl red: pH 4.2–6.3"
          },
          {
            "value": "b",
            "text": "Phenolphthalein: pH 8.2–10.0"
          }
        ],
        "answers": [
          "a"
        ],
        "display": "Methyl red: pH 4.2–6.3"
      },
      {
        "id": "eq-097",
        "number": 97,
        "type": "pair_choice",
        "prompt": "One mole of a diprotic acid is completely neutralised by NaOH.\nHow many moles of NaOH are needed?",
        "note": "Each diprotic acid molecule can donate two H⁺ ions. Complete neutralisation needs two OH⁻ ions, so 1 mol of acid reacts with 2 mol of NaOH.",
        "phase": "practice",
        "sectionId": "titration-calculations",
        "options": [
          {
            "value": "a",
            "text": "1 mol"
          },
          {
            "value": "b",
            "text": "2 mol"
          }
        ],
        "answers": [
          "b"
        ],
        "display": "2 mol"
      },
      {
        "id": "eq-098",
        "number": 98,
        "type": "numeric",
        "prompt": "A diprotic acid is titrated with NaOH.\nTwo separate equivalence points are observed.\nFirst equivalence point: 12.5 cm³ of NaOH added\n\nWhat total volume of NaOH has been added at the second equivalence point?",
        "note": "Complete neutralisation requires twice the first equivalence-point volume.",
        "phase": "practice",
        "sectionId": "titration-calculations",
        "numericAnswer": 25,
        "answers": [
          "25"
        ],
        "display": "25 cm³",
        "unit": "cm³",
        "conversion": true,
        "precision": "exact conversion"
      },
      {
        "id": "eq-099",
        "number": 99,
        "type": "numeric",
        "prompt": "HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)\nVolume of HCl: 25.0 cm³\nConcentration of NaOH: 0.100 mol dm⁻³\nVolume of NaOH for complete reaction: 20.0 cm³\n\nCalculate the concentration of HCl.",
        "note": "n(NaOH) = 0.100 × 0.0200 = 0.00200 mol. The ratio is 1:1, so c(HCl) = 0.00200 / 0.0250 = 0.0800 mol dm⁻³.",
        "phase": "practice",
        "sectionId": "titration-calculations",
        "numericAnswer": 0.08,
        "answers": [
          "0.08"
        ],
        "display": "0.08 mol dm⁻³",
        "unit": "mol dm⁻³",
        "conversion": false,
        "precision": "3 significant figures",
        "independent": true
      },
      {
        "id": "eq-100",
        "number": 100,
        "type": "numeric",
        "prompt": "H₂SO₄(aq) + 2NaOH(aq) → Na₂SO₄(aq) + 2H₂O(l)\nVolume of H₂SO₄: 25.0 cm³\nConcentration of NaOH: 0.100 mol dm⁻³\nVolume of NaOH for complete neutralisation: 30.0 cm³\n\nCalculate the concentration of H₂SO₄.",
        "note": "n(NaOH) = 0.00300 mol. n(H₂SO₄) = 0.00300/2 = 0.00150 mol. c = 0.00150/0.0250 = 0.0600 mol dm⁻³.",
        "phase": "practice",
        "sectionId": "titration-calculations",
        "numericAnswer": 0.06,
        "answers": [
          "0.06"
        ],
        "display": "0.06 mol dm⁻³",
        "unit": "mol dm⁻³",
        "conversion": false,
        "precision": "3 significant figures",
        "independent": true
      }
    ],
    "sections": [
      {
        "id": "equivalence",
        "title": "Equivalence point or end-point?",
        "graphic": "titration",
        "studyNotes": [
          {
            "title": "Known concentration, known ratio.",
            "body": "A standard solution has a known concentration. At the equivalence point, acid and base have reacted in the exact equation ratio.",
            "example": "The equivalence-point pH is not always 7."
          },
          {
            "title": "End-point is observed.",
            "body": "An indicator end-point is the observed colour change. Choose an indicator whose transition range lies within the steep pH change.",
            "example": "The end-point should be close to the equivalence point."
          }
        ]
      },
      {
        "id": "curves",
        "title": "Read a titration curve",
        "graphic": "titration",
        "studyNotes": [
          {
            "title": "Read the axes first.",
            "body": "Identify the initial solution and what is added. Adding alkali raises pH; adding acid lowers it.",
            "example": "At 25 °C: strong acid/strong base → pH 7 at equivalence."
          },
          {
            "title": "The salt determines the equivalence pH.",
            "body": "Weak acid/strong base → above 7. Strong acid/weak base → below 7. Weak acid/weak base has no sharp pH jump.",
            "example": "Look at starting pH, curve direction and equivalence-point pH together."
          }
        ]
      },
      {
        "id": "indicators",
        "title": "Choose the indicator",
        "graphic": "indicator",
        "studyNotes": [
          {
            "title": "Two forms, two colours.",
            "body": "An indicator is a weak acid or base. Its conjugate forms have different colours.",
            "example": "HIn ⇌ H⁺ + In⁻; adding H⁺ favours HIn."
          },
          {
            "title": "Match the transition range to the curve.",
            "body": "Use the steep pH-change region to choose an indicator. An indicator need not change at exactly pH 7.",
            "example": "Phenolphthalein suits a typical weak acid/strong base titration; methyl red suits a typical strong acid/weak base titration."
          }
        ]
      },
      {
        "id": "titration-calculations",
        "title": "Complete the calculation",
        "graphic": "titration",
        "studyNotes": [
          {
            "title": "A diprotic acid can donate two protons.",
            "body": "Complete neutralisation of 1 mol of a diprotic acid requires 2 mol of NaOH. If two distinct equivalence points are observed, the second total volume is twice the first.",
            "example": "Keep total volume added separate from extra volume added."
          },
          {
            "title": "Use the equation ratio.",
            "body": "Convert cm³ to dm³, calculate moles of the standard solution, use the equation ratio, then find the unknown concentration.",
            "example": "The final questions give the data; choose and carry out the calculation yourself."
          }
        ]
      }
    ]
  }
];
