import assert from 'node:assert/strict';
import test from 'node:test';
import { levels, metadata } from '../supabase/functions/atomic-size-game/questions.mjs';

const protonNumbers = { Li:3, Be:4, B:5, C:6, N:7, O:8, F:9, Na:11, Mg:12, Al:13, Si:14, P:15, S:16, Cl:17, K:19, Ca:20, Br:35, Rb:37, Sr:38, I:53 };
const periods = { Li:2, Be:2, B:2, C:2, N:2, O:2, F:2, Na:3, Mg:3, Al:3, Si:3, P:3, S:3, Cl:3, K:4, Ca:4, Br:4, Rb:5, Sr:5, I:5 };
const groups = [['Li','Na','K','Rb'],['Be','Mg','Ca','Sr'],['F','Cl','Br','I'],['O','S']];
const questions = levels.flatMap(level => level.questions);
const shells = electrons => electrons <= 2 ? 1 : electrons <= 10 ? 2 : electrons <= 18 ? 3 : electrons <= 36 ? 4 : 5;
function validateSpecies(s) {
  assert.equal(s.protons, protonNumbers[s.element]);
  assert.equal(s.electrons, s.protons - s.charge);
  const match = s.symbol.match(/([¹²³⁴⁵⁶⁷⁸⁹]?)([⁺⁻])$/);
  const parsedCharge = match ? (match[2] === '⁺' ? 1 : -1) * (match[1] ? '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(match[1]) : 1) : 0;
  assert.equal(s.charge, parsedCharge);
}
function larger(a,b,rule) {
  if (rule === 'atomic-group' || rule === 'ionic-group') {
    assert.ok(groups.some(group => group.includes(a.element) && group.includes(b.element)));
    assert.equal(a.charge,b.charge);
    if(rule === 'atomic-group') assert.equal(a.charge,0);
    return periods[a.element] > periods[b.element] ? a : b;
  }
  if (rule === 'atomic-period') {
    assert.equal(a.charge,0); assert.equal(b.charge,0);
    assert.equal(periods[a.element],periods[b.element]);
    return a.protons < b.protons ? a : b;
  }
  if (rule === 'own-ion') {
    assert.equal(a.element,b.element);
    assert.ok(a.charge === 0 || b.charge === 0);
    return a.electrons > b.electrons ? a : b;
  }
  if (rule === 'isoelectronic') {
    assert.equal(a.electrons,b.electrons);
    return a.protons < b.protons ? a : b;
  }
  if (rule === 'shell-count') {
    assert.notEqual(shells(a.electrons),shells(b.electrons));
    return shells(a.electrons) > shells(b.electrons) ? a : b;
  }
  assert.fail('Unrecognised comparison rule: '+rule);
}

test('bank has stable unique IDs, valid keys, ordered teaching and practice for every level', () => {
  assert.equal(metadata.status,'question-bank-draft');
  assert.equal(levels.length,7);
  assert.equal(questions.length,70);
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  assert.equal(new Set(levels.map(l=>l.id)).size,levels.length);
  for(const level of levels) {
    assert.equal(level.questions.length,10);
    assert.ok(level.studyNotes.length >= 2);
    const guides=level.questions.filter(q=>q.teachingStep);
    assert.deepEqual(guides.map(q=>q.teachingStep),guides.map((_,i)=>i+1));
    assert.ok(level.questions.slice(0,guides.length).every(q=>q.phase==='guided'));
    assert.ok(level.questions.slice(guides.length).every(q=>q.phase==='practice'));
    for(const q of level.questions) {
      assert.ok(q.note.length > 30);
      if (q.type === 'text') {
        assert.equal(q.options, undefined);
        assert.ok(q.answers.includes(q.display));
        assert.ok(q.prompt.endsWith(' ____'));
        assert.ok(q.answers.every(answer => !/^[abcd]$/.test(answer)));
        const plain = q.display.replace(/[¹²³⁴⁵⁶⁷⁸⁹]/g, c => String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)))
          .replace(/⁺/g, '+').replace(/⁻/g, '-');
        assert.ok(q.answers.includes(plain));
        assert.ok(q.answers.includes(plain.replace(/(\d*[+-])$/, '^$1')));
      } else {
        assert.equal(q.answers.length,1);
        assert.equal(q.options.find(o=>o.value===q.answers[0])?.text,q.display);
        assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);
      }
      if (q.phase === 'practice' && q.comparison?.larger) assert.equal(q.type, 'pair_choice');
      if(q.type==='pair_choice'){assert.equal(q.options.length,2);assert.ok(!q.prompt.includes('____'));}
    }
  }
});

test('electron counts, isoelectronic classification and every comparison follow independent chemistry rules', () => {
  for(const q of questions) {
    if(q.electronCount) {
      validateSpecies(q.electronCount);
      assert.equal(Number(q.display),q.electronCount.electrons);
    }
    if(q.isoelectronicCheck) {
      q.isoelectronicCheck.forEach(validateSpecies);
      assert.equal(q.display,q.isoelectronicCheck[0].electrons===q.isoelectronicCheck[1].electrons?'Yes':'No');
    }
    if(!q.comparison)continue;
    const c=q.comparison;
    c.species.forEach(validateSpecies);
    if(c.larger) {
      const expected=larger(...c.species,c.rule).symbol;
      assert.equal(c.larger,expected,q.id);
      const smaller=c.species.find(s=>s.symbol!==expected).symbol;
      assert.equal(q.display,q.prompt.includes('smaller radius')?smaller:expected,q.id);
    }else{
      const ordered=c.descending.map(id=>c.species.find(s=>s.symbol===id));
      for(let i=0;i<ordered.length-1;i++)assert.equal(larger(ordered[i],ordered[i+1],c.rule).symbol,ordered[i].symbol,q.id);
      const smallestFirst=q.prompt.includes('smallest to largest');
      assert.equal(q.display,(smallestFirst?[...c.descending].reverse():c.descending).join(smallestFirst?' < ':' > '),q.id);
    }
  }
});
