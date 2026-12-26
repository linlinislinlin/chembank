import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {evaluateFraction,parseNumeric} from '../states-matter-math.mjs';
import {levels,publicLevels,grade,restoreProfile,updateGame} from '../supabase/functions/chemical-energetics-game/game.mjs';
import {aggregateGameStats} from '../supabase/functions/_shared/teacher-game-aggregation.mjs';
const questions=levels.flatMap(l=>l.questions),at=n=>questions.find(q=>q.number===n);
const answer=q=>q.type==='word_bank'?JSON.stringify(q.answerOrder):q.type==='numeric'?String(q.numericAnswer):q.answers[0];
function wrong(q){if(q.type==='word_bank')return JSON.stringify([...q.answerOrder].reverse());if(q.type==='numeric')return String(q.numericAnswer+100);return q.options.find(o=>o.value!==q.answers[0]).value;}
test('approved bank has four ordered missions, eighty-one stable IDs and teaching before each topic',()=>{
 assert.deepEqual(levels.map(l=>l.questions.length),[20,21,20,20]);
 assert.equal(new Set(questions.map(q=>q.id)).size,81);
 assert.deepEqual(questions.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:81},(_,i)=>i+1));
 for(const [i,l]of levels.entries())for(const q of l.questions){
  assert.ok(l.sections.find(s=>s.id===q.sectionId)?.studyNotes.length,q.id);assert.ok(q.note);assert.equal(grade(q,answer(q)),true,q.id);
  const safe=publicLevels[i].questions.find(x=>x.id===q.id);
  for(const field of ['answers','answerOrder','numericAnswer','display','note'])assert.equal(safe[field],undefined);
  if(q.type==='word_bank'){assert.ok(q.wordBank.length>q.blanks.length);for(const b of q.blanks)assert.ok(q.steps.join(' ').includes('{{'+b.id+'}}'));}
 }
});
test('activation-energy revision uses the forward barrier and formation-data question has its own teaching section',()=>{
 assert.match(at(12).prompt,/forward activation energy/);assert.equal(at(12).numericAnswer,at(12).figure.peak-at(12).figure.reactants);assert.equal(at(12).numericAnswer,120);
 assert.ok(!questions.some(q=>/reverse activation energy/i.test(q.prompt)));
 assert.match(at(49).prompt,/standard enthalpies of formation, ΔfH°/);
 assert.notEqual(at(48).sectionId,at(49).sectionId);
 assert.equal(at(47).options.find(o=>o.value===at(47).answers[0]).text,'−394 − (−283)');
 assert.match(levels[2].sections.find(s=>s.id===at(48).sectionId).studyNotes[0].body,/COMBUSTION/);
 assert.match(levels[2].sections.find(s=>s.id===at(49).sectionId).studyNotes[0].title,/formation data/);
});
test('calorimetry, sign, Hess and bond arithmetic agree with independent equations',()=>{
 const expected=new Map([[8,80-120],[11,180-100],[12,180-60],[25,100*4.18*6],[27,1*.050],[29,-2.508/.05],[30,-50*4.18*6.8/1000/.025],[31,200*4.18*10],[32,.460/46],[33,-8.36/.01],[38,26.8-20],[39,(.5+.5)/16*100],[40,32/217*100],[43,-(-92)],[44,2*(-92)],[45,-92/2],[46,-120+35],[48,-394-(-283)],[51,-394+2*(-286)],[52,(-394+2*(-286))-(-75)],[55,-394+2*(-286)-(-726)],[56,-17-(-195)],[58,-67-(+11.3)],[60,-394-(-111)],[70,436+244],[71,2*431],[72,436+244-2*431],[77,4*413+2*498],[78,2*805+4*464],[79,4*413+2*498-(2*805+4*464)]]);
 for(const [n,result]of expected)if(at(n).type==='numeric')assert.ok(Math.abs(at(n).numericAnswer-result)<1e-9,'question '+n);
 for(const [n,value]of [[25,'2510'],[30,'-56.8'],[40,'14.7'],[58,'-78.3']])assert.equal(grade(at(n),value),true);
 assert.equal(grade(at(39),'0.0625'),false);
 assert.equal(evaluateFraction('−50×4.18×6.8','1000×0.025'),at(30).numericAnswer);
 assert.equal(evaluateFraction('−2.508','0.0500'),-50.16);
 assert.equal(evaluateFraction('1','0'),null);assert.equal(parseNumeric('2.51 × 10³'),2510);
});
test('all four missions persist, review misses once and aggregate eighty-one attempts with every blank result and completion',async()=>{
 const p=restoreProfile(null);p.name='Test student';let now=0;
 assert.equal(updateGame(p,{action:'start',levelId:levels[1].id},1000,'locked').status,403);
 for(const [position,l]of levels.entries()){
  const id='run-'+position;assert.equal(updateGame(p,{action:'start',levelId:l.id},now+=1000,id).status,200);
  const numeric=l.questions.find(q=>q.type==='numeric');
  for(let i=0;i<l.questions.length;i++){
   const q=l.questions[i],value=i===0||q===numeric?wrong(q):answer(q),input={action:'answer',levelId:l.id,runId:id,index:i,answer:value};
   const result=updateGame(p,input,now+=1000,'');assert.equal(result.status,200,q.id);
   const count=p.history.length;assert.equal(updateGame(p,input,now,'').unchanged,true);assert.equal(p.history.length,count);
  }
  assert.equal(p.records[l.id],undefined);assert.equal(p.runs[l.id].missed.length,2);
  while(p.runs[l.id]){const run=p.runs[l.id],q=l.questions[run.missed[run.index-l.questions.length]];assert.equal(updateGame(p,{action:'answer',levelId:l.id,runId:id,index:run.index,answer:answer(q)},now+=1000,'').status,200);}
  assert.equal(p.records[l.id].total,l.questions.length);assert.equal(p.records[l.id].score,l.questions.length-2);
  assert.equal(restoreProfile(JSON.parse(JSON.stringify(p))).history.length,levels.slice(0,position+1).reduce((n,l)=>n+l.questions.length,0));
 }
 assert.equal(p.history.length,81);
 const db={from:()=>({select:async()=>({error:null,data:[{student_id:7,students:{name:'Same student'},state:p}]})})};
 const data=await aggregateGameStats(db,[{id:'chemical_energetics',title:'Chemical Energetics',levels,restore:restoreProfile}]);
 assert.equal(data.levels.length,4);assert.equal(data.levels.flatMap(l=>l.questions).length,81);assert.equal(data.students[0].history.length,81);
 for(const l of levels)assert.equal(data.students[0].records['chemical_energetics:'+l.id].total,l.questions.length);
 const blankHistory=data.students[0].history.filter(h=>h.blankResults);assert.equal(blankHistory.length,questions.filter(q=>q.type==='word_bank').length);
 assert.ok(blankHistory.every(h=>h.blankResults.every(b=>typeof b.correct==='boolean'&&b.selected&&b.expected)));
});
test('invalid numeric and word-bank submissions never advance and production assets preserve the ordinary calculator',()=>{
 const p=restoreProfile(null);p.name='Demo';updateGame(p,{action:'start',levelId:levels[0].id},1000,'run');
 p.runs[levels[0].id].index=5;
 for(const value of ['["w1"]','["w1","w1"]','["unknown","w2"]'])assert.equal(updateGame(p,{action:'answer',levelId:levels[0].id,runId:'run',index:5,answer:value},2000,'').status,400);
 assert.equal(p.runs[levels[0].id].index,5);
 p.runs[levels[0].id].index=7;assert.equal(updateGame(p,{action:'answer',levelId:levels[0].id,runId:'run',index:7,answer:'80-120'},2000,'').status,400);
 assert.equal(p.runs[levels[0].id].index,7);
 const html=readFileSync(new URL('../chemical-energetics.html',import.meta.url),'utf8');
 assert.ok(!html.includes('calc-numerator'));assert.ok(!html.includes('calc-denominator'));assert.ok(!html.includes('calc-fraction-mode'));assert.ok(html.includes('calculator-keys'));
 assert.ok(!html.includes('pV = nRT'));assert.ok(existsSync(new URL('../site/chemical-energetics.html',import.meta.url)));
 const route=readFileSync(new URL('../supabase/functions/chemical-energetics-game/index.ts',import.meta.url),'utf8');assert.ok(route.includes('attachStudent'));assert.ok(!route.includes('preview_jump'));
});

test('independent calorimetry challenge includes no worked substitution and marks the final signed value',()=>{const q=at(81);assert.ok(Math.abs(q.numericAnswer-(-150*4.18*(35-20)/1000/(.460/46)))<1e-9);assert.equal(grade(q,'-941'),true);assert.equal(grade(q,'941'),false);assert.ok(!q.prompt.includes('q ='));});
