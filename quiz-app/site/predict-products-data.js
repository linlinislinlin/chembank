globalThis.ChemingoProducts = {
  "words": [
    {
      "prompt": "Magnesium burns in oxygen. What type of compound forms?",
      "correct": "Metal oxide",
      "choices": [
        "Metal oxide",
        "Metal hydroxide",
        "Metal chloride"
      ]
    },
    {
      "prompt": "Silicon reacts with chlorine. What forms?",
      "correct": "Silicon tetrachloride",
      "choices": [
        "Silicon tetrachloride",
        "Silicon dioxide",
        "Hydrogen chloride"
      ]
    },
    {
      "prompt": "A basic oxide reacts with an acid. What forms?",
      "correct": "Salt and water",
      "choices": [
        "Salt and water",
        "Salt and hydrogen",
        "Salt and oxygen"
      ]
    },
    {
      "prompt": "A Group 2 carbonate reacts with acid. What forms?",
      "correct": "Salt, water and carbon dioxide",
      "choices": [
        "Salt, water and carbon dioxide",
        "Salt and water",
        "Salt and hydrogen"
      ]
    },
    {
      "prompt": "Calcium reacts with cold water. What forms?",
      "correct": "Calcium hydroxide and hydrogen",
      "choices": [
        "Calcium hydroxide and hydrogen",
        "Calcium oxide and hydrogen",
        "Calcium hydroxide and oxygen"
      ]
    },
    {
      "prompt": "Magnesium reacts with steam. What forms?",
      "correct": "Magnesium oxide and hydrogen",
      "choices": [
        "Magnesium oxide and hydrogen",
        "Magnesium hydroxide and hydrogen",
        "Magnesium oxide and oxygen"
      ]
    },
    {
      "prompt": "Chlorine is added to aqueous bromide. Which halogen forms?",
      "correct": "Bromine",
      "choices": [
        "Bromine",
        "Iodine",
        "Chlorine"
      ]
    },
    {
      "prompt": "Solid potassium chloride reacts with concentrated sulfuric acid. Which gas forms?",
      "correct": "Hydrogen chloride",
      "choices": [
        "Hydrogen chloride",
        "Chlorine",
        "Sulfur dioxide"
      ]
    },
    {
      "prompt": "Ammonium ions are warmed with hydroxide ions. Which gas forms?",
      "correct": "Ammonia",
      "choices": [
        "Ammonia",
        "Nitrogen",
        "Hydrogen"
      ]
    },
    {
      "prompt": "Which oxide first forms from nitrogen and oxygen in a hot engine?",
      "correct": "Nitrogen monoxide",
      "choices": [
        "Nitrogen monoxide",
        "Nitrogen dioxide",
        "Sulfur dioxide"
      ]
    },
    {
      "prompt": "Sulfur dioxide is oxidised. What forms?",
      "correct": "Sulfur trioxide",
      "choices": [
        "Sulfur trioxide",
        "Hydrogen sulfide",
        "Sulfuric acid"
      ]
    },
    {
      "prompt": "Carbon monoxide reacts with nitrogen monoxide in a catalytic converter. What forms?",
      "correct": "Carbon dioxide and nitrogen",
      "choices": [
        "Carbon dioxide and nitrogen",
        "Carbon dioxide and oxygen",
        "Carbon and nitrogen dioxide"
      ]
    }
  ],
  "formula": {
    "Period 3": [
      {
        "prompt": "Na + O₂ (predict sodium oxide)",
        "correct": "Na₂O"
      },
      {
        "prompt": "Mg + O₂",
        "correct": "MgO"
      },
      {
        "prompt": "Al + O₂",
        "correct": "Al₂O₃"
      },
      {
        "prompt": "Si + O₂",
        "correct": "SiO₂"
      },
      {
        "prompt": "P₄ + excess O₂",
        "correct": "P₄O₁₀",
        "accepts": ["P2O5"]
      },
      {
        "prompt": "S + O₂ (burning)",
        "correct": "SO₂"
      },
      {
        "prompt": "SO₂ + O₂ (V₂O₅ catalyst)",
        "correct": "SO₃"
      },
      {
        "prompt": "Na + excess Cl₂",
        "correct": "NaCl"
      },
      {
        "prompt": "Mg + excess Cl₂",
        "correct": "MgCl₂"
      },
      {
        "prompt": "Al + excess Cl₂",
        "correct": "AlCl₃ (also accept Al₂Cl₆)"
      },
      {
        "prompt": "Si + excess Cl₂",
        "correct": "SiCl₄"
      },
      {
        "prompt": "P + excess Cl₂",
        "correct": "PCl₅"
      },
      {
        "prompt": "Na + cold H₂O",
        "correct": "NaOH + H₂"
      },
      {
        "prompt": "Mg + cold H₂O (very slow)",
        "correct": "Mg(OH)₂ + H₂"
      },
      {
        "prompt": "Mg + steam",
        "correct": "MgO + H₂"
      },
      {
        "prompt": "Na₂O + H₂O (room temperature)",
        "correct": "NaOH"
      },
      {
        "prompt": "MgO + H₂O (room temperature)",
        "correct": "Mg(OH)₂"
      },
      {
        "prompt": "Al₂O₃ + H₂O (room temperature)",
        "correct": "No reaction",
        "acceptsText": ["insoluble", "insoluble in water", "does not dissolve", "does not dissolve in water"]
      },
      {
        "prompt": "SiO₂ + H₂O (room temperature)",
        "correct": "No reaction",
        "acceptsText": ["insoluble", "insoluble in water", "does not dissolve", "does not dissolve in water"]
      },
      {
        "prompt": "P₄O₁₀ + H₂O (room temperature)",
        "correct": "H₃PO₄"
      },
      {
        "prompt": "SO₂ + H₂O (room temperature)",
        "correct": "H₂SO₃"
      },
      {
        "prompt": "SO₃ + H₂O (room temperature)",
        "correct": "H₂SO₄"
      },
      {
        "prompt": "Which two ions are present when sodium chloride (NaCl) dissolves in water? Include both charges.",
        "correct": "Na⁺ + Cl⁻",
        "ionAnswer": true
      },
      {
        "prompt": "Which two ions are present when magnesium chloride (MgCl₂) dissolves in water? Include both charges.",
        "correct": "Mg²⁺ + Cl⁻",
        "accepts": ["Mg²⁺ + 2Cl⁻"],
        "ionAnswer": true
      },
      {
        "prompt": "Aluminium chloride (AlCl₃) dissolves in water. Write the hydrated aluminium ion and the chloride ion, before any hydrolysis.",
        "correct": "[Al(H₂O)₆]³⁺ + Cl⁻",
        "accepts": ["[Al(H₂O)₆]³⁺ + 3Cl⁻"],
        "ionAnswer": true
      },
      {
        "prompt": "The hydrated aluminium ion [Al(H₂O)₆]³⁺ loses one proton. Write the new complex ion and the proton.",
        "correct": "[Al(H₂O)₅(OH)]²⁺ + H⁺",
        "accepts": ["[Al(OH)(H₂O)₅]²⁺ + H⁺"],
        "explanation": "Losing H⁺ changes the complex charge from 3+ to 2+. One H₂O ligand becomes OH⁻.",
        "ionAnswer": true
      },
      {
        "prompt": "SiCl₄ + H₂O (complete hydrolysis)",
        "correct": "SiO₂ + HCl"
      },
      {
        "prompt": "PCl₅ + H₂O (complete hydrolysis)",
        "correct": "H₃PO₄ + HCl"
      },
      {
        "prompt": "Na₂O + HCl",
        "correct": "NaCl + H₂O"
      },
      {
        "prompt": "MgO + HCl",
        "correct": "MgCl₂ + H₂O"
      },
      {
        "prompt": "Al₂O₃ + HCl",
        "correct": "AlCl₃ + H₂O"
      },
      {
        "prompt": "K₂O + SiO₂",
        "correct": "K₂SiO₃"
      },
      {
        "prompt": "CaO + SiO₂",
        "correct": "CaSiO₃"
      },
      {
        "prompt": "Na₂O + P₄O₁₀",
        "correct": "Na₃PO₄"
      },
      {
        "prompt": "CaO + CO₂",
        "correct": "CaCO₃"
      },
      {
        "prompt": "Al₂O₃ + NaOH + H₂O",
        "correct": "NaAl(OH)₄",
        "accepts": ["Na[Al(OH)4]"]
      },
      {
        "prompt": "SiO₂ + hot concentrated NaOH",
        "correct": "Na₂SiO₃ + H₂O"
      },
      {
        "prompt": "P₄O₁₀ + excess NaOH",
        "correct": "Na₃PO₄ + H₂O"
      },
      {
        "prompt": "SO₂ + excess NaOH",
        "correct": "Na₂SO₃ + H₂O"
      },
      {
        "prompt": "SO₃ + excess NaOH",
        "correct": "Na₂SO₄ + H₂O"
      }
    ],
    "Group 2": [
      {
        "prompt": "M + H⁺ (net ionic)",
        "correct": "M²⁺ + H₂"
      },
      {
        "prompt": "Mg + dilute HCl",
        "correct": "MgCl₂ + H₂"
      },
      {
        "prompt": "Ca + dilute HCl",
        "correct": "CaCl₂ + H₂"
      },
      {
        "prompt": "Sr + dilute HCl",
        "correct": "SrCl₂ + H₂"
      },
      {
        "prompt": "Ba + dilute HCl",
        "correct": "BaCl₂ + H₂"
      },
      {
        "prompt": "Mg + dilute H₂SO₄ (initial products)",
        "correct": "MgSO₄ + H₂"
      },
      {
        "prompt": "Ca + dilute H₂SO₄ (initial products)",
        "correct": "CaSO₄ + H₂"
      },
      {
        "prompt": "Sr + dilute H₂SO₄ (initial products)",
        "correct": "SrSO₄ + H₂"
      },
      {
        "prompt": "Ba + dilute H₂SO₄ (initial products)",
        "correct": "BaSO₄ + H₂"
      },
      {
        "prompt": "M + O₂ (predict the simple oxide)",
        "correct": "MO"
      },
      {
        "prompt": "Mg + O₂ (predict the simple oxide)",
        "correct": "MgO"
      },
      {
        "prompt": "Ca + O₂ (predict the simple oxide)",
        "correct": "CaO"
      },
      {
        "prompt": "Sr + O₂ (predict the simple oxide)",
        "correct": "SrO"
      },
      {
        "prompt": "Ba + O₂ (predict the simple oxide)",
        "correct": "BaO"
      },
      {
        "prompt": "MO + H⁺ (net ionic)",
        "correct": "M²⁺ + H₂O"
      },
      {
        "prompt": "MgO + HCl",
        "correct": "MgCl₂ + H₂O"
      },
      {
        "prompt": "CaO + H₂SO₄",
        "correct": "CaSO₄ + H₂O"
      },
      {
        "prompt": "SrO + H₂SO₄",
        "correct": "SrSO₄ + H₂O"
      },
      {
        "prompt": "BaO + H₂SO₄",
        "correct": "BaSO₄ + H₂O"
      },
      {
        "prompt": "M + cold H₂O",
        "correct": "M(OH)₂ + H₂"
      },
      {
        "prompt": "Mg + cold H₂O",
        "correct": "Mg(OH)₂ + H₂"
      },
      {
        "prompt": "Ca + cold H₂O",
        "correct": "Ca(OH)₂ + H₂"
      },
      {
        "prompt": "Sr + cold H₂O",
        "correct": "Sr(OH)₂ + H₂"
      },
      {
        "prompt": "Ba + cold H₂O",
        "correct": "Ba(OH)₂ + H₂"
      },
      {
        "prompt": "Mg + steam",
        "correct": "MgO + H₂"
      },
      {
        "prompt": "MO + H₂O",
        "correct": "M(OH)₂"
      },
      {
        "prompt": "MgO + H₂O",
        "correct": "Mg(OH)₂"
      },
      {
        "prompt": "CaO + H₂O",
        "correct": "Ca(OH)₂"
      },
      {
        "prompt": "SrO + H₂O",
        "correct": "Sr(OH)₂"
      },
      {
        "prompt": "BaO + H₂O",
        "correct": "Ba(OH)₂"
      },
      {
        "prompt": "Insoluble M(OH)₂ + H⁺",
        "correct": "M²⁺ + H₂O"
      },
      {
        "prompt": "OH⁻ + H⁺ (net ionic)",
        "correct": "H₂O"
      },
      {
        "prompt": "Mg(OH)₂ + HCl",
        "correct": "MgCl₂ + H₂O"
      },
      {
        "prompt": "Ca(OH)₂ + H₂SO₄",
        "correct": "CaSO₄ + H₂O"
      },
      {
        "prompt": "Sr(OH)₂ + HCl",
        "correct": "SrCl₂ + H₂O"
      },
      {
        "prompt": "Ba(OH)₂ + H₂SO₄",
        "correct": "BaSO₄ + H₂O"
      },
      {
        "prompt": "M(OH)₂ + limited CO₂",
        "correct": "MCO₃ + H₂O"
      },
      {
        "prompt": "Mg(OH)₂ + limited CO₂",
        "correct": "MgCO₃ + H₂O"
      },
      {
        "prompt": "Ca(OH)₂ + limited CO₂",
        "correct": "CaCO₃ + H₂O"
      },
      {
        "prompt": "Sr(OH)₂ + limited CO₂",
        "correct": "SrCO₃ + H₂O"
      },
      {
        "prompt": "Ba(OH)₂ + limited CO₂",
        "correct": "BaCO₃ + H₂O"
      },
      {
        "prompt": "MCO₃ + H⁺",
        "correct": "M²⁺ + H₂O + CO₂"
      },
      {
        "prompt": "MgCO₃ + HCl",
        "correct": "MgCl₂ + H₂O + CO₂"
      },
      {
        "prompt": "CaCO₃ + H₂SO₄",
        "correct": "CaSO₄ + H₂O + CO₂"
      },
      {
        "prompt": "SrCO₃ + HCl",
        "correct": "SrCl₂ + H₂O + CO₂"
      },
      {
        "prompt": "BaCO₃ + HCl",
        "correct": "BaCl₂ + H₂O + CO₂"
      },
      {
        "prompt": "Heat MCO₃",
        "correct": "MO + CO₂"
      },
      {
        "prompt": "Heat MgCO₃",
        "correct": "MgO + CO₂"
      },
      {
        "prompt": "Heat CaCO₃",
        "correct": "CaO + CO₂"
      },
      {
        "prompt": "Heat SrCO₃",
        "correct": "SrO + CO₂"
      },
      {
        "prompt": "Heat BaCO₃",
        "correct": "BaO + CO₂"
      },
      {
        "prompt": "Heat M(NO₃)₂",
        "correct": "MO + NO₂ + O₂"
      },
      {
        "prompt": "Heat Mg(NO₃)₂",
        "correct": "MgO + NO₂ + O₂"
      },
      {
        "prompt": "Heat Ca(NO₃)₂",
        "correct": "CaO + NO₂ + O₂"
      },
      {
        "prompt": "Heat Sr(NO₃)₂",
        "correct": "SrO + NO₂ + O₂"
      },
      {
        "prompt": "Heat Ba(NO₃)₂",
        "correct": "BaO + NO₂ + O₂"
      }
    ],
    "Group 17 · Group 7": [
      {
        "prompt": "Cl₂ + Br⁻",
        "correct": "Br₂ + Cl⁻"
      },
      {
        "prompt": "Br₂ + I⁻ (net ionic)",
        "correct": "I₂ + Br⁻"
      },
      {
        "prompt": "AgNO₃ + NaCl (aqueous)",
        "correct": "AgCl + NaNO₃"
      },
      {
        "prompt": "AgNO₃ + NaBr (aqueous)",
        "correct": "AgBr + NaNO₃"
      },
      {
        "prompt": "AgNO₃ + NaI (aqueous)",
        "correct": "AgI + NaNO₃"
      },
      {
        "prompt": "What happens when dilute ammonia is added to an AgCl precipitate?",
        "correct": "The precipitate dissolves",
        "choices": ["The precipitate dissolves", "The precipitate stays white", "The precipitate turns yellow"]
      },
      {
        "prompt": "What happens when concentrated ammonia is added to an AgBr precipitate?",
        "correct": "The precipitate dissolves",
        "choices": ["The precipitate dissolves", "The precipitate stays cream", "The precipitate turns white"]
      },
      {
        "prompt": "AgBr + dilute NH₃",
        "correct": "No visible change",
        "acceptsText": ["insoluble", "insoluble in dilute ammonia", "does not dissolve", "precipitate remains"]
      },
      {
        "prompt": "AgI + concentrated NH₃",
        "correct": "No visible change",
        "acceptsText": ["insoluble", "insoluble in concentrated ammonia", "does not dissolve", "precipitate remains"]
      },
      {
        "prompt": "Cl₂ + H₂O",
        "correct": "HCl + HOCl",
        "accepts": ["HCl + HClO"]
      },
      {
        "prompt": "Cl₂ + NaOH (cold, dilute)",
        "correct": "NaCl + NaClO + H₂O"
      },
      {
        "prompt": "Cl₂ + NaOH (hot, concentrated)",
        "correct": "NaCl + NaClO₃ + H₂O"
      },
      {
        "prompt": "F₂ + H₂ (under suitable conditions)",
        "correct": "HF"
      },
      {
        "prompt": "Cl₂ + H₂ (under suitable conditions)",
        "correct": "HCl"
      },
      {
        "prompt": "Br₂ + H₂ (under suitable conditions)",
        "correct": "HBr"
      },
      {
        "prompt": "I₂ + H₂ (under suitable conditions)",
        "correct": "HI"
      },
      {
        "prompt": "Solid KCl + concentrated H₂SO₄ (initial acid–base step)",
        "correct": "KHSO₄ + HCl"
      },
      {
        "prompt": "Solid KBr + concentrated H₂SO₄ (initial acid–base step)",
        "correct": "KHSO₄ + HBr"
      },
      {
        "prompt": "Solid KI + concentrated H₂SO₄ (initial acid–base step)",
        "correct": "KHSO₄ + HI"
      },
      {
        "prompt": "HBr + concentrated H₂SO₄ (redox step)",
        "correct": "Br₂ + SO₂ + H₂O"
      },
      {
        "prompt": "HI + concentrated H₂SO₄ (sulfur ends at oxidation state +4)",
        "correct": "I₂ + SO₂ + H₂O"
      },
      {
        "prompt": "HI + concentrated H₂SO₄ (sulfur ends at oxidation state 0)",
        "correct": "I₂ + S + H₂O"
      },
      {
        "prompt": "HI + concentrated H₂SO₄ (sulfur ends at oxidation state −2)",
        "correct": "I₂ + H₂S + H₂O"
      }
    ],
    "Nitrogen & Sulfur": [
      {
        "prompt": "NH₃ + H⁺",
        "correct": "NH₄⁺"
      },
      {
        "prompt": "NH₄⁺ + OH⁻ (warm)",
        "correct": "NH₃ + H₂O"
      },
      {
        "prompt": "N₂ + O₂ (hot engine, initial product)",
        "correct": "NO"
      },
      {
        "prompt": "NO + O₂ (further oxidation)",
        "correct": "NO₂"
      },
      {
        "prompt": "NO₂ + O₂ + H₂O",
        "correct": "HNO₃"
      },
      {
        "prompt": "S + O₂ (combustion)",
        "correct": "SO₂"
      },
      {
        "prompt": "SO₂ + O₂ (V₂O₅ catalyst)",
        "correct": "SO₃"
      },
      {
        "prompt": "SO₃ + H₂O (atmospheric reaction)",
        "correct": "H₂SO₄"
      },
      {
        "prompt": "SO₂ + NO₂ (first step)",
        "correct": "SO₃ + NO"
      },
      {
        "prompt": "NO + O₂ (regeneration step)",
        "correct": "NO₂"
      },
      {
        "prompt": "CO + NO (catalytic converter)",
        "correct": "CO₂ + N₂"
      },
      {
        "prompt": "CO + O₂ (complete oxidation)",
        "correct": "CO₂"
      },
      {
        "prompt": "C₈H₁₈ + O₂ (complete combustion)",
        "correct": "CO₂ + H₂O"
      },
      {
        "prompt": "NO₂ (sunlight)",
        "correct": "NO + O"
      },
      {
        "prompt": "O + O₂",
        "correct": "O₃"
      },
      {
        "prompt": "CH₃CHO + OH• + O₂ + NO₂ (form the secondary pollutant PAN)",
        "correct": "CH₃C(O)OONO₂ + H₂O",
        "bank": true
      }
    ]
  },
  "mixed": [
    {"prompt":"Sodium fizzes in cold water. Name the gas.","correct":"Hydrogen","spelling":true},
    {"prompt":"Sodium reacts with cold water. Name the dissolved alkali.","correct":"Sodium hydroxide","spelling":true},
    {"prompt":"SiCl₄ meets moist air. Which acid causes the white fumes?","correct":"HCl","choices":["HCl","HNO₃","H₂SO₄"]},
    {"prompt":"SiCl₄ reacts with water. Which white solid forms?","correct":"SiO₂","choices":["SiO₂","SiCl₄","NaCl"]},
    {"prompt":"Al₂O₃ reacts with hydrochloric acid. Which aluminium compound forms?","correct":"AlCl₃","choices":["AlCl₃","NaAl(OH)₄","Al(OH)₃"]},
    {"prompt":"Al₂O₃ reacts with aqueous sodium hydroxide. Which aluminium compound forms?","correct":"NaAl(OH)₄","choices":["NaAl(OH)₄","AlCl₃","Na₂AlO₃"]},
    {"prompt":"Al₂O₃ reacts with both acids and alkalis. What property does this show?","correct":"Amphoteric","choices":["Amphoteric","Acidic only","Basic only"]},
    {"prompt":"Mg(OH)₂ in an antacid reacts with stomach acid (HCl). Which salt forms?","correct":"MgCl₂","choices":["MgCl₂","MgSO₄","MgCO₃"]},
    {"prompt":"Which liquid forms when an antacid neutralises stomach acid?","correct":"Water","choices":["Water","Ethanol","Hydrochloric acid"]},
    {"prompt":"A farmer adds CaCO₃ to acidic soil. Which gas forms?","correct":"CO₂","choices":["CO₂","O₂","H₂"]},
    {"prompt":"Why does CaCO₃ wash out of soil less readily than Ca(OH)₂?","correct":"CaCO₃ is less soluble","choices":["CaCO₃ is less soluble","CaCO₃ is more soluble","CaCO₃ is more reactive"]},
    {"prompt":"Barium reacts with dilute H₂SO₄. Which gas forms?","correct":"H₂","choices":["H₂","O₂","CO₂"]},
    {"prompt":"Which solid layer slows the reaction of barium with dilute H₂SO₄?","correct":"BaSO₄","choices":["BaSO₄","BaCl₂","BaO"]},
    {"prompt":"A heated Group 2 carbonate gives a gas that turns limewater milky. Which gas is it?","correct":"CO₂","choices":["CO₂","O₂","H₂"]},
    {"prompt":"Limewater turns milky when CO₂ is bubbled through it. Which precipitate forms?","correct":"CaCO₃","choices":["CaCO₃","CaO","CaCl₂"]},
    {"prompt":"A Group 2 nitrate is heated. Which gas gives the brown fumes?","correct":"NO₂","choices":["NO₂","NO","CO₂"]},
    {"prompt":"A Group 2 nitrate is heated. Which gas relights a glowing splint?","correct":"O₂","choices":["O₂","H₂","N₂"]},
    {"prompt":"Compare MgSO₄ and BaSO₄. What happens to sulfate solubility down Group 2?","correct":"It decreases","choices":["It decreases","It increases","It stays the same"],"explanation":"MgSO₄ dissolves in water. BaSO₄ is very sparingly soluble."},
    {"prompt":"Compare Mg(OH)₂ and Ba(OH)₂. What happens to hydroxide solubility down Group 2?","correct":"It increases","choices":["It increases","It decreases","It stays the same"],"explanation":"Ba(OH)₂ is more soluble in water than Mg(OH)₂."},
    {"prompt":"Compare MgCO₃ and CaCO₃. What happens to carbonate thermal stability down Group 2?","correct":"It increases","choices":["It increases","It decreases","It stays the same"],"explanation":"CaCO₃ resists thermal decomposition more than MgCO₃."},
    {"prompt":"Compare Mg(NO₃)₂ and Ca(NO₃)₂. What happens to nitrate thermal stability down Group 2?","correct":"It increases","choices":["It increases","It decreases","It stays the same"],"explanation":"Ca(NO₃)₂ resists thermal decomposition more than Mg(NO₃)₂."},
    {"prompt":"Which Group 2 metal burns with a bright white flame?","correct":"Magnesium","choices":["Magnesium","Barium","Strontium"]},
    {"prompt":"Which Group 2 metal gives a green flame?","correct":"Barium","choices":["Barium","Magnesium","Strontium"]},
    {"prompt":"What colour is an AgCl precipitate?","correct":"White","choices":["White","Cream","Yellow"]},
    {"prompt":"What colour is an AgBr precipitate?","correct":"Cream","choices":["Cream","White","Yellow"]},
    {"prompt":"What colour is an AgI precipitate?","correct":"Yellow","choices":["Yellow","White","Cream"]},
    {"prompt":"Which silver halide dissolves in dilute ammonia?","correct":"AgCl","choices":["AgCl","AgBr","AgI"]},
    {"prompt":"Which silver halide dissolves only when concentrated ammonia is used?","correct":"AgBr","choices":["AgBr","AgCl","AgI"]},
    {"prompt":"Which silver halide stays insoluble even in concentrated ammonia?","correct":"AgI","choices":["AgI","AgCl","AgBr"]},
    {"prompt":"Which compound is the active ingredient in household chlorine bleach?","correct":"NaClO","choices":["NaClO","NaClO₃","NaCl"]},
    {"prompt":"Which chlorine-containing acid acts as a bactericide in chlorinated drinking water?","correct":"HClO","choices":["HClO","HCl","HClO₃"],"explanation":"HClO (hypochlorous acid) helps kill bacteria in treated water."},
    {"prompt":"Chlorine reacts with hot concentrated NaOH. Which oxygen-containing salt forms?","correct":"NaClO₃","choices":["NaClO₃","NaClO","NaCl"]},
    {"prompt":"A solid potassium halide reacts with concentrated H₂SO₄, producing brown bromine vapour. Which salt was used?","correct":"KBr","choices":["KBr","KCl","KI"]},
    {"prompt":"HBr reacts with concentrated H₂SO₄. Name the brown product.","correct":"Bromine","spelling":true},
    {"prompt":"A sample is warmed with aqueous hydroxide and the gas turns damp red litmus blue. Name the gas.","correct":"Ammonia","spelling":true},
    {"prompt":"A sample releases ammonia when warmed with aqueous hydroxide. Name the ion in the sample.","correct":"Ammonium ion","spelling":true},
    {"prompt":"SO₂ reacts with NO₂, forming NO. Name the compound that reforms when NO reacts with O₂.","correct":"Nitrogen dioxide","spelling":true},
    {"prompt":"Which environmental effect is linked to atmospheric HNO₃ and H₂SO₄?","correct":"Acid rain","choices":["Acid rain","Photochemical smog","Ozone depletion"]},
    {"prompt":"Which environmental effect is linked to ground-level O₃ and PAN?","correct":"Photochemical smog","choices":["Photochemical smog","Acid rain","Eutrophication"]}
  ]
};

(() => {
const data = globalThis.ChemingoProducts;
const periodThree = data.formula['Period 3'];
const groupTwo = data.formula['Group 2'];
const halogenApplications = data.mixed.slice(29, 32);
const nitrateApplications = data.mixed.filter((question, index) => [15, 16, 20].includes(index));
const solubilityRules = [
  "Salts containing Na⁺, K⁺ or NH₄⁺ are soluble. Check this rule first.",
  "All nitrates are soluble.",
  "Most are insoluble. Na₂CO₃, K₂CO₃ and (NH₄)₂CO₃ are soluble.",
  "Most are insoluble. NaOH, KOH and Ba(OH)₂ are soluble for this exercise. Ca(OH)₂ is slightly soluble. Aqueous ammonia, NH₃(aq), is sometimes labelled NH₄OH.",
  "Most are soluble. BaSO₄ and PbSO₄ are insoluble. CaSO₄ and Ag₂SO₄ are sparingly soluble and are exceptions to the usual rule.",
  "Most are soluble. AgCl is insoluble and PbCl₂ is sparingly soluble in cold water.",
];
const solubilityQuestions = [
  ["Which group of ions forms salts that are all soluble under these rules?", ["Na⁺, K⁺ and NH₄⁺", "Mg²⁺, Ca²⁺ and Ba²⁺", "Ag⁺, Pb²⁺ and Cu²⁺"], "Na⁺, K⁺ and NH₄⁺", "Their salts are soluble even when the anion is carbonate."],
  ["Which family of salts is always soluble in these rules?", ["Nitrates", "Carbonates", "Chlorides"], "Nitrates", "The nitrate rule still applies to ions such as Pb²⁺."],
  ["Most carbonates are insoluble. Which is an exception?", ["CaCO₃", "MgCO₃", "K₂CO₃"], "K₂CO₃", "Its potassium ions make it an exception."],
  ["Most metal hydroxides are insoluble. Which is soluble?", ["NaOH", "Fe(OH)₃", "Cu(OH)₂"], "NaOH", "Sodium hydroxide dissolves to form an alkali."],
  ["How soluble is Ca(OH)₂ at room temperature?", ["Soluble", "Slightly soluble", "Insoluble"], "Slightly soluble", "The portion that dissolves forms limewater."],
  ["Most sulfates are soluble. Which sulfate is insoluble?", ["Na₂SO₄", "MgSO₄", "BaSO₄"], "BaSO₄", "Barium sulfate is an exception."],
  ["Which pair should be flagged as sparingly soluble sulfate exceptions?", ["CaSO₄ and Ag₂SO₄", "Na₂SO₄ and K₂SO₄", "MgSO₄ and CuSO₄"], "CaSO₄ and Ag₂SO₄", "Only limited amounts dissolve."],
  ["Which chloride is insoluble in water?", ["AgCl", "NaCl", "KCl"], "AgCl", "Silver chloride is an exception to the chloride rule."],
].map(([prompt, choices, correct, explanation]) => ({
  prompt, choices, correct, explanation, part: 'Learn the rules'
}));
const solubilityChoices = ['Soluble', 'Insoluble or sparingly soluble'];
const solubilityPractice = [
  ["Na₂CO₃", "Soluble", "Sodium salts are soluble."],
  ["AgCl", "Insoluble", "Silver chloride is a chloride exception."],
  ["Ba(NO₃)₂", "Soluble", "All nitrates are soluble."],
  ["CaCO₃", "Insoluble", "Most carbonates are insoluble."],
  ["KOH", "Soluble", "Potassium hydroxide is a soluble hydroxide."],
  ["PbSO₄", "Insoluble", "Lead(II) sulfate is a sulfate exception."],
  ["(NH₄)₂CO₃", "Soluble", "Ammonium salts are soluble."],
  ["Ca(OH)₂", "Slightly soluble", "A small amount dissolves to form limewater."],
  ["CuSO₄", "Soluble", "Copper(II) sulfate follows the usual sulfate rule."],
  ["PbCl₂", "Sparingly soluble", "Lead(II) chloride is a cold-water exception."],
  ["AgNO₃", "Soluble", "The nitrate rule applies to silver nitrate as well."],
  ["CaSO₄", "Sparingly soluble", "Calcium sulfate is a sulfate exception."],
  ["Ba(OH)₂", "Soluble", "Barium hydroxide is a soluble hydroxide in this set of rules."],
  ["Cu(OH)₂", "Insoluble", "Most metal hydroxides are insoluble."],
  ["BaSO₄", "Insoluble", "Barium sulfate is a sulfate exception."],
  ["Ag₂SO₄", "Sparingly soluble", "Silver sulfate is a sparingly soluble sulfate exception."],
].map(([compound, classification, feedback]) => ({
  prompt: compound + ' — How would you classify this compound in water at room temperature?',
  choices: solubilityChoices,
  correct: classification === 'Soluble' ? solubilityChoices[0] : solubilityChoices[1],
  explanation: classification + '. ' + feedback,
  part: 'Classify compounds'
}));
const halogenColourQuestions = [
  ['pure fluorine gas, F₂', 'Pale yellow', 'Reddish-brown', 'Grey-black'],
  ['pure chlorine gas, Cl₂', 'Yellow-green', 'Orange', 'Violet'],
  ['pure liquid bromine, Br₂', 'Reddish-brown', 'Pale yellow', 'Violet'],
  ['solid iodine, I₂', 'Grey-black', 'Orange', 'Yellow-green'],
  ['chlorine water when its colour is visible', 'Pale yellow-green', 'Brown', 'Violet'],
  ['bromine water at typical classroom concentration', 'Orange', 'Pale green', 'Violet'],
  ['aqueous iodine in potassium iodide solution', 'Brown', 'Pale green', 'Violet'],
  ['chlorine dissolved in cyclohexane when its colour is visible', 'Pale yellow-green', 'Dark orange', 'Violet'],
  ['bromine dissolved in cyclohexane', 'Orange to dark orange', 'Pale yellow-green', 'Violet'],
  ['iodine dissolved in cyclohexane', 'Purple or violet', 'Brown', 'Pale yellow-green']
].map(([sample, correct, ...distractors]) => ({
  prompt: 'What colour is ' + sample + '?',
  choices: [correct, ...distractors],
  correct,
  part: 'Halogen colours'
}));
const previousHalogenTotal = 26;
const levels = [
  {
    title: 'Recognise & Spell the Products',
    questions: [...data.words, ...data.words.map(({prompt, correct}) => ({prompt, correct, spelling: true}))]
  },
  { title: 'Period 3', questions: [...periodThree, ...groupTwo.slice(0, 8)] },
  { title: 'Solubility', studyNotes: solubilityRules, questions: [...solubilityQuestions, ...solubilityPractice] },
  { title: 'Group 2', questions: groupTwo.slice(8), resumeWithoutPrerequisite: true },
  {
    title: 'Group 17',
    previousTotal: previousHalogenTotal,
    questions: [...data.formula['Group 17 · Group 7'], ...halogenApplications, ...halogenColourQuestions]
  },
  {
    title: 'Nitrogen & Sulfur',
    questions: [...data.formula['Nitrogen & Sulfur'], ...nitrateApplications, ...data.mixed.slice(34)]
  },
  {
    title: 'Mixed Applications',
    questions: data.mixed.slice(0, 34).filter(question =>
      !halogenApplications.includes(question) && !nitrateApplications.includes(question))
  }
];
const levelIds = ['recognise-spell', 'period-three-elements', 'solubility', 'group-two-metals', 'group-seventeen', 'nitrogen-sulfur', 'mixed-applications'];
const descriptions = [
  'Choose product names and then spell them.',
  'Predict Period 3 reactions, practise hydrolysis and oxides, then apply the patterns to metals and acids.',
  'Learn six solubility rules, then classify compounds in room-temperature water.',
  'Practise Group 2 metals, oxides, salts and thermal decomposition.',
  'Practise halogen reactions, halide tests, chlorine applications and halogen colours.',
  'Predict products in nitrogen and sulfur reactions.',
  'Apply the reaction patterns to short scenarios.'
];
levels.forEach((entry, position) => Object.assign(entry, {id: levelIds[position], description: descriptions[position]}));
// Product answers are compared as sorted lists: order is irrelevant, but missing,
// additional or repeated products are still different answers.
function normalise(value) {
  if (/^(?:none|no reaction|no visible change)$/i.test(value.trim())) return 'none';
  return value.trim()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]/g, charge =>
      '^' + [...charge].map(symbol => '0123456789+-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'.indexOf(symbol)]).join(''))
    .replace(/[−－]/g, '-').replace(/＋/g, '+')
    .replace(/[，；]/g, ',')
    .split(/[,;]|\b[aA][nN][dD]\b|(?<!\^)\+(?=\s*\d*\s*[A-Z[(])/)
    .map(product => product.replace(/\s/g, '').replace(/\((?:aq|s|l|g)\)$/i, '')
      .replace(/^((?:\d*[A-Z][a-z]?)|.*\])(\d+)\^?([+-])$/, '$1^$2$3')
      .replace(/\^?([+-])(\d+)$/, '^$2$1')
      .replace(/\^1?([+-])$/, '$1')
      .replace(/[₀-₉]/g, digit => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(digit))))
    .sort().join(' + ');
}
const gasNames = new Set([
  'hydrogen', 'oxygen', 'chlorine', 'ammonia', 'hydrogen chloride',
  'carbon dioxide', 'nitrogen monoxide', 'nitrogen dioxide',
  'sulfur dioxide', 'sulfur trioxide'
]);
const nameAliases = new Map([
  ['ammonium', 'ammonium ion'],
  ['nitric oxide', 'nitrogen monoxide'],
  ['nitrogen(ii) oxide', 'nitrogen monoxide'],
  ['nitrogen(iv) oxide', 'nitrogen dioxide'],
  ['sulfur(iv) oxide', 'sulfur dioxide'],
  ['sulfur(vi) oxide', 'sulfur trioxide'],
  ['liquid water', 'water'],
  ['water(l)', 'water'],
  ['aqueous calcium hydroxide', 'calcium hydroxide'],
  ['calcium hydroxide solution', 'calcium hydroxide'],
  ['aqueous sodium hydroxide', 'sodium hydroxide'],
  ['sodium hydroxide solution', 'sodium hydroxide']
]);
function normaliseNames(value) {
  return value.trim().toLowerCase().replace(/[.!?]+$/g, '').split(/\s*(?:,|\+|\band\b)\s*/)
    .map(part => {
      const name = part.trim().replace(/^(?:an?|the)\s+/, '').replace(/\s+/g, ' ')
        .replace(/\bsulphur/g, 'sulfur').replace(/\baluminum\b/g, 'aluminium')
        .replace(/\s*\(\s*(g|l|ii|iv|vi)\s*\)/g, '($1)');
      const withoutGasLabel = name.replace(/(?: gas|\(g\))$/, '');
      const standard = nameAliases.get(withoutGasLabel) ?? withoutGasLabel;
      return gasNames.has(standard) ? standard : nameAliases.get(name) ?? name;
    })
    .filter(Boolean).sort().join(' | ');
}
function grade(question, input) {
  if (question.choices || question.bank) return input === question.correct;
  if (question.spelling) return normaliseNames(input) === normaliseNames(question.correct);
  const explanation = input.trim().toLowerCase().replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
  if (question.acceptsText?.includes(explanation)) return true;
  const variants = question.correct.replace(/ \(also accept (.+)\)$/, ' / $1').split(' / ')
    .concat(question.accepts ?? []);
  return variants.some(value => normalise(input) === normalise(value));
}
function restoreProgress(profile) {
  if (profile.levelVersion === 3) return profile;
  const priorHalogenRun = profile.runs?.['group-seventeen'];
  const restored = {...profile, levelVersion: 3, records: {...profile.records}, runs: {...profile.runs}};
  const halves = [
    ['period-three-elements', 'period-three-hydrolysis'],
    ['group-two-metals', 'group-two-salts']
  ];
  const halogenResult = restored.records['group-seventeen'];
  if (halogenResult && halogenResult.total == null) {
    restored.records['group-seventeen'] = {...halogenResult, total: previousHalogenTotal};
  }
  if (priorHalogenRun?.index > previousHalogenTotal) {
    restored.runs['group-seventeen'] = {...priorHalogenRun, index: previousHalogenTotal};
    if (restored.last?.levelId === 'group-seventeen') delete restored.last;
  }
  if (profile.levelVersion === 2) return restored;
  for (const [first, second] of halves) {
    const firstResult = restored.records[first];
    const secondResult = restored.records[second];
    const secondRun = restored.runs[second];
    delete restored.records[second];
    delete restored.runs[second];
    if (!firstResult) continue;
    const firstMs = firstResult.elapsedMs ?? (firstResult.seconds ?? 0) * 1000;
    if (secondResult) {
      const elapsedMs = firstMs + (secondResult.elapsedMs ?? (secondResult.seconds ?? 0) * 1000);
      restored.records[first] = {
        total: 48, score: firstResult.score + secondResult.score,
        seconds: Math.floor(elapsedMs / 1000), elapsedMs,
        achievedAt: Math.max(firstResult.achievedAt ?? 0, secondResult.achievedAt ?? 0)
      };
      delete restored.runs[first];
      continue;
    }
    delete restored.records[first];
    const elapsed = firstMs + (secondRun?.elapsed ?? (secondRun?.seconds ?? 0) * 1000);
    restored.runs[first] = {
      ...secondRun, id: secondRun?.id ?? 'merged-' + first,
      index: 24 + (secondRun?.index ?? 0),
      score: firstResult.score + (secondRun?.score ?? 0), elapsed,
      seconds: Math.floor(elapsed / 1000),
      missed: (secondRun?.missed ?? []).map(position => position + 24)
    };
  }
  delete restored.last;
  return restored;
}
globalThis.ChemingoPeriodicity = { levels, grade, restoreProgress };
})();
