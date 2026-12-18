import test from "node:test";
import assert from "node:assert/strict";
import {
  CONTENT_VERSION, createProfile, restoreProfile, shuffleCopy, levels, publicLevels, rankUnit, updateGame,
} from "../supabase/functions/bonding-game/game.mjs";

const questions = levels.flatMap(level => level.questions);
const zeroRandom = () => 0;
const currentQuestion = (profile, level) => {
  const run = profile.runs[level.id];
  return level.questions.find(question => question.id === run.order[run.index]);
};

test("the compact bank is four missions of fifteen, with valid hidden keys", () => {
  assert.equal(levels.length, 4);
  assert.deepEqual(levels.map(level => level.questions.length), [15, 15, 15, 15]);
  assert.equal(questions.length, 60);
  assert.equal(questions.filter(question => question.type === "classify").length, 41);
  assert.equal(questions.filter(question => question.type === "mcq").length, 19);
  assert.equal(new Set(questions.map(question => question.id)).size, 60);
  assert.equal(new Set(questions.filter(question => question.type === "classify").map(question => question.substance)).size, 41);
  for (const [levelIndex, level] of levels.entries()) {
    for (const [questionIndex, question] of level.questions.entries()) {
      assert.ok(question.note.length > 20, `${question.id} needs a teaching note`);
      assert.ok(question.answers.length > 0);
      const safe = publicLevels[levelIndex].questions[questionIndex];
      for (const privateField of ["answers", "display", "note"]) assert.equal(privateField in safe, false);
      if (question.type === "classify") {
        assert.match(question.answers[0], /^(ionic\|giant-ionic|covalent\|simple-molecular|covalent\|giant-covalent|metallic\|giant-metallic)$/);
      } else {
        assert.equal(question.type, "mcq");
        assert.deepEqual(question.options.map(option => option.value), ["a", "b", "c", "d"]);
        assert.ok(question.answers[0] in { a: 1, b: 1, c: 1, d: 1 });
      }
    }
  }
});

test("every practice set mixes bonding categories instead of starting with an all-ionic block", () => {
  assert.deepEqual(levels.map(level => level.id), ["bonding-set-1", "bonding-set-2", "bonding-set-3", "bonding-set-4"]);
  assert.deepEqual(levels.map(level => level.title), ["Practice 1", "Practice 2", "Practice 3", "Practice 4"]);
  for (const level of levels) {
    const count = predicate => level.questions.filter(predicate).length;
    const ionic = count(question => question.type === "classify" && question.answers[0] === "ionic|giant-ionic");
    const simpleMolecular = count(question => question.type === "classify" && question.answers[0] === "covalent|simple-molecular");
    const giantCovalent = count(question => question.answers[0] === "covalent|giant-covalent");
    const metallic = count(question => question.answers[0] === "metallic|giant-metallic");
    const reasoning = count(question => question.type === "mcq");
    assert.ok(ionic >= 3 && ionic <= 4, `${level.title}: ionic ${ionic}`);
    assert.ok(simpleMolecular >= 3, `${level.title}: molecular ${simpleMolecular}`);
    assert.equal(giantCovalent, 1, `${level.title}: giant covalent ${giantCovalent}`);
    assert.ok(metallic >= 1, `${level.title}: metallic ${metallic}`);
    assert.ok(reasoning >= 4, `${level.title}: reasoning ${reasoning}`);
    assert.equal(ionic + simpleMolecular + giantCovalent + metallic + reasoning, 15);
    assert.ok(new Set(level.questions.map(question => question.type === "classify" ? question.answers[0] : question.type)).size >= 4);
  }
});

test("the retained substances follow the requested taxonomy", () => {
  const expected = {
    "NaCl": "ionic|giant-ionic",
    "MgO": "ionic|giant-ionic",
    "Al₂O₃": "ionic|giant-ionic",
    "AlCl₃": "covalent|simple-molecular",
    "SiCl₄": "covalent|simple-molecular",
    "SCl₂": "covalent|simple-molecular",
    "CO₂": "covalent|simple-molecular",
    "C₆₀": "covalent|simple-molecular",
    "SiO₂": "covalent|giant-covalent",
    "Cu": "metallic|giant-metallic",
  };
  for (const [substance, answer] of Object.entries(expected)) {
    const matches = questions.filter(question => question.substance === substance);
    assert.equal(matches.length, 1, `${substance} should appear once`);
    assert.equal(matches[0].answers[0], answer, substance);
  }
  for (const id of ["diamond-s", "graphite-s"]) {
    assert.equal(questions.find(question => question.id === id).answers[0], "covalent|giant-covalent");
  }
  assert.equal(questions.find(question => question.substance === "AlCl₃").type, "classify");
});

test("the draft progress format is retired and profile state is restored safely", () => {
  assert.equal(CONTENT_VERSION, 3);
  const oldDraft = { contentVersion: 2, name: "Old", records: { [levels[0].id]: { total: 20, score: 20, elapsedMs: 1 } }, runs: {}, history: [1, 2] };
  const restored = restoreProfile(oldDraft);
  assert.equal(restored.contentVersion, 3);
  assert.equal(restored.name, "");
  assert.deepEqual(restored.records, {});
  assert.deepEqual(restored.history, []);
  const saved = { ...createProfile(), name: "Saved", records: { x: { total: 15 } }, last: { index: 2 } };
  assert.deepEqual(restoreProfile(saved), saved);
});

test("each new or restarted attempt is a fresh permutation and resume keeps its order", () => {
  assert.deepEqual(shuffleCopy([1, 2, 3, 4], () => 0), [2, 3, 4, 1]);
  const profile = createProfile();
  updateGame(profile, { action: "nickname", nickname: "Shuffler" }, 0, "r", zeroRandom);
  const level = levels[0];
  const canonical = level.questions.map(question => question.id);
  assert.equal(updateGame(profile, { action: "start", levelId: level.id }, 1000, "run-a", zeroRandom).status, 200);
  const firstOrder = profile.runs[level.id].order.slice();
  assert.equal(firstOrder.length, canonical.length);
  assert.deepEqual([...firstOrder].sort(), [...canonical].sort());
  assert.notDeepEqual(firstOrder, canonical);

  assert.equal(updateGame(profile, { action: "start", levelId: level.id }, 2000, "ignored-id", zeroRandom).status, 200);
  assert.equal(profile.runs[level.id].id, "run-a");
  assert.deepEqual(profile.runs[level.id].order, firstOrder);

  assert.equal(updateGame(profile, { action: "start", levelId: level.id, restart: true }, 3000, "run-b", zeroRandom).status, 200);
  assert.equal(profile.runs[level.id].id, "run-b");
  assert.deepEqual([...profile.runs[level.id].order].sort(), [...canonical].sort());
  assert.notDeepEqual(profile.runs[level.id].order, canonical);
  assert.notDeepEqual(profile.runs[level.id].order, firstOrder);
});

test("nickname is required and validated before play", () => {
  const profile = createProfile();
  assert.equal(updateGame(profile, { action: "start", levelId: levels[0].id }, 0, "r1").status, 400);
  assert.equal(updateGame(profile, { action: "nickname", nickname: "x" }, 0, "r1").status, 400);
  assert.equal(updateGame(profile, { action: "nickname", nickname: "Bond   Boss" }, 0, "r1").status, 200);
  assert.equal(profile.name, "Bond Boss");
});

test("answers are scored against the shuffled question at the current index and retries are idempotent", () => {
  const level = levels[0];
  const profile = createProfile();
  updateGame(profile, { action: "nickname", nickname: "Tester" }, 0, "r", zeroRandom);
  assert.equal(updateGame(profile, { action: "start", levelId: level.id }, 1000, "run-1", zeroRandom).status, 200);
  const first = currentQuestion(profile, level);
  let result = updateGame(profile, { action: "answer", levelId: level.id, runId: "run-1", index: 0, answer: first.answers[0].toUpperCase() }, 5000, "r", zeroRandom);
  assert.equal(result.status, 200);
  assert.equal(result.feedback.correct, true);
  assert.equal(result.feedback.questionId, first.id);
  assert.equal(result.feedback.correctAnswer, first.answers[0]);
  assert.equal(result.feedback.answer, first.display);

  const replay = updateGame(profile, { action: "answer", levelId: level.id, runId: "run-1", index: 0, answer: first.answers[0].toUpperCase() }, 5000, "r", zeroRandom);
  assert.equal(replay.unchanged, true);
  assert.equal(profile.runs[level.id].index, 1);
  assert.equal(profile.runs[level.id].score, 1);
  assert.equal(profile.history.length, 1);

  const second = currentQuestion(profile, level);
  result = updateGame(profile, { action: "answer", levelId: level.id, runId: "run-1", index: 1, answer: "wrong|answer" }, 9000, "r", zeroRandom);
  assert.equal(result.feedback.correct, false);
  assert.equal(result.feedback.questionId, second.id);
  assert.equal(result.feedback.correctAnswer, second.answers[0]);
  assert.equal(profile.runs[level.id].index, 2);
  assert.equal(profile.runs[level.id].score, 1);
});

test("a mission unlocks only after the previous one is complete, then can be replayed for a best score", () => {
  const profile = createProfile();
  updateGame(profile, { action: "nickname", nickname: "Builder" }, 0, "r", zeroRandom);
  const first = levels[0];
  assert.equal(updateGame(profile, { action: "start", levelId: levels[1].id }, 0, "blocked", zeroRandom).status, 403);
  assert.equal(updateGame(profile, { action: "start", levelId: first.id }, 0, "run-a", zeroRandom).status, 200);
  let now = 0;
  for (let index = 0; index < first.questions.length; index++) {
    const question = currentQuestion(profile, first);
    now += 2000;
    const answer = index === 0 ? "wrong|answer" : question.answers[0];
    const result = updateGame(profile, { action: "answer", levelId: first.id, runId: "run-a", index, answer }, now, "r", zeroRandom);
    assert.equal(result.status, 200);
    assert.equal(result.feedback.correct, index !== 0);
    assert.equal(result.feedback.questionId, question.id);
    assert.equal(result.feedback.index, index + 1);
  }
  assert.equal(profile.runs[first.id], undefined);
  assert.equal(profile.records[first.id].total, 15);
  assert.equal(profile.records[first.id].score, 14);
  assert.equal(profile.records[first.id].elapsedMs, 30000);

  assert.equal(updateGame(profile, { action: "start", levelId: levels[1].id }, now, "run-b", zeroRandom).status, 200);
  assert.equal(updateGame(profile, { action: "start", levelId: first.id, restart: true }, now, "run-c", zeroRandom).status, 200);
  assert.equal(profile.runs[first.id].index, 0);
  for (let index = 0; index < first.questions.length; index++) {
    const question = currentQuestion(profile, first);
    now += 1500;
    updateGame(profile, { action: "answer", levelId: first.id, runId: "run-c", index, answer: question.answers[0] }, now, "r", zeroRandom);
  }
  assert.equal(profile.records[first.id].score, 15);
  assert.equal(profile.records[first.id].elapsedMs, 22500);
});

test("MCQs are graded by option value after shuffling and report the right prompt", () => {
  const profile = createProfile();
  updateGame(profile, { action: "nickname", nickname: "Tester" }, 0, "r", zeroRandom);
  for (const earlier of levels.slice(0, 3)) {
    profile.records[earlier.id] = { total: 15, score: 15, elapsedMs: 15000, seconds: 15, achievedAt: 1 };
  }
  const mixed = levels[3];
  assert.equal(updateGame(profile, { action: "start", levelId: mixed.id }, 100, "mcq-run", zeroRandom).status, 200);
  let now = 100;
  for (let index = 0; index < 15; index++) {
    now += 2000;
    const question = currentQuestion(profile, mixed);
    if (question.type === "mcq") break;
    const answered = updateGame(profile, { action: "answer", levelId: mixed.id, runId: "mcq-run", index, answer: question.answers[0] }, now, "r", zeroRandom);
    assert.equal(answered.feedback.correct, true);
  }
  const mcqIndex = profile.runs[mixed.id].index;
  const q = currentQuestion(profile, mixed);
  assert.equal(q.type, "mcq");
  assert.ok(mcqIndex >= 0 && mcqIndex < 15);
  now += 2000;
  const result = updateGame(profile, { action: "answer", levelId: mixed.id, runId: "mcq-run", index: mcqIndex, answer: q.answers[0].toUpperCase() }, now, "r", zeroRandom);
  assert.equal(result.feedback.correct, true);
  assert.equal(result.feedback.questionId, q.id);
  assert.equal(result.feedback.answer, q.display);
  assert.equal(result.feedback.correctAnswer, q.answers[0]);
});

test("a tampered or incomplete order cannot be scored", () => {
  const profile = createProfile();
  updateGame(profile, { action: "nickname", nickname: "Tester" }, 0, "r", zeroRandom);
  updateGame(profile, { action: "start", levelId: levels[0].id }, 1000, "run-1", zeroRandom);
  profile.runs[levels[0].id].order.pop();
  const result = updateGame(profile, { action: "answer", levelId: levels[0].id, runId: "run-1", index: 0, answer: "ionic|giant-ionic" }, 2000, "r", zeroRandom);
  assert.equal(result.status, 409);
  assert.match(result.error, /valid question order/);
});

test("ranking counts only current-bank progress and sorts by progress, accuracy, time, then finish time", () => {
  const make = name => { const profile = createProfile(); profile.name = name; return profile; };
  const a = make("A"); a.records[levels[0].id] = { total: 15, score: 15, elapsedMs: 50000, achievedAt: 10 };
  const b = make("B"); b.records[levels[0].id] = { total: 15, score: 15, elapsedMs: 40000, achievedAt: 12 };
  const c = make("C"); c.records[levels[0].id] = { total: 15, score: 14, elapsedMs: 10000, achievedAt: 1 };
  const d = make("D"); d.runs[levels[0].id] = { index: 5, score: 5, elapsed: 1000, achievedAt: 1 };
  const old = { name: "Old", records: { [levels[0].id]: { total: 20, score: 20, elapsedMs: 1 } }, runs: {} };
  const ranking = rankUnit(new Map([["a", a], ["b", b], ["c", c], ["d", d], ["old", old], ["empty", make("E")]]));
  assert.deepEqual(ranking.map(row => row.name), ["B", "A", "C", "D"]);
  assert.equal(ranking[0].total, 15);
  assert.equal(ranking[3].total, 5);
});
