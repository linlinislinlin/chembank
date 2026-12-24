import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { levels, publicLevels, restoreProfile, updateGame, grade, gradeWordBank, rankUnit } from '../supabase/functions/ionisation-game/game.mjs';
import { ionisationLevels, radiusLevels } from '../supabase/functions/ionisation-game/questions.mjs';
import { levels as originalRadiusLevels } from '../supabase/functions/atomic-size-game/questions.mjs';
const questions=levels.flatMap(l=>l.questions);
const answerFor=q=>q.type==='word_bank'?JSON.stringify(q.answerOrder):q.answers[0];

test('combined route preserves 70 radius questions before 72 IE questions without leaking answer metadata',()=>{
 assert.equal(levels.length,6);
 assert.deepEqual(levels.map(l=>l.questions.length),[24,24,22,24,24,24]);
 assert.equal(questions.length,142);
 assert.deepEqual(radiusLevels.flatMap(l=>l.questions).map(q=>q.id),originalRadiusLevels.flatMap(l=>l.questions).map(q=>q.id));
 assert.deepEqual([...new Set(ionisationLevels.flatMap(l=>l.syllabus))].sort(),[1,2,3,4,5,6,7,8]);
 assert.equal(new Set(questions.map(q=>q.id)).size,142);
 assert.equal(questions.filter(q=>q.type==='word_bank').length,8);
 assert.equal(questions.filter(q=>q.type==='short_answer').length,0);
 for(const [i,l] of levels.entries()){
  for(const [j,q] of l.questions.entries()){
   assert.ok(l.sections.some(section=>section.id===q.sectionId));
   const safe=publicLevels[i].questions[j];
   for(const key of ['answers','answerOrder','display','note','markingPoints','data','comparison','electronCount','isoelectronicCheck'])assert.equal(safe[key],undefined);
   assert.equal(grade(q,answerFor(q)),true,q.id);
   assert.equal(grade(q,'I do not know'),false,q.id);
   if(q.type!=='word_bank')for(const answer of q.answers)assert.equal(grade(q,answer),true,q.id);
  }
 }
 const positive=questions.find(q=>q.id==='ie-meaning-07');
 assert.equal(grade(positive,'positive'),true);assert.equal(grade(positive,'endothermic'),true);
 const equation=questions.find(q=>q.type==='equation');
 assert.equal(grade(equation,'Na+(g) -> Na2+(g) + e-'),true);
 assert.equal(grade(equation,'Na(g) -> Na2+(g) + 2e-'),false);
 assert.equal(grade(equation,'Na+(aq) -> Na2+(aq) + e-'),false);
});

test('word-bank questions mark each placement, reject incomplete or forged choices, and include distractors',()=>{
 for(const q of questions.filter(q=>q.type==='word_bank')){
  const words=new Map(q.wordBank.map(w=>[w.id,w.text]));
  assert.equal(words.size,q.wordBank.length);
  assert.equal(new Set(q.answerOrder).size,q.blanks.length);
  assert.ok(q.wordBank.length>=q.blanks.length+2);
  assert.deepEqual([...q.steps.join(' ').matchAll(/\{\{(\d+)\}\}/g)].map(m=>m[1]),q.blanks.map(b=>b.id));
  const right=gradeWordBank(q,JSON.stringify(q.answerOrder));
  assert.equal(right.correct,true);assert.equal(right.correctCount,q.blanks.length);
  const swapped=q.answerOrder.slice();[swapped[0],swapped[1]]=[swapped[1],swapped[0]];
  const partial=gradeWordBank(q,JSON.stringify(swapped));
  assert.equal(partial.valid,true);assert.equal(partial.correct,false);assert.equal(partial.correctCount,q.blanks.length-2);
  assert.equal(partial.results[0].expected,words.get(q.answerOrder[0]));
  const distractor=q.wordBank.find(w=>!q.answerOrder.includes(w.id));
  const wrong=q.answerOrder.slice();wrong[0]=distractor.id;
  assert.equal(gradeWordBank(q,JSON.stringify(wrong)).correctCount,q.blanks.length-1);
  for(const bad of ['garbage',JSON.stringify([]),JSON.stringify(q.answerOrder.map(()=>q.answerOrder[0])),JSON.stringify(q.answerOrder.map(()=>'forged'))])assert.equal(gradeWordBank(q,bad).valid,false);
 }
});

test('six levels save every answer, review misses, unlock in order and retain per-blank feedback',()=>{
 const p=restoreProfile(null);let now=0;
 const send=input=>updateGame(p,input,now+=1000,'run-'+input.levelId);
 assert.equal(send({action:'start',levelId:levels[0].id}).status,400);
 assert.equal(send({action:'nickname',nickname:'Demo Radius IE'}).status,200);
 assert.equal(send({action:'start',levelId:levels[1].id}).status,403);
 for(const l of levels){
  assert.equal(send({action:'start',levelId:l.id}).status,200);
  const input=(index,answer)=>({action:'answer',levelId:l.id,runId:'run-'+l.id,index,answer});
  for(const [i,q] of l.questions.entries()){
   const answer=i===1?(['mcq','pair_choice'].includes(q.type)?q.options.find(o=>o.value!==q.answers[0]).value:'wrong'):answerFor(q);
   const response=send(input(i,answer));assert.equal(response.status,200,q.id);
   const before=p.history.length;
   assert.equal(send(input(i,answer)).unchanged,true);assert.equal(p.history.length,before);
   if(q.type==='word_bank'){
    assert.equal(response.feedback.blankCorrect,q.blanks.length);assert.equal(response.feedback.correct,true);
    assert.equal(p.history.at(-1).blankTotal,q.blanks.length);
    assert.ok(p.history.at(-1).answer.includes('1. '));assert.equal(p.history.at(-1).assessment,'automatic');
   }
  }
  assert.equal(p.records[l.id],undefined);
  const total=l.questions.length;
  assert.equal(p.runs[l.id].index,total);
  const response=send(input(total,answerFor(l.questions[1])));
  assert.equal(response.feedback.complete,true);assert.equal(p.records[l.id].total,total);
  assert.equal(p.records[l.id].gradedTotal,total);assert.equal(p.records[l.id].score,total-1);
 }
 assert.equal(p.history.length,142);
 const [rank]=rankUnit([['1',p]]);
 assert.equal(rank.total,142);assert.equal(rank.gradedTotal,142);assert.equal(rank.score,136);
});

test('wrong word placement is reviewable; invalid submissions never advance progress',()=>{
 const p=restoreProfile(null);p.name='Demo';const l=ionisationLevels[0];
 for(const prior of levels.slice(0,3))p.records[prior.id]={total:prior.questions.length};
 updateGame(p,{action:'start',levelId:l.id},1000,'run');
 const q=l.questions[7];p.runs[l.id].index=7;
 const send=answer=>updateGame(p,{action:'answer',levelId:l.id,runId:'run',index:7,answer},2000,'unused');
 assert.equal(send('[]').status,400);assert.equal(p.runs[l.id].index,7);assert.equal(p.history.length,0);
 const chosen=q.answerOrder.slice();chosen[0]=q.wordBank.find(w=>!q.answerOrder.includes(w.id)).id;
 const result=send(JSON.stringify(chosen));assert.equal(result.feedback.correct,false);
 assert.equal(result.feedback.blankCorrect,q.blanks.length-1);assert.deepEqual(p.runs[l.id].missed,[7]);
});

test('release includes the game assets and signed-in route without enabling preview actions on the server',()=>{
 for(const file of ['ionisation.html','ionisation.js','ionisation.css'])assert.ok(fs.existsSync(new URL('../site/'+file,import.meta.url)));
 assert.ok(fs.readFileSync(new URL('../chemigo.html',import.meta.url),'utf8').includes('href="ionisation.html"'));
 const endpoint=fs.readFileSync(new URL('../supabase/functions/ionisation-game/index.ts',import.meta.url),'utf8');
 assert.ok(!endpoint.includes('ENABLE_IONISATION_GAME'));assert.ok(!endpoint.includes('preview_jump'));assert.ok(endpoint.includes('attachStudent(db, input)'));
});

test('two-particle radius questions have exactly two valid answers to choose from and reject a third choice',()=>{
 const l=radiusLevels[0],q=l.questions.find(q=>q.prompt==='Which has the smaller radius: O or S?');
 assert.equal(q.type,'pair_choice');assert.deepEqual(q.options.map(o=>o.value),['O','S']);
 const p=restoreProfile(null);p.name='Local demo';
 updateGame(p,{action:'start',levelId:l.id},1000,'pair');
 p.runs[l.id].index=l.questions.indexOf(q);
 const send=answer=>updateGame(p,{action:'answer',levelId:l.id,runId:'pair',index:p.runs[l.id].index,answer},2000,'unused');
 const before=p.runs[l.id].index;assert.equal(send('They have the same radius.').status,400);assert.equal(p.runs[l.id].index,before);
 const result=send('O');assert.equal(result.feedback.correct,true);assert.equal(p.history.at(-1).answer,'O');
});

test('all eight IE comparisons offer only their two elements and validate the same scientific answers',()=>{
 const comparisons=ionisationLevels.flatMap(l=>l.questions).filter(q=>/^Which has the (higher|lower) IE₁:/.test(q.prompt));
 assert.equal(comparisons.length,8);
 const expected={'ie-across-04':'Mg','ie-across-05':'P','ie-down-04':'Li','ie-down-05':'Ca','ie-subshell-dip-03':'B','ie-subshell-dip-05':'Mg','ie-pairing-dip-03':'O','ie-pairing-dip-05':'P'};
 for(const q of comparisons){
  const pair=q.prompt.match(/IE₁: (\w+) or (\w+)\?/);
  assert.equal(q.type,'pair_choice');assert.deepEqual(q.options.map(o=>o.value),pair.slice(1));
  assert.equal(q.options.length,2);assert.equal(q.display,expected[q.id]);
  assert.equal(grade(q,q.display),true);assert.equal(grade(q,q.options.find(o=>o.value!==q.display).value),false);
  assert.ok(!q.prompt.includes('____'));
 }
});
