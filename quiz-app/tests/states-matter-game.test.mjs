import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evaluateExpression, evaluateFraction, parseNumeric, numericCorrect } from '../states-matter-math.mjs';
import { levels, publicLevels, restoreProfile, updateGame, grade } from '../supabase/functions/states-matter-game/game.mjs';
import { aggregateGameStats } from '../supabase/functions/_shared/teacher-game-aggregation.mjs';
const key=q=>q.type==='word_bank'?JSON.stringify(q.answerOrder):q.type==='numeric'?String(q.numericAnswer):q.answers[0];
test('the approved 60 questions retain teaching before each section and no student-facing answer keys',()=>{
 assert.deepEqual(levels.map(l=>l.questions.length),[20,20,20]);
 const ids=new Set();
 for(const [i,l] of levels.entries())for(const q of l.questions){
  assert.ok(!ids.has(q.id));ids.add(q.id);assert.equal(q.number,i*20+l.questions.indexOf(q)+1);
  assert.ok(l.sections.find(s=>s.id===q.sectionId)?.studyNotes.length);assert.ok(q.note);assert.equal(grade(q,key(q)),true,q.id);
  const safe=publicLevels[i].questions.find(x=>x.id===q.id);
  for(const hidden of ['answers','answerOrder','numericAnswer','display','note'])assert.equal(safe[hidden],undefined);
  if(q.type==='pair_choice')assert.equal(q.options.length,2);
  if(q.type==='word_bank'){assert.ok(q.wordBank.length>q.blanks.length);assert.equal(new Set(q.answerOrder).size,q.blanks.length);}
 }
 assert.equal(ids.size,60);
});
test('calculator implements precedence, brackets, signed exponents, EXP and invalid input without eval',()=>{
 for(const [expression,expected] of [['2+3×4',14],['(2+3)×4',20],['2.44e−3',.00244],['250÷10^6',.00025],['−2^2',-4],['2^−3',.125],['100000×0.002493÷(8.31×300)',.1]])assert.equal(evaluateExpression(expression),expected,expression);
 for(const expression of ['1÷0','(2+3','2e−','2+','2..3','alert(1)','2**3','NaN','1e999',''])assert.equal(evaluateExpression(expression),null,expression);
});
test('numeric marking accepts scientific equivalents and reasonable rounding without accepting units or unevaluated expressions',()=>{
 const q=n=>levels.flatMap(l=>l.questions).find(q=>q.number===n);
 assert.equal(parseNumeric('2.50 × 10⁻⁴'),.00025);assert.equal(parseNumeric('2.50e-4'),.00025);
 for(const answer of ['0.000250','2.5e-4','2.50 × 10^-4'])assert.equal(grade(q(40),answer),true);
 for(const answer of ['99700','9.97e4','99720'])assert.equal(grade(q(48),answer),true);
 assert.equal(grade(q(48),'99000'),false);assert.equal(grade(q(48),'99700 Pa'),false);
 assert.equal(grade(q(55),'0.00244'),true);assert.equal(grade(q(56),'86.2'),true);assert.equal(grade(q(59),'15.8'),true);
 assert.equal(numericCorrect(q(42),'0.101'),false);assert.equal(parseNumeric('1/2'),null);
});
test('three levels save all sixty first-pass answers, review misses once and unlock sequentially',async()=>{
 const p=restoreProfile(null);p.name='Test student';let now=1000;
 assert.equal(updateGame(p,{action:'start',levelId:levels[1].id},now,'locked').status,403);
 for(const [i,level] of levels.entries()){
  const started=updateGame(p,{action:'start',levelId:level.id},now+=1000,'run-'+i);assert.equal(started.status,200);
  const first=level.questions[0];let result=updateGame(p,{action:'answer',levelId:level.id,runId:'run-'+i,index:0,answer:'forged'},now+=1000,'');assert.equal(result.status,400);
  for(let index=0;index<20;index++){
   const q=level.questions[index];const answer=index===0?q.options.find(o=>o.value!==q.answers[0]).value:key(q);
   const input={action:'answer',levelId:level.id,runId:'run-'+i,index,answer};
   result=updateGame(p,input,now+=1000,'');assert.equal(result.status,200,q.id);
   const length=p.history.length;assert.equal(updateGame(p,input,now,'').unchanged,true);assert.equal(p.history.length,length);
  }
  assert.equal(p.records[level.id],undefined);assert.deepEqual(p.runs[level.id].missed,[0]);
  result=updateGame(p,{action:'answer',levelId:level.id,runId:'run-'+i,index:20,answer:key(first)},now+=1000,'');
  assert.equal(result.feedback.complete,true);assert.equal(p.records[level.id].score,19);assert.equal(p.records[level.id].total,20);
  assert.equal(p.runs[level.id],undefined);assert.equal(restoreProfile(JSON.parse(JSON.stringify(p))).history.length,(i+1)*20);
 }
 assert.equal(p.history.length,60);assert.ok(p.history.some(h=>h.blankResults?.length));
 const db={from:()=>({select:async()=>({error:null,data:[{student_id:7,students:{name:'Test student'},state:p}]})})};
 const stats=await aggregateGameStats(db,[{id:'states_matter',title:'States of Matter',levels,restore:restoreProfile}]);
 assert.equal(stats.students[0].history.length,60);
 for(const level of levels)assert.equal(stats.students[0].records['states_matter:'+level.id].total,20);
 assert.equal(stats.students[0].history.filter(h=>h.blankResults?.length).length,levels.flatMap(l=>l.questions).filter(q=>q.type==='word_bank').length);

});
test('invalid numeric and incomplete word-bank submissions do not advance, and incorrect gaps retain feedback',()=>{
 const p=restoreProfile(null);p.name='Test';p.records[levels[0].id]={total:20};
 updateGame(p,{action:'start',levelId:levels[1].id},1000,'numeric');p.runs[levels[1].id].index=16;
 const input={action:'answer',levelId:levels[1].id,runId:'numeric',index:16,answer:'not a number'};
 assert.equal(updateGame(p,input,2000,'').status,400);assert.equal(p.runs[levels[1].id].index,16);
 updateGame(p,{action:'start',levelId:levels[0].id},1000,'bank');p.runs[levels[0].id].index=3;
 const q=levels[0].questions[3],cloze={action:'answer',levelId:levels[0].id,runId:'bank',index:3,answer:'["w1"]'};
 assert.equal(updateGame(p,cloze,2000,'').status,400);
 const wrong=q.wordBank.find(w=>!q.answerOrder.includes(w.id)).id;cloze.answer=JSON.stringify([wrong,q.answerOrder[1]]);
 const result=updateGame(p,cloze,2000,'');assert.equal(result.feedback.blankCorrect,1);assert.equal(result.feedback.correct,false);
 assert.equal(p.history.at(-1).blankResults[0].expected,'far');
});
test('the shared teacher aggregation merges States of Matter under the same student and retains numeric, blank and completion results',async()=>{
 const p=restoreProfile(null);p.name='Demo';p.records['particles-pressure']={total:20,score:19};
 p.history=[{levelId:levels[1].id,questionId:'states-40',index:99,answer:'2.50e-4',correct:true,at:100},
 {levelId:levels[0].id,questionId:'states-04',index:3,answer:'1. close; 2. empty space',correct:false,at:101,blankResults:[{id:'1',selected:'close',expected:'far',correct:false}]}];
 const earlier={name:'Earlier',records:{old:{total:1}},history:[]};
 const db={from:table=>({select:async()=>({error:null,data:[{student_id:7,students:{name:'Same student'},state:table==='states_matter_game_profiles'?p:earlier}]})})};
 const data=await aggregateGameStats(db,[{id:'formula',title:'Formula',levels:[{id:'old',title:'Old',questions:[]}],restore:x=>x},{id:'states_matter',title:'States of Matter',levels,restore:restoreProfile}]);
 assert.equal(data.students.length,1);assert.equal(data.levels.length,4);assert.equal(data.levels.slice(1).flatMap(l=>l.questions).length,60);
 assert.equal(data.students[0].records['states_matter:particles-pressure'].total,20);assert.ok(data.students[0].records['formula:old']);
 assert.equal(data.students[0].history[0].index,19);assert.equal(data.students[0].history[0].answer,'2.50e-4');
 assert.equal(data.students[0].history[1].blankResults[0].expected,'far');
 assert.match(data.levels[1].questions[3].prompt,/\(1\) ____/);
});
test('release includes authenticated game assets and unified statistics, without local server controls',()=>{
 const source=readFileSync(new URL('../supabase/functions/states-matter-game/index.ts',import.meta.url),'utf8');
 assert.ok(source.includes('attachStudent'));assert.ok(source.includes('student_course_roster'));assert.ok(!source.includes('preview_jump'));
 const teacher=readFileSync(new URL('../supabase/functions/formula-game/index.ts',import.meta.url),'utf8');assert.ok(teacher.includes('id: "states_matter"'));assert.ok(!teacher.includes('ENABLE_STATES_MATTER_GAME'));
 for(const asset of ['states-matter.html','states-matter.css','states-matter.js','states-matter-math.mjs'])assert.equal(readFileSync(new URL('../site/'+asset,import.meta.url),'utf8'),readFileSync(new URL('../'+asset,import.meta.url),'utf8'));
 assert.ok(readFileSync(new URL('../site/chemigo.html',import.meta.url),'utf8').includes('href="states-matter.html"'));
});

test('fraction calculator groups both fields and handles incomplete and zero denominators',()=>{
 assert.equal(evaluateFraction('100000 × 0.002493','8.31 × 300'),0.1);
 assert.equal(evaluateFraction('2+3','4+6'),0.5);
 assert.equal(evaluateFraction('1e5 × 72.5e-6','8.31 × 358'),100000*72.5e-6/(8.31*358));
 assert.equal(evaluateFraction('−6','2×3'),-1);
 for(const [top,bottom] of [['','2'],['2',''],['2','0'],['2','3−3'],['2+','3'],['1e999','2']])assert.equal(evaluateFraction(top,bottom),null);
});
