import assert from 'node:assert/strict';
import test from 'node:test';
import { levels, publicLevels, restoreProfile, updateGame, grade, rankUnit } from '../supabase/functions/ionisation-game/game.mjs';

const questions=levels.flatMap(l=>l.questions);
test('64 focused questions cover all IE outcomes and keep answers off the public question bank',()=>{
 assert.equal(levels.length,8);assert.equal(questions.length,64);
 assert.deepEqual([...new Set(levels.flatMap(l=>l.syllabus))].sort(),[1,2,3,4,5,6,7,8]);
 assert.equal(new Set(questions.map(q=>q.id)).size,64);
 for(const [i,l] of levels.entries()){
  assert.equal(l.questions.length,8);assert.ok(l.studyNotes.length>=2);
  assert.deepEqual(l.questions.slice(0,3).map(q=>q.teachingStep),[1,2,3]);
  for(const [j,q] of l.questions.entries()){
   const safe=publicLevels[i].questions[j];
   for(const key of ['answers','display','note','markingPoints','data'])assert.equal(safe[key],undefined);
   if(q.type==='short_answer'){assert.ok(q.markingPoints.length>=2);assert.equal(grade(q,'Any thoughtful explanation.'),null);}
   else {for(const answer of q.answers)assert.equal(grade(q,answer),true,q.id);assert.equal(grade(q,'I do not know'),false,q.id);}
  }
 }
 const dataQuestion=questions.find(q=>q.data?.totalElectrons===12);
 assert.equal(dataQuestion.data.shellArrangement.reduce((a,b)=>a+b),12);
 assert.equal(grade(dataQuestion,'1s^2 2s^2 2p^6 3s^2'),true);
 const equation=questions.find(q=>q.type==='equation');
 assert.equal(grade(equation,'Na+(g) -> Na2+(g) + e-'),true);
 assert.equal(grade(equation,'Na(g) -> Na2+(g) + 2e-'),false);
 assert.equal(grade(equation,'Na+(aq) -> Na2+(aq) + e-'),false);
});

test('all eight levels save typed work, exclude short answers from scores, review misses and unlock in order',()=>{
 const p=restoreProfile(null);let now=0;
 const send=input=>updateGame(p,input,now+=1000,'run-'+input.levelId);
 assert.equal(send({action:'start',levelId:levels[0].id}).status,400);
 assert.equal(send({action:'nickname',nickname:'Demo IE'}).status,200);
 assert.equal(send({action:'start',levelId:levels[1].id}).status,403);
 for(const l of levels){
  assert.equal(send({action:'start',levelId:l.id}).status,200);
  const input=(index,answer)=>({action:'answer',levelId:l.id,runId:'run-'+l.id,index,answer});
  for(const [i,q] of l.questions.entries()){
   const answer=q.type==='short_answer'?'A short explanation in my own words.':i===1?(q.type==='mcq'?q.options.find(o=>o.value!==q.answers[0]).value:'wrong'):q.answers[0];
   const response=send(input(i,answer));
   assert.equal(response.status,200,q.id);
   const before=p.history.length;
   assert.equal(send(input(i,answer)).unchanged,true);
   assert.equal(p.history.length,before);
   if(q.type==='short_answer'){
    assert.equal(response.feedback.correct,null);
    assert.equal(p.history.at(-1).correct,null);
    assert.deepEqual(response.feedback.markingPoints,q.markingPoints);
   }
  }
  assert.equal(p.records[l.id],undefined,'a miss must be reviewed before completion');
  assert.equal(p.runs[l.id].index,8);
  const response=send(input(8,l.questions[1].answers[0]));
  assert.equal(response.feedback.complete,true);
  assert.equal(p.records[l.id].total,8);
  assert.equal(p.records[l.id].gradedTotal,7);
  assert.equal(p.records[l.id].score,6);
  assert.equal(p.runs[l.id],undefined);
 }
 assert.equal(p.history.length,64);
 const [rank]=rankUnit([['1',p]]);
 assert.equal(rank.total,64);assert.equal(rank.gradedTotal,56);assert.equal(rank.score,48);
 assert.equal(p.history.filter(h=>h.correct===null).length,8);
});

test('invalid input and stale runs cannot skip a question or change history',()=>{
 const p=restoreProfile(null);p.name='Demo';const l=levels[0];
 updateGame(p,{action:'start',levelId:l.id},1000,'run');
 const send=(index,answer)=>updateGame(p,{action:'answer',levelId:l.id,runId:'run',index,answer},2000,'unused');
 assert.equal(send(1,'gaseous').status,409);
 assert.equal(send(0,'invalid-choice').status,400);
 assert.equal(send(0,' ').status,400);
 assert.equal(p.history.length,0);assert.equal(p.runs[l.id].index,0);
 const restored=restoreProfile(p);restored.runs[l.id].index=99;assert.equal(p.runs[l.id].index,0);
});
