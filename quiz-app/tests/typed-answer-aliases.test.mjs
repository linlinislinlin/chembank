import test from "node:test";
import assert from "node:assert/strict";
import "../predict-products-data.js";
import { isAnswerCorrect as bondingCorrect, levels as bondingLevels } from "../supabase/functions/bonding-game/game.mjs";

const bondingQuestions = new Map(bondingLevels.flatMap(level => level.questions)
  .filter(question => question.type === "text").map(question => [question.id, question]));

test("VSEPR spelling accepts equivalent geometry names", () => {
  const expected = {
    "vsepr-spell-linear": ["linear", "linear geometry"],
    "vsepr-spell-trigonal-planar": ["trigonal planar", "trigonal-planar", "trigonal planar geometry"],
    "vsepr-spell-tetrahedral": ["tetrahedral", "tetrahedral geometry"],
    "vsepr-spell-pyramidal": ["pyramidal", "trigonal pyramidal", "trigonal-pyramidal"],
    "vsepr-spell-nonlinear": ["non-linear", "nonlinear", "bent", "V-shaped", "angular"],
    "vsepr-spell-octahedral": ["octahedral", "octahedral geometry"],
    "vsepr-spell-trigonal-bipyramidal": ["trigonal bipyramidal", "trigonal-bipyramidal", "trigonal bipyramid"],
    "vsepr-spell-ammonium-shape": ["tetrahedral", "tetrahedral geometry"],
  };
  for (const [id, answers] of Object.entries(expected)) {
    const question = bondingQuestions.get(id);
    assert.ok(question, `missing question ${id}`);
    for (const answer of answers) assert.equal(bondingCorrect(question, answer), true, `${answer} should be accepted for ${id}`);
  }
});

test("periodicity product grading accepts equivalent product formulae", () => {
  const { levels, grade } = globalThis.ChemingoPeriodicity;
  const questions = new Map(levels.flatMap(level => level.questions).map(question => [question.prompt, question]));
  const phosphorus = questions.get("P₄ + excess O₂");
  const aluminate = questions.get("Al₂O₃ + NaOH + H₂O");
  assert.equal(grade(phosphorus, "P4O10"), true);
  assert.equal(grade(phosphorus, "P₄O₁₀"), true);
  assert.equal(grade(phosphorus, "P2O5"), true);
  assert.equal(grade(aluminate, "NaAl(OH)4"), true);
  assert.equal(grade(aluminate, "Na[Al(OH)4]"), true);
  assert.equal(grade(aluminate, "NaAlO2"), false);
});

test("halide precipitation accepts state symbols and still requires both products", () => {
  const { levels, grade } = globalThis.ChemingoPeriodicity;
  const halogens = levels.find(level => level.id === "group-seventeen");
  for (const [index, halide] of ["Cl", "Br", "I"].entries()) {
    const question = halogens.questions[index + 2];
    assert.equal(grade(question, `Ag${halide}(s) + NaNO₃(aq)`), true);
    assert.equal(grade(question, `NaNO3 (aq) and Ag${halide} (s)`), true);
    assert.equal(grade(question, `Ag${halide} + NaNO3`), true);
    assert.equal(grade(question, `Ag${halide}(s)`), false);
    assert.equal(grade(question, `Ag${halide}(s) + NaNO2(aq)`), false);
  }
});

test("periodicity accepts keyboard charge and separator variants without changing charge sign", () => {
  const { levels, grade } = globalThis.ChemingoPeriodicity;
  const questions = levels.find(level => level.id === "period-three-elements").questions;
  const hydrolysis = questions.find(question => question.prompt.includes("loses one proton"));
  for (const answer of [
    "[Al(H2O)5(OH)]2+ and H+",
    "[Al(H2O)5(OH)]²⁺ + H⁺",
    "[Al(H2O)5(OH)]2++H+",
    "H＋ and [Al(OH)(H2O)5]＋2",
  ]) assert.equal(grade(hydrolysis, answer), true, answer);
  for (const answer of [
    "[Al(H2O)5(OH)]2- and H+",
    "[Al(H2O)5(OH))]2- and H+",
    "[Al(H2O)5(OH))]2+ and H+",
    "[Al(H2O)5(OH)]2+",
  ]) assert.equal(grade(hydrolysis, answer), false, answer);
  const dissolution = questions.find(question => question.prompt.includes("magnesium chloride"));
  assert.equal(grade(dissolution, "Cl− and Mg2+"), true);
  assert.equal(grade(dissolution, "Mg2- and Cl−"), false);
});
