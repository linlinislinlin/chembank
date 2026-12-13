window.UNIT_LESSON = {
  "title": "Fertilisers and runoff",
  "shots": [
    {
      "id": "bag",
      "title": "What is in the fertiliser bag?",
      "eyebrow": "PREDICT",
      "parts": [
        "A farmer has three plots and a bag labelled N P K. The crops need nutrients to grow.",
        "What do you think those letters tell us? Make a prediction before we open the bag."
      ],
      "cards": [
        [
          "bag",
          "NPK fertiliser",
          "Three nutrient elements"
        ],
        [
          "plant",
          "The field",
          "What will the plants get?"
        ]
      ],
      "ask": {
        "prompt": "What do the letters NPK identify?",
        "options": [
          "Three nutrient elements",
          "Three types of soil",
          "Three ways to water crops"
        ],
        "predict": true
      },
      "model": null
    },
    {
      "id": "npk",
      "title": "Follow the nutrients to the plant",
      "eyebrow": "PLANT GROWTH",
      "parts": [
        "N stands for nitrogen. P stands for phosphorus. K is the chemical symbol for potassium.",
        "An N P K fertiliser supplies these three elements to improve plant growth.",
        "The elements are supplied in compounds. Next, look at some of the formulas you might see."
      ],
      "cards": [
        [
          "element",
          "N",
          "Nitrogen"
        ],
        [
          "element",
          "P",
          "Phosphorus"
        ],
        [
          "element",
          "K",
          "Potassium"
        ]
      ],
      "ask": {
        "prompt": "Which three elements does an NPK fertiliser supply?",
        "options": [
          "Nitrogen, phosphorus and potassium",
          "Nitrogen, phosphorus and calcium",
          "Sodium, phosphorus and potassium"
        ],
        "correct": 0,
        "feedback": "N, P and K are nitrogen, phosphorus and potassium.",
        "hints": [
          null,
          "K is the symbol for potassium.",
          "N is the symbol for nitrogen."
        ]
      },
      "model": "nutrients"
    },
    {
      "id": "ions",
      "title": "Read the evidence in a formula",
      "eyebrow": "FERTILISER COMPOUNDS",
      "parts": [
        "Ammonium salts and nitrates are both used as fertilisers. Look for the ammonium ion, N H four plus, or the nitrate ion, N O three minus.",
        "Ammonium sulfate contains ammonium. Potassium nitrate contains nitrate.",
        "Ammonium nitrate contains both. Which card belongs in both groups?"
      ],
      "cards": [
        [
          "ion",
          "(NH₄)₂SO₄",
          "NH₄⁺ present"
        ],
        [
          "ion",
          "KNO₃",
          "NO₃⁻ present"
        ],
        [
          "ion",
          "NH₄NO₃",
          "NH₄⁺ and NO₃⁻"
        ]
      ],
      "ask": {
        "prompt": "Which compound is both an ammonium salt and a nitrate?",
        "options": [
          "Ammonium sulfate",
          "Potassium nitrate",
          "Ammonium nitrate"
        ],
        "correct": 2,
        "feedback": "Ammonium nitrate contains both NH₄⁺ and NO₃⁻.",
        "hints": [
          "The sulfate ion is SO₄²⁻.",
          "This contains potassium and nitrate.",
          null
        ]
      },
      "model": null
    },
    {
      "id": "runoff",
      "title": "Follow the rain downhill",
      "eyebrow": "FROM FIELD TO RIVER",
      "parts": [
        "After heavy rain, some nutrients can move from the field into a nearby river.",
        "Nitrates can come from fertilisers. Phosphates can come from fertilisers and detergents.",
        "Excess nitrate and phosphate can lead to lower dissolved oxygen. That can harm aquatic life."
      ],
      "cards": [
        [
          "plant",
          "Fertilised field",
          "Nitrates and phosphates"
        ],
        [
          "rain",
          "Runoff",
          "Rain carries nutrients"
        ],
        [
          "oxygen",
          "River",
          "Dissolved oxygen can fall"
        ]
      ],
      "ask": {
        "prompt": "Which change could harm fish downstream?",
        "options": [
          "A drop in dissolved oxygen",
          "More oxygen for respiration",
          "An increase in the number of crops"
        ],
        "correct": 0,
        "feedback": "Excess nutrients can lead to deoxygenation, leaving less oxygen for aquatic life.",
        "hints": [
          null,
          "Fish use oxygen for respiration.",
          "Follow the evidence in the river."
        ]
      },
      "model": "runoff"
    },
    {
      "id": "farm",
      "title": "Give the farmer an explanation",
      "eyebrow": "APPLY",
      "parts": [
        "Two fields grow the same crop. One received more fertiliser than the plants needed. After rain, a downstream test showed high nitrate and low dissolved oxygen.",
        "Which explanation links plant growth on the farm with the evidence in the river?"
      ],
      "cards": [
        [
          "plant",
          "In the field",
          "Nutrients can support growth"
        ],
        [
          "oxygen",
          "Downstream",
          "High nitrate",
          "Low dissolved oxygen"
        ]
      ],
      "ask": {
        "prompt": "Which explanation fits the observations?",
        "options": [
          "Nitrate runoff can lower dissolved oxygen and harm fish",
          "NPK replaces dissolved oxygen in the river",
          "The downstream nitrate proves the fertiliser contained no nitrogen"
        ],
        "correct": 0,
        "feedback": "Fertilisers can improve plant growth, but excess nitrate reaching water can harm aquatic life by reducing dissolved oxygen.",
        "hints": [
          null,
          "NPK supplies nitrogen, phosphorus and potassium.",
          "Nitrate contains nitrogen."
        ]
      },
      "model": null
    }
  ]
};
