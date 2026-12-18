import test from "node:test";
import assert from "node:assert/strict";
import { levels, publicLevels, rankUnit, updateGame } from "../supabase/functions/bonding-game/game.mjs";

const questions = levels.flatMap(level => level.questions);
const emptyProfile = () => ({ name: "", records: {}, runs: {}, history: [] });

test("bank has six progressive missions and every item has a valid, hidden key", () => {
  assert.equal(levels.length, 6);
  assert.equal(questions.length, 117);
  assert.deepEqual(levels.map(level => level.questions.length), [20, 22, 17, 18, 20, 20]);
  assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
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

test("the substances named in the request follow the requested taxonomy", () => {
  const expected = {
    "NaCl": "ionic|giant-ionic",
    "AlCl₃": "covalent|simple-molecular",
    "Al₂O₃": "ionic|giant-ionic",
    "SiO₂": "covalent|giant-covalent",
    "SiCl₄": "covalent|simple-molecular",
    "SCl₂": "covalent|simple-molecular",
    "Cu": "metallic|giant-metallic",
  };
  for (const [substance, answer] of Object.entries(expected)) {
    const matches = questions.filter(question => question.substance === substance);
    assert.ok(matches.length > 0, `missing ${substance}`);
    assert.ok(matches.every(question => question.answers[0] === answer), substance);
  }
  const diamond = questions.find(question => question.id === "diamond-s");
  assert.equal(diamond.answers[0], "covalent|giant-covalent");
  const graphite = questions.find(question => question.id === "graphite-s");
  assert.equal(graphite.answers[0], "covalent|giant-covalent");
});

test("nickname is required and validated before play", () => {
  const profile = emptyProfile();
  assert.equal(updateGame(profile, { action: "start", levelId: levels[0].id }, 0, "r1").status, 400);
  assert.equal(updateGame(profile, { action: "nickname", nickname: "x" }, 0, "r1").status, 400);
  assert.equal(updateGame(profile, { action: "nickname", nickname: "Bond   Boss" }, 0, "r1").status, 200);
  assert.equal(profile.name, "Bond Boss");
});

test("classification and MCQ answers are scored on the server and feedback carries the key", () => {
  const profile = emptyProfile();
  updateGame(profile, { action: "nickname", nickname: "Tester" }, 0, "r");
  assert.equal(updateGame(profile, { action: "start", levelId: levels[0].id }, 1000, "run-1").status, 200);
  let result = updateGame(profile, { action: "answer", levelId: levels[0].id, runId: "run-1", index: 0, answer: "Ionic | Giant-ionic" }, 5000, "r");
  assert.equal(result.status, 200);
  assert.equal(result.feedback.correct, true);
  assert.equal(result.feedback.correctAnswer, "ionic|giant-ionic");
  assert.match(result.feedback.note, /electrostatic attraction/i);

  // Replaying an identical request is idempotent: no double point and no index jump.
  const replay = updateGame(profile, { action: "answer", levelId: levels[0].id, runId: "run-1", index: 0, answer: "Ionic | Giant-ionic" }, 5000, "r");
  assert.equal(replay.unchanged, true);
  assert.equal(profile.runs[levels[0].id].index, 1);
  assert.equal(profile.runs[levels[0].id].score, 1);
  assert.equal(profile.history.length, 1);

  result = updateGame(profile, { action: "answer", levelId: levels[0].id, runId: "run-1", index: 1, answer: "covalent|giant-ionic" }, 9000, "r");
  assert.equal(result.feedback.correct, false);
  assert.equal(result.feedback.correctAnswer, "ionic|giant-ionic");
  assert.equal(profile.runs[levels[0].id].index, 2);
  assert.equal(profile.runs[levels[0].id].score, 1);
});

test("a mission unlocks only after the previous one is complete, then can be replayed for a best score", () => {
  const profile = emptyProfile();
  updateGame(profile, { action: "nickname", nickname: "Builder" }, 0, "r");
  const first = levels[0];
  assert.equal(updateGame(profile, { action: "start", levelId: levels[1].id }, 0, "blocked").status, 403);
  assert.equal(updateGame(profile, { action: "start", levelId: first.id }, 0, "run-a").status, 200);
  let now = 0;
  for (const [index, question] of first.questions.entries()) {
    now += 2000;
    let answer = question.answers[0];
    if (index === 0) answer = "covalent|giant-covalent";
    const result = updateGame(profile, { action: "answer", levelId: first.id, runId: "run-a", index, answer }, now, "r");
    assert.equal(result.status, 200);
    assert.equal(result.feedback.correct, index !== 0);
    assert.equal(result.feedback.index, index + 1);
  }
  assert.equal(profile.runs[first.id], undefined);
  assert.equal(profile.records[first.id].total, 20);
  assert.equal(profile.records[first.id].score, 19);
  assert.equal(profile.records[first.id].elapsedMs, 40000);

  assert.equal(updateGame(profile, { action: "start", levelId: levels[1].id }, now, "run-b").status, 200);
  assert.equal(updateGame(profile, { action: "start", levelId: first.id, restart: true }, now, "run-c").status, 200);
  assert.equal(profile.runs[first.id].index, 0);
  for (const [index, question] of first.questions.entries()) {
    now += 1500;
    updateGame(profile, { action: "answer", levelId: first.id, runId: "run-c", index, answer: question.answers[0] }, now, "r");
  }
  assert.equal(profile.records[first.id].score, 20);
  assert.equal(profile.records[first.id].elapsedMs, 30000);
});

test("MCQ accepts only the matching option value and reports the chosen text", () => {
  const profile = emptyProfile();
  updateGame(profile, { action: "nickname", nickname: "Tester" }, 0, "r");
  // Complete the ion mission quickly so the network/reasoning missions are reachable only through their own locks.
  // The first MCQ is reached by a synthetic completed profile rather than by weakening the lock rule.
  profile.records[levels[0].id] = { total: 20, score: 20, elapsedMs: 20000, seconds: 20, achievedAt: 1 };
  profile.records[levels[1].id] = { total: 22, score: 22, elapsedMs: 22000, seconds: 22, achievedAt: 1 };
  assert.equal(updateGame(profile, { action: "start", levelId: levels[2].id }, 100, "mcq-run").status, 200);
  for (let index = 0; index < 4; index++) {
    updateGame(profile, { action: "answer", levelId: levels[2].id, runId: "mcq-run", index, answer: levels[2].questions[index].answers[0] }, 1000 + index * 2000, "r");
  }
  const q = levels[2].questions[4];
  assert.equal(q.type, "mcq");
  const result = updateGame(profile, { action: "answer", levelId: levels[2].id, runId: "mcq-run", index: 4, answer: q.answers[0].toUpperCase() }, 12000, "r");
  assert.equal(result.feedback.correct, true);
  assert.equal(result.feedback.answer, q.display);
  assert.equal(result.feedback.correctAnswer, q.answers[0]);
});

test("ranking uses progress, then accuracy, then time, then earlier completion", () => {
  const base = score => ({ name: score, records: {}, runs: {} });
  const a = base("A"); a.records[levels[0].id] = { total: 20, score: 20, elapsedMs: 50000, achievedAt: 10 };
  const b = base("B"); b.records[levels[0].id] = { total: 20, score: 20, elapsedMs: 40000, achievedAt: 12 };
  const c = base("C"); c.records[levels[0].id] = { total: 20, score: 19, elapsedMs: 10000, achievedAt: 1 };
  const d = base("D"); d.runs[levels[0].id] = { index: 5, score: 5, elapsed: 1000, achievedAt: 1 };
  const ranking = rankUnit(new Map([["a", a], ["b", b], ["c", c], ["d", d], ["empty", base("E")]]));
  assert.deepEqual(ranking.map(row => row.name), ["B", "A", "C", "D"]);
  assert.equal(ranking[0].total, 20);
  assert.equal(ranking[3].total, 5);
});
