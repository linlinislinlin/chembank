import assert from 'node:assert/strict';
import test from 'node:test';
import '../stoichiometry-data.js';
import { rankUnit, updateGame } from '../supabase/functions/formula-game/game.mjs';

const { levels, grade, restoreProgress } = globalThis.ChemingoStoichiometry;

test('Stoichiometry has five ordered levels of numeric/choice steps', () => {
  assert.deepEqual(levels.map(level => level.id), ['mass', 'starter', 'gas', 'solution', 'applications']);
  assert.equal(levels.reduce((total, level) => total + level.questions.length, 0), 89);
  for (const level of levels) {
    for (const question of level.questions) {
      assert.ok(question.id && question.prompt && question.note);
      if (question.options) assert.equal(typeof question.answer, 'string');
      else assert.equal(typeof question.answer, 'number');
    }
  }
});

test('numeric grading accepts the answer, alternatives and commas within tolerance', () => {
  const mass = levels[0].questions[0];
  assert.equal(grade(mass, '100'), true);
  assert.equal(grade(mass, '100.0'), true);
  assert.equal(grade(mass, 'abc'), false);
  const molecules = levels[0].questions.find(question => question.alternatives);
  assert.equal(grade(molecules, '3.0'), true);
  assert.equal(grade(molecules, '3,01'), true);
  assert.equal(grade(molecules, '3.02'), false);
});

test('choice grading requires the exact option', () => {
  const choice = levels[0].questions.find(question => question.options);
  assert.equal(grade(choice, choice.answer), true);
  assert.equal(grade(choice, choice.answer.toLowerCase()), false);
});

test('a full first pass plus missed-step review records a complete level', () => {
  const profile = restoreProgress({ name: 'Demo', records: {}, runs: {} });
  const level = levels[0];
  let now = 0;
  const update = input => updateGame(profile, input, now += 1000, 'run-id', levels, grade);
  assert.equal(update({action: 'nickname', nickname: 'Demo'}).status, 200);
  assert.equal(update({action: 'start', levelId: 'mass', reviewMissed: true}).status, 200);
  const total = level.questions.length;
  for (let index = 0; index < total; index++) {
    const question = level.questions[index];
    const answer = index === 0 || index === total - 1 ? 'wrong' : String(question.answer);
    const result = update({action: 'answer', levelId: 'mass', runId: 'run-id', index, answer});
    assert.equal(result.feedback.correct, index !== 0 && index !== total - 1);
  }
  assert.equal(update({action: 'answer', levelId: 'mass', runId: 'run-id', index: total,
    answer: String(level.questions[0].answer)}).feedback.correct, true);
  assert.equal(update({action: 'answer', levelId: 'mass', runId: 'run-id', index: total + 1,
    answer: String(level.questions[total - 1].answer)}).feedback.correct, true);
  assert.equal(profile.records.mass.score, total - 2);
  assert.equal(profile.records.mass.total, total);
  assert.equal(profile.runs.mass, undefined);
});

test('ranking sorts by steps answered, then accuracy', () => {
  const first = restoreProgress({ name: 'A', records: { mass: { score: 13, total: 13, elapsedMs: 10000 } }, runs: {} });
  const second = restoreProgress({ name: 'B', records: {}, runs: { mass: { index: 5, score: 5, elapsed: 5000 } } });
  const ranking = rankUnit([['1', first], ['2', second]], levels);
  assert.deepEqual(ranking.map(row => row.name), ['A', 'B']);
});
