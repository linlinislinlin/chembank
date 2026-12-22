import { levels } from "./questions.mjs";

export { levels };

// Increment when the bank changes shape. Older runs used a different question set.
export const CONTENT_VERSION = 4;

const V4_QUESTION_IDS = new Set([
  "sigma-overlap", "pi-overlap", "h2-sigma", "ethane-sigma-count", "ethene-sigma-pi-count", "nitrogen-triple-bond", "hcn-bond-count",
  "nacl-dot-cross", "ionic-formula-ratio", "cl2-dot-cross", "dative-definition", "ammonium-dative", "ammonium-equal-bonds", "pcl5-expanded-octet", "sf6-expanded-octet",
  "ionic-lattice-arrangement", "simple-molecular-melting", "diamond-four-bonds", "graphite-one-delocalised", "silica-network", "ionic-conductivity-why", "metallic-electrons",
  "electronegativity-polar-bond", "polar-bond-polar-molecule", "hydrogen-bond-condition", "water-boiling-hydrogen", "ice-less-dense", "london-force-origin", "dipole-dipole-origin", "boiling-water-imf",
]);

export function createProfile() {
  return { contentVersion: CONTENT_VERSION, name: "", records: {}, runs: {}, history: [] };
}

export function restoreProfile(raw) {
  const profile = createProfile();
  if (!raw || typeof raw !== "object") return profile;
  if (raw.contentVersion !== CONTENT_VERSION && raw.contentVersion !== 3) return profile;
  profile.name = typeof raw.name === "string" ? raw.name : "";
  profile.records = raw.records && typeof raw.records === "object" ? { ...raw.records } : {};
  profile.runs = raw.runs && typeof raw.runs === "object" ? { ...raw.runs } : {};
  profile.history = Array.isArray(raw.history) ? raw.history.slice() : [];
  if (raw.last && typeof raw.last === "object") profile.last = { ...raw.last };
  if (raw.contentVersion === 3) {
    for (const level of levels) {
      const order = questionOrder(level);
      const run = profile.runs[level.id];
      if (run && Array.isArray(run.order)) {
        run.order = [...run.order, ...order.filter(id => !run.order.includes(id))];
      } else {
        const record = profile.records[level.id];
        const previousOrder = order.filter(id => !V4_QUESTION_IDS.has(id));
        const addedOrder = order.filter(id => V4_QUESTION_IDS.has(id));
        if (record && Number.isInteger(record.total) && record.total > 0 && record.total <= previousOrder.length) {
          profile.runs[level.id] = {
            id: `continue-v4-${level.id}`,
            index: record.total,
            score: Number.isFinite(record.score) ? record.score : 0,
            elapsed: Number.isFinite(record.elapsedMs) ? record.elapsedMs : 0,
            order: [...previousOrder, ...addedOrder],
          };
        }
      }
    }
  }
  return profile;
}

// Strip the answer key and teaching note before sending a question to the browser.
export const publicLevels = levels.map(level => ({
  id: level.id,
  title: level.title,
  description: level.description,
  questions: level.questions.map(({ answers, display, note, ...safe }) => safe),
}));

function normalize(value, type) {
  const trimmed = value.trim();
  if (type === "classify" || type === "mcq" || type === "text") {
    return trimmed.toLowerCase().replace(/\s*\|\s*/g, "|").replace(/\s+/g, " ");
  }
  return trimmed;
}
export function isAnswerCorrect(question, value) {
  return question.answers.some(answer => normalize(answer, question.type) === normalize(value, question.type));
}

function secureRandomInt(max) {
  const buffer = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buffer);
  return buffer[0] % max;
}

// Fisher-Yates shuffle. randomInt is injectable so tests can be deterministic.
export function shuffleCopy(items, randomInt = secureRandomInt) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function questionOrder(level) {
  const guided = level.questions.filter(question => Number.isInteger(question.teachingStep))
    .sort((a, b) => a.teachingStep - b.teachingStep).map(question => question.id);
  const practice = level.questions.filter(question => !Number.isInteger(question.teachingStep)).map(question => question.id);
  return [...guided, ...practice];
}

function unitResult(key, profile) {
  profile = restoreProfile(profile);
  if (!profile.name) return null;
  const result = { key, name: profile.name, total: 0, score: 0, elapsedMs: 0, achievedAt: 0, completed: 0 };
  for (const level of levels) {
    const best = profile.records?.[level.id];
    const run = profile.runs?.[level.id];
    if (best?.total === level.questions.length && Number.isFinite(best.score) && Number.isFinite(best.elapsedMs)) {
      result.total += best.total;
      result.score += best.score;
      result.elapsedMs += Math.max(0, best.elapsedMs);
      result.achievedAt = Math.max(result.achievedAt, best.achievedAt ?? 0);
      result.completed++;
    } else if (Number.isInteger(run?.index) && run.index > 0 && (run.index < level.questions.length || run.reviewMissed) &&
      Number.isFinite(run.score) && Number.isFinite(run.elapsed)) {
      result.total += Math.min(run.index, level.questions.length);
      result.score += run.score;
      result.elapsedMs += Math.max(0, run.elapsed);
      result.achievedAt = Math.max(result.achievedAt, run.achievedAt ?? 0);
    }
  }
  return result.total ? result : null;
}

export function rankUnit(profiles) {
  return Array.from(profiles, ([key, profile]) => unitResult(key, profile))
    .filter(Boolean)
    .sort((a, b) => b.total - a.total || b.score - a.score || a.elapsedMs - b.elapsedMs ||
      a.achievedAt - b.achievedAt || a.key.localeCompare(b.key));
}

export function updateGame(profile, input, now, newRunId) {
  const { action, levelId } = input;
  if (action === "nickname") {
    const name = typeof input.nickname === "string" ? input.nickname.trim().replace(/\s+/g, " ") : "";
    if (!/^[\p{L}\p{N} _-]{2,24}$/u.test(name)) {
      return { status: 400, error: "Use 2–24 letters, numbers, spaces, hyphens or underscores." };
    }
    profile.name = name;
    return { status: 200 };
  }
  if (!profile.name) return { status: 400, error: "Choose a nickname first." };
  const position = levels.findIndex(level => level.id === levelId);
  const level = levels[position];
  if (!level || (position > 0 && !profile.records[levels[position - 1].id])) {
    return { status: 403, error: "This level is locked." };
  }
  let run = profile.runs[levelId];
  if (action === "start") {
    if (!run || input.restart === true || !Array.isArray(run.order)) {
      run = { id: newRunId, index: 0, score: 0, elapsed: 0, order: questionOrder(level) };
      profile.runs[levelId] = run;
    }
    if (input.reviewMissed === true) run.reviewMissed = true;
    run.startedAt = now;
    return { status: 200 };
  }
  if (action !== "answer") return { status: 400, error: "Unknown action." };

  // Replaying the same answer request returns the previous verdict rather than scoring twice.
  const previous = profile.last;
  if (previous && previous.levelId === levelId && previous.runId === input.runId && previous.index === input.index) {
    return { status: 200, feedback: previous.feedback, unchanged: true };
  }
  if (!run || input.runId !== run.id || input.index !== run.index) {
    return { status: 409, error: "This attempt changed. Go back to the map and resume it." };
  }
  if (typeof input.answer !== "string" || !input.answer.trim() || input.answer.length > 160) {
    return { status: 400, error: "Choose or enter an answer." };
  }
  const total = level.questions.length;
  const reviewing = run.index >= total;
  const qIndex = reviewing ? run.missed?.[run.index - total] : run.index;
  if (!Array.isArray(run.order) || run.order.length !== level.questions.length) {
    return { status: 409, error: "This attempt has no valid question order. Restart the level." };
  }
  const q = level.questions.find(question => question.id === run.order[qIndex]);
  if (!q) return { status: 409, error: "This attempt has no valid question order. Restart the level." };
  const correct = isAnswerCorrect(q, input.answer);
  if (!reviewing && !correct) (run.missed ??= []).push(qIndex);
  if (!reviewing) {
    if (!Array.isArray(profile.history)) profile.history = [];
    profile.history.push({ levelId, index: qIndex, questionId: q.id, answer: input.answer.trim(), correct, at: now });
    if (profile.history.length > 400) profile.history.splice(0, profile.history.length - 400);
  }
  run.index++;
  if (!reviewing) run.score += Number(correct);
  run.elapsed += Math.max(1000, now - run.startedAt);
  run.achievedAt = run.startedAt = now;
  const feedback = { correct, questionId: q.id, answer: q.display, correctAnswer: q.answers[0], note: q.note, index: run.index, score: run.score, elapsed: run.elapsed };
  profile.last = { levelId, runId: run.id, index: input.index, feedback };
  if (run.index === total + (run.reviewMissed ? (run.missed?.length ?? 0) : 0)) {
    const best = profile.records[levelId];
    if (!best || best.total !== level.questions.length || run.score > best.score ||
      (run.score === best.score && run.elapsed < best.elapsedMs)) {
      profile.records[levelId] = { total, score: run.score, elapsedMs: run.elapsed, seconds: Math.floor(run.elapsed / 1000), achievedAt: now };
    }
    delete profile.runs[levelId];
  }
  return { status: 200, feedback };
}
