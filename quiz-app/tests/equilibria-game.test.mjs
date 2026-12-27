import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {levels,publicLevels,grade,gradeIceTable,gradeWordBank,restoreProfile,updateGame} from '../supabase/functions/equilibria-game/game.mjs';
import {levels as energyLevels,restoreProfile as restoreEnergy} from '../supabase/functions/chemical-energetics-game/game.mjs';
import {aggregateGameStats} from '../supabase/functions/_shared/teacher-game-aggregation.mjs';
import {evaluateExpression,evaluateFraction} from '../states-matter-math.mjs';
const qs=levels.flatMap(l=>l.questions), by=id=>qs.find(q=>q.id===id);
const answer=q=>q.type==='ice_table'?JSON.stringify(Object.fromEntries(Object.entries(q.cellAnswers).map(([id,n])=>[id,String(n)]))):q.type==='word_bank'?JSON.stringify(q.answerOrder):q.type==='numeric'?String(q.numericAnswer):q.answers[0];

test('five missions preserve 100 approved questions, add only two ICE pairs, and do not leak answer keys',()=>{
 assert.deepEqual(levels.map(l=>l.questions.length),[20,20,24,20,20]);
 assert.equal(new Set(qs.map(q=>q.id)).size,104);
 for(let i=1;i<=104;i++)assert.ok(by('eq-'+String(i).padStart(3,'0')));
 for(const [i,l]of levels.entries())for(const q of l.questions){
  assert.ok(l.sections.some(s=>s.id===q.sectionId&&s.studyNotes.length));
  assert.equal(grade(q,answer(q)),true,q.id);
  const safe=publicLevels[i].questions.find(p=>p.id===q.id);
  for(const field of ['answers','answerOrder','numericAnswer','cellAnswers','equivalentGroups','display','note'])assert.equal(safe[field],undefined,q.id+' '+field);
 }
 assert.equal(qs.filter(q=>q.type==='ice_table').length,2);
 assert.ok(!JSON.stringify(levels).match(/\bbar\b/));
});

test('ICE stoichiometry, equilibrium concentration, partial pressure and constants agree',()=>{
 const kc=by('eq-101'),kp=by('eq-103');
 const c=kc.cellAnswers,p=kp.cellAnswers;
 assert.ok(Math.abs(c['c-n2o4']-(.08-.1))<1e-12);
 assert.equal(c['c-no2'],-2*c['c-n2o4']);assert.equal(c['e-no2'],c['c-no2']);
 assert.equal(c['conc-n2o4'],.08/.5);assert.equal(c['conc-no2'],.04/.5);
 assert.equal(by('eq-102').numericAnswer,c['conc-no2']**2/c['conc-n2o4']);
 assert.equal(p['c-so2'],-p['c-so3']);assert.equal(p['c-o2'],-p['c-so3']/2);
 assert.equal(p['e-so2'],2+p['c-so2']);assert.equal(p['e-o2'],1+p['c-o2']);
 const total=p['e-so2']+p['e-o2']+1;
 assert.equal(p['p-so2'],p['e-so2']/total*10);assert.equal(p['p-o2'],p['e-o2']/total*10);assert.equal(p['p-so3'],1/total*10);
 assert.equal(by('eq-104').numericAnswer,p['p-so3']**2/(p['p-so2']**2*p['p-o2']));
 assert.ok(Math.abs(by('eq-059').numericAnswer-(2*(.1-.06))**2/.06)<1e-12);
 assert.equal(by('eq-060').numericAnswer,(2/3*90)**2/(1/3*90));
 assert.equal(grade(by('eq-059'),'0.107'),true);
 assert.equal(grade(by('eq-099'),'0.0800'),true);assert.equal(grade(by('eq-100'),'0.0600'),true);
});

test('ICE tables reject missing, non-numeric or extra cells, and mark each valid cell independently',()=>{
 for(const q of qs.filter(q=>q.type==='ice_table')){
  const correct=JSON.parse(answer(q));
  for(const input of ['null','[]','{}',JSON.stringify({...correct,extra:'0'}),JSON.stringify({...correct,[q.ice.cells[0].id]:'0.1-0.08'})])assert.equal(gradeIceTable(q,input).valid,false);
  const first=q.ice.cells[0].id;const partial=gradeIceTable(q,JSON.stringify({...correct,[first]:'999'}));
  assert.equal(partial.valid,true);assert.equal(partial.correct,false);assert.equal(partial.correctCount,q.ice.cells.length-1);
  assert.ok(partial.results.every(r=>r.label&&r.selected&&r.expected));
 }
 // Accept the equivalent ordering of symmetric word-bank blanks.
 for(const id of ['eq-004','eq-020','eq-069']){
  const q=by(id),swapped=[...q.answerOrder];[swapped[0],swapped[1]]=[swapped[1],swapped[0]];
  assert.equal(gradeWordBank(q,JSON.stringify(swapped)).correct,true);
 }
});

test('full journey saves 104 first attempts, table cells, word-bank gaps and five completions under one student',async()=>{
 let p=restoreProfile(null);p.name='Preview learner';let now=1000;
 assert.equal(updateGame(p,{action:'start',levelId:levels[1].id},now,'locked').status,403);
 for(const [i,l]of levels.entries()){
  const runId='run-'+i;assert.equal(updateGame(p,{action:'start',levelId:l.id},now+=1000,runId).status,200);
  for(const [index,q]of l.questions.entries()){
   let value=answer(q);
   if(q.type==='ice_table'){const cells=JSON.parse(value);cells[q.ice.cells[0].id]='999';value=JSON.stringify(cells);}
   const input={action:'answer',levelId:l.id,runId,index,answer:value};
   const result=updateGame(p,input,now+=2500,'');assert.equal(result.status,200,q.id);
   const length=p.history.length;assert.equal(updateGame(p,input,now,'').unchanged,true);assert.equal(p.history.length,length);
   // Simulate storage roundtrip and a browser reload while a level is still running.
   p=restoreProfile(JSON.parse(JSON.stringify(p)));
  }
  while(p.runs[l.id]){const run=p.runs[l.id],q=l.questions[run.missed[run.index-l.questions.length]];assert.equal(updateGame(p,{action:'answer',levelId:l.id,runId,index:run.index,answer:answer(q)},now+=2000,'').status,200);}
  assert.equal(p.records[l.id].total,l.questions.length);
 }
 assert.equal(p.history.length,104);assert.equal(Object.keys(p.records).length,5);
 assert.ok(p.history.every(h=>h.questionId&&h.at&&h.durationMs>0));
 const iceHistory=p.history.filter(h=>h.questionId==='eq-101'||h.questionId==='eq-103');
 assert.deepEqual(iceHistory.map(h=>h.blankTotal),[5,8]);assert.deepEqual(iceHistory.map(h=>h.blankCorrect),[4,7]);
 const energy=restoreEnergy(null);energy.name='Same learner';energy.records[energyLevels[0].id]={total:20,score:20};
 const db={from:table=>({select:async()=>({error:null,data:[{student_id:7,students:{name:'Same learner',student_no:'LOCAL'},state:table.startsWith('equilibria_')?p:energy}]})})};
 const data=await aggregateGameStats(db,[{id:'chemical_energetics',title:'Chemical Energetics',levels:energyLevels,restore:restoreEnergy},{id:'equilibria',title:'Equilibria',levels,restore:restoreProfile}]);
 assert.equal(data.students.length,1);assert.equal(Object.keys(data.students[0].records).length,6);
 assert.equal(data.levels.filter(l=>l.id.startsWith('equilibria:')).length,5);
 assert.equal(data.students[0].history.length,104);
 const detail=data.students[0].history.find(h=>h.questionId==='eq-101');assert.equal(detail.blankResults[0].correct,false);assert.match(detail.blankResults[0].label,/C \/ mol/);
});

test('calculator handles powers, signs, parentheses and scientific notation; preview never connects to production',()=>{
 assert.equal(evaluateExpression('0.08^2/0.16'),.04);assert.equal(evaluateExpression('(4^2)/(4^2*2)'),.5);
 assert.equal(evaluateExpression('−2×(3+4)'),-14);assert.equal(evaluateExpression('1e-3+2e-3'),.003);
 for(const raw of ['1/0','2+','(4','alert(1)'])assert.equal(evaluateExpression(raw),null);
 const html=readFileSync(new URL('../equilibria.html',import.meta.url),'utf8');assert.ok(html.includes('ice-area'));assert.ok(html.includes('calc-numerator'));assert.ok(html.includes('calc-denominator'));assert.ok(!html.includes('p × V'));
 assert.equal(evaluateFraction('0.0800^2','0.160'),.04);assert.equal(evaluateFraction('4^2','4^2*2'),.5);assert.equal(evaluateFraction('','2'),null);assert.equal(evaluateFraction('1','0'),null);
 const server=readFileSync(new URL('../local-previews/equilibria/serve.mjs',import.meta.url),'utf8');assert.ok(server.includes("'127.0.0.1'"));assert.ok(!server.includes('SUPABASE_SERVICE_ROLE_KEY'));
 const route=readFileSync(new URL('../supabase/functions/equilibria-game/index.ts',import.meta.url),'utf8');assert.ok(route.includes('attachStudent'));assert.ok(!route.includes('preview_jump'));
});

test('ICE Change cells accept either sign or no sign without relaxing E, concentration or partial-pressure marking',()=>{
 for(const q of qs.filter(q=>q.type==='ice_table')){
  const canonical=JSON.parse(answer(q));
  const ids=q.ice.rows.filter(row=>row.kind==='change').flatMap(row=>row.cells.filter(c=>typeof c==='object').map(c=>c.id));
  assert.ok(ids.length>=2);
  for(const sign of ['', '+', '-', '−']){
   const submitted={...canonical};for(const id of ids)submitted[id]=sign+Math.abs(q.cellAnswers[id]);
   const result=gradeIceTable(q,JSON.stringify(submitted));
   assert.equal(result.correct,true,q.id+' '+sign);
   for(const id of ids){const cell=result.results.find(c=>c.id===id);assert.equal(cell.selected,submitted[id]);assert.equal(cell.expected,'±'+Math.abs(q.cellAnswers[id]));}
  }
  for(const cell of q.ice.cells){
   const value=ids.includes(cell.id)?'0.92':String(-Math.abs(q.cellAnswers[cell.id]));
   const result=gradeIceTable(q,JSON.stringify({...canonical,[cell.id]:value}));
   assert.equal(result.correct,false,q.id+' '+cell.id);
   assert.equal(result.correctCount,q.ice.cells.length-1);
  }
 }
});


test('diprotic-acid question assesses full-neutralisation ratio rather than separated curve jumps',()=>{
 const q=by('eq-097');
 assert.equal(q.type,'pair_choice');assert.match(q.prompt,/One mole of a diprotic acid/);
 assert.deepEqual(q.options.map(o=>o.text),['1 mol','2 mol']);
 assert.equal(grade(q,q.options.find(o=>o.text==='2 mol').value),true);
 assert.equal(grade(q,q.options.find(o=>o.text==='1 mol').value),false);
 assert.equal(q.display,'2 mol');
});

test('release includes matching frontend assets, chapter entry and authenticated endpoint registration',()=>{
 for(const name of ['equilibria.html','equilibria.js','equilibria.css'])assert.equal(readFileSync(new URL('../'+name,import.meta.url),'utf8'),readFileSync(new URL('../site/'+name,import.meta.url),'utf8'));
 assert.match(readFileSync(new URL('../site/chemigo.html',import.meta.url),'utf8'),/href="equilibria.html"/);
 assert.match(readFileSync(new URL('../supabase/config.toml',import.meta.url),'utf8'),/\[functions\.equilibria-game\][\s\S]*?verify_jwt = false/);
 const sql=readFileSync(new URL('../supabase/migrations/20261227000000_equilibria_game_profiles.sql',import.meta.url),'utf8');
 assert.match(sql,/enable row level security/);assert.match(sql,/revoke all .* anon, authenticated/);
});
