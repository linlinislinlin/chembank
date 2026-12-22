import assert from 'node:assert/strict';
import test from 'node:test';
import * as formula from '../supabase/functions/formula-game/game.mjs';
import * as bonding from '../supabase/functions/bonding-game/game.mjs';
import '../predict-products-data.js';

const periodicity = globalThis.ChemingoPeriodicity;
const modules = [
  ['Chemical Formula', formula, answer => answer.answers[0]],
  ['Bonding & Structure', bonding, answer => answer.answers[0]],
  ['Periodicity', {
    levels: periodicity.levels,
    updateGame: (profile, input, now, id) =>
      formula.updateGame(profile, input, now, id, periodicity.levels, periodicity.grade),
  }, question => question.correct],
];

for (const [name, game, answerFor] of modules) {
  test(name + ' requires a single review of each missed question before unlocking', () => {
    const profile = { name: 'Demo', records: {}, runs: {} };
    const [level, next] = game.levels;
    let now = 0;
    const update = input => game.updateGame(profile, input, now += 1000, 'run-id');
    const start = (levelId, restart = false) => update({ action: 'start', levelId, restart, reviewMissed: true });
    const answer = (index, value) => update({ action: 'answer', levelId: level.id, runId: 'run-id', index, answer: value });
    assert.equal(start(level.id).status, 200);
    const total = level.questions.length;
    const order = profile.runs[level.id].order;
    const questions = order ? order.map(id => level.questions.find(question => question.id === id)) : level.questions;
    for (let index = 0; index < total; index++) {
      const missed = index === 0 || index === total - 1;
      assert.equal(answer(index, missed ? 'wrong answer' : answerFor(questions[index])).feedback.correct, !missed);
    }
    assert.equal(start(next.id).status, 403);
    assert.equal(profile.records[level.id], undefined);
    assert.equal(start(level.id).status, 200);
    assert.equal(answer(total, answerFor(questions[0])).feedback.correct, true);
    assert.equal(start(next.id).status, 403);
    assert.equal(answer(total + 1, 'wrong answer').feedback.correct, false);
    assert.equal(profile.runs[level.id], undefined);
    assert.equal(profile.records[level.id].score, total - 2);
    assert.equal(start(next.id).status, 200);
  });
}

test('merged Periodicity levels preserve completed and in-progress halves', () => {
  assert.deepEqual(periodicity.levels.map(level => level.questions.length), [24, 48, 24, 48, 36, 24, 28]);
  const original = { records: {
    'period-three-elements': { score: 20, elapsedMs: 20000 },
    'period-three-hydrolysis': { score: 22, elapsedMs: 30000 },
    'group-two-metals': { score: 23, elapsedMs: 40000 },
  }, runs: {
    'group-two-salts': { id: 'saved', index: 4, score: 3, elapsed: 9000, missed: [2] },
  } };
  const merged = periodicity.restoreProgress(original);
  assert.equal(merged.records['period-three-elements'].score, 42);
  assert.equal(merged.records['period-three-elements'].elapsedMs, 50000);
  assert.equal(merged.records['group-two-metals'], undefined);
  assert.deepEqual(merged.runs['group-two-metals'],
    { id: 'saved', index: 28, score: 26, elapsed: 49000, seconds: 49, missed: [26] });
  assert.equal(periodicity.restoreProgress(merged), merged);
  assert.ok(original.runs['group-two-salts']);
});

test('Solubility is level three and returning students can resume Group 2', () => {
  const [, periodThree, solubility, groupTwo] = periodicity.levels;
  assert.equal(solubility.id, 'solubility');
  assert.equal(solubility.studyNotes.length, 6);
  assert.equal(solubility.questions.filter(q => q.choices.length === 3).length, 8);
  const profile = { name: 'Demo', records: { [periodThree.id]: { score: 48 } }, runs: {} };
  const update = (input, now = 0) =>
    formula.updateGame(profile, input, now, 'run-id', periodicity.levels, periodicity.grade);
  const startGroupTwo = { action: 'start', levelId: groupTwo.id, reviewMissed: true };
  assert.equal(update(startGroupTwo).status, 403);
  profile.runs[groupTwo.id] = { id: 'previous-run', index: 6, score: 5, elapsed: 1000 };
  assert.equal(update(startGroupTwo).status, 200);
  assert.equal(profile.runs[groupTwo.id].index, 6);
  delete profile.runs[groupTwo.id];
  assert.equal(update({ action: 'start', levelId: solubility.id, reviewMissed: true }).status, 200);
  for (const [index, question] of solubility.questions.entries()) {
    assert.ok(question.choices.includes(question.correct));
    assert.equal(update({ action: 'answer', levelId: solubility.id, runId: 'run-id', index, answer: question.correct },
      (index + 1) * 1000).feedback.correct, true);
  }
  assert.equal(profile.records[solubility.id].score, 24);
  assert.equal(update(startGroupTwo).status, 200);
});

test('halogen colour questions follow the original bank and preserve previous progress', () => {
  const level = periodicity.levels.find(entry => entry.id === 'group-seventeen');
  const extra = level.questions.slice(26);
  assert.equal(extra.length, 10);
  for (const question of extra) {
    assert.equal(question.part, 'Halogen colours');
    assert.equal(question.choices.filter(choice => periodicity.grade(question, choice)).length, 1);
  }
  const previous = { name: 'Demo', levelVersion: 2,
    records: { [level.id]: { total: 26, score: 23, elapsedMs: 30000 } },
    runs: { [level.id]: { index: 28, score: 21, missed: [2, 4, 6, 8, 10] } },
    last: { levelId: level.id }
  };
  const restored = periodicity.restoreProgress(previous);
  assert.equal(restored.runs[level.id].index, 26);
  assert.deepEqual(restored.records[level.id], previous.records[level.id]);
  assert.equal(restored.last, undefined);
  assert.equal(formula.rankUnit([['demo', restored]], periodicity.levels)[0].score, 23);
});
