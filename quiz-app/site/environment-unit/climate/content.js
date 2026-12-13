window.UNIT_LESSON = {
  "title": "Climate and photosynthesis",
  "shots": [
    {
      "id": "planet",
      "title": "What can change Earth’s temperature?",
      "eyebrow": "PREDICT",
      "parts": [
        "Two Earth models receive the same energy from the Sun. One model has more carbon dioxide and methane in its atmosphere.",
        "Which model do you predict will warm more? Choose before we follow the energy."
      ],
      "cards": [
        [
          "earth",
          "Model A",
          "Lower greenhouse gas levels"
        ],
        [
          "earth",
          "Model B",
          "Higher greenhouse gas levels"
        ]
      ],
      "ask": {
        "prompt": "Which model do you predict will warm more?",
        "options": [
          "Model A",
          "Model B",
          "They must warm by the same amount"
        ],
        "predict": true
      },
      "model": null
    },
    {
      "id": "warming",
      "title": "Connect the evidence",
      "eyebrow": "GREENHOUSE GASES · CORE",
      "parts": [
        "Carbon dioxide and methane are greenhouse gases.",
        "Higher atmospheric levels of these gases contribute to increased global warming.",
        "That warming can drive changes in climate. The two models receive the same incoming energy, but their atmospheres differ."
      ],
      "cards": [
        [
          "earth",
          "Model A",
          "Lower greenhouse gas levels"
        ],
        [
          "earth",
          "Model B",
          "Higher greenhouse gas levels",
          "More warming in this model"
        ]
      ],
      "ask": {
        "prompt": "Which prediction fits the model?",
        "options": [
          "Model A warms more",
          "Model B warms more",
          "Greenhouse gases cannot affect warming"
        ],
        "correct": 1,
        "feedback": "Higher carbon dioxide and methane levels contribute to increased global warming.",
        "hints": [
          "Compare greenhouse gas levels in the models.",
          null,
          "The change shown follows an atmosphere with higher greenhouse gas levels."
        ]
      },
      "model": null
    },
    {
      "id": "energy",
      "title": "Trace the energy arrows",
      "eyebrow": "GREENHOUSE MECHANISM · SUPPLEMENT",
      "parts": [
        "Some incoming sunlight is reflected. Some is absorbed by the surface, which warms and emits infrared radiation.",
        "Carbon dioxide and methane absorb some outgoing infrared radiation and re-emit it in different directions, including back towards the surface.",
        "At the same surface temperature, this reduces the rate of thermal energy loss to space. The surface and lower atmosphere warm."
      ],
      "cards": [
        [
          "sun",
          "Sunlight in",
          "Some reflected",
          "Some absorbed by Earth"
        ],
        [
          "earth",
          "Infrared out",
          "Absorbed and re-emitted",
          "Less energy escapes initially"
        ]
      ],
      "ask": {
        "prompt": "Which change explains the extra warming?",
        "options": [
          "More thermal energy escapes to space",
          "Less thermal energy escapes at the same surface temperature",
          "The atmosphere produces energy from nothing"
        ],
        "correct": 1,
        "feedback": "Greenhouse gases absorb and re-emit infrared radiation, reducing thermal energy loss to space at the same surface temperature.",
        "hints": [
          "Follow the outgoing and returning arrows.",
          null,
          "The arrows represent transfer of existing energy."
        ]
      },
      "model": "energy"
    },
    {
      "id": "strategies",
      "title": "Connect a strategy to an emission",
      "eyebrow": "CLIMATE STRATEGIES · CORE",
      "parts": [
        "Burning fewer fossil fuels lowers carbon dioxide emissions. Renewable energy, such as wind and solar, can replace fossil fuel use.",
        "Hydrogen can replace some fossil fuel use. Its overall impact depends on how it is produced. Reducing livestock farming can reduce methane emissions.",
        "Planting trees can increase carbon dioxide uptake. We will examine how plants take up carbon dioxide in the next scene."
      ],
      "cards": [
        [
          "sun",
          "Replace fossil fuels",
          "Wind and solar",
          "Low-emission hydrogen"
        ],
        [
          "plant",
          "Plant trees",
          "Take up carbon dioxide"
        ],
        [
          "farm",
          "Reduce livestock farming",
          "Reduce methane emissions"
        ]
      ],
      "ask": {
        "prompt": "Which action directly targets methane from animal digestion?",
        "options": [
          "Reduce livestock farming",
          "Use a catalytic converter",
          "Use calcium oxide on flue gas"
        ],
        "correct": 0,
        "feedback": "Reducing livestock farming can reduce methane from animal digestion.",
        "hints": [
          null,
          "This addresses pollutants from vehicle exhaust.",
          "This targets sulfur dioxide."
        ]
      },
      "model": null
    },
    {
      "id": "leaf",
      "title": "Follow matter through a leaf",
      "eyebrow": "PHOTOSYNTHESIS · CORE",
      "parts": [
        "Look inside the leaf. Carbon dioxide enters from the air, and water comes from the roots.",
        "Using energy from light, and in the presence of chlorophyll, the plant makes glucose and releases oxygen.",
        "Read the word equation with the arrows. Carbon dioxide plus water produces glucose plus oxygen."
      ],
      "cards": [
        [
          "air",
          "Reactants",
          "Carbon dioxide + water"
        ],
        [
          "plant",
          "In the leaf",
          "Light energy and chlorophyll"
        ],
        [
          "oxygen",
          "Products",
          "Glucose + oxygen"
        ]
      ],
      "ask": {
        "prompt": "Which is the word equation for photosynthesis?",
        "options": [
          "Carbon dioxide + water → glucose + oxygen",
          "Glucose + oxygen → carbon dioxide + water",
          "Carbon dioxide + oxygen → glucose + water"
        ],
        "correct": 0,
        "feedback": "The reactants are carbon dioxide and water. The products are glucose and oxygen.",
        "hints": [
          null,
          "That reverses the substances in the photosynthesis equation.",
          "Look at what enters the leaf from the roots."
        ]
      },
      "model": "leaf"
    },
    {
      "id": "equation",
      "title": "Balance the atoms",
      "eyebrow": "PHOTOSYNTHESIS · SUPPLEMENT",
      "parts": [
        "Now read the balanced symbol equation.",
        "Six carbon dioxide molecules and six water molecules form one glucose molecule and six oxygen molecules.",
        "Check the numbers of carbon, hydrogen and oxygen atoms on each side."
      ],
      "cards": [
        [
          "ion",
          "Reactants",
          "6CO₂ + 6H₂O",
          "6 C, 12 H, 18 O"
        ],
        [
          "ion",
          "Products",
          "C₆H₁₂O₆ + 6O₂",
          "6 C, 12 H, 18 O"
        ]
      ],
      "ask": {
        "prompt": "What coefficient belongs in front of O₂?",
        "options": [
          "1",
          "3",
          "6"
        ],
        "correct": 2,
        "feedback": "Six oxygen molecules provide 12 oxygen atoms. Glucose provides the other 6 oxygen atoms on the product side.",
        "hints": [
          "One O₂ contributes only 2 oxygen atoms.",
          "Three O₂ contribute only 6 oxygen atoms.",
          null
        ]
      },
      "model": null
    },
    {
      "id": "choice",
      "title": "Explain two different strategies",
      "eyebrow": "APPLY · CORE",
      "parts": [
        "A town wants to reduce fossil fuel use and increase carbon dioxide uptake.",
        "It can replace some fossil electricity with wind power and plant trees on suitable land.",
        "Which explanation connects each action to the change it is intended to make?"
      ],
      "cards": [
        [
          "sun",
          "Replace fossil electricity",
          "Use wind energy"
        ],
        [
          "plant",
          "Grow trees",
          "Photosynthesis takes up CO₂"
        ]
      ],
      "ask": {
        "prompt": "Why can both actions help?",
        "options": [
          "Wind can reduce fossil CO₂ emissions; growing trees take up CO₂",
          "Wind removes CO₂ by photosynthesis; trees make methane",
          "Both actions work by removing sulfur dioxide"
        ],
        "correct": 0,
        "feedback": "Wind can displace fossil fuel use, and trees take up carbon dioxide during photosynthesis.",
        "hints": [
          null,
          "Only the trees in this example carry out photosynthesis.",
          "The question concerns carbon dioxide and climate change."
        ]
      },
      "model": null
    }
  ]
};
