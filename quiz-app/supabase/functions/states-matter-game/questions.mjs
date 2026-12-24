// Teacher-approved 60-question bank; publication authorised.
export const levels = [
  {
    "id": "particles-pressure",
    "title": "Particles & Gas Pressure",
    "description": "See the particles. Explain changes of state and pressure.",
    "questions": [
      {
        "id": "states-01",
        "number": 1,
        "type": "mcq",
        "prompt": "How do particles move in a solid?",
        "answers": [
          "b"
        ],
        "display": "They vibrate about fixed positions.",
        "note": "Solid particles vibrate but remain in fixed positions.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "They move freely around the container."
          },
          {
            "value": "b",
            "text": "They vibrate about fixed positions."
          },
          {
            "value": "c",
            "text": "They do not move."
          }
        ],
        "sectionId": "particle-model"
      },
      {
        "id": "states-02",
        "number": 2,
        "type": "mcq",
        "prompt": "Which statement describes particles in a liquid?",
        "answers": [
          "c"
        ],
        "display": "They are close together and move past each other.",
        "note": "Liquid particles are close together but can move past one another.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "They are far apart."
          },
          {
            "value": "b",
            "text": "They remain in fixed positions."
          },
          {
            "value": "c",
            "text": "They are close together and move past each other."
          }
        ],
        "sectionId": "particle-model"
      },
      {
        "id": "states-03",
        "number": 3,
        "type": "pair_choice",
        "prompt": "Which has particles much further apart?",
        "answers": [
          "b"
        ],
        "display": "Water vapour",
        "note": "Gas particles are much further apart than liquid particles.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Liquid water"
          },
          {
            "value": "b",
            "text": "Water vapour"
          }
        ],
        "sectionId": "particle-model"
      },
      {
        "id": "states-04",
        "number": 4,
        "type": "word_bank",
        "prompt": "Explain why a gas can be compressed.",
        "answers": [
          ""
        ],
        "display": "far; empty space",
        "note": "Compression reduces the large spaces between gas particles.",
        "phase": "practice",
        "steps": [
          "Gas particles are {{1}} apart.",
          "There is a lot of {{2}} between them, so a gas can be compressed."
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
            "text": "close"
          },
          {
            "id": "w1",
            "text": "far"
          },
          {
            "id": "w4",
            "text": "solid material"
          },
          {
            "id": "w2",
            "text": "empty space"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "particle-model"
      },
      {
        "id": "states-05",
        "number": 5,
        "type": "mcq",
        "prompt": "A liquid is heated without changing state. What happens to the average kinetic energy of its particles?",
        "answers": [
          "a"
        ],
        "display": "It increases.",
        "note": "A higher temperature means greater average kinetic energy.",
        "phase": "guided",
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
            "text": "It stays the same."
          }
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-06",
        "number": 6,
        "type": "mcq",
        "prompt": "When ice melts, what is overcome?",
        "answers": [
          "b"
        ],
        "display": "Some of the intermolecular attractions between water molecules.",
        "note": "Melting changes molecular arrangement; it does not break the O–H bonds within water molecules.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "The O–H covalent bonds within water molecules."
          },
          {
            "value": "b",
            "text": "Some of the intermolecular attractions between water molecules."
          },
          {
            "value": "c",
            "text": "The bonds within oxygen atoms."
          }
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-07",
        "number": 7,
        "type": "word_bank",
        "prompt": "Explain the flat section during melting.",
        "answers": [
          ""
        ],
        "display": "constant; attractive forces between particles",
        "note": "Energy changes the particle arrangement during melting, rather than increasing average kinetic energy.",
        "phase": "practice",
        "steps": [
          "During the melting of a pure substance at constant pressure, temperature stays {{1}}.",
          "The supplied energy overcomes {{2}} rather than increasing average kinetic energy."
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
            "text": "the mass of particles"
          },
          {
            "id": "w2",
            "text": "attractive forces between particles"
          },
          {
            "id": "w1",
            "text": "constant"
          },
          {
            "id": "w3",
            "text": "higher"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-08",
        "number": 8,
        "type": "mcq",
        "prompt": "When a liquid freezes, energy is ______ to the surroundings.",
        "answers": [
          "c"
        ],
        "display": "released",
        "note": "Freezing releases energy as a more ordered structure forms.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "absorbed from"
          },
          {
            "value": "b",
            "text": "neither absorbed nor released"
          },
          {
            "value": "c",
            "text": "released"
          }
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-09",
        "number": 9,
        "type": "word_bank",
        "prompt": "Explain how evaporation happens.",
        "answers": [
          ""
        ],
        "display": "surface; intermolecular attractions",
        "note": "Sufficiently energetic surface molecules escape into the gas phase.",
        "phase": "practice",
        "steps": [
          "Some molecules at the {{1}} of a liquid have enough kinetic energy to overcome {{2}} and escape."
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
            "id": "w1",
            "text": "surface"
          },
          {
            "id": "w2",
            "text": "intermolecular attractions"
          },
          {
            "id": "w3",
            "text": "centre only"
          },
          {
            "id": "w4",
            "text": "covalent bonds within molecules"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-10",
        "number": 10,
        "type": "pair_choice",
        "prompt": "At the same temperature, which of two similar molecular liquids usually has the higher vapour pressure?",
        "answers": [
          "a"
        ],
        "display": "The liquid with weaker attractions",
        "note": "Molecules escape more easily when intermolecular attractions are weaker.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "The liquid with weaker attractions"
          },
          {
            "value": "b",
            "text": "The liquid with stronger attractions"
          }
        ],
        "sectionId": "state-changes"
      },
      {
        "id": "states-11",
        "number": 11,
        "type": "mcq",
        "prompt": "What directly causes gas pressure on a container?",
        "answers": [
          "a"
        ],
        "display": "Gas particles colliding with the container walls.",
        "note": "Collisions exert a force on the container walls.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "Gas particles colliding with the container walls."
          },
          {
            "value": "b",
            "text": "Gas particles resting on the bottom."
          },
          {
            "value": "c",
            "text": "Gas particles becoming larger."
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-12",
        "number": 12,
        "type": "mcq",
        "prompt": "A gas is heated. What happens to its particles?",
        "answers": [
          "b"
        ],
        "display": "Their average speed increases.",
        "note": "Heating increases average kinetic energy and average speed.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Their average mass increases."
          },
          {
            "value": "b",
            "text": "Their average speed increases."
          },
          {
            "value": "c",
            "text": "Their size increases."
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-13",
        "number": 13,
        "type": "pair_choice",
        "prompt": "A sealed, rigid container of gas is heated. Does its pressure become higher or lower?",
        "answers": [
          "a"
        ],
        "display": "Higher",
        "note": "The amount of gas and the volume stay constant while temperature increases.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Higher"
          },
          {
            "value": "b",
            "text": "Lower"
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-14",
        "number": 14,
        "type": "word_bank",
        "prompt": "Explain why heating a gas at constant volume increases pressure.",
        "answers": [
          ""
        ],
        "display": "more; faster; frequently",
        "note": "Faster particles collide more frequently and transfer more momentum per collision on average.",
        "phase": "practice",
        "steps": [
          "Heating gives gas particles {{1}} kinetic energy.",
          "They move {{2}} and collide with the walls more {{3}}. The pressure increases."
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
            "text": "slowly"
          },
          {
            "id": "w3",
            "text": "frequently"
          },
          {
            "id": "w4",
            "text": "less"
          },
          {
            "id": "w2",
            "text": "faster"
          },
          {
            "id": "w1",
            "text": "more"
          }
        ],
        "answerOrder": [
          "w1",
          "w2",
          "w3"
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-15",
        "number": 15,
        "type": "pair_choice",
        "prompt": "A fixed amount of gas is compressed at constant temperature. Does its pressure become higher or lower?",
        "answers": [
          "a"
        ],
        "display": "Higher",
        "note": "Particles collide with the walls more frequently in a smaller volume.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Higher"
          },
          {
            "value": "b",
            "text": "Lower"
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-16",
        "number": 16,
        "type": "word_bank",
        "prompt": "Explain why compression at constant temperature increases pressure.",
        "answers": [
          ""
        ],
        "display": "the same; more",
        "note": "Compression at constant temperature changes collision frequency, not average kinetic energy.",
        "phase": "practice",
        "steps": [
          "The average kinetic energy stays {{1}}.",
          "A smaller volume causes {{2}} wall collisions per second, so pressure increases."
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
            "id": "w1",
            "text": "the same"
          },
          {
            "id": "w4",
            "text": "higher"
          },
          {
            "id": "w2",
            "text": "more"
          },
          {
            "id": "w3",
            "text": "less"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-17",
        "number": 17,
        "type": "pair_choice",
        "prompt": "More gas is added to a rigid container at constant temperature. Does its pressure become higher or lower?",
        "answers": [
          "a"
        ],
        "display": "Higher",
        "note": "More particles produce more collisions with the walls.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Higher"
          },
          {
            "value": "b",
            "text": "Lower"
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-18",
        "number": 18,
        "type": "mcq",
        "prompt": "More gas is added at the same temperature. What happens to the average kinetic energy per particle?",
        "answers": [
          "b"
        ],
        "display": "It stays the same.",
        "note": "Average kinetic energy depends on temperature, not the number of particles.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "It increases."
          },
          {
            "value": "b",
            "text": "It stays the same."
          },
          {
            "value": "c",
            "text": "It becomes zero."
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-19",
        "number": 19,
        "type": "mcq",
        "prompt": "For a fixed amount of gas at constant temperature, pressure is ______ proportional to volume.",
        "answers": [
          "c"
        ],
        "display": "inversely",
        "note": "Pressure rises when volume falls: pV is constant.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "directly"
          },
          {
            "value": "b",
            "text": "not"
          },
          {
            "value": "c",
            "text": "inversely"
          }
        ],
        "sectionId": "gas-pressure"
      },
      {
        "id": "states-20",
        "number": 20,
        "type": "mcq",
        "prompt": "For a fixed amount of gas at constant volume, pressure is directly proportional to:",
        "answers": [
          "a"
        ],
        "display": "temperature in kelvin",
        "note": "Gas laws use absolute temperature, measured in kelvin.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "temperature in kelvin"
          },
          {
            "value": "b",
            "text": "temperature in °C"
          },
          {
            "value": "c",
            "text": "the size of each particle"
          }
        ],
        "sectionId": "gas-pressure"
      }
    ],
    "sections": [
      {
        "id": "particle-model",
        "title": "Particles in three states",
        "graphic": "particles",
        "studyNotes": [
          {
            "title": "Same particles. Different arrangements.",
            "body": "Solid: close, ordered particles vibrate about fixed positions. Liquid: close, irregular particles move past each other. Gas: widely separated particles move randomly.",
            "example": "Gases compress because there is a lot of empty space between their particles."
          }
        ]
      },
      {
        "id": "state-changes",
        "title": "Energy and changes of state",
        "graphic": "heating",
        "studyNotes": [
          {
            "title": "Heating is not always a temperature rise.",
            "body": "Within one state, heating increases average kinetic energy. During melting or boiling of a pure substance at constant pressure, temperature stays constant while attractions are overcome.",
            "example": "In water, melting overcomes intermolecular attractions, not O–H covalent bonds."
          },
          {
            "title": "Escape from the surface.",
            "body": "Energetic molecules at the liquid surface can escape by overcoming intermolecular attractions. Weaker attractions usually mean higher volatility and vapour pressure at the same temperature.",
            "example": "Vapour pressure is the pressure of vapour in dynamic equilibrium with its liquid in a closed container. Freezing releases energy."
          }
        ]
      },
      {
        "id": "gas-pressure",
        "title": "Where gas pressure comes from",
        "graphic": "pressure",
        "studyNotes": [
          {
            "title": "Collisions create pressure.",
            "body": "Gas particles collide with container walls and transfer momentum. More frequent collisions, or greater momentum transfer per collision, increase pressure.",
            "example": "At fixed volume and amount: heating → faster particles → higher pressure."
          },
          {
            "title": "Change one thing at a time.",
            "body": "At fixed temperature and amount: smaller volume → more frequent wall collisions → higher pressure. At fixed temperature and volume: more particles → more wall collisions → higher pressure.",
            "example": "At constant temperature, average kinetic energy stays the same even when pressure changes. At fixed n and V, p is proportional to temperature in kelvin."
          }
        ]
      }
    ]
  },
  {
    "id": "ideal-real",
    "title": "Ideal & Real Gases",
    "description": "Understand the model, the exceptions and the units.",
    "questions": [
      {
        "id": "states-21",
        "number": 21,
        "type": "mcq",
        "prompt": "In the ideal gas model, intermolecular attractions are:",
        "answers": [
          "b"
        ],
        "display": "absent",
        "note": "The model assumes no intermolecular attractions.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "very strong"
          },
          {
            "value": "b",
            "text": "absent"
          },
          {
            "value": "c",
            "text": "stronger at higher temperatures"
          }
        ],
        "sectionId": "ideal-model"
      },
      {
        "id": "states-22",
        "number": 22,
        "type": "mcq",
        "prompt": "In the ideal gas model, the volume of the particles themselves is treated as:",
        "answers": [
          "a"
        ],
        "display": "zero",
        "note": "Particles are treated as points with no volume.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "zero"
          },
          {
            "value": "b",
            "text": "equal to the container volume"
          },
          {
            "value": "c",
            "text": "greater than the container volume"
          }
        ],
        "sectionId": "ideal-model"
      },
      {
        "id": "states-23",
        "number": 23,
        "type": "mcq",
        "prompt": "In a perfectly elastic collision, the total kinetic energy of the colliding particles:",
        "answers": [
          "c"
        ],
        "display": "is conserved",
        "note": "Energy can transfer between particles, but the total kinetic energy is conserved.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "becomes zero"
          },
          {
            "value": "b",
            "text": "increases"
          },
          {
            "value": "c",
            "text": "is conserved"
          }
        ],
        "sectionId": "ideal-model"
      },
      {
        "id": "states-24",
        "number": 24,
        "type": "mcq",
        "prompt": "When does a real gas usually behave most like an ideal gas?",
        "answers": [
          "b"
        ],
        "display": "High temperature and low pressure.",
        "note": "Attractions and particle volume have smaller effects under these conditions.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "Low temperature and high pressure."
          },
          {
            "value": "b",
            "text": "High temperature and low pressure."
          },
          {
            "value": "c",
            "text": "Low temperature and low pressure."
          },
          {
            "value": "d",
            "text": "High temperature and high pressure."
          }
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-25",
        "number": 25,
        "type": "word_bank",
        "prompt": "Explain why higher temperature makes a gas more ideal.",
        "answers": [
          ""
        ],
        "display": "greater; smaller",
        "note": "Attractions are less significant relative to particle kinetic energy.",
        "phase": "practice",
        "steps": [
          "Particles have {{1}} kinetic energy.",
          "Intermolecular attractions have a {{2}} effect on their motion."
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
            "text": "smaller"
          },
          {
            "id": "w3",
            "text": "lower"
          },
          {
            "id": "w1",
            "text": "greater"
          },
          {
            "id": "w4",
            "text": "larger"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-26",
        "number": 26,
        "type": "word_bank",
        "prompt": "Explain why lower pressure makes a gas more ideal.",
        "answers": [
          ""
        ],
        "display": "far; negligible",
        "note": "Large separations reduce the importance of attractions and particle volume.",
        "phase": "practice",
        "steps": [
          "Gas particles are {{1}} apart.",
          "Their own volume is {{2}} compared with the container volume."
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
            "text": "large"
          },
          {
            "id": "w1",
            "text": "far"
          },
          {
            "id": "w3",
            "text": "close"
          },
          {
            "id": "w2",
            "text": "negligible"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-27",
        "number": 27,
        "type": "mcq",
        "prompt": "Under which conditions are deviations from ideal behaviour usually greatest?",
        "answers": [
          "c"
        ],
        "display": "Low temperature and high pressure.",
        "note": "Attractions and finite particle volume become more significant.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "High temperature and low pressure."
          },
          {
            "value": "b",
            "text": "Very low pressure only."
          },
          {
            "value": "c",
            "text": "Low temperature and high pressure."
          }
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-28",
        "number": 28,
        "type": "word_bank",
        "prompt": "Explain why low temperature causes greater deviation.",
        "answers": [
          ""
        ],
        "display": "less; significant",
        "note": "Attractions have a greater effect when particle kinetic energy is lower.",
        "phase": "practice",
        "steps": [
          "Particles have {{1}} kinetic energy.",
          "Attractive forces become more {{2}}."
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
            "text": "significant"
          },
          {
            "id": "w4",
            "text": "negligible"
          },
          {
            "id": "w3",
            "text": "more"
          },
          {
            "id": "w1",
            "text": "less"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-29",
        "number": 29,
        "type": "word_bank",
        "prompt": "Explain why very high pressure causes deviation.",
        "answers": [
          ""
        ],
        "display": "close; ignored",
        "note": "Particle volume becomes a significant fraction of the total volume.",
        "phase": "practice",
        "steps": [
          "Particles are {{1}} together.",
          "The volume occupied by the particles can no longer be {{2}}."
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
            "text": "increased"
          },
          {
            "id": "w3",
            "text": "far"
          },
          {
            "id": "w2",
            "text": "ignored"
          },
          {
            "id": "w1",
            "text": "close"
          }
        ],
        "answerOrder": [
          "w1",
          "w2"
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-30",
        "number": 30,
        "type": "pair_choice",
        "prompt": "When attractions dominate, the measured pressure is usually ______ the ideal prediction at the same n, V and T.",
        "answers": [
          "a"
        ],
        "display": "Lower than",
        "note": "Attractions reduce momentum transfer to the walls.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Lower than"
          },
          {
            "value": "b",
            "text": "Higher than"
          }
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-31",
        "number": 31,
        "type": "mcq",
        "prompt": "Define Z = pV / (nRT). What is Z for an ideal gas?",
        "answers": [
          "b"
        ],
        "display": "1",
        "note": "For an ideal gas, pV = nRT, so Z = 1.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "0"
          },
          {
            "value": "b",
            "text": "1"
          },
          {
            "value": "c",
            "text": "It is always greater than 1."
          }
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-32",
        "number": 32,
        "type": "mcq",
        "prompt": "A gas has Z = 0.85, where Z = pV / (nRT). Which effect is dominant?",
        "answers": [
          "a"
        ],
        "display": "Intermolecular attractions.",
        "note": "Z below 1 indicates a negative deviation associated with attractions.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Intermolecular attractions."
          },
          {
            "value": "b",
            "text": "The gas has no mass."
          },
          {
            "value": "c",
            "text": "Particle volume and repulsion cause a positive deviation."
          }
        ],
        "sectionId": "real-gases"
      },
      {
        "id": "states-33",
        "number": 33,
        "type": "mcq",
        "prompt": "Which is the ideal gas equation?",
        "answers": [
          "c"
        ],
        "display": "pV = nRT",
        "note": "It relates pressure, volume, amount and absolute temperature.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "pT = nRV"
          },
          {
            "value": "b",
            "text": "pV = RT / n"
          },
          {
            "value": "c",
            "text": "pV = nRT"
          }
        ],
        "sectionId": "equation-units"
      },
      {
        "id": "states-34",
        "number": 34,
        "type": "mcq",
        "prompt": "Which temperature unit must be used in pV = nRT?",
        "answers": [
          "b"
        ],
        "display": "K",
        "note": "Use absolute temperature in kelvin.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "°C"
          },
          {
            "value": "b",
            "text": "K"
          },
          {
            "value": "c",
            "text": "Either unit without conversion."
          }
        ],
        "sectionId": "equation-units"
      },
      {
        "id": "states-35",
        "number": 35,
        "type": "mcq",
        "prompt": "Using R = 8.31 J mol⁻¹ K⁻¹ and V in m³, which pressure unit is required?",
        "answers": [
          "a"
        ],
        "display": "Pa",
        "note": "This combination uses SI units.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "Pa"
          },
          {
            "value": "b",
            "text": "kPa"
          },
          {
            "value": "c",
            "text": "atm"
          }
        ],
        "sectionId": "equation-units"
      },
      {
        "id": "states-36",
        "number": 36,
        "type": "mcq",
        "prompt": "Using p in Pa and R = 8.31 J mol⁻¹ K⁻¹, which volume unit is required?",
        "answers": [
          "c"
        ],
        "display": "m³",
        "note": "Convert volume to m³ before substitution.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "cm³"
          },
          {
            "value": "b",
            "text": "dm³"
          },
          {
            "value": "c",
            "text": "m³"
          }
        ],
        "sectionId": "equation-units"
      },
      {
        "id": "states-37",
        "number": 37,
        "type": "numeric",
        "prompt": "Convert 27 °C to kelvin. Use T = θ + 273.",
        "answers": [
          "300"
        ],
        "display": "300 K",
        "note": "27 + 273 = 300 K.",
        "phase": "practice",
        "numericAnswer": 300,
        "unit": "K",
        "precision": "exact conversion",
        "conversion": true,
        "sectionId": "equation-units"
      },
      {
        "id": "states-38",
        "number": 38,
        "type": "numeric",
        "prompt": "Convert 100 kPa to Pa.",
        "answers": [
          "100000"
        ],
        "display": "100000 Pa",
        "note": "Multiply kPa by 1000.",
        "phase": "practice",
        "numericAnswer": 100000,
        "unit": "Pa",
        "precision": "exact conversion",
        "conversion": true,
        "sectionId": "equation-units"
      },
      {
        "id": "states-39",
        "number": 39,
        "type": "numeric",
        "prompt": "Convert 2.00 dm³ to m³.",
        "answers": [
          "0.002"
        ],
        "display": "0.002 m³",
        "note": "Divide dm³ by 1000: 2.00 × 10⁻³ m³.",
        "phase": "practice",
        "numericAnswer": 0.002,
        "unit": "m³",
        "precision": "exact conversion",
        "conversion": true,
        "sectionId": "equation-units"
      },
      {
        "id": "states-40",
        "number": 40,
        "type": "numeric",
        "prompt": "Convert 250 cm³ to m³.",
        "answers": [
          "0.00025"
        ],
        "display": "0.00025 m³",
        "note": "Divide cm³ by 10⁶: 2.50 × 10⁻⁴ m³.",
        "phase": "practice",
        "numericAnswer": 0.00025,
        "unit": "m³",
        "precision": "exact conversion",
        "conversion": true,
        "sectionId": "equation-units"
      }
    ],
    "sections": [
      {
        "id": "ideal-model",
        "title": "The ideal gas model",
        "graphic": "ideal",
        "studyNotes": [
          {
            "title": "A useful simplified model.",
            "body": "Ideal gas particles have zero volume and no intermolecular attractions. Collisions are perfectly elastic: total kinetic energy is conserved.",
            "example": "The container has a volume; the particles themselves are treated as points."
          }
        ]
      },
      {
        "id": "real-gases",
        "title": "When real gases deviate",
        "graphic": "real",
        "studyNotes": [
          {
            "title": "Most ideal: high temperature, low pressure.",
            "body": "High temperature makes attractions less important relative to kinetic energy. Low pressure keeps particles far apart, so attractions and particle volume are less significant.",
            "example": "Low temperature and high pressure usually cause greater deviations."
          },
          {
            "title": "Two causes of deviation.",
            "body": "Attractions can reduce pressure below the ideal prediction. At very high pressure, finite particle volume and short-range repulsion can dominate.",
            "example": "Z = pV / (nRT). Ideal: Z = 1. Attractions dominate: Z < 1. A positive deviation has Z > 1."
          }
        ]
      },
      {
        "id": "equation-units",
        "title": "The equation and its units",
        "graphic": "units",
        "studyNotes": [
          {
            "title": "Meet pV = nRT.",
            "body": "p is pressure, V volume, n amount in mol, T temperature in kelvin. With R = 8.31 J mol⁻¹ K⁻¹, use p in Pa and V in m³.",
            "example": "T / K = θ / °C + 273; 1 kPa = 1000 Pa."
          },
          {
            "title": "Convert the volume before substituting.",
            "body": "1 dm³ = 10⁻³ m³. 1 cm³ = 10⁻⁶ m³. The calculator has EXP for powers of ten.",
            "example": "250 cm³ = 250 ÷ 1000000 = 2.50 × 10⁻⁴ m³. Use result fills your answer; Check submits it."
          }
        ]
      }
    ]
  },
  {
    "id": "gas-calculations",
    "title": "Gas Calculations",
    "description": "Choose the formula. Convert units. Calculate with confidence.",
    "questions": [
      {
        "id": "states-41",
        "number": 41,
        "type": "mcq",
        "prompt": "Rearrange pV = nRT to calculate n.",
        "answers": [
          "b"
        ],
        "display": "n = pV / (RT)",
        "note": "Divide both sides by RT.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "n = RT / (pV)"
          },
          {
            "value": "b",
            "text": "n = pV / (RT)"
          },
          {
            "value": "c",
            "text": "n = pRT / V"
          }
        ],
        "sectionId": "find-n"
      },
      {
        "id": "states-42",
        "number": 42,
        "type": "numeric",
        "prompt": "A gas has p = 100000 Pa, V = 0.002493 m³ and T = 300 K. Use n = pV / (RT). Calculate n.",
        "answers": [
          "0.1"
        ],
        "display": "0.1 mol",
        "note": "n = (100000 × 0.002493) ÷ (8.31 × 300) = 0.100 mol.",
        "phase": "guided",
        "numericAnswer": 0.1,
        "unit": "mol",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "find-n"
      },
      {
        "id": "states-43",
        "number": 43,
        "type": "numeric",
        "prompt": "A gas occupies 10.0 dm³ at 100 kPa and 27 °C. Calculate the amount of gas.",
        "answers": [
          "0.4011231448054553"
        ],
        "display": "0.401 mol",
        "note": "V = 0.0100 m³; p = 100000 Pa; T = 300 K. n = pV / (RT) = 0.401 mol.",
        "phase": "practice",
        "numericAnswer": 0.4011231448054553,
        "unit": "mol",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "find-n"
      },
      {
        "id": "states-44",
        "number": 44,
        "type": "mcq",
        "prompt": "Which expression calculates V?",
        "answers": [
          "a"
        ],
        "display": "V = nRT / p",
        "note": "Divide both sides by p.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "V = nRT / p"
          },
          {
            "value": "b",
            "text": "V = p / (nRT)"
          },
          {
            "value": "c",
            "text": "V = np / (RT)"
          }
        ],
        "sectionId": "find-v"
      },
      {
        "id": "states-45",
        "number": 45,
        "type": "numeric",
        "prompt": "Calculate the volume of 0.500 mol of gas at 300 K and 100000 Pa.",
        "answers": [
          "0.012465"
        ],
        "display": "0.0125 m³",
        "note": "V = (0.500 × 8.31 × 300) ÷ 100000 = 0.012465 m³ ≈ 0.0125 m³.",
        "phase": "guided",
        "numericAnswer": 0.012465,
        "unit": "m³",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "find-v"
      },
      {
        "id": "states-46",
        "number": 46,
        "type": "numeric",
        "prompt": "Convert 0.0125 m³ to dm³.",
        "answers": [
          "12.5"
        ],
        "display": "12.5 dm³",
        "note": "Multiply m³ by 1000.",
        "phase": "practice",
        "numericAnswer": 12.5,
        "unit": "dm³",
        "precision": "exact conversion",
        "conversion": true,
        "sectionId": "find-v"
      },
      {
        "id": "states-47",
        "number": 47,
        "type": "mcq",
        "prompt": "Which expression calculates p?",
        "answers": [
          "c"
        ],
        "display": "p = nRT / V",
        "note": "Divide both sides by V.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "p = V / (nRT)"
          },
          {
            "value": "b",
            "text": "p = nV / (RT)"
          },
          {
            "value": "c",
            "text": "p = nRT / V"
          }
        ],
        "sectionId": "find-p"
      },
      {
        "id": "states-48",
        "number": 48,
        "type": "numeric",
        "prompt": "A container holds 0.200 mol of gas in 0.00500 m³ at 300 K. Calculate its pressure.",
        "answers": [
          "99720.0"
        ],
        "display": "9.97e+04 Pa",
        "note": "p = (0.200 × 8.31 × 300) ÷ 0.00500 = 99720 Pa ≈ 9.97 × 10⁴ Pa.",
        "phase": "practice",
        "numericAnswer": 99720.0,
        "unit": "Pa",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "find-p"
      },
      {
        "id": "states-49",
        "number": 49,
        "type": "mcq",
        "prompt": "Which expression calculates T?",
        "answers": [
          "b"
        ],
        "display": "T = pV / (nR)",
        "note": "Divide both sides by nR.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "T = nR / (pV)"
          },
          {
            "value": "b",
            "text": "T = pV / (nR)"
          },
          {
            "value": "c",
            "text": "T = pR / (nV)"
          }
        ],
        "sectionId": "find-t"
      },
      {
        "id": "states-50",
        "number": 50,
        "type": "numeric",
        "prompt": "A sample of 1.00 mol of gas has p = 100000 Pa and V = 0.02493 m³. Calculate its temperature.",
        "answers": [
          "300"
        ],
        "display": "300 K",
        "note": "T = (100000 × 0.02493) ÷ (1.00 × 8.31) = 300 K.",
        "phase": "practice",
        "numericAnswer": 300,
        "unit": "K",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "find-t"
      },
      {
        "id": "states-51",
        "number": 51,
        "type": "mcq",
        "prompt": "A fixed amount of gas changes volume at constant temperature. Which equation can be used?",
        "answers": [
          "a"
        ],
        "display": "p₁V₁ = p₂V₂",
        "note": "For a fixed amount of gas at constant temperature, pV is constant.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "p₁V₁ = p₂V₂"
          },
          {
            "value": "b",
            "text": "p₁ / V₁ = p₂ / V₂"
          },
          {
            "value": "c",
            "text": "p₁T₁ = p₂T₂"
          }
        ],
        "sectionId": "gas-laws"
      },
      {
        "id": "states-52",
        "number": 52,
        "type": "numeric",
        "prompt": "A gas occupies 200 cm³ at 100 kPa. It is compressed to 250 kPa at constant temperature. Calculate its new volume.",
        "answers": [
          "80"
        ],
        "display": "80 cm³",
        "note": "V₂ = (100 × 200) ÷ 250 = 80.0 cm³. Consistent pressure and volume units cancel in this ratio.",
        "phase": "practice",
        "numericAnswer": 80,
        "unit": "cm³",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "gas-laws"
      },
      {
        "id": "states-53",
        "number": 53,
        "type": "numeric",
        "prompt": "A fixed amount of gas occupies 300 cm³ at 27 °C. It is heated to 127 °C at constant pressure. Use V₂ = V₁ × T₂ / T₁. Calculate the new volume.",
        "answers": [
          "400"
        ],
        "display": "400 cm³",
        "note": "T₁ = 300 K; T₂ = 400 K. V₂ = 300 × 400 ÷ 300 = 400 cm³.",
        "phase": "practice",
        "numericAnswer": 400,
        "unit": "cm³",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "gas-laws"
      },
      {
        "id": "states-54",
        "number": 54,
        "type": "mcq",
        "prompt": "A gas sample has mass m and amount n. Its molar mass M is:",
        "answers": [
          "c"
        ],
        "display": "m / n",
        "note": "Molar mass is mass per mole.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "mn"
          },
          {
            "value": "b",
            "text": "n / m"
          },
          {
            "value": "c",
            "text": "m / n"
          }
        ],
        "sectionId": "molar-mass"
      },
      {
        "id": "states-55",
        "number": 55,
        "type": "numeric",
        "prompt": "A 0.210 g sample of vapour occupies 72.5 cm³ at 100 kPa and 358 K. First calculate the amount of vapour.",
        "answers": [
          "0.002436991173049903"
        ],
        "display": "0.00244 mol",
        "note": "V = 72.5 × 10⁻⁶ m³. n = (100000 × 72.5 × 10⁻⁶) ÷ (8.31 × 358) ≈ 0.00244 mol.",
        "phase": "guided",
        "numericAnswer": 0.002436991173049903,
        "unit": "mol",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "molar-mass"
      },
      {
        "id": "states-56",
        "number": 56,
        "type": "numeric",
        "prompt": "For the same sample: mass = 0.210 g and amount = 0.002436991173 mol (unrounded). Calculate its molar mass.",
        "answers": [
          "86.17183448275861"
        ],
        "display": "86.2 g mol⁻¹",
        "note": "M = m / n = 0.210 ÷ 0.002436991173 ≈ 86.2 g mol⁻¹. Keep extra digits until the final answer.",
        "phase": "guided",
        "numericAnswer": 86.17183448275861,
        "unit": "g mol⁻¹",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "molar-mass"
      },
      {
        "id": "states-57",
        "number": 57,
        "type": "mcq",
        "prompt": "A molecular gas has molar mass 86.2 g mol⁻¹. What is its relative molecular mass, Mᵣ?",
        "answers": [
          "a"
        ],
        "display": "86.2, with no unit",
        "note": "Relative molecular mass has no unit.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "86.2, with no unit"
          },
          {
            "value": "b",
            "text": "86.2 g"
          },
          {
            "value": "c",
            "text": "86.2 mol"
          }
        ],
        "sectionId": "molar-mass"
      },
      {
        "id": "states-58",
        "number": 58,
        "type": "mcq",
        "prompt": "A gas has density 0.656 g dm⁻³. What is the mass of 1.00 dm³ of this gas?",
        "answers": [
          "b"
        ],
        "display": "0.656 g",
        "note": "Each dm³ has a mass of 0.656 g.",
        "phase": "guided",
        "options": [
          {
            "value": "a",
            "text": "656 g"
          },
          {
            "value": "b",
            "text": "0.656 g"
          },
          {
            "value": "c",
            "text": "0.000656 g"
          }
        ],
        "sectionId": "density-mass"
      },
      {
        "id": "states-59",
        "number": 59,
        "type": "numeric",
        "prompt": "An unknown gas has density 0.656 g dm⁻³ at 20 °C and 101000 Pa. For 1.00 dm³: m = 0.656 g, V = 0.00100 m³, T = 293 K. Use M = mRT / (pV). Calculate its molar mass.",
        "answers": [
          "15.814341386138613"
        ],
        "display": "15.8 g mol⁻¹",
        "note": "M = (0.656 × 8.31 × 293) ÷ (101000 × 0.00100) = 15.8 g mol⁻¹.",
        "phase": "guided",
        "numericAnswer": 15.814341386138613,
        "unit": "g mol⁻¹",
        "precision": "3 significant figures",
        "conversion": false,
        "sectionId": "density-mass"
      },
      {
        "id": "states-60",
        "number": 60,
        "type": "mcq",
        "prompt": "Sulfur vapour has molar mass 64.0 g mol⁻¹ under certain conditions. Aᵣ(S) = 32.0. What is its molecular formula?",
        "answers": [
          "c"
        ],
        "display": "S₂",
        "note": "64.0 ÷ 32.0 = 2 sulfur atoms per molecule, so the formula is S₂.",
        "phase": "practice",
        "options": [
          {
            "value": "a",
            "text": "S"
          },
          {
            "value": "b",
            "text": "S₄"
          },
          {
            "value": "c",
            "text": "S₂"
          },
          {
            "value": "d",
            "text": "S₈"
          }
        ],
        "sectionId": "density-mass"
      }
    ],
    "sections": [
      {
        "id": "find-n",
        "title": "Calculate the amount of gas",
        "graphic": "formula",
        "studyNotes": [
          {
            "title": "Isolate n first.",
            "body": "Divide pV = nRT by RT: n = pV / (RT). Convert every value to the correct units before calculating.",
            "example": "Example: p = 100000 Pa, V = 0.004986 m³, T = 300 K → n = 0.200 mol. Enter 100000 × 0.004986 ÷ (8.31 × 300)."
          }
        ]
      },
      {
        "id": "find-v",
        "title": "Calculate the volume",
        "graphic": "formula",
        "studyNotes": [
          {
            "title": "Isolate V.",
            "body": "Divide by p: V = nRT / p. The result is in m³ when pressure is in Pa and R is 8.31.",
            "example": "Example: 0.100 mol at 300 K and 100000 Pa → V = 0.002493 m³ = 2.493 dm³."
          }
        ]
      },
      {
        "id": "find-p",
        "title": "Calculate the pressure",
        "graphic": "formula",
        "studyNotes": [
          {
            "title": "Isolate p.",
            "body": "Divide by V: p = nRT / V. Use V in m³; the answer is then in Pa.",
            "example": "Example: 0.100 mol at 300 K in 0.002493 m³ → p = 100000 Pa."
          }
        ]
      },
      {
        "id": "find-t",
        "title": "Calculate the temperature",
        "graphic": "formula",
        "studyNotes": [
          {
            "title": "Isolate T.",
            "body": "Divide by nR: T = pV / (nR). This gives temperature in kelvin.",
            "example": "To convert a final temperature to °C, subtract 273. Do not use °C directly in pV = nRT."
          }
        ]
      },
      {
        "id": "gas-laws",
        "title": "Compare two sets of conditions",
        "graphic": "laws",
        "studyNotes": [
          {
            "title": "Fixed amount, fixed temperature.",
            "body": "Boyle’s law: p₁V₁ = p₂V₂. The pressure units must match each other, and the volume units must match each other.",
            "example": "Example: doubling pressure halves volume."
          },
          {
            "title": "Fixed amount, fixed pressure.",
            "body": "Charles’ law: V₁ / T₁ = V₂ / T₂. Use kelvin for both temperatures.",
            "example": "Example: heating from 300 K to 450 K increases volume by a factor of 1.5."
          }
        ]
      },
      {
        "id": "molar-mass",
        "title": "Find molar mass in small steps",
        "graphic": "mass",
        "studyNotes": [
          {
            "title": "First find n, then find M.",
            "body": "Use n = pV / (RT), then M = m / n. If mass is in grams, molar mass is in g mol⁻¹. Keep unrounded intermediate values.",
            "example": "Example: 0.880 g ÷ 0.0200 mol = 44.0 g mol⁻¹. Relative molecular mass Mᵣ is 44.0 without a unit."
          }
        ]
      },
      {
        "id": "density-mass",
        "title": "Use density to identify a gas",
        "graphic": "mass",
        "studyNotes": [
          {
            "title": "Choose a convenient volume.",
            "body": "For density in g dm⁻³, consider 1.00 dm³. Its mass in grams has the same numerical value as the density. Convert this volume to 0.00100 m³.",
            "example": "Combine M = m / n with pV = nRT: M = mRT / (pV)."
          },
          {
            "title": "From molar mass to a molecular formula.",
            "body": "For a molecule containing one element, divide molar mass by that element’s atomic molar mass to find atoms per molecule.",
            "example": "Example: oxygen gas with M = 32.0 g mol⁻¹ and Aᵣ(O) = 16.0 has formula O₂."
          }
        ]
      }
    ]
  }
];
