import { levels as equilibriaLevels, restoreProfile as restoreEquilibria } from '../supabase/functions/equilibria-game/game.mjs';
import { levels as energeticsLevels, restoreProfile as restoreEnergetics } from '../supabase/functions/chemical-energetics-game/game.mjs';
import { levels as statesMatterLevels, restoreProfile as restoreStatesMatter } from '../supabase/functions/states-matter-game/game.mjs';
import { aggregateGameStats } from '../supabase/functions/_shared/teacher-game-aggregation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { stripTypeScriptTypes } from 'node:module';
import { levels, publicLevels, rankUnit, updateGame } from '../supabase/functions/formula-game/game.mjs';
import { levels as bondingLevels, restoreProfile } from '../supabase/functions/bonding-game/game.mjs';
import '../predict-products-data.js';
import '../stoichiometry-data.js';
import { levels as ionisationLevels, restoreProfile as restoreIonisation } from '../supabase/functions/ionisation-game/game.mjs';

const source = readFileSync(new URL('../stats.html', import.meta.url), 'utf8');
test('teacher endpoint combines chapters by student, namespaces levels and maps bonding question IDs', async () => {
  const code = readFileSync(new URL('../supabase/functions/formula-game/index.ts', import.meta.url), 'utf8').replace(/^import .*;\n/gm, '');
  let handler;
  const clozeLevel = ionisationLevels.find(l => l.questions.some(q => q.type === 'word_bank'));
  const cloze = clozeLevel.questions.find(q => q.type === 'word_bank');
  const blankResults = [{ id: '1', selected: 'greater', expected: 'weaker', correct: false }];
  const context = {
    equilibriaLevels, restoreEquilibria, energeticsLevels, restoreEnergetics, statesMatterLevels, restoreStatesMatter, aggregateGameStats, levels, publicLevels, rankUnit, updateGame, bondingLevels, restoreProfile, ionisationLevels, restoreIonisation,
    ChemingoPeriodicity: globalThis.ChemingoPeriodicity,
    ChemingoStoichiometry: globalThis.ChemingoStoichiometry,
    Response, attachStudent() { throw new Error('Student auth should not run'); },
    Deno: { env: { get: key => key === 'TEACHER_TOKEN' ? 'test-token' : '' }, serve: fn => { handler = fn; } },
    createClient: () => ({ from: table => ({ select: async () => ({ data: [{ student_id: 1,
      students: { name: 'Demo', student_no: '1' }, state: {
        contentVersion: ['states_matter_game_profiles','chemical_energetics_game_profiles','equilibria_game_profiles'].includes(table) ? 1 : table === 'ionisation_game_profiles' ? 3 : 4, name: 'Demo', records: table === 'ionisation_game_profiles' ? { [ionisationLevels[0].id]: { total: 8, score: 7, gradedTotal: 7 } } : {}, runs: {},
        history: table === 'bonding_game_profiles' ? [{ levelId: bondingLevels[0].id, index: 99,
          questionId: bondingLevels[0].questions[0].id, answer: 'a', correct: true, at: 1 }] : table === 'ionisation_game_profiles' ? [{ levelId: ionisationLevels[0].id, questionId: ionisationLevels[0].questions[7].id, index: 7, answer: 'My IE definition', correct: null, at: 2 }, { levelId: clozeLevel.id, questionId: cloze.id, index: 99, answer: 'greater', correct: false, at: 3, blankResults }] : [],
      } }], error: null }) }) }),
  };
  vm.runInNewContext(stripTypeScriptTypes(code), context);
  const request = token => ({ method: 'POST', text: async () => JSON.stringify({ action: 'teacher', teacher_token: token }) });
  assert.equal((await handler(request('bad-token'))).status, 401);
  const response = await handler(request('test-token'));
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.students.length, 1);
  assert.equal(data.students[0].history[0].index, 0);
  assert.equal(data.students[0].records['ionisation:' + ionisationLevels[0].id].total, 8);
  assert.equal(data.students[0].history.find(h => h.levelId.startsWith('ionisation:')).correct, null);
  for (const unit of ['formula', 'bonding', 'periodicity', 'stoichiometry', 'ionisation']) {
    assert.ok(data.levels.some(level => level.id.startsWith(unit + ':')));
  }
  const ieLevels = data.levels.filter(l => l.id.startsWith('ionisation:'));
  assert.equal(ieLevels.length, 6);
  assert.equal(ieLevels.reduce((n, l) => n + l.questions.length, 0), 142);
  assert.match(ieLevels.flatMap(l => l.questions).find(q => q.id === cloze.id).prompt, /\(1\) ____/);
  assert.deepEqual(data.students[0].history.find(h => h.questionId === cloze.id).blankResults, blankResults);
  assert.equal(new Set(data.levels.map(level => level.id)).size, data.levels.length);
  assert.ok(data.levels.some(l=>l.id.startsWith('states_matter:')));
  const previewData = await (await handler(request('test-token'))).json();
  const statesLevels = previewData.levels.filter(l=>l.id.startsWith('states_matter:'));
  assert.equal(statesLevels.length,3);
  assert.equal(statesLevels.flatMap(l=>l.questions).length,60);
  assert.equal(previewData.students.length,1);
  assert.ok(previewData.levels.some(l=>l.id.startsWith('chemical_energetics:')));
  const localData = await (await handler(request('test-token'))).json();
  const energy = localData.levels.filter(l=>l.id.startsWith('chemical_energetics:'));
  assert.equal(energy.length,4);
  assert.equal(energy.flatMap(l=>l.questions).length,81);
  assert.equal(localData.students.length,1);
  const eqLevels = localData.levels.filter(l=>l.id.startsWith('equilibria:'));
  assert.equal(eqLevels.length,5);
  assert.equal(eqLevels.flatMap(l=>l.questions).length,104);
  assert.match(eqLevels.flatMap(l=>l.questions).find(q=>q.id==='eq-101').prompt,/Equilibrium conc/);


});

test('stats counts legacy completed levels, shows unanswered chapters and latest attempts', async () => {
  const nodes = new Map();
  const element = () => ({ style: {}, children: [], innerHTML: '', lastElementChild: { appendChild() {} }, appendChild(child) { this.children.push(child); this.lastElementChild = child; }, addEventListener() {}, classList: { toggle() {} } });
  const document = { getElementById(id) { if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id); }, createElement: element };
  const data = { levels: [{ id: 'formula:a', title: 'Formula', questions: [{ prompt: 'A' }, { prompt: 'B' }] },
    { id: 'bonding:b', title: 'Bonding', questions: [{ prompt: 'Bond' }] }], students: [{ student: { name: 'Demo' },
    records: { 'formula:a': { total: 1 }, 'old:removed': { total: 10 } }, history: [
      { levelId: 'formula:a', index: 0, correct: false, at: 1 },
      { levelId: 'formula:a', index: 0, correct: true, at: 2 },
      { levelId: 'bonding:b', index: 0, correct: null, at: 3, answer: 'Explanation' },
    ] }] };
  const context = { document, window: { SUPABASE_CONFIG: { url: '' } }, getToken: () => 'test',
    esc: value => String(value ?? ''), fetch: async () => ({ ok: true, json: async () => data }) };
  const start = source.indexOf('let chemigoState =');
  const end = source.indexOf('document.getElementById("chemigoFilter").addEventListener', start);
  vm.runInNewContext(source.slice(start, end), context);
  await context.loadChemigoStats();
  assert.match(nodes.get('chemigoStuRows').children[0].innerHTML, /1 \/ 2/);
  const rows = nodes.get('chemigoQRows').children;
  assert.equal(rows.length, 3);
  assert.match(rows[0].innerHTML, /100%/);
  assert.match(rows[2].innerHTML, /Bonding/);
  assert.match(rows[2].innerHTML, /—/);
  assert.match(rows[2].innerHTML, /<td>1<\/td><td class="green">0<\/td><td class="">0<\/td><td>1<\/td>/);
  assert.match(nodes.get('chemigoStuRows').children[1].children[0].innerHTML, /待评阅/);
  assert.match(nodes.get('chemigoSummary').innerHTML, /50%/); // 1 right / 2 auto-graded; ungraded answer excluded
  assert.equal(nodes.get('chemigoStuRows').children[1].children[0].colSpan, 8);
  assert.ok(!source.includes('<th>学生</th><th>班级</th><th>昵称</th>'));
});

test('word-bank statistics display the selected word and expected correction for every blank', () => {
  const start = source.indexOf('function chemigoBlankDetails(');
  const end = source.indexOf('async function loadChemigoStats', start);
  const context = { esc: value => String(value ?? '').replaceAll('<', '&lt;') };
  vm.runInNewContext(source.slice(start, end), context);
  const html = context.chemigoBlankDetails({blankResults: [{ id: 1, selected: '<greater>', expected: 'weaker', correct: false }, { id: 2, selected: 'lower', expected: 'lower', correct: true }]});
  assert.match(html, /1 \/ 2/);
  assert.match(html, /&lt;greater> → weaker/);
  assert.match(html, /lower ✓/);
  assert.equal(context.chemigoBlankDetails({}), '');
});
