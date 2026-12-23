import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { stripTypeScriptTypes } from 'node:module';
import { levels, publicLevels, rankUnit, updateGame } from '../supabase/functions/formula-game/game.mjs';
import { levels as bondingLevels, restoreProfile } from '../supabase/functions/bonding-game/game.mjs';
import '../predict-products-data.js';
import '../stoichiometry-data.js';

const source = readFileSync(new URL('../stats.html', import.meta.url), 'utf8');
test('teacher endpoint combines chapters by student, namespaces levels and maps bonding question IDs', async () => {
  const code = readFileSync(new URL('../supabase/functions/formula-game/index.ts', import.meta.url), 'utf8').replace(/^import .*;\n/gm, '');
  let handler;
  const context = {
    levels, publicLevels, rankUnit, updateGame, bondingLevels, restoreProfile,
    ChemingoPeriodicity: globalThis.ChemingoPeriodicity,
    ChemingoStoichiometry: globalThis.ChemingoStoichiometry,
    Response, attachStudent() { throw new Error('Student auth should not run'); },
    Deno: { env: { get: key => key === 'TEACHER_TOKEN' ? 'test-token' : '' }, serve: fn => { handler = fn; } },
    createClient: () => ({ from: table => ({ select: async () => ({ data: [{ student_id: 1,
      students: { name: 'Demo', student_no: '1' }, state: {
        contentVersion: 4, name: 'Demo', records: {}, runs: {},
        history: table === 'bonding_game_profiles' ? [{ levelId: bondingLevels[0].id, index: 99,
          questionId: bondingLevels[0].questions[0].id, answer: 'a', correct: true, at: 1 }] : [],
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
  for (const unit of ['formula', 'bonding', 'periodicity', 'stoichiometry']) {
    assert.ok(data.levels.some(level => level.id.startsWith(unit + ':')));
  }
  assert.equal(new Set(data.levels.map(level => level.id)).size, data.levels.length);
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
  assert.equal(nodes.get('chemigoStuRows').children[1].children[0].colSpan, 8);
  assert.ok(!source.includes('<th>学生</th><th>班级</th><th>昵称</th>'));
});
