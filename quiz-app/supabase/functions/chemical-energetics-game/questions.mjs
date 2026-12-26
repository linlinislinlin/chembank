// Approved 80-question AS bank; publication authorised. ce-012 revised to FORWARD activation energy.
export const levels = [
  {
    "id": "enthalpy-basics",
    "title": "Enthalpy Basics & Definitions",
    "description": "Follow the heat. Read the profile. Build precise definitions.",
    "questions": [
      {
        "id": "ce-001",
        "number": 1,
        "type": "mcq",
        "prompt": "The enthalpy change of reaction refers to the reaction:",
        "answers": [
          "a"
        ],
        "display": "as written in its balanced equation",
        "note": "The amounts are those shown by the balanced equation.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "as written in its balanced equation"
          },
          {
            "value": "b",
            "text": "producing exactly one mole of all products in total"
          },
          {
            "value": "c",
            "text": "using exactly one mole of all reactants in total"
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-002",
        "number": 2,
        "type": "mcq",
        "prompt": "A reaction transfers heat to the surroundings. It is:",
        "answers": [
          "b"
        ],
        "display": "exothermic",
        "note": "Exothermic reactions release heat to the surroundings.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "endothermic"
          },
          {
            "value": "b",
            "text": "exothermic"
          },
          {
            "value": "c",
            "text": "neither"
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-003",
        "number": 3,
        "type": "mcq",
        "prompt": "A reaction absorbs heat from the surroundings. What usually happens to the surroundings?",
        "answers": [
          "c"
        ],
        "display": "Their temperature decreases.",
        "note": "The surroundings lose heat to the reaction.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Their temperature increases."
          },
          {
            "value": "b",
            "text": "Their temperature stays unchanged."
          },
          {
            "value": "c",
            "text": "Their temperature decreases."
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-004",
        "number": 4,
        "type": "pair_choice",
        "prompt": "An exothermic reaction has a ______ ΔH.",
        "answers": [
          "b"
        ],
        "display": "Negative",
        "note": "Products have lower enthalpy than reactants.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Positive"
          },
          {
            "value": "b",
            "text": "Negative"
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-005",
        "number": 5,
        "type": "pair_choice",
        "prompt": "An endothermic reaction has a ______ ΔH.",
        "answers": [
          "a"
        ],
        "display": "Positive",
        "note": "Products have higher enthalpy than reactants.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Positive"
          },
          {
            "value": "b",
            "text": "Negative"
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-006",
        "number": 6,
        "type": "word_bank",
        "prompt": "Explain an exothermic reaction.",
        "answers": [
          ""
        ],
        "display": "to; lower",
        "note": "Energy leaves the reacting system.",
        "phase": "practice",
        "steps": [
          "Heat is transferred {{1}} the surroundings.",
          "Products have {{2}} enthalpy than reactants."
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
            "id": "w4",
            "text": "higher"
          },
          {
            "id": "w3",
            "text": "from"
          },
          {
            "id": "w2",
            "text": "lower"
          },
          {
            "id": "w1",
            "text": "to"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-007",
        "number": 7,
        "type": "mcq",
        "prompt": "Which expression gives ΔH?",
        "answers": [
          "b"
        ],
        "display": "H(products) − H(reactants)",
        "note": "Enthalpy change is final enthalpy minus initial enthalpy.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "H(reactants) − H(products)"
          },
          {
            "value": "b",
            "text": "H(products) − H(reactants)"
          },
          {
            "value": "c",
            "text": "H(products) + H(reactants)"
          }
        ],
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-008",
        "number": 8,
        "type": "numeric",
        "prompt": "For the reaction as written:\nReactant enthalpy = 120 kJ\nProduct enthalpy = 80 kJ\n\nCalculate ΔH.",
        "answers": [
          "-40"
        ],
        "display": "-40 kJ",
        "note": "ΔH = 80 − 120 = −40 kJ. The reaction is exothermic.",
        "phase": "practice",
        "numericAnswer": -40,
        "unit": "kJ",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "heat-flow"
      },
      {
        "id": "ce-009",
        "number": 9,
        "type": "mcq",
        "prompt": "On a reaction profile, products are below reactants. The reaction is:",
        "answers": [
          "a"
        ],
        "display": "exothermic",
        "note": "Products have lower enthalpy.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "exothermic"
          },
          {
            "value": "b",
            "text": "endothermic"
          },
          {
            "value": "c",
            "text": "impossible"
          }
        ],
        "figure": {
          "kind": "profile",
          "reactants": 100,
          "peak": 180,
          "products": 60,
          "showValues": false
        },
        "sectionId": "energy-profile"
      },
      {
        "id": "ce-010",
        "number": 10,
        "type": "mcq",
        "prompt": "Activation energy is the minimum energy that colliding particles need:",
        "answers": [
          "c"
        ],
        "display": "for a reaction to occur",
        "note": "Particles must overcome an energy barrier before reacting.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "to become larger"
          },
          {
            "value": "b",
            "text": "to stop moving"
          },
          {
            "value": "c",
            "text": "for a reaction to occur"
          }
        ],
        "sectionId": "energy-profile"
      },
      {
        "id": "ce-011",
        "number": 11,
        "type": "numeric",
        "prompt": "A reaction profile shows:\nReactants = 100 kJ mol⁻¹\nPeak = 180 kJ mol⁻¹\nProducts = 60 kJ mol⁻¹\n\nCalculate the forward activation energy.",
        "answers": [
          "80"
        ],
        "display": "80 kJ mol⁻¹",
        "note": "Forward Eₐ = peak − reactants = 180 − 100 = 80 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": 80,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "figure": {
          "kind": "profile",
          "reactants": 100,
          "peak": 180,
          "products": 60,
          "showValues": true
        },
        "sectionId": "energy-profile"
      },
      {
        "id": "ce-012",
        "number": 12,
        "type": "numeric",
        "prompt": "A reaction profile shows:\nReactants = 60 kJ mol⁻¹\nPeak = 180 kJ mol⁻¹\nProducts = 100 kJ mol⁻¹\n\nCalculate the forward activation energy.",
        "answers": [
          "120"
        ],
        "display": "120 kJ mol⁻¹",
        "note": "Start at the reactants: forward Eₐ = 180 − 60 = 120 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": 120,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "figure": {
          "kind": "profile",
          "reactants": 60,
          "peak": 180,
          "products": 100,
          "showValues": true
        },
        "sectionId": "energy-profile"
      },
      {
        "id": "ce-013",
        "number": 13,
        "type": "mcq",
        "prompt": "A catalyst:",
        "answers": [
          "a"
        ],
        "display": "lowers activation energy but does not change ΔH",
        "note": "A catalyst provides an alternative pathway. Reactant and product enthalpies do not change.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "lowers activation energy but does not change ΔH"
          },
          {
            "value": "b",
            "text": "lowers both activation energy and ΔH"
          },
          {
            "value": "c",
            "text": "makes every reaction exothermic"
          }
        ],
        "sectionId": "energy-profile"
      },
      {
        "id": "ce-014",
        "number": 14,
        "type": "mcq",
        "prompt": "Which conditions are used as standard conditions in this course?",
        "answers": [
          "b"
        ],
        "display": "298 K and 101 kPa",
        "note": "This CAIE 2025–2027 course uses 298 K and 101 kPa.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "273 K and 101 kPa"
          },
          {
            "value": "b",
            "text": "298 K and 101 kPa"
          },
          {
            "value": "c",
            "text": "298 K and 1 Pa"
          }
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-015",
        "number": 15,
        "type": "mcq",
        "prompt": "For standard enthalpy of formation, carbon is normally represented as:",
        "answers": [
          "c"
        ],
        "display": "C(s, graphite)",
        "note": "Graphite is carbon’s standard state under these conditions.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "C(g)"
          },
          {
            "value": "b",
            "text": "C(s, diamond)"
          },
          {
            "value": "c",
            "text": "C(s, graphite)"
          }
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-016",
        "number": 16,
        "type": "word_bank",
        "prompt": "Build the definition of standard enthalpy change of formation.",
        "answers": [
          ""
        ],
        "display": "one mole; compound; elements in their standard states",
        "note": "Formation refers to one mole of compound formed from elements in their standard states.",
        "phase": "practice",
        "steps": [
          "The enthalpy change when {{1}} of a {{2}} is formed from its {{3}} under standard conditions."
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
            "id": "w1",
            "text": "one mole"
          },
          {
            "id": "w6",
            "text": "gaseous atoms"
          },
          {
            "id": "w2",
            "text": "compound"
          },
          {
            "id": "w5",
            "text": "mixture"
          },
          {
            "id": "w4",
            "text": "two moles"
          },
          {
            "id": "w3",
            "text": "elements in their standard states"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-017",
        "number": 17,
        "type": "mcq",
        "prompt": "Which equation represents the standard enthalpy change of formation of methane?",
        "answers": [
          "a"
        ],
        "display": "C(s, graphite) + 2H₂(g) → CH₄(g)",
        "note": "Form one mole of methane from elements in their standard states.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "C(s, graphite) + 2H₂(g) → CH₄(g)"
          },
          {
            "value": "b",
            "text": "2C(s, graphite) + 4H₂(g) → 2CH₄(g)"
          },
          {
            "value": "c",
            "text": "C(g) + 4H(g) → CH₄(g)"
          }
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-018",
        "number": 18,
        "type": "word_bank",
        "prompt": "Build the definition of standard enthalpy change of combustion.",
        "answers": [
          ""
        ],
        "display": "one mole; completely; excess oxygen",
        "note": "One mole of substance undergoes complete combustion in excess oxygen.",
        "phase": "practice",
        "steps": [
          "The enthalpy change when {{1}} of a substance burns {{2}} in {{3}} under standard conditions."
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
            "text": "excess oxygen"
          },
          {
            "id": "w5",
            "text": "partly"
          },
          {
            "id": "w6",
            "text": "limited oxygen"
          },
          {
            "id": "w4",
            "text": "one kilogram"
          },
          {
            "id": "w1",
            "text": "one mole"
          },
          {
            "id": "w2",
            "text": "completely"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-019",
        "number": 19,
        "type": "mcq",
        "prompt": "Which equation represents the standard enthalpy change of combustion of methane?",
        "answers": [
          "b"
        ],
        "display": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)",
        "note": "One mole of methane burns completely.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "2CH₄(g) + 4O₂(g) → 2CO₂(g) + 4H₂O(l)"
          },
          {
            "value": "b",
            "text": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)"
          },
          {
            "value": "c",
            "text": "CH₄(g) + 1½O₂(g) → CO(g) + 2H₂O(l)"
          }
        ],
        "sectionId": "standard-definitions"
      },
      {
        "id": "ce-020",
        "number": 20,
        "type": "word_bank",
        "prompt": "Build the definition of standard enthalpy change of neutralisation.",
        "answers": [
          ""
        ],
        "display": "one mole; water; alkali",
        "note": "Neutralisation enthalpy is per mole of water formed, not per mole of acid used.",
        "phase": "practice",
        "steps": [
          "The enthalpy change when {{1}} of {{2}} is formed when an acid reacts with an {{3}} under standard conditions."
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
            "id": "w5",
            "text": "hydrogen"
          },
          {
            "id": "w1",
            "text": "one mole"
          },
          {
            "id": "w4",
            "text": "two moles"
          },
          {
            "id": "w3",
            "text": "alkali"
          },
          {
            "id": "w2",
            "text": "water"
          },
          {
            "id": "w6",
            "text": "element"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "sectionId": "standard-definitions"
      }
    ],
    "sections": [
      {
        "id": "heat-flow",
        "title": "Heat flow and the sign of ΔH",
        "graphic": "heat",
        "studyNotes": [
          {
            "title": "Follow the heat.",
            "body": "Exothermic: heat goes from the reaction to the surroundings, so ΔH is negative. Endothermic: heat enters the reaction from the surroundings, so ΔH is positive.",
            "example": "The reacting system and its surroundings have opposite heat transfers."
          },
          {
            "title": "Products minus reactants.",
            "body": "ΔH = H(products) − H(reactants). The value refers to the amounts in the balanced equation as written.",
            "example": "Example: reactants 90 kJ, products 50 kJ → ΔH = −40 kJ."
          }
        ]
      },
      {
        "id": "energy-profile",
        "title": "Read the forward energy barrier",
        "graphic": "profile",
        "studyNotes": [
          {
            "title": "Start at the reactants.",
            "body": "Forward activation energy is the energy from the reactant level to the peak. ΔH is the difference between product and reactant levels.",
            "example": "Eₐ(forward) = peak − reactants. We practise only forward activation energy here."
          },
          {
            "title": "Catalysts change the pathway.",
            "body": "A catalyst lowers the activation energy by providing an alternative route. It does not change reactant or product enthalpy, or ΔH.",
            "example": "Lower barrier. Same start and finish."
          }
        ]
      },
      {
        "id": "standard-definitions",
        "title": "Standard conditions and definitions",
        "graphic": "definitions",
        "studyNotes": [
          {
            "title": "Keep the conditions and states clear.",
            "body": "This CAIE 2025–2027 course uses 298 K and 101 kPa. Substances are in their standard states; carbon is graphite.",
            "example": "Formation: make ONE mole of compound from its elements in their standard states."
          },
          {
            "title": "One mole of what?",
            "body": "Combustion: burn one mole of SUBSTANCE completely in excess oxygen. Neutralisation: form one mole of WATER when acid reacts with alkali.",
            "example": "H⁺(aq) + OH⁻(aq) → H₂O(l). Standard reaction enthalpy instead follows the equation as written."
          }
        ]
      }
    ]
  },
  {
    "id": "calorimetry",
    "title": "Calorimetry",
    "description": "Measure a temperature change and calculate a molar enthalpy.",
    "questions": [
      {
        "id": "ce-021",
        "number": 21,
        "type": "mcq",
        "prompt": "In q = mcΔT, m is the mass of:",
        "answers": [
          "a"
        ],
        "display": "the substance whose temperature change is measured",
        "note": "Use the mass of the solution or water being heated or cooled.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "the substance whose temperature change is measured"
          },
          {
            "value": "b",
            "text": "only the limiting reactant"
          },
          {
            "value": "c",
            "text": "only the solid added"
          }
        ],
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-022",
        "number": 22,
        "type": "mcq",
        "prompt": "Which is a suitable unit for the specific heat capacity of water?",
        "answers": [
          "b"
        ],
        "display": "J g⁻¹ K⁻¹",
        "note": "It is energy per gram per degree of temperature change.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "kJ mol⁻¹"
          },
          {
            "value": "b",
            "text": "J g⁻¹ K⁻¹"
          },
          {
            "value": "c",
            "text": "mol dm⁻³"
          }
        ],
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-023",
        "number": 23,
        "type": "numeric",
        "prompt": "Initial temperature = 24.0 °C\nFinal temperature = 30.0 °C\n\nCalculate ΔT.",
        "answers": [
          "6"
        ],
        "display": "6 K",
        "note": "30.0 − 24.0 = 6.0 K. A temperature difference has the same numerical value in °C and K.",
        "phase": "practice",
        "numericAnswer": 6,
        "unit": "K",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-024",
        "number": 24,
        "type": "numeric",
        "prompt": "Acid volume = 50.0 cm³\nAlkali volume = 50.0 cm³\nDensity of each solution = 1.00 g cm⁻³\nAssume volumes are additive.\n\nCalculate the total solution mass.",
        "answers": [
          "100"
        ],
        "display": "100 g",
        "note": "m = (50.0 + 50.0) × 1.00 = 100 g.",
        "phase": "practice",
        "numericAnswer": 100,
        "unit": "g",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-025",
        "number": 25,
        "type": "numeric",
        "prompt": "Solution mass = 100 g\nTemperature rise = 6.00 K\nc = 4.18 J g⁻¹ K⁻¹\n\nCalculate the heat absorbed by the solution in J.",
        "answers": [
          "2508"
        ],
        "display": "2.51e+03 J",
        "note": "q = 100 × 4.18 × 6.00 = 2508 J ≈ 2.51 × 10³ J.",
        "phase": "practice",
        "numericAnswer": 2508,
        "unit": "J",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-026",
        "number": 26,
        "type": "numeric",
        "prompt": "Convert 2508 J to kJ.",
        "answers": [
          "2.508"
        ],
        "display": "2.508 kJ",
        "note": "Divide by 1000: 2508 ÷ 1000 = 2.508 kJ.",
        "phase": "practice",
        "numericAnswer": 2.508,
        "unit": "kJ",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "heat-measurement"
      },
      {
        "id": "ce-027",
        "number": 27,
        "type": "numeric",
        "prompt": "HCl volume = 50.0 cm³\nHCl concentration = 1.00 mol dm⁻³\n\nCalculate the amount of HCl.",
        "answers": [
          "0.05"
        ],
        "display": "0.05 mol",
        "note": "n = cV = 1.00 × 0.0500 = 0.0500 mol.",
        "phase": "guided",
        "numericAnswer": 0.05,
        "unit": "mol",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "molar-heat"
      },
      {
        "id": "ce-028",
        "number": 28,
        "type": "mcq",
        "prompt": "A reaction makes the solution warmer. The solution absorbs heat, so the reaction’s ΔH is:",
        "answers": [
          "c"
        ],
        "display": "negative",
        "note": "Heat released by the reaction is absorbed by the solution.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "positive"
          },
          {
            "value": "b",
            "text": "zero"
          },
          {
            "value": "c",
            "text": "negative"
          }
        ],
        "sectionId": "molar-heat"
      },
      {
        "id": "ce-029",
        "number": 29,
        "type": "mcq",
        "prompt": "The solution warms during neutralisation. Which expression gives the reaction enthalpy per mole of water?",
        "answers": [
          "b"
        ],
        "display": "−q(solution) / n(H₂O)",
        "note": "−q(solution) / n(H₂O).",
        "phase": "practice",
        "sectionId": "molar-heat",
        "options": [
          {
            "value": "a",
            "text": "q(solution) / n(H₂O)"
          },
          {
            "value": "b",
            "text": "−q(solution) / n(H₂O)"
          },
          {
            "value": "c",
            "text": "−q(solution) × n(H₂O)"
          }
        ]
      },
      {
        "id": "ce-030",
        "number": 30,
        "type": "numeric",
        "prompt": "Mix these two solutions:\nHCl: 25.0 cm³ at 1.00 mol dm⁻³\nNaOH: 25.0 cm³ at 1.00 mol dm⁻³\n\nTemperature rise = 6.80 K\nDensity = 1.00 g cm⁻³\nc = 4.18 J g⁻¹ K⁻¹\nAssume no heat loss.\n\nCalculate ΔH per mole of water formed.",
        "answers": [
          "-56.848"
        ],
        "display": "-56.8 kJ mol⁻¹",
        "note": "m = 50.0 g; n(H₂O) = 0.0250 mol. ΔH = −(50.0 × 4.18 × 6.80) ÷ (1000 × 0.0250) = −56.8 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -56.848,
        "unit": "kJ mol⁻¹",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "molar-heat"
      },
      {
        "id": "ce-031",
        "number": 31,
        "type": "numeric",
        "prompt": "Water mass = 200 g\nTemperature rise = 10.0 K\nc = 4.18 J g⁻¹ K⁻¹\n\nCalculate the heat absorbed by the water in J.",
        "answers": [
          "8360"
        ],
        "display": "8.36e+03 J",
        "note": "q = 200 × 4.18 × 10.0 = 8360 J = 8.36 kJ.",
        "phase": "guided",
        "numericAnswer": 8360,
        "unit": "J",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "combustion-measurement"
      },
      {
        "id": "ce-032",
        "number": 32,
        "type": "numeric",
        "prompt": "Ethanol burned = 0.460 g\nMolar mass of ethanol = 46.0 g mol⁻¹\n\nCalculate the amount burned.",
        "answers": [
          "0.01"
        ],
        "display": "0.01 mol",
        "note": "n = 0.460 ÷ 46.0 = 0.0100 mol.",
        "phase": "practice",
        "numericAnswer": 0.01,
        "unit": "mol",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "combustion-measurement"
      },
      {
        "id": "ce-033",
        "number": 33,
        "type": "mcq",
        "prompt": "In a fuel calorimetry experiment, which amount should divide the heat released to find the molar combustion enthalpy?",
        "answers": [
          "a"
        ],
        "display": "Moles of fuel burned",
        "note": "Moles of fuel burned.",
        "phase": "practice",
        "sectionId": "combustion-measurement",
        "options": [
          {
            "value": "a",
            "text": "Moles of fuel burned"
          },
          {
            "value": "b",
            "text": "Moles of water heated"
          },
          {
            "value": "c",
            "text": "Mass of the container"
          }
        ]
      },
      {
        "id": "ce-034",
        "number": 34,
        "type": "word_bank",
        "prompt": "Explain how heat loss affects a combustion result.",
        "answers": [
          ""
        ],
        "display": "smaller; less negative",
        "note": "The temperature rise underestimates the total heat released.",
        "phase": "practice",
        "steps": [
          "Some heat escapes without reaching the water.",
          "The calculated magnitude of the combustion enthalpy is {{1}}, and its value is {{2}}."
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
            "id": "w2",
            "text": "less negative"
          },
          {
            "id": "w1",
            "text": "smaller"
          },
          {
            "id": "w4",
            "text": "more negative"
          },
          {
            "id": "w3",
            "text": "larger"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "combustion-measurement"
      },
      {
        "id": "ce-035",
        "number": 35,
        "type": "mcq",
        "prompt": "Which change reduces unwanted heat exchange in cup calorimetry?",
        "answers": [
          "b"
        ],
        "display": "Use an insulated cup with a lid.",
        "note": "Insulation and a lid reduce unwanted heat transfer.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Remove the lid."
          },
          {
            "value": "b",
            "text": "Use an insulated cup with a lid."
          },
          {
            "value": "c",
            "text": "Use a metal cup without insulation."
          }
        ],
        "sectionId": "combustion-measurement"
      },
      {
        "id": "ce-036",
        "number": 36,
        "type": "mcq",
        "prompt": "Compared with complete combustion of the same amount of fuel, incomplete combustion usually releases:",
        "answers": [
          "a"
        ],
        "display": "less heat",
        "note": "Products such as CO retain energy that further oxidation would release.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "less heat"
          },
          {
            "value": "b",
            "text": "more heat"
          },
          {
            "value": "c",
            "text": "exactly the same heat"
          }
        ],
        "sectionId": "combustion-measurement"
      },
      {
        "id": "ce-037",
        "number": 37,
        "type": "mcq",
        "prompt": "To correct for heat loss after mixing, the cooling line is extrapolated back to:",
        "answers": [
          "c"
        ],
        "display": "the mixing time",
        "note": "This estimates the temperature before heat loss reduced the measured rise.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "the end of the experiment"
          },
          {
            "value": "b",
            "text": "the time when the thermometer was removed"
          },
          {
            "value": "c",
            "text": "the mixing time"
          }
        ],
        "sectionId": "experimental-quality"
      },
      {
        "id": "ce-038",
        "number": 38,
        "type": "numeric",
        "prompt": "Initial temperature = 20.0 °C\nMeasured maximum = 26.0 °C\nCorrected temperature at mixing = 26.8 °C\n\nCalculate the corrected temperature rise.",
        "answers": [
          "6.8"
        ],
        "display": "6.8 K",
        "note": "Use the corrected value: 26.8 − 20.0 = 6.8 K.",
        "phase": "practice",
        "numericAnswer": 6.8,
        "unit": "K",
        "conversion": true,
        "precision": "exact conversion",
        "figure": {
          "kind": "cooling"
        },
        "sectionId": "experimental-quality"
      },
      {
        "id": "ce-039",
        "number": 39,
        "type": "numeric",
        "prompt": "Uncertainty in each temperature reading = ±0.5 °C\nTemperature rise = 16.0 °C\n\nCalculate the percentage uncertainty.",
        "answers": [
          "6.25"
        ],
        "display": "6.25 %",
        "note": "Total absolute uncertainty = 0.5 + 0.5 = 1.0 °C. Percentage = (1.0 ÷ 16.0) × 100 = 6.25%.",
        "phase": "practice",
        "numericAnswer": 6.25,
        "unit": "%",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "experimental-quality"
      },
      {
        "id": "ce-040",
        "number": 40,
        "type": "numeric",
        "prompt": "Experimental ΔH = −185 kJ mol⁻¹\nAccepted ΔH = −217 kJ mol⁻¹\n\nCalculate the percentage error.",
        "answers": [
          "14.746543778801843"
        ],
        "display": "14.7 %",
        "note": "Difference = 32 kJ mol⁻¹. Percentage error = (32 ÷ 217) × 100 = 14.7%.",
        "phase": "practice",
        "numericAnswer": 14.746543778801843,
        "unit": "%",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "experimental-quality"
      },
      {
        "id": "ce-081",
        "number": 81,
        "type": "numeric",
        "phase": "practice",
        "sectionId": "calorimetry-independent",
        "prompt": "A spirit burner containing ethanol heats water.\n\nMass of water = 150 g\nInitial water temperature = 20.0 °C\nFinal water temperature = 35.0 °C\nMass of ethanol burned = 0.460 g\nMolar mass of ethanol = 46.0 g mol⁻¹\nc(water) = 4.18 J g⁻¹ K⁻¹\nAssume all heat released is absorbed by the water.\n\nCalculate the experimental molar enthalpy change of combustion of ethanol.",
        "answers": [
          "-940.5"
        ],
        "numericAnswer": -940.5,
        "display": "−941 kJ mol⁻¹",
        "unit": "kJ mol⁻¹",
        "precision": "3 significant figures",
        "conversion": false,
        "note": "ΔT = 35.0 − 20.0 = 15.0 K. q(water) = 150 × 4.18 × 15.0 = 9405 J = 9.405 kJ. n(ethanol) = 0.460 ÷ 46.0 = 0.0100 mol. ΔcH = −9.405 ÷ 0.0100 = −940.5 ≈ −941 kJ mol⁻¹."
      }
    ],
    "sections": [
      {
        "id": "heat-measurement",
        "title": "Find m, c and ΔT",
        "graphic": "calorimetry",
        "studyNotes": [
          {
            "title": "Measure the surroundings.",
            "body": "q(solution) = mcΔT. Use the total solution mass being heated, not just the reacting solid. For dilute solutions, we often assume density 1.00 g cm⁻³ and c = 4.18 J g⁻¹ K⁻¹.",
            "example": "ΔT = final temperature − initial temperature. J ÷ 1000 = kJ."
          }
        ]
      },
      {
        "id": "molar-heat",
        "title": "From heat to molar enthalpy",
        "graphic": "fraction",
        "studyNotes": [
          {
            "title": "Find the reacting amount.",
            "body": "n = cV with V in dm³, or n = mass / molar mass. For neutralisation, divide by the amount of WATER formed.",
            "example": "For HCl + NaOH → NaCl + H₂O, 0.020 mol reacting HCl forms 0.020 mol water."
          },
          {
            "title": "Add the reaction sign.",
            "body": "If the solution warms, q(solution) is positive but the reaction releases heat: ΔH = −q(solution) / n. Convert J to kJ before reporting kJ mol⁻¹.",
            "example": "Use the calculator to enter the calculation, including brackets when needed. Use result fills your answer without submitting."
          }
        ]
      },
      {
        "id": "combustion-measurement",
        "title": "Measure a combustion enthalpy",
        "graphic": "calorimetry",
        "studyNotes": [
          {
            "title": "Water gains heat; fuel loses heat.",
            "body": "First q(water) = mcΔT. Next n(fuel) = mass burned / molar mass. Finally ΔcH = −q(water) / n(fuel), with q in kJ.",
            "example": "Heat loss and incomplete combustion usually make the experimental value less negative than the true complete-combustion value."
          },
          {
            "title": "Improve the measurement.",
            "body": "An insulated cup and lid reduce heat exchange in cup experiments. For fuel experiments, prevent draughts and reduce heat escaping past the calorimeter.",
            "example": "Use the correct mass and units; do not confuse “smaller magnitude” with “more negative”."
          }
        ]
      },
      {
        "id": "experimental-quality",
        "title": "Corrections, uncertainty and error",
        "graphic": "cooling",
        "studyNotes": [
          {
            "title": "Correct for cooling.",
            "body": "For an exothermic mixing experiment, extrapolate the cooling line back to the mixing time. Use the corrected temperature to calculate ΔT.",
            "example": "Two temperature readings contribute uncertainty to their difference."
          },
          {
            "title": "Compare numbers fairly.",
            "body": "Percentage uncertainty = total absolute uncertainty ÷ measured change × 100. Percentage error = |experimental − accepted| ÷ |accepted| × 100.",
            "example": "If each reading is ±0.2 °C, the worst-case uncertainty in their difference is ±0.4 °C."
          }
        ]
      },
      {
        "id": "calorimetry-independent",
        "title": "Independent calorimetry challenge",
        "graphic": "calorimetry",
        "studyNotes": [
          {
            "title": "Put the ideas together.",
            "body": "Use the experimental information to calculate a complete molar enthalpy change on your own. Check your units and sign before submitting.",
            "example": "The worked solution appears after you check your answer."
          }
        ]
      }
    ]
  },
  {
    "id": "hess-law",
    "title": "Hess’s Law",
    "description": "Combine routes, reverse arrows and use the right subtraction.",
    "questions": [
      {
        "id": "ce-041",
        "number": 41,
        "type": "word_bank",
        "prompt": "Complete Hess’s law.",
        "answers": [
          ""
        ],
        "display": "route; conditions",
        "note": "Different routes between the same initial and final states have the same overall ΔH.",
        "phase": "guided",
        "steps": [
          "The overall enthalpy change is independent of the {{1}}, provided the initial and final {{2}} are the same."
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
            "text": "reaction speed"
          },
          {
            "id": "w1",
            "text": "route"
          },
          {
            "id": "w2",
            "text": "conditions"
          },
          {
            "id": "w4",
            "text": "colours"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-042",
        "number": 42,
        "type": "mcq",
        "prompt": "A reaction occurs directly or through two steps. With the same initial and final conditions, their total enthalpy changes are:",
        "answers": [
          "a"
        ],
        "display": "equal",
        "note": "This is the basis of Hess’s law.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "equal"
          },
          {
            "value": "b",
            "text": "always opposite in sign"
          },
          {
            "value": "c",
            "text": "unrelated"
          }
        ],
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-043",
        "number": 43,
        "type": "numeric",
        "prompt": "N₂(g) + 3H₂(g) → 2NH₃(g)\nΔH = −92 kJ mol⁻¹\n\nWhat is ΔH for the reverse reaction?",
        "answers": [
          "92"
        ],
        "display": "92 kJ mol⁻¹",
        "note": "Reversing the chemical equation reverses the sign of ΔH.",
        "phase": "practice",
        "numericAnswer": 92,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-044",
        "number": 44,
        "type": "numeric",
        "prompt": "N₂(g) + 3H₂(g) → 2NH₃(g)\nΔH = −92 kJ mol⁻¹\n\nCalculate ΔH for:\n2N₂(g) + 6H₂(g) → 4NH₃(g)",
        "answers": [
          "-184"
        ],
        "display": "-184 kJ mol⁻¹",
        "note": "Double the equation, so double ΔH: 2 × (−92) = −184.",
        "phase": "practice",
        "numericAnswer": -184,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-045",
        "number": 45,
        "type": "numeric",
        "prompt": "N₂(g) + 3H₂(g) → 2NH₃(g)\nΔH = −92 kJ mol⁻¹\n\nWhat is ΔH for forming one mole of NH₃(g)?",
        "answers": [
          "-46"
        ],
        "display": "-46 kJ mol⁻¹",
        "note": "Halve both the equation and ΔH: −92 ÷ 2 = −46.",
        "phase": "practice",
        "numericAnswer": -46,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-046",
        "number": 46,
        "type": "numeric",
        "prompt": "A → B: ΔH = −120 kJ mol⁻¹\nB → C: ΔH = +35 kJ mol⁻¹\n\nCalculate ΔH for A → C.",
        "answers": [
          "-85"
        ],
        "display": "-85 kJ mol⁻¹",
        "note": "Add the steps: −120 + 35 = −85 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -85,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-rules"
      },
      {
        "id": "ce-047",
        "number": 47,
        "type": "mcq",
        "prompt": "Given combustion data:\nC(s) + O₂(g) → CO₂(g)\nΔH = −394 kJ mol⁻¹\n\nCO(g) + ½O₂(g) → CO₂(g)\nΔH = −283 kJ mol⁻¹\n\nTarget reaction:\nC(s) + ½O₂(g) → CO(g)\n\nWhich calculation gives the target ΔH?",
        "answers": [
          "b"
        ],
        "display": "−394 − (−283)",
        "note": "Reverse the CO combustion step and add it to the first reaction.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "−394 + (−283)"
          },
          {
            "value": "b",
            "text": "−394 − (−283)"
          },
          {
            "value": "c",
            "text": "394 − (−283)"
          }
        ],
        "figure": {
          "kind": "hess"
        },
        "sectionId": "first-combustion-cycle"
      },
      {
        "id": "ce-048",
        "number": 48,
        "type": "mcq",
        "prompt": "The C and CO combustion reactions both end at CO₂. To obtain C(s) + ½O₂(g) → CO(g), which reaction must be reversed?",
        "answers": [
          "b"
        ],
        "display": "The combustion of CO",
        "note": "The combustion of CO.",
        "phase": "practice",
        "sectionId": "first-combustion-cycle",
        "options": [
          {
            "value": "a",
            "text": "The combustion of C"
          },
          {
            "value": "b",
            "text": "The combustion of CO"
          },
          {
            "value": "c",
            "text": "Both combustion reactions"
          }
        ]
      },
      {
        "id": "ce-049",
        "number": 49,
        "type": "mcq",
        "prompt": "Given standard enthalpies of formation, ΔfH°:\nValues are supplied for the reactants and products.\n\nWhich calculation gives the reaction enthalpy?",
        "answers": [
          "c"
        ],
        "display": "ΔH = total for products − total for reactants",
        "note": "Include the equation coefficients in each total.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "ΔH = total for reactants − total for products"
          },
          {
            "value": "b",
            "text": "ΔH = total for reactants + total for products"
          },
          {
            "value": "c",
            "text": "ΔH = total for products − total for reactants"
          }
        ],
        "sectionId": "hess-formation"
      },
      {
        "id": "ce-050",
        "number": 50,
        "type": "mcq",
        "prompt": "Which has a standard enthalpy change of formation of zero?",
        "answers": [
          "a"
        ],
        "display": "O₂(g), in its standard state",
        "note": "An element in its standard state has zero standard enthalpy of formation.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "O₂(g), in its standard state"
          },
          {
            "value": "b",
            "text": "CO₂(g)"
          },
          {
            "value": "c",
            "text": "O(g)"
          }
        ],
        "sectionId": "hess-formation"
      },
      {
        "id": "ce-051",
        "number": 51,
        "type": "mcq",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)\n\nWhen adding product formation enthalpies, what multiplier must be applied to ΔfH°[H₂O(l)]?",
        "answers": [
          "b"
        ],
        "display": "2",
        "note": "2.",
        "phase": "practice",
        "sectionId": "hess-formation",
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
            "text": "4"
          }
        ]
      },
      {
        "id": "ce-052",
        "number": 52,
        "type": "numeric",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)\n\nΔfH°[CO₂(g)] = −394 kJ mol⁻¹\nΔfH°[H₂O(l)] = −286 kJ mol⁻¹\nΔfH°[CH₄(g)] = −75 kJ mol⁻¹\nΔfH°[O₂(g)] = 0 kJ mol⁻¹\n\nCalculate ΔH.",
        "answers": [
          "-891"
        ],
        "display": "-891 kJ mol⁻¹",
        "note": "Products − reactants = −966 − (−75) = −891 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -891,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-formation"
      },
      {
        "id": "ce-053",
        "number": 53,
        "type": "mcq",
        "prompt": "In CH₄ + 2O₂ → CO₂ + 2H₂O, why multiply the formation enthalpy of water by 2?",
        "answers": [
          "b"
        ],
        "display": "Two moles of water form per reaction as written.",
        "note": "Enthalpy contributions scale with the amount in the balanced equation.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Water contains two hydrogen atoms."
          },
          {
            "value": "b",
            "text": "Two moles of water form per reaction as written."
          },
          {
            "value": "c",
            "text": "Oxygen has a coefficient of 2."
          }
        ],
        "sectionId": "hess-formation"
      },
      {
        "id": "ce-054",
        "number": 54,
        "type": "mcq",
        "prompt": "C(s) + 2H₂(g) + ½O₂(g) → CH₃OH(l)\n\nGiven combustion enthalpies:\nΔcH°[C(s)] = −394 kJ mol⁻¹\nΔcH°[H₂(g)] = −286 kJ mol⁻¹\nΔcH°[CH₃OH(l)] = −726 kJ mol⁻¹\n\nWhich calculation is correct?",
        "answers": [
          "a"
        ],
        "display": "−394 + 2(−286) − (−726)",
        "note": "Both routes reach the same combustion products. Use reactant combustion total minus product combustion total.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "−394 + 2(−286) − (−726)"
          },
          {
            "value": "b",
            "text": "−726 − [−394 + 2(−286)]"
          },
          {
            "value": "c",
            "text": "−394 − 286 − 726"
          }
        ],
        "sectionId": "hess-combustion"
      },
      {
        "id": "ce-055",
        "number": 55,
        "type": "mcq",
        "prompt": "When using combustion data in a Hess cycle, the two routes must lead to:",
        "answers": [
          "a"
        ],
        "display": "The same final products in the same states",
        "note": "The same final products in the same states.",
        "phase": "practice",
        "sectionId": "hess-combustion",
        "options": [
          {
            "value": "a",
            "text": "The same final products in the same states"
          },
          {
            "value": "b",
            "text": "The same number of molecules only"
          },
          {
            "value": "c",
            "text": "Different combustion products"
          }
        ]
      },
      {
        "id": "ce-056",
        "number": 56,
        "type": "numeric",
        "prompt": "Given these two reactions:\nCaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)\nΔH = −17 kJ mol⁻¹\n\nCaO(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l)\nΔH = −195 kJ mol⁻¹\n\nCalculate ΔH for:\nCaCO₃(s) → CaO(s) + CO₂(g)",
        "answers": [
          "178"
        ],
        "display": "178 kJ mol⁻¹",
        "note": "Subtract the second equation from the first: −17 − (−195) = +178 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": 178,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-combustion"
      },
      {
        "id": "ce-057",
        "number": 57,
        "type": "pair_choice",
        "prompt": "The decomposition of CaCO₃ has ΔH = +178 kJ mol⁻¹. It is:",
        "answers": [
          "a"
        ],
        "display": "Endothermic",
        "note": "A positive ΔH means energy is absorbed.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Endothermic"
          },
          {
            "value": "b",
            "text": "Exothermic"
          }
        ],
        "sectionId": "hess-combustion"
      },
      {
        "id": "ce-058",
        "number": 58,
        "type": "numeric",
        "prompt": "Both solids dissolve to give the same final solution.\n\nCuSO₄(s) → solution\nΔH = −67.0 kJ mol⁻¹\n\nCuSO₄·5H₂O(s) → same solution\nΔH = +11.3 kJ mol⁻¹\n\nCalculate ΔH for:\nCuSO₄(s) + 5H₂O(l) → CuSO₄·5H₂O(s)",
        "answers": [
          "-78.3"
        ],
        "display": "-78.3 kJ mol⁻¹",
        "note": "Reach the common solution, then reverse the hydrate dissolution: −67.0 − (+11.3) = −78.3 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -78.3,
        "unit": "kJ mol⁻¹",
        "conversion": false,
        "precision": "3 significant figures",
        "sectionId": "hess-combustion"
      },
      {
        "id": "ce-059",
        "number": 59,
        "type": "word_bank",
        "prompt": "Complete the two Hess calculation rules.",
        "answers": [
          ""
        ],
        "display": "reverse; double",
        "note": "ΔH must change consistently with the chemical equation.",
        "phase": "practice",
        "steps": [
          "When an equation is reversed, {{1}} the sign of ΔH.",
          "When all coefficients are doubled, {{2}} ΔH."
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
            "text": "keep"
          },
          {
            "id": "w4",
            "text": "halve"
          },
          {
            "id": "w1",
            "text": "reverse"
          },
          {
            "id": "w2",
            "text": "double"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "hess-combustion"
      },
      {
        "id": "ce-060",
        "number": 60,
        "type": "numeric",
        "prompt": "CO(g) + ½O₂(g) → CO₂(g)\n\nGiven formation enthalpies:\nΔfH°[CO₂(g)] = −394 kJ mol⁻¹\nΔfH°[CO(g)] = −111 kJ mol⁻¹\nΔfH°[O₂(g)] = 0 kJ mol⁻¹\n\nCalculate ΔH.",
        "answers": [
          "-283"
        ],
        "display": "-283 kJ mol⁻¹",
        "note": "ΔH = −394 − [−111 + 0] = −283 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -283,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hess-combustion"
      }
    ],
    "sections": [
      {
        "id": "hess-rules",
        "title": "Same start. Same finish.",
        "graphic": "hess",
        "studyNotes": [
          {
            "title": "Hess’s law follows the whole route.",
            "body": "Overall ΔH is independent of route when initial and final conditions are the same. Add the enthalpy changes of consecutive steps.",
            "example": "A → B: −70; B → C: +20. Therefore A → C: −50 kJ mol⁻¹."
          },
          {
            "title": "Change the equation, change ΔH.",
            "body": "Reverse a chemical equation: reverse the sign. Multiply all coefficients: multiply ΔH by the same factor.",
            "example": "Always apply the sign and scale changes to match the required equation."
          }
        ]
      },
      {
        "id": "first-combustion-cycle",
        "title": "Use combustion data to a common endpoint",
        "graphic": "hess",
        "studyNotes": [
          {
            "title": "Read the data type first.",
            "body": "The two supplied values are COMBUSTION enthalpies: C and CO both burn to CO₂. To find C → CO, follow C → CO₂ and reverse CO → CO₂.",
            "example": "Using combustion data: reactant combustion total − product combustion total. The target C + ½O₂ → CO is also the formation reaction of CO."
          }
        ]
      },
      {
        "id": "hess-formation",
        "title": "Use formation enthalpies",
        "graphic": "hess",
        "studyNotes": [
          {
            "title": "Now use formation data, ΔfH°.",
            "body": "Formation data describe making each substance from its elements in their standard states. To get a reaction enthalpy, use the product formation total minus the reactant formation total.",
            "example": "ΔrH° = ΣνΔfH°(products) − ΣνΔfH°(reactants). Multiply each value by its equation coefficient; standard-state elements have ΔfH° = 0."
          }
        ]
      },
      {
        "id": "hess-combustion",
        "title": "Common endpoints and combustion cycles",
        "graphic": "hess",
        "studyNotes": [
          {
            "title": "Reach the same combustion products.",
            "body": "Using suitable complete-combustion data: reaction ΔH = total combustion enthalpies of reactants − total combustion enthalpies of products. Keep the final states the same.",
            "example": "This subtraction order differs from the formation-data formula."
          },
          {
            "title": "A shared solution is another endpoint.",
            "body": "Two solids can dissolve to give the same final solution. Subtract one dissolution enthalpy from the other to find the solid-to-solid reaction.",
            "example": "Keep the amount of water and final solution conditions consistent in the Hess cycle."
          }
        ]
      }
    ]
  },
  {
    "id": "bond-energies",
    "title": "Bond Energies",
    "description": "Count the bonds. Add each side. Explain the energy change.",
    "questions": [
      {
        "id": "ce-061",
        "number": 61,
        "type": "pair_choice",
        "prompt": "Breaking a covalent bond is:",
        "answers": [
          "a"
        ],
        "display": "Endothermic",
        "note": "Energy is required to separate bonded atoms.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "Endothermic"
          },
          {
            "value": "b",
            "text": "Exothermic"
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-062",
        "number": 62,
        "type": "pair_choice",
        "prompt": "Forming a covalent bond is:",
        "answers": [
          "b"
        ],
        "display": "Exothermic",
        "note": "Energy is released when a covalent bond forms.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Endothermic"
          },
          {
            "value": "b",
            "text": "Exothermic"
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-063",
        "number": 63,
        "type": "mcq",
        "prompt": "Bond dissociation energies are:",
        "answers": [
          "b"
        ],
        "display": "positive",
        "note": "Bond dissociation requires energy input.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "always negative"
          },
          {
            "value": "b",
            "text": "positive"
          },
          {
            "value": "c",
            "text": "always zero"
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-064",
        "number": 64,
        "type": "word_bank",
        "prompt": "Build the bond dissociation enthalpy definition.",
        "answers": [
          ""
        ],
        "display": "one mole; gaseous",
        "note": "The definition refers to one mole of bonds broken in gaseous molecules.",
        "phase": "practice",
        "steps": [
          "The energy needed to break {{1}} of a specified type of bond in {{2}} molecules."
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
            "text": "one gram"
          },
          {
            "id": "w2",
            "text": "gaseous"
          },
          {
            "id": "w1",
            "text": "one mole"
          },
          {
            "id": "w4",
            "text": "liquid"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-065",
        "number": 65,
        "type": "mcq",
        "prompt": "Which statement is correct?",
        "answers": [
          "c"
        ],
        "display": "The H–H value in H₂ is specific to H₂; a mean C–H value averages values from different compounds.",
        "note": "The molecular environment affects bond strength.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "The same bond type has exactly the same energy in every molecule."
          },
          {
            "value": "b",
            "text": "Mean bond enthalpies are always negative."
          },
          {
            "value": "c",
            "text": "The H–H value in H₂ is specific to H₂; a mean C–H value averages values from different compounds."
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-066",
        "number": 66,
        "type": "mcq",
        "prompt": "Which expression estimates the enthalpy change of a reaction?",
        "answers": [
          "a"
        ],
        "display": "Energy to break bonds − energy released by forming bonds",
        "note": "Bond breaking takes energy in; bond formation releases energy.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Energy to break bonds − energy released by forming bonds"
          },
          {
            "value": "b",
            "text": "Energy released by forming bonds − energy to break bonds"
          },
          {
            "value": "c",
            "text": "Add both positive totals without subtraction"
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-067",
        "number": 67,
        "type": "mcq",
        "prompt": "A reaction is exothermic when:",
        "answers": [
          "b"
        ],
        "display": "bond formation releases more energy than bond breaking requires",
        "note": "More energy is released than absorbed overall.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "bond breaking requires more energy than bond formation releases"
          },
          {
            "value": "b",
            "text": "bond formation releases more energy than bond breaking requires"
          },
          {
            "value": "c",
            "text": "no bonds are broken"
          }
        ],
        "sectionId": "bond-rules"
      },
      {
        "id": "ce-068",
        "number": 68,
        "type": "mcq",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g).\nWhich bonds are broken in the reaction as written?",
        "answers": [
          "a"
        ],
        "display": "One H–H and one Cl–Cl.",
        "note": "There is one molecule each of H₂ and Cl₂.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "One H–H and one Cl–Cl."
          },
          {
            "value": "b",
            "text": "Two H–H and two Cl–Cl."
          },
          {
            "value": "c",
            "text": "Two H–Cl."
          }
        ],
        "sectionId": "hcl-bond-counting"
      },
      {
        "id": "ce-069",
        "number": 69,
        "type": "numeric",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g).\nHow many H–Cl bonds are formed in the reaction as written?",
        "answers": [
          "2"
        ],
        "display": "2 bonds",
        "note": "Two HCl molecules form; each has one H–Cl bond.",
        "phase": "practice",
        "numericAnswer": 2,
        "unit": "bonds",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hcl-bond-counting"
      },
      {
        "id": "ce-070",
        "number": 70,
        "type": "mcq",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g)\n\nWhich bonds contribute to the energy absorbed?",
        "answers": [
          "a"
        ],
        "display": "The reactant H–H and Cl–Cl bonds",
        "note": "The reactant H–H and Cl–Cl bonds.",
        "phase": "practice",
        "sectionId": "hcl-bond-counting",
        "options": [
          {
            "value": "a",
            "text": "The reactant H–H and Cl–Cl bonds"
          },
          {
            "value": "b",
            "text": "The product H–Cl bonds"
          },
          {
            "value": "c",
            "text": "All bonds on both sides"
          }
        ]
      },
      {
        "id": "ce-071",
        "number": 71,
        "type": "mcq",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g)\n\nWhich bonds contribute to the energy released?",
        "answers": [
          "b"
        ],
        "display": "Two H–Cl bonds",
        "note": "Two H–Cl bonds.",
        "phase": "practice",
        "sectionId": "hcl-bond-counting",
        "options": [
          {
            "value": "a",
            "text": "One H–Cl bond"
          },
          {
            "value": "b",
            "text": "Two H–Cl bonds"
          },
          {
            "value": "c",
            "text": "One H–H and one Cl–Cl bond"
          }
        ]
      },
      {
        "id": "ce-072",
        "number": 72,
        "type": "numeric",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g)\n\nCalculate ΔH using the bond energies.",
        "answers": [
          "-182"
        ],
        "display": "-182 kJ mol⁻¹",
        "note": "ΔH = 680 − 862 = −182 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": -182,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hcl-bond-counting",
        "table": {
          "headers": [
            "Bond",
            "Energy / kJ mol⁻¹"
          ],
          "rows": [
            [
              "H–H",
              "436"
            ],
            [
              "Cl–Cl",
              "244"
            ],
            [
              "H–Cl",
              "431"
            ]
          ]
        }
      },
      {
        "id": "ce-073",
        "number": 73,
        "type": "numeric",
        "prompt": "H₂(g) + Cl₂(g) → 2HCl(g)\nΔH = −182 kJ mol⁻¹\n\nCalculate ΔH for:\n2HCl(g) → H₂(g) + Cl₂(g)",
        "answers": [
          "182"
        ],
        "display": "182 kJ mol⁻¹",
        "note": "Reverse the reaction, so reverse the sign: +182 kJ mol⁻¹.",
        "phase": "practice",
        "numericAnswer": 182,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "hcl-bond-counting"
      },
      {
        "id": "ce-074",
        "number": 74,
        "type": "numeric",
        "prompt": "How many C–H bonds are present in one CH₄ molecule?",
        "answers": [
          "4"
        ],
        "display": "4 bonds",
        "note": "Carbon forms four single bonds to hydrogen.",
        "phase": "guided",
        "numericAnswer": 4,
        "unit": "bonds",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "methane-bond-counting"
      },
      {
        "id": "ce-075",
        "number": 75,
        "type": "mcq",
        "prompt": "A CO₂ molecule contains:",
        "answers": [
          "c"
        ],
        "display": "two C=O double bonds",
        "note": "Its structure is O=C=O.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "two C–O single bonds"
          },
          {
            "value": "b",
            "text": "one C=O double bond"
          },
          {
            "value": "c",
            "text": "two C=O double bonds"
          }
        ],
        "sectionId": "methane-bond-counting"
      },
      {
        "id": "ce-076",
        "number": 76,
        "type": "numeric",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g).\nHow many O–H bonds are formed in the reaction as written?",
        "answers": [
          "4"
        ],
        "display": "4 bonds",
        "note": "Each H₂O contains two O–H bonds; two molecules give four O–H bonds.",
        "phase": "practice",
        "numericAnswer": 4,
        "unit": "bonds",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "methane-bond-counting"
      },
      {
        "id": "ce-077",
        "number": 77,
        "type": "mcq",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)\n\nWhich set of bonds is broken?",
        "answers": [
          "a"
        ],
        "display": "4 C–H and 2 O=O",
        "note": "4 C–H and 2 O=O.",
        "phase": "practice",
        "sectionId": "methane-bond-counting",
        "options": [
          {
            "value": "a",
            "text": "4 C–H and 2 O=O"
          },
          {
            "value": "b",
            "text": "2 C=O and 4 O–H"
          },
          {
            "value": "c",
            "text": "4 C–H and 1 O=O"
          }
        ]
      },
      {
        "id": "ce-078",
        "number": 78,
        "type": "mcq",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)\n\nWhich set of bonds is formed?",
        "answers": [
          "c"
        ],
        "display": "2 C=O and 4 O–H",
        "note": "2 C=O and 4 O–H.",
        "phase": "practice",
        "sectionId": "methane-bond-counting",
        "options": [
          {
            "value": "a",
            "text": "4 C–H and 2 O=O"
          },
          {
            "value": "b",
            "text": "1 C=O and 2 O–H"
          },
          {
            "value": "c",
            "text": "2 C=O and 4 O–H"
          }
        ]
      },
      {
        "id": "ce-079",
        "number": 79,
        "type": "numeric",
        "prompt": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)\n\nEstimate ΔH using the bond energies.",
        "answers": [
          "-818"
        ],
        "display": "-818 kJ mol⁻¹",
        "note": "ΔH = 2648 − 3466 = −818 kJ mol⁻¹. These data refer to gaseous water.",
        "phase": "practice",
        "numericAnswer": -818,
        "unit": "kJ mol⁻¹",
        "conversion": true,
        "precision": "exact conversion",
        "sectionId": "methane-bond-counting",
        "table": {
          "headers": [
            "Bond",
            "Energy / kJ mol⁻¹"
          ],
          "rows": [
            [
              "C–H",
              "413"
            ],
            [
              "O=O",
              "498"
            ],
            [
              "C=O in CO₂",
              "805"
            ],
            [
              "O–H",
              "464"
            ]
          ]
        }
      },
      {
        "id": "ce-080",
        "number": 80,
        "type": "word_bank",
        "prompt": "Explain why mean bond enthalpies give an estimate.",
        "answers": [
          ""
        ],
        "display": "averaged; gaseous; estimated",
        "note": "Actual bond energies depend on molecular environment; physical state changes can also require energy.",
        "phase": "practice",
        "steps": [
          "Mean bond enthalpies are {{1}} over different compounds and refer to {{2}} molecules.",
          "The calculated reaction enthalpy is therefore an {{3}} value."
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
            "id": "w1",
            "text": "averaged"
          },
          {
            "id": "w6",
            "text": "exact"
          },
          {
            "id": "w2",
            "text": "gaseous"
          },
          {
            "id": "w5",
            "text": "liquid"
          },
          {
            "id": "w4",
            "text": "identical"
          },
          {
            "id": "w3",
            "text": "estimated"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "sectionId": "methane-bond-counting"
      }
    ],
    "sections": [
      {
        "id": "bond-rules",
        "title": "Breaking and making bonds",
        "graphic": "bonds",
        "studyNotes": [
          {
            "title": "Breaking IN. Making OUT.",
            "body": "Breaking covalent bonds is endothermic; forming them is exothermic. Bond dissociation enthalpy is positive and refers to gaseous molecules.",
            "example": "ΔH ≈ energy to break bonds − energy released by forming bonds."
          },
          {
            "title": "Exact or mean?",
            "body": "A bond value for a specified diatomic molecule is specific to it. Mean bond enthalpies average values across different compounds.",
            "example": "An exothermic reaction releases more energy through bond formation than it needs for bond breaking."
          }
        ]
      },
      {
        "id": "hcl-bond-counting",
        "title": "Count bonds in H₂ + Cl₂",
        "graphic": "hcl",
        "studyNotes": [
          {
            "title": "Count molecules, then bonds.",
            "body": "H₂ + Cl₂ → 2HCl breaks one H–H bond and one Cl–Cl bond, then forms two H–Cl bonds.",
            "example": "Keep the “broken” and “formed” totals separate. Subtract formed from broken; do not add both positive totals."
          }
        ]
      },
      {
        "id": "methane-bond-counting",
        "title": "Count bonds in methane combustion",
        "graphic": "methane",
        "studyNotes": [
          {
            "title": "Draw the structures first.",
            "body": "CH₄ has four C–H bonds. O₂ has an O=O double bond. CO₂ has two C=O double bonds. H₂O has two O–H bonds.",
            "example": "CH₄ + 2O₂ → CO₂ + 2H₂O: break 4 C–H and 2 O=O; form 2 C=O and 4 O–H."
          },
          {
            "title": "Check the state as well as the bonds.",
            "body": "Bond enthalpies refer to gaseous molecules. If water is liquid, an additional state-change energy is involved. Mean bond values also vary from the actual molecular values.",
            "example": "A mean-bond calculation is an estimate, not automatically an exact standard combustion enthalpy."
          }
        ]
      }
    ]
  }
];
