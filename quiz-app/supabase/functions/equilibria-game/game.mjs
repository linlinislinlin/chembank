import { numericCorrect, parseNumeric } from '../../../states-matter-math.mjs';
import { levels } from './questions.mjs';
export { levels };
export const CONTENT_VERSION = 1;
export const publicLevels = levels.map(({ questions, ...level }) => ({
  ...level, questions: questions.map(({ answers, answerOrder, display, note, markingPoints, data, comparison, electronCount, isoelectronicCheck, numericAnswer, conversion, cellAnswers, equivalentGroups, ...safe }) => safe),
}));
export function restoreProfile(raw) {
  if (!raw || raw.contentVersion !== CONTENT_VERSION) return { contentVersion: CONTENT_VERSION, name: '', records: {}, runs: {}, history: [] };
  return { ...raw, records: { ...raw.records }, runs: structuredClone(raw.runs || {}), history: Array.isArray(raw.history) ? raw.history.slice() : [] };
}
function normalize(value) {
  return value.trim().toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)))
    .replace(/[⁺＋]/g, '+').replace(/[⁻−–]/g, '-').replace(/→|⟶|⟹/g, '->').replace(/\^/g, '').replace(/\s+/g, '');
}
export function gradeWordBank(question, answer) {
  let selection;
  try { selection = JSON.parse(answer); } catch { return { valid: false }; }
  const words = new Map(question.wordBank.map(word => [word.id, word.text]));
  if (!Array.isArray(selection) || selection.length !== question.blanks.length ||
      selection.some(id => typeof id !== 'string' || !words.has(id)) ||
      new Set(selection).size !== selection.length) return { valid: false };
  const results = question.blanks.map((blank, i) => ({
    id: blank.id, selected: words.get(selection[i]), expected: words.get(question.answerOrder[i]),
    correct: selection[i] === question.answerOrder[i] || (question.equivalentGroups || []).some(group => group.includes(question.answerOrder[i]) && group.includes(selection[i])),
  }));
  const correctCount = results.filter(result => result.correct).length;
  return { valid: true, results, correctCount, total: results.length, correct: correctCount === results.length };
}
export function gradeIceTable(question, answer) {
  let selected;
  try { selected = JSON.parse(answer); } catch { return { valid:false }; }
  const cells = question.ice.cells;
  if (!selected || typeof selected !== 'object' || Array.isArray(selected) ||
      Object.keys(selected).length !== cells.length || cells.some(cell => typeof selected[cell.id] !== 'string' || parseNumeric(selected[cell.id]) === null)) return { valid:false };
  // Only the Change row is marked by magnitude. Preserve the submitted sign in history.
  const changeIds = new Set(question.ice.rows.filter(row => row.kind === 'change')
    .flatMap(row => row.cells.filter(cell => typeof cell === 'object').map(cell => cell.id)));
  const results = cells.map(cell => {
    const expected = question.cellAnswers[cell.id], magnitudeOnly = changeIds.has(cell.id);
    return { id:cell.id, label:cell.label, selected:selected[cell.id],
      expected:magnitudeOnly ? '±' + Math.abs(expected) : String(expected),
      correct:numericCorrect({numericAnswer:magnitudeOnly ? Math.abs(expected) : expected},
        magnitudeOnly ? String(Math.abs(parseNumeric(selected[cell.id]))) : selected[cell.id]) };
  });
  const correctCount = results.filter(r => r.correct).length;
  return { valid:true, results, correctCount, total:cells.length, correct:correctCount === cells.length };
}
export function grade(question, answer) {
  if (question.type === 'ice_table') return gradeIceTable(question, answer).correct === true;
  if (question.type === 'numeric') return numericCorrect(question, answer);
  if (question.type === 'word_bank') return gradeWordBank(question, answer).correct === true;
  if (question.type === 'short_answer') return null;
  return question.answers.some(expected => normalize(expected) === normalize(answer));
}
export function rankUnit(profiles) {
  return Array.from(profiles, ([key, raw]) => {
    const p = restoreProfile(raw), entry = { key, name: p.name, total: 0, score: 0, gradedTotal: 0, elapsedMs: 0 };
    if (!p.name) return null;
    for (const l of levels) {
      const completed = p.records[l.id], run = p.runs[l.id];
      const item = completed || run;
      if (!item) continue;
      entry.total += completed ? completed.total : Math.min(run.index, l.questions.length);
      entry.score += item.score || 0;
      entry.gradedTotal += item.gradedTotal || 0;
      entry.elapsedMs += completed ? item.elapsedMs || 0 : item.elapsed || 0;
    }
    return entry.total ? entry : null;
  }).filter(Boolean).sort((a,b) => b.total-a.total || (b.gradedTotal ? b.score/b.gradedTotal : 0)-(a.gradedTotal ? a.score/a.gradedTotal : 0) || a.elapsedMs-b.elapsedMs || a.key.localeCompare(b.key));
}
export function updateGame(profile, input, now, newRunId) {
  if (input.action === 'nickname') {
    const name = typeof input.nickname === 'string' ? input.nickname.trim().replace(/\s+/g,' ') : '';
    if (!/^[\p{L}\p{N} _-]{2,24}$/u.test(name)) return { status:400,error:'Use 2–24 letters, numbers, spaces, hyphens or underscores.' };
    profile.name = name; return { status:200 };
  }
  if (!profile.name) return { status:400,error:'Choose a nickname first.' };
  const pos = levels.findIndex(l => l.id === input.levelId), level = levels[pos];
  if (!level || (pos > 0 && !profile.records[levels[pos-1].id])) return { status:403,error:'This level is locked.' };
  let run = profile.runs[level.id];
  if (input.action === 'start') {
    if (!run || input.restart === true) profile.runs[level.id] = run = { id:newRunId,index:0,score:0,gradedTotal:0,elapsed:0,missed:[] };
    run.startedAt = now; return { status:200 };
  }
  if (input.action !== 'answer') return { status:400,error:'Unknown action.' };
  const last = profile.last;
  if (last && last.levelId === level.id && last.runId === input.runId && last.index === input.index) return { status:200,feedback:last.feedback,unchanged:true };
  if (!run || run.id !== input.runId || input.index !== run.index) return { status:409,error:'Progress changed. Return to the map and resume.' };
  if (typeof input.answer !== 'string' || !input.answer.trim() || input.answer.length > 1200) return { status:400,error:'Enter an answer of up to 1200 characters.' };
  const total = level.questions.length, review = run.index >= total;
  const qIndex = review ? run.missed[run.index-total] : run.index, q = level.questions[qIndex];
  if (!q) return { status:409,error:'Progress changed. Return to the map and resume.' };
  if (['mcq', 'pair_choice'].includes(q.type) && !q.options.some(o => o.value === input.answer)) return { status:400,error:'Choose one of the answer options.' };
  if (q.type === 'numeric' && parseNumeric(input.answer) === null) return { status:400,error:'Enter a number, such as 0.00244 or 2.44e-3. Use the calculator to evaluate an expression first.' };
  const wordBankResult = q.type === 'word_bank' ? gradeWordBank(q, input.answer) : q.type === 'ice_table' ? gradeIceTable(q, input.answer) : null;
  if (wordBankResult && !wordBankResult.valid) return { status:400,error:q.type === 'ice_table' ? 'Fill every table cell with a numerical value before checking.' : 'Fill every blank using the word bank. Use each word at most once.' };
  const correct = wordBankResult ? wordBankResult.correct : grade(q,input.answer);
  if (!review) {
    if (correct === false) run.missed.push(qIndex);
    if (correct !== null) { run.gradedTotal++; run.score += Number(correct); }
    profile.history.push({ levelId:level.id,index:qIndex,questionId:q.id,answer:wordBankResult ? wordBankResult.results.map(r => (r.label || r.id) + '. ' + r.selected).join('; ') : ['mcq', 'pair_choice'].includes(q.type) ? q.options.find(o => o.value === input.answer).text : input.answer.trim(),submittedValue:input.answer.trim(),correct,assessment:q.type === 'short_answer' ? 'ungraded-model-answer' : 'automatic',...(wordBankResult ? { blankResults:wordBankResult.results,blankCorrect:wordBankResult.correctCount,blankTotal:wordBankResult.total } : {}),durationMs:Math.max(0,now-run.startedAt),at:now });
    if (profile.history.length > 600) profile.history.splice(0,profile.history.length-600);
  }
  run.index++;
  run.elapsed += Math.max(1000,now-run.startedAt); run.startedAt = now;
  const feedback = { correct,answer:q.display,note:q.note,markingPoints:q.markingPoints || [],index:run.index,score:run.score,gradedTotal:run.gradedTotal,elapsed:run.elapsed,reviewing:review, ...(wordBankResult ? { blankResults:wordBankResult.results,blankCorrect:wordBankResult.correctCount,blankTotal:wordBankResult.total } : {}) };
  profile.last = { levelId:level.id,runId:run.id,index:input.index,feedback };
  if (run.index === total + run.missed.length) {
    const best = profile.records[level.id];
    if (!best || run.score > best.score || (run.score === best.score && run.elapsed < best.elapsedMs)) profile.records[level.id] = { total,score:run.score,gradedTotal:run.gradedTotal,elapsedMs:run.elapsed,achievedAt:now };
    delete profile.runs[level.id];
    feedback.complete = true;
  }
  return { status:200,feedback };
}
