window.UNIT_LESSON = {
  "title": "Does it contain water? Is it pure?",
  "shots": [
    {
      "id": "mystery",
      "title": "Two clear liquids. One question.",
      "eyebrow": "PREDICT",
      "parts": [
        "Here are two clear liquids. One is distilled water. The other is salt solution.",
        "Suppose both give a positive chemical test for water. Would that tell us which sample is pure?"
      ],
      "cards": [
        [
          "flask",
          "Sample A",
          "Distilled water"
        ],
        [
          "flask",
          "Sample B",
          "Salt solution"
        ]
      ],
      "ask": {
        "prompt": "Would the positive water test tell you which is pure?",
        "options": [
          "Yes",
          "No",
          "I’m not sure"
        ],
        "predict": true
      },
      "model": null
    },
    {
      "id": "copper",
      "title": "Follow the colour change",
      "eyebrow": "CHEMICAL TESTS · COPPER(II) SULFATE",
      "parts": [
        "Watch the white, anhydrous copper two sulfate.",
        "Sample A turns it blue. So does sample B. Both samples contain water.",
        "The dissolved salt in sample B did not stop the water test from being positive."
      ],
      "cards": [
        [
          "copper",
          "Sample A",
          "White → blue"
        ],
        [
          "copper",
          "Sample B",
          "White → blue"
        ]
      ],
      "ask": {
        "prompt": "What do the matching colour changes tell us?",
        "options": [
          "Both samples must be pure water",
          "Both samples contain water",
          "Both samples must contain salt"
        ],
        "correct": 1,
        "feedback": "Both contain water. This colour change is evidence for presence of water.",
        "hints": [
          "The salt solution gives the same positive test.",
          null,
          "Sample A also gives this result."
        ]
      },
      "model": "copper"
    },
    {
      "id": "cobalt",
      "title": "Check a second piece of evidence",
      "eyebrow": "CHEMICAL TESTS · COBALT(II) CHLORIDE",
      "parts": [
        "Anhydrous cobalt two chloride starts blue.",
        "When water is present, it turns pink. Both samples give a positive result again.",
        "A different reagent gives more evidence for the presence of water. We still need a physical test to check purity."
      ],
      "cards": [
        [
          "cobalt",
          "Starting reagent",
          "Blue"
        ],
        [
          "cobalt",
          "With water",
          "Pink"
        ]
      ],
      "ask": {
        "prompt": "Which result is a positive test with cobalt(II) chloride?",
        "options": [
          "Pink to blue",
          "White to blue",
          "Blue to pink"
        ],
        "correct": 2,
        "feedback": "Anhydrous cobalt(II) chloride changes from blue to pink.",
        "hints": [
          "That reverses the change.",
          "White to blue is the copper(II) sulfate result.",
          null
        ]
      },
      "model": "cobalt"
    },
    {
      "id": "temperatures",
      "title": "Check the temperature evidence",
      "eyebrow": "PURITY · PHYSICAL TESTS",
      "parts": [
        "Now compare physical properties. At standard atmospheric pressure, pure water melts at zero degrees Celsius and boils at one hundred degrees Celsius.",
        "This salt solution freezes below zero and starts boiling above one hundred degrees. The dissolved salt alters the temperatures.",
        "Use the temperature evidence to identify the sample consistent with pure water."
      ],
      "cards": [
        [
          "thermo",
          "Sample A",
          "Melting point: 0 °C",
          "Boiling point: 100 °C"
        ],
        [
          "thermo",
          "Sample B",
          "Freezing begins below 0 °C",
          "Boiling begins above 100 °C"
        ]
      ],
      "ask": {
        "prompt": "Which sample is consistent with pure water at standard pressure?",
        "options": [
          "Sample A, based on the temperature evidence",
          "Sample B, because it also turned the reagent blue",
          "Either, because both look clear"
        ],
        "correct": 0,
        "feedback": "Sample A matches the expected melting and boiling points. Both samples can still test positive for water.",
        "hints": [
          null,
          "Blue copper(II) sulfate shows the presence of water.",
          "Appearance alone does not show purity."
        ]
      },
      "model": null
    },
    {
      "id": "lab",
      "title": "Choose water for a practical",
      "eyebrow": "APPLY",
      "parts": [
        "Imagine you are preparing a solution for a chemistry experiment. Tap water and distilled water are both available.",
        "Tap water can contain dissolved substances that affect your results. Distilled water contains fewer chemical impurities.",
        "Which one would you choose, and why?"
      ],
      "cards": [
        [
          "flask",
          "Tap water",
          "May contain dissolved substances"
        ],
        [
          "flask",
          "Distilled water",
          "Fewer chemical impurities"
        ]
      ],
      "ask": {
        "prompt": "Which is preferred for the practical, and why?",
        "options": [
          "Tap water, because it is clear",
          "Distilled water, because it contains fewer chemical impurities",
          "Either, because they give the same water test"
        ],
        "correct": 1,
        "feedback": "Distilled water reduces the chance of chemical impurities affecting the result.",
        "hints": [
          "Clear water can still contain dissolved impurities.",
          null,
          "A positive water test tells you about presence rather than purity."
        ]
      },
      "model": null
    }
  ]
};
