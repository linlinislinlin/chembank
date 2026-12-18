// AS 9701 · Chemingo Question Bank 2 · 4 missions × 15 questions
const BOND = { ionic: "Ionic bonding", covalent: "Covalent bonding", metallic: "Metallic bonding" };
const STRUCTURE = { "giant-ionic": "Giant ionic lattice", "simple-molecular": "Simple molecular", "giant-covalent": "Giant covalent network", "giant-metallic": "Giant metallic lattice" };

function classify(id, substance, name, state, bond, structure, note) {
  return { id, type: "classify", substance, name, state, answers: [`${bond}|${structure}`], display: `${BOND[bond]} · ${STRUCTURE[structure]}`, note };
}

function mcq(id, prompt, correct, options, note) {
  const choices = options.map(([value, text]) => ({ value, text }));
  return { id, type: "mcq", prompt, options: choices, answers: [correct], display: choices.find(choice => choice.value === correct).text, note };
}

export const levels = [
  {
    id: "bonding-ionic",
    title: "Ionic Giants",
    description: "Binary salts: find the ions, then see the giant lattice.",
    questions: [
      classify("nacl-s", "NaCl", "sodium chloride", "s", "ionic", "giant-ionic", "Na⁺ and Cl⁻ alternate in a giant ionic lattice. The crystal is held together by electrostatic attraction between opposite charges."),
      classify("kcl-s", "KCl", "potassium chloride", "s", "ionic", "giant-ionic", "K⁺ and Cl⁻ form a giant ionic lattice. K⁺ is larger than Na⁺, so its melting point is lower than NaCl, but the bonding pattern is the same."),
      classify("naf-s", "NaF", "sodium fluoride", "s", "ionic", "giant-ionic", "Na⁺ and the small F⁻ ion form a giant ionic lattice. The short F⁻ distance gives very strong electrostatic attraction."),
      classify("kbr-s", "KBr", "potassium bromide", "s", "ionic", "giant-ionic", "K⁺ and Br⁻ alternate throughout a giant ionic lattice held by electrostatic attractions."),
      classify("mgo-s", "MgO", "magnesium oxide", "s", "ionic", "giant-ionic", "Mg²⁺ and O²⁻ form a giant ionic lattice. The 2+ and 2− charges give much stronger electrostatic attractions than in NaCl."),
      classify("cao-s", "CaO", "calcium oxide", "s", "ionic", "giant-ionic", "Ca²⁺ and O²⁻ form a giant ionic lattice. It is an ionic oxide with a very high melting point."),
      classify("mgs-s", "MgS", "magnesium sulfide", "s", "ionic", "giant-ionic", "Mg²⁺ and S²⁻ form a giant ionic lattice. The 2+ and 2− charges produce strong ionic attractions."),
      classify("p3-na2o", "Na₂O", "sodium oxide", "s", "ionic", "giant-ionic", "Na⁺ and O²⁻ form a giant ionic lattice. It is a basic ionic oxide."),
      classify("k2o-s", "K₂O", "potassium oxide", "s", "ionic", "giant-ionic", "K⁺ and O²⁻ form a giant ionic lattice. The oxide ion is the anion; the oxide is not a covalent O₂ molecule."),
      classify("p3-mgcl2", "MgCl₂", "magnesium chloride", "s", "ionic", "giant-ionic", "MgCl₂ is giant ionic under AS classification, with Mg²⁺ and Cl⁻ ions. Its highly charged Mg²⁺ polarises chloride ions somewhat, but it is not a simple molecular liquid."),
      classify("cacl2-s", "CaCl₂", "calcium chloride", "s", "ionic", "giant-ionic", "Ca²⁺ ions and two Cl⁻ ions form a giant ionic lattice. It conducts when molten or dissolved because the ions become mobile."),
      classify("bacl2-s", "BaCl₂", "barium chloride", "s", "ionic", "giant-ionic", "Ba²⁺ and Cl⁻ form a giant ionic lattice. Large Ba²⁺ lowers the lattice attraction compared with Mg²⁺ or Ca²⁺ compounds."),
      classify("caf2-s", "CaF₂", "calcium fluoride", "s", "ionic", "giant-ionic", "Ca²⁺ is balanced by two F⁻ ions. The ions are held in a giant ionic lattice; calcium fluoride is one of the syllabus examples."),
      classify("mgf2-s", "MgF₂", "magnesium fluoride", "s", "ionic", "giant-ionic", "Mg²⁺ and two F⁻ ions form a giant ionic lattice. Strong attraction between the small, doubly charged ions gives a high melting point."),
      classify("al2o3-s", "Al₂O₃", "aluminium oxide", "s", "ionic", "giant-ionic", "For AS 9701, Al₂O₃ is modelled as ionic: Al³⁺ and O²⁻ in a giant ionic lattice. Its high charges also polarise the oxide ions, so the real bonding has appreciable covalent character."),
    ],
  },
  {
    id: "bonding-molecular",
    title: "Molecules on the Move",
    description: "Covalent molecules, with weak forces between them.",
    questions: [
      classify("h2-g", "H₂", "hydrogen", "g", "covalent", "simple-molecular", "Each H₂ molecule has one H–H single covalent bond. Separate molecules are attracted only by weak London dispersion forces."),
      classify("n2-g", "N₂", "nitrogen", "g", "covalent", "simple-molecular", "Each N₂ molecule contains a covalent triple bond: one σ bond and two π bonds. London dispersion forces act between molecules."),
      classify("cl2-g", "Cl₂", "chlorine", "g", "covalent", "simple-molecular", "Each Cl₂ molecule has a single covalent bond. Chlorine gas is simple molecular; no ionic lattice is present."),
      classify("i2-s", "I₂", "iodine", "s", "covalent", "simple-molecular", "Solid iodine is a molecular lattice of I₂ molecules. I–I bonds inside the molecules are covalent; London dispersion forces between molecules hold the solid together."),
      classify("h2o-l", "H₂O", "water", "l", "covalent", "simple-molecular", "Each water molecule has two polar O–H covalent bonds. Hydrogen bonds are strong intermolecular attractions between molecules; they are not ionic or metallic bonds."),
      classify("nh3-g", "NH₃", "ammonia", "g", "covalent", "simple-molecular", "Ammonia has three polar N–H covalent bonds in each molecule. Hydrogen bonding occurs between NH₃ molecules."),
      classify("co2-g", "CO₂", "carbon dioxide", "g", "covalent", "simple-molecular", "Each CO₂ molecule has two covalent C=O double bonds. No ionic bonds are present in dry ice or CO₂ gas."),
      classify("ch4-g", "CH₄", "methane", "g", "covalent", "simple-molecular", "Methane has four polar C–H covalent bonds arranged tetrahedrally. Weak London dispersion forces attract one CH₄ molecule to another."),
      classify("hcl-g", "HCl", "hydrogen chloride", "g", "covalent", "simple-molecular", "Pure HCl gas consists of polar covalent molecules. It has no ionic lattice; ions appear only when it ionises in a suitable solvent such as water."),
      classify("p3-so2", "SO₂", "sulfur dioxide", "g", "covalent", "simple-molecular", "SO₂ is a bent simple covalent molecule. Its polar S–O bonds and bent shape give a permanent dipole, so dipole–dipole attractions act between molecules."),
      classify("sf6-g", "SF₆", "sulfur hexafluoride", "g", "covalent", "simple-molecular", "SF₆ is an octahedral molecule with six covalent S–F bonds. Sulfur expands its octet and is surrounded by 12 electrons."),
      classify("c60-s", "C₆₀", "buckminsterfullerene", "s", "covalent", "simple-molecular", "C₆₀ is a discrete spherical molecule. Covalent bonds join the carbon atoms within each cage, while London dispersion forces hold the molecular solid together."),
      classify("p3-alcl3", "AlCl₃", "aluminium chloride", "", "covalent", "simple-molecular", "Anhydrous aluminium chloride is treated as covalent and simple molecular. It is commonly dimerised to Al₂Cl₆: two AlCl₃ units join through dative bonds from bridging chlorine lone pairs to electron-deficient aluminium."),
      classify("p3-sicl4", "SiCl₄", "silicon tetrachloride", "l", "covalent", "simple-molecular", "SiCl₄ is a tetrahedral covalent molecule. It is a liquid at room temperature because only weak intermolecular forces separate the molecules, unlike the covalent network in SiO₂."),
      classify("p3-scl2", "SCl₂", "sulfur dichloride", "l", "covalent", "simple-molecular", "SCl₂ is a bent covalent molecule and a liquid with a low boiling point. Its polar S–Cl bonds give permanent dipole–dipole attractions between molecules."),
    ],
  },
  {
    id: "bonding-giant",
    title: "Giant Networks & Metals",
    description: "Covalent networks and metallic lattices.",
    questions: [
      classify("diamond-s", "C (diamond)", "diamond", "s", "covalent", "giant-covalent", "Every carbon is covalently bonded to four neighbours in a three-dimensional tetrahedral network. There are no separate C molecules."),
      classify("graphite-s", "C (graphite)", "graphite", "s", "covalent", "giant-covalent", "Each carbon is covalently bonded to three neighbours in hexagonal layers. The layers are giant covalent networks held near each other by weak London dispersion forces."),
      classify("sio2-s", "SiO₂", "silicon dioxide", "s", "covalent", "giant-covalent", "SiO₂ is a giant covalent network. Each Si is bonded to four O atoms and each O bridges two Si atoms; the formula gives the ratio, not a discrete molecule."),
      classify("si-s", "Si", "silicon", "s", "covalent", "giant-covalent", "Silicon has a diamond-type giant covalent network. Each Si atom is covalently bonded to four others."),
      classify("na-s", "Na", "sodium", "s", "metallic", "giant-metallic", "Sodium is a soft metal because its large Na⁺ ions and single delocalised electron per atom give weaker metallic attraction than in many other metals. Its structure is giant metallic."),
      classify("mg-s", "Mg", "magnesium", "s", "metallic", "giant-metallic", "Each Mg atom contributes two delocalised electrons. Mg²⁺ ions and the electron sea form a giant metallic lattice."),
      classify("al-s", "Al", "aluminium", "s", "metallic", "giant-metallic", "Aluminium atoms contribute outer electrons to the metallic sea. Al³⁺ ions form a giant metallic lattice; the metal does not contain covalent Al₂ molecules."),
      classify("fe-s", "Fe", "iron", "s", "metallic", "giant-metallic", "Iron is a transition metal with positive Fe ions coordinated by mobile delocalised electrons in a giant metallic lattice."),
      classify("cu-s", "Cu", "copper", "s", "metallic", "giant-metallic", "Copper is a giant metallic lattice of positive copper ions surrounded by delocalised valence electrons. The mobile electrons make copper an excellent conductor."),
      classify("zn-s", "Zn", "zinc", "s", "metallic", "giant-metallic", "Zinc is a metal. Positive zinc ions are held by electrostatic attraction to delocalised valence electrons."),
      classify("ag-s", "Ag", "silver", "s", "metallic", "giant-metallic", "Silver atoms form a giant metallic lattice with delocalised electrons. Those mobile electrons also make silver an excellent electrical conductor."),
      mcq("graphite-conduct", "Why does graphite conduct electricity along its layers?", "b", [
        ["a", "Its ions are free to move between the layers"],
        ["b", "Each carbon contributes a delocalised electron that can move along the layer"],
        ["c", "Whole layers carry protons along the solid"],
        ["d", "Its covalent bonds break easily to release electrons"],
      ], "Graphite's delocalised electrons are mobile. Diamond has no delocalised electrons; all four valence electrons per carbon are localised in covalent bonds."),
      mcq("network-identify", "A solid is insoluble in water, does not conduct when molten and has a melting point above 1700 °C. Which substance best fits?", "c", [
        ["a", "Iodine, I₂"],
        ["b", "Sodium chloride, NaCl"],
        ["c", "Silicon dioxide, SiO₂"],
        ["d", "Copper, Cu"],
      ], "These are typical signs of a giant covalent solid. NaCl would conduct when molten; copper conducts and is malleable; iodine melts far lower as a simple molecular solid."),
      mcq("metals-malleable", "Why can most metals be hammered into sheets without shattering?", "a", [
        ["a", "Layers of positive ions can slide over each other while remaining surrounded by delocalised electrons"],
        ["b", "Their ionic bonds are strong in every direction like in NaCl"],
        ["c", "They contain separate molecules that can roll over each other"],
        ["d", "They contain weak covalent bonds that break easily"],
      ], "Metallic bonding is non-directional. Sliding a layer does not destroy the attraction to the electron sea, so the metal deforms instead of cleaving like an ionic crystal."),
      mcq("mg-vs-na-mp", "Why does magnesium have a much higher melting point than sodium?", "b", [
        ["a", "Magnesium is simple molecular while sodium is ionic"],
        ["b", "Mg²⁺ has a higher charge and each atom contributes more delocalised electrons, giving stronger metallic attraction"],
        ["c", "Magnesium has weaker metallic bonding because its ions are smaller"],
        ["d", "Sodium has strong covalent bonds between Na atoms"],
      ], "Both are giant metallic, but Mg²⁺ attracts the electron sea more strongly than Na⁺ and there are two delocalised electrons per Mg atom rather than one per Na atom."),
    ],
  },
  {
    id: "bonding-reasoning",
    title: "Bond Traps",
    description: "Polyatomic ions, dative bonds, dipoles and intermolecular forces.",
    questions: [
      mcq("naoh-solid", "Sodium hydroxide, NaOH(s), is a giant ionic solid. Which description of its bonding is best?", "c", [
        ["a", "Only ionic bonds are present"],
        ["b", "Only covalent bonds are present"],
        ["c", "Ionic attraction holds Na⁺ and OH⁻ together; O–H is covalent within hydroxide"],
        ["d", "Metallic bonds hold Na atoms and OH groups together"],
      ], "NaOH is not a binary compound. Its lattice contains polyatomic OH⁻ ions, and the O–H bond inside each ion is covalent."),
      mcq("nh4cl-solid", "Which particles form the ionic lattice of ammonium chloride, NH₄Cl(s)?", "b", [
        ["a", "NH₃ molecules and HCl molecules"],
        ["b", "NH₄⁺ and Cl⁻ ions, with covalent N–H bonds inside NH₄⁺"],
        ["c", "N³⁻ and four H⁺ ions mixed with Cl⁻"],
        ["d", "Neutral NH₄ and Cl atoms held by metallic bonds"],
      ], "NH₄Cl is an ionic salt of NH₄⁺ and Cl⁻. The N–H bonds within the ammonium ion are covalent; one can be viewed as having formed by dative donation from NH₃ to H⁺."),
      mcq("mgno32-solid", "Magnesium nitrate, Mg(NO₃)₂(s), contains which combination?", "d", [
        ["a", "Only ionic bonds"],
        ["b", "Only covalent bonds"],
        ["c", "Mg²⁺ ions and neutral NO₃ molecules held by metallic bonds"],
        ["d", "Ionic bonds between Mg²⁺ and NO₃⁻, plus covalent N–O bonds within each nitrate ion"],
      ], "A polyatomic ion can contain covalent bonds while the compound as a whole is ionic. Mg(NO₃)₂ is a giant ionic solid."),
      mcq("hcl-pure-gas", "Which statement about pure hydrogen chloride gas, HCl(g), is correct?", "a", [
        ["a", "It consists of polar covalent molecules and does not conduct electricity"],
        ["b", "It is a giant ionic lattice of H⁺ and Cl⁻"],
        ["c", "It contains H₂ and Cl₂ molecules"],
        ["d", "It conducts because it contains free electrons"],
      ], "The H–Cl bond is polar, but each molecule is neutral and no free ions are present in the pure gas. It conducts when dissolved in water because ionisation produces mobile ions."),
      mcq("nacl-conduct", "Why does solid NaCl not conduct electricity, but molten NaCl does?", "c", [
        ["a", "Electrons become delocalised when NaCl melts"],
        ["b", "NaCl molecules separate and move in the liquid"],
        ["c", "Ions are fixed in the solid lattice but mobile in the melt"],
        ["d", "Covalent bonds break to produce H⁺ ions"],
      ], "Conduction in molten NaCl is ionic, not electronic. The strong ionic lattice keeps ions in place until it is melted or dissolved."),
      mcq("ice-hbonds", "Which statement about ice is correct?", "b", [
        ["a", "Hydrogen bonds are covalent bonds inside each H₂O molecule"],
        ["b", "O–H bonds are covalent; hydrogen bonds attract separate H₂O molecules"],
        ["c", "Ice is giant covalent with O–H–O covalent links"],
        ["d", "Ice contains ionic bonds between H⁺ and OH⁻"],
      ], "Hydrogen bonding is an intermolecular force in ice. Each oxygen's lone pairs attract hydrogen atoms on neighbouring molecules; the intramolecular O–H bonds remain covalent."),
      mcq("dryice-forces", "Solid carbon dioxide, CO₂(s), is held together mainly by:", "d", [
        ["a", "Ionic bonds between C⁴⁺ and O²⁻"],
        ["b", "Hydrogen bonds between CO₂ molecules"],
        ["c", "Metallic bonds between carbon atoms"],
        ["d", "Instantaneous dipole–induced dipole (London dispersion) forces between CO₂ molecules"],
      ], "CO₂ molecules are linear and non-polar overall, so their main intermolecular attraction is London dispersion. The C=O bonds within each molecule are covalent."),
      mcq("n2-bonds", "How many σ and π bonds are in one N₂ molecule?", "b", [
        ["a", "Three σ bonds and no π bonds"],
        ["b", "One σ bond and two π bonds"],
        ["c", "Two σ bonds and one π bond"],
        ["d", "No σ bonds and three π bonds"],
      ], "A triple bond always contains one σ bond. The other two shared pairs are π bonds formed by sideways p-orbital overlap."),
      mcq("ethene-bonds", "In ethene, C₂H₄, the C=C double bond consists of:", "c", [
        ["a", "Two σ bonds"],
        ["b", "Two π bonds"],
        ["c", "One σ bond and one π bond"],
        ["d", "One ionic and one covalent bond"],
      ], "A double bond has one σ component from direct overlap and one π component from sideways overlap of p orbitals."),
      mcq("dative-nh4", "Which statement best describes dative covalent bond formation when NH₄⁺ is made from NH₃ and H⁺?", "a", [
        ["a", "The nitrogen lone pair is donated to the empty 1s orbital of H⁺"],
        ["b", "Nitrogen loses a proton to form an ionic bond"],
        ["c", "The hydrogen atom donates both electrons to nitrogen"],
        ["d", "A π bond forms by sideways overlap of p orbitals"],
      ], "Both electrons in the new N–H bond come from nitrogen's lone pair, so this is a coordinate (dative) covalent bond. Once formed, all four N–H bonds are equivalent."),
      mcq("co2-polar", "Carbon dioxide has two polar C=O bonds but the molecule is non-polar. Why?", "b", [
        ["a", "The C=O bonds are actually non-polar"],
        ["b", "The molecule is linear, so the two equal bond dipoles point in opposite directions and cancel"],
        ["c", "CO₂ contains ionic bonds that cancel the dipoles"],
        ["d", "Oxygen is less electronegative than carbon"],
      ], "Dipole moment is a vector sum. The linear 180° geometry makes the two opposed C=O bond dipoles cancel to give zero net dipole."),
      mcq("h2o-polar", "Why is an H₂O molecule polar?", "a", [
        ["a", "The O–H bonds are polar and the bent shape stops their bond dipoles from cancelling"],
        ["b", "The H–O bonds are non-polar but the molecule is bent"],
        ["c", "Water contains H⁺ and OH⁻ ions in the pure liquid"],
        ["d", "Oxygen has a smaller electronegativity than hydrogen"],
      ], "Oxygen is more electronegative than H, creating polar bonds. Lone pairs make water bent, so the two bond dipoles add to a net molecular dipole."),
      mcq("sf6-expand", "Which molecule has more than eight electrons in the valence shell of its central atom?", "d", [
        ["a", "CH₄"],
        ["b", "NH₃"],
        ["c", "H₂O"],
        ["d", "SF₆"],
      ], "In SF₆ sulfur has six bonding pairs, so 12 electrons in its valence shell. Period 3 elements such as S and P can expand their octet."),
      mcq("bond-vs-imf", "Which statement about bond strength is generally correct for AS chemistry?", "c", [
        ["a", "Hydrogen bonds are stronger than covalent bonds"],
        ["b", "London dispersion forces are chemical bonds inside molecules"],
        ["c", "Ionic, covalent and metallic bonds are generally stronger than intermolecular forces"],
        ["d", "Metallic bonds are intermolecular forces between molecules"],
      ], "Intermolecular forces hold separate particles near each other and are usually much weaker than chemical bonds. Hydrogen bonds are strong intermolecular attractions but still weaker than covalent O–H bonds."),
      mcq("mgo-nacl-mp", "MgO melts at about 2850 °C while NaCl melts at about 801 °C. What is the best explanation?", "a", [
        ["a", "Both are giant ionic, but Mg²⁺/O²⁻ attractions are stronger than Na⁺/Cl⁻ attractions because the charges are larger"],
        ["b", "MgO is giant covalent while NaCl is simple molecular"],
        ["c", "MgO has weak intermolecular forces but NaCl has strong ones"],
        ["d", "NaCl is metallic and MgO is ionic"],
      ], "Both solids are giant ionic lattices. Doubly charged Mg²⁺ and O²⁻ ions attract one another much more strongly than singly charged Na⁺ and Cl⁻ ions, so more energy is needed to melt MgO."),
    ],
  },
];
