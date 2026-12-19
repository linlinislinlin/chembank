import test from "node:test";
import assert from "node:assert/strict";
import { isAnswerCorrect, levels } from "../supabase/functions/formula-game/game.mjs";

const questions = levels.flatMap(level => level.questions);
const byPrompt = new Map(questions.map(question => [question.prompt, question]));

function assertAccepted(prompt, answers) {
  const question = byPrompt.get(prompt);
  assert.ok(question, `missing question: ${prompt}`);
  for (const answer of answers) assert.equal(isAnswerCorrect(question, answer), true, `${answer} should be accepted for ${prompt}`);
}

test("the formula bank has valid answer arrays", () => {
  assert.ok(questions.length > 100);
  for (const question of questions) {
    assert.ok(question.answers.length > 0, `${question.prompt} needs at least one answer`);
    assert.equal(new Set(question.answers.map(answer => answer.toLowerCase())).size, question.answers.length, `${question.prompt} has duplicate answers`);
    assert.equal(isAnswerCorrect(question, question.answers[0]), true, `${question.prompt} rejects its displayed answer`);
  }
});

test("carbon compounds accept molecular and condensed structural formulae", () => {
  assertAccepted("Molecular formula: ethene.", ["C2H4", "C₂H₄", "CH2=CH2", "CH₂=CH₂", "H2C=CH2", "H₂C=CH₂"]);
  assertAccepted("Molecular formula: ethanoic acid.", ["C2H4O2", "C₂H₄O₂", "CH3COOH", "CH₃COOH", "CH3CO2H", "CH₃CO₂H", "HC2H3O2"]);
  assertAccepted("Molecular formula: ethane.", ["C2H6", "C₂H₆", "CH3CH3", "CH₃CH₃", "H3CCH3", "H₃CCH₃"]);
  assertAccepted("Molecular formula: ethanol.", ["C2H6O", "C₂H₆O", "C2H5OH", "C₂H₅OH", "CH3CH2OH", "CH₃CH₂OH", "H3CCH2OH"]);
});

test("acids accept common fully condensed structural forms", () => {
  assertAccepted("Formula: phosphoric acid.", ["H3PO4", "OP(OH)3", "O=P(OH)3"]);
  assertAccepted("Formula: sulfuric acid.", ["H2SO4", "HOSO2OH", "(HO)2SO2"]);
  assertAccepted("Formula: nitric acid.", ["HNO3", "HONO2"]);
});

test("simple molecular formulae accept clear displayed-bond alternatives", () => {
  assertAccepted("Molecular formula: hydrogen chloride.", ["HCl", "H-Cl", "H–Cl"]);
  assertAccepted("Molecular formula: carbon monoxide.", ["CO", "C≡O"]);
  assertAccepted("Molecular formula: carbon dioxide.", ["CO2", "CO₂", "O=C=O"]);
  assertAccepted("Molecular formula: sulfur dioxide.", ["SO2", "SO₂", "O=S=O"]);
  assertAccepted("Molecular formula: sulfur trioxide.", ["SO3", "SO₃", "O=S(=O)=O"]);
  assertAccepted("Molecular formula: chlorine.", ["Cl2", "Cl₂", "Cl-Cl", "Cl–Cl"]);
  assertAccepted("Molecular formula: oxygen.", ["O2", "O₂", "O=O"]);
  assertAccepted("Molecular formula: nitrogen.", ["N2", "N₂", "N≡N"]);
});

test("correct systematic and common synonyms are accepted for names", () => {
  assertAccepted("Name the acid H₃PO₄.", ["phosphoric acid", "orthophosphoric acid", "phosphoric(V) acid"]);
  assertAccepted("Name the ion NH₄⁺.", ["ammonium", "ammonium ion", "azanium", "azanium ion"]);
  assertAccepted("Name the substance CuO.", ["copper(II) oxide", "cupric oxide"]);
  assertAccepted("Name the blue crystals CuSO₄·5H₂O.", [
    "hydrated copper(II) sulfate", "hydrated copper sulphate", "copper sulfate pentahydrate", "copper sulphate pentahydrate",
    "hydrated cupric sulfate", "cupric sulfate pentahydrate", "blue vitriol", "bluestone",
  ]);
});

test("stricter formula prompts keep their intended distinctions", () => {
  assert.equal(isAnswerCorrect(byPrompt.get("Molecular formula: phosphorus(V) oxide. Each molecule contains four P atoms."), "P2O5"), false);
  assert.equal(isAnswerCorrect(byPrompt.get("Empirical formula: aluminium chloride."), "Al2Cl6"), false);
  assert.equal(isAnswerCorrect(byPrompt.get("Formula: iron(II) chloride."), "FeCl3"), false);
  assert.equal(isAnswerCorrect(byPrompt.get("Formula: iron(III) chloride."), "FeCl2"), false);
});
