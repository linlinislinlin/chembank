// Arithmetic shared by the screen calculator and numeric marking. No eval.
export function evaluateExpression(raw) {
  if (typeof raw !== 'string' || raw.length > 180) return null;
  const source = raw.replace(/\s/g, '').replace(/[×xX]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-');
  const tokens = source.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[()+*/^\-]/gi);
  if (!tokens || tokens.join('') !== source) return null;
  let index = 0;
  function primary() {
    if (tokens[index] === '(') {
      index++; const value = sum();
      if (tokens[index++] !== ')') throw Error('Missing closing bracket');
      return value;
    }
    const text = tokens[index++];
    if (!text || !/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) throw Error('Number expected');
    return Number(text);
  }
  function power() { const value = primary(); if (tokens[index] === '^') { index++; return value ** unary(); } return value; }
  function unary() { if (tokens[index] === '+' || tokens[index] === '-') { const negative = tokens[index++] === '-'; return (negative ? -1 : 1) * unary(); } return power(); }
  function product() { let value = unary(); while (tokens[index] === '*' || tokens[index] === '/') { const op = tokens[index++], next = unary(); value = op === '*' ? value * next : value / next; } return value; }
  function sum() { let value = product(); while (tokens[index] === '+' || tokens[index] === '-') { const op = tokens[index++], next = product(); value = op === '+' ? value + next : value - next; } return value; }
  try { const result = sum(); return index === tokens.length && Number.isFinite(result) ? result : null; } catch { return null; }
}
export function parseNumeric(raw) {
  if (typeof raw !== 'string' || raw.length > 100) return null;
  let value = raw.trim().replace(/[−–]/g, '-').replace(/\s/g, '');
  const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  value = value.replace(/10([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, exponent) => '10^' + [...exponent].map(c => c === '⁻' ? '-' : c === '⁺' ? '+' : superscripts.indexOf(c)).join(''));
  const plain = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  if (plain.test(value)) { const n = Number(value); return Number.isFinite(n) ? n : null; }
  const scientific = value.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))[×xX*]10\^([+-]?\d+)$/);
  if (!scientific) return null;
  const n = Number(scientific[1]) * 10 ** Number(scientific[2]);
  return Number.isFinite(n) ? n : null;
}
export function numericCorrect(question, answer) {
  const value = parseNumeric(answer), expected = question.numericAnswer;
  if (value === null || !Number.isFinite(expected)) return false;
  const tolerance = question.conversion ? Math.max(1e-12, Math.abs(expected) * 1e-9)
    : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(expected) || 1)) - 2) + Math.abs(expected) * 1e-12;
  return Math.abs(value - expected) <= tolerance;
}

export function evaluateFraction(numerator, denominator) {
  const top = evaluateExpression(numerator), bottom = evaluateExpression(denominator);
  if (top === null || bottom === null || bottom === 0) return null;
  const result = top / bottom;
  return Number.isFinite(result) ? result : null;
}
