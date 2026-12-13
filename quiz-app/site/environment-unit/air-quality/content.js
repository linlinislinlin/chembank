window.UNIT_LESSON = {
  "title": "Air pollution and its control",
  "shots": [
    {
      "id": "air",
      "title": "What is in clean, dry air?",
      "eyebrow": "PREDICT",
      "parts": [
        "Before we investigate pollution, take a look at the air around you. Which gas makes up most of clean, dry air by volume?",
        "Make a prediction. Then we will compare it with a model of one hundred equal parts."
      ],
      "cards": [
        [
          "air",
          "Clean dry air",
          "Which gas is most abundant?"
        ]
      ],
      "ask": {
        "prompt": "Which gas makes up most of clean, dry air?",
        "options": [
          "Nitrogen",
          "Oxygen",
          "Carbon dioxide"
        ],
        "predict": true
      },
      "model": null
    },
    {
      "id": "baseline",
      "title": "Count one hundred parts",
      "eyebrow": "CLEAN, DRY AIR",
      "parts": [
        "About seventy-eight parts are nitrogen. About twenty-one are oxygen.",
        "The remaining roughly one percent is a mixture of noble gases and carbon dioxide."
      ],
      "cards": [
        [
          "air",
          "Nitrogen",
          "About 78%"
        ],
        [
          "oxygen",
          "Oxygen",
          "About 21%"
        ],
        [
          "air",
          "Other gases",
          "Noble gases and carbon dioxide"
        ]
      ],
      "ask": {
        "prompt": "Which description fits clean, dry air?",
        "options": [
          "About 78% oxygen and 21% nitrogen",
          "About 78% nitrogen and 21% oxygen",
          "About 78% nitrogen and 21% carbon dioxide"
        ],
        "correct": 1,
        "feedback": "Nitrogen makes up about 78% and oxygen about 21%.",
        "hints": [
          "Compare the lengths for nitrogen and oxygen.",
          null,
          "Carbon dioxide is part of the small remainder."
        ]
      },
      "model": "air"
    },
    {
      "id": "burn",
      "title": "Compare two fuel-burning conditions",
      "eyebrow": "COMBUSTION EVIDENCE",
      "parts": [
        "With enough oxygen, complete combustion of a carbon-containing fuel produces carbon dioxide. Higher carbon dioxide levels contribute to global warming and climate change.",
        "With limited oxygen, incomplete combustion can make carbon monoxide and soot particles.",
        "Carbon monoxide is toxic. Particulates increase the risk of respiratory problems and cancer."
      ],
      "cards": [
        [
          "flame",
          "Complete combustion",
          "Carbon dioxide",
          "Warming and climate change"
        ],
        [
          "flame",
          "Incomplete combustion",
          "Carbon monoxide is toxic",
          "Particulates harm health"
        ]
      ],
      "ask": {
        "prompt": "Which pollutants point to incomplete combustion?",
        "options": [
          "Carbon monoxide and particulates",
          "Oxygen and noble gases",
          "Carbon dioxide only"
        ],
        "correct": 0,
        "feedback": "Incomplete combustion can produce toxic carbon monoxide and harmful particulates.",
        "hints": [
          null,
          "These are components of clean, dry air.",
          "Carbon dioxide is a product of complete combustion."
        ]
      },
      "model": null
    },
    {
      "id": "sources",
      "title": "Trace three more pollutants",
      "eyebrow": "SOURCES AND EFFECTS",
      "parts": [
        "Methane comes from decaying vegetation and animal digestion. Higher methane levels contribute to global warming and climate change.",
        "Car engines produce oxides of nitrogen. They contribute to acid rain, photochemical smog and respiratory problems.",
        "Fossil fuels containing sulfur compounds release sulfur dioxide when burned. This can cause acid rain."
      ],
      "cards": [
        [
          "plant",
          "Methane",
          "Decaying vegetation",
          "Animal digestion"
        ],
        [
          "engine",
          "Oxides of nitrogen",
          "Car engines",
          "Smog, acid rain, breathing problems"
        ],
        [
          "stack",
          "Sulfur dioxide",
          "Sulfur-containing fossil fuels",
          "Acid rain"
        ]
      ],
      "ask": {
        "prompt": "Which pair is linked to acid rain in these scenes?",
        "options": [
          "Methane and carbon dioxide",
          "Oxides of nitrogen and sulfur dioxide",
          "Carbon monoxide and methane"
        ],
        "correct": 1,
        "feedback": "Oxides of nitrogen and sulfur dioxide contribute to acid rain.",
        "hints": [
          "These are linked to warming and climate change.",
          null,
          "Check the engine and sulfur-fuel evidence."
        ]
      },
      "model": null
    },
    {
      "id": "controls",
      "title": "Choose controls at the source",
      "eyebrow": "ACID RAIN · CORE",
      "parts": [
        "Imagine the town needs to cut emissions that contribute to acid rain.",
        "In road vehicles, catalytic converters reduce emissions of oxides of nitrogen.",
        "For sulfur dioxide, use lower-sulfur fuels, or remove sulfur dioxide from flue gases with calcium oxide."
      ],
      "cards": [
        [
          "engine",
          "Vehicles",
          "Catalytic converter",
          "Targets nitrogen oxides"
        ],
        [
          "stack",
          "Fossil fuels",
          "Use low-sulfur fuels"
        ],
        [
          "filter",
          "Flue gas",
          "Calcium oxide removes SO₂"
        ]
      ],
      "ask": {
        "prompt": "Which control targets sulfur dioxide in flue gases?",
        "options": [
          "A catalytic converter fitted to a car",
          "Flue gas treatment with calcium oxide",
          "Planting trees beside the road"
        ],
        "correct": 1,
        "feedback": "Calcium oxide is used to remove sulfur dioxide in flue gas desulfurisation.",
        "hints": [
          "This example targets nitrogen oxides from cars.",
          null,
          "Look for a change made to the flue gas itself."
        ]
      },
      "model": null
    },
    {
      "id": "converter",
      "title": "Look inside the converter",
      "eyebrow": "SUPPLEMENT · EXTENDED",
      "parts": [
        "In a hot engine, nitrogen and oxygen from the air can react to form nitrogen oxides.",
        "In a catalytic converter, carbon monoxide can react with nitrogen monoxide to form carbon dioxide and nitrogen.",
        "Follow the rearrangement. Two carbon monoxide molecules and two nitrogen monoxide molecules give two carbon dioxide molecules and one nitrogen molecule."
      ],
      "cards": [
        [
          "engine",
          "Hot engine",
          "N₂ and O₂ react"
        ],
        [
          "ion",
          "Converter",
          "2CO + 2NO → 2CO₂ + N₂"
        ]
      ],
      "ask": {
        "prompt": "Which products form in the converter example?",
        "options": [
          "Carbon dioxide and nitrogen",
          "Carbon monoxide and nitrogen monoxide",
          "Sulfur dioxide and oxygen"
        ],
        "correct": 0,
        "feedback": "The products on the right of the equation are carbon dioxide and nitrogen.",
        "hints": [
          null,
          "Those are the reactants.",
          "Follow the atoms in the displayed equation."
        ]
      },
      "model": "engine"
    },
    {
      "id": "plan",
      "title": "Explain a plan for the town",
      "eyebrow": "APPLY · CORE",
      "parts": [
        "A power station burns a sulfur-containing fuel. A nearby road brings traffic emissions.",
        "Choose a plan that reduces both sulfur dioxide from the power station and nitrogen oxides from vehicles."
      ],
      "cards": [
        [
          "stack",
          "Power station",
          "Evidence: sulfur-containing fuel"
        ],
        [
          "engine",
          "Busy road",
          "Evidence: nitrogen oxides"
        ]
      ],
      "ask": {
        "prompt": "Which plan addresses both sources?",
        "options": [
          "Low-sulfur fuel at the station and catalytic converters on vehicles",
          "Low-sulfur fuel at the station only",
          "More catalytic converters on vehicles only"
        ],
        "correct": 0,
        "feedback": "The fuel change targets sulfur dioxide. Catalytic converters reduce nitrogen oxide emissions from cars.",
        "hints": [
          null,
          "That deals with only one source.",
          "That deals with only one source."
        ]
      },
      "model": null
    }
  ]
};
