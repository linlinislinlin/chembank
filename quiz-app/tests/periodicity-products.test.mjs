import test from 'node:test';
import assert from 'node:assert/strict';
import '../predict-products-data.js';
import {updateGame} from '../supabase/functions/formula-game/game.mjs';
const {levels,grade}=globalThis.ChemingoPeriodicity;
function permutations(items){return items.length<2?[items]:items.flatMap((item,i)=>permutations(items.filter((_,j)=>j!==i)).map(rest=>[item,...rest]));}
for(const [reactants,products] of [['CaCO₃ + H₂SO₄',['CaSO₄','H₂O','CO₂']],['SrCO₃ + HCl',['SrCl₂','H₂O','CO₂']]]){
 test(reactants+' accepts every product order and mixed ordinary/subscript digits',()=>{
  const q=levels.flatMap(l=>l.questions).find(q=>q.prompt===reactants);assert.ok(q);
  for(const order of permutations(products))for(const separator of [' + ','+',' and ', ', ', '，', '；']){
   const variants=[order,order.map(p=>p.replace(/[₀-₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)))),order.map((p,i)=>i===0?p.replace(/[₀-₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c))):p)];
   for(const parts of variants)assert.equal(grade(q,parts.join(separator)),true,parts.join(separator));
  }
  assert.equal(grade(q,products.map((p,i)=>p+['(s)','(l)','(g)'][i]).reverse().join(' + ')),true);
  for(const wrong of [products.slice(0,2).join(' + '),[...products,'H₂'].join(' + '),[products[0],products[1],products[1]].join(' + ')])assert.equal(grade(q,wrong),false,wrong);
 });
}
test('server-side answer saving uses the same unordered marking as local practice',()=>{
 const level=levels.find(l=>l.questions.some(q=>q.prompt==='SrCO₃ + HCl'));
 const index=level.questions.findIndex(q=>q.prompt==='SrCO₃ + HCl');
 const p={name:'Test',records:{},runs:{[level.id]:{id:'run',index,score:0,elapsed:0,startedAt:1000}},history:[]};
 for(const l of levels.slice(0,levels.indexOf(level)))p.records[l.id]={total:l.questions.length};
 const result=updateGame(p,{action:'answer',levelId:level.id,runId:'run',index,answer:'CO₂ + SrCl2 + H₂O'},2000,'run',levels,grade);
 assert.equal(result.feedback.correct,true);assert.equal(p.history[0].correct,true);assert.equal(p.history[0].answer,'CO₂ + SrCl2 + H₂O');
});

test('formula subscripts remain distinct from ionic charges',()=>{
 assert.equal(grade({correct:'O²⁻'},'O₂⁻'),false);
 assert.equal(grade({correct:'O₂⁻'},'O₂⁻'),true);
 assert.equal(grade({correct:'Ca²⁺ + SO₄²⁻'},'SO₄²⁻ + Ca2+'),true);
});
