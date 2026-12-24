import { createClient } from "jsr:@supabase/supabase-js@2";
import { attachStudent } from "../_shared/student-session.ts";
import { levels, publicLevels, rankUnit, updateGame } from "./game.mjs";

import { levels as bondingLevels, restoreProfile } from "../bonding-game/game.mjs";
import "../../../predict-products-data.js";
import "../../../stoichiometry-data.js";

import { levels as ionisationLevels, restoreProfile as restoreIonisation } from "../ionisation-game/game.mjs";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { autoRefreshToken: false, persistSession: false } });
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (status: number, data: unknown) => Response.json(data, { status, headers });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed." });
  let input: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 4096) return reply(413, { error: "Request too large." });
    input = JSON.parse(text);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
  } catch {
    return reply(400, { error: "Invalid request." });
  }
  if (input.action === "teacher") {
    const expected = Deno.env.get("TEACHER_TOKEN") || "";
    const supplied = typeof input.teacher_token === "string" ? input.teacher_token : "";
    let difference = expected.length ^ supplied.length;
    for (let i = 0; i < expected.length; i++) difference |= expected.charCodeAt(i) ^ supplied.charCodeAt(i);
    if (!expected || difference !== 0) return reply(401, { error: "Teacher sign-in required." });
    const units = [
      { id: "formula", title: "Chemical Formula", levels, restore: (state: any) => state },
      { id: "bonding", title: "Bonding & Structure", levels: bondingLevels, restore: restoreProfile },
      { id: "periodicity", title: "Periodicity", ...Reflect.get(globalThis, "ChemingoPeriodicity"), restore: Reflect.get(globalThis, "ChemingoPeriodicity").restoreProgress },
      { id: "stoichiometry", title: "Stoichiometry", ...Reflect.get(globalThis, "ChemingoStoichiometry"), restore: Reflect.get(globalThis, "ChemingoStoichiometry").restoreProgress },
    ];
    units.push({ id: "ionisation", title: "Radius & Ionisation Energy", levels: ionisationLevels, restore: restoreIonisation });
    const students = new Map();
    const teacherLevels = [];
    for (const unit of units) {
      const { data, error } = await db.from(`${unit.id}_game_profiles`)
        .select("student_id,state,students!inner(name, class_name, student_no)");
      if (error) return reply(503, { error: `Could not load ${unit.title} results.` });
      const key = (id: string) => `${unit.id}:${id}`;
      teacherLevels.push(...unit.levels.map((level: any) => ({
        id: key(level.id), title: `${unit.title} · ${level.title}`,
        questions: level.questions.map((q: any) => ({
          id: q.id, type: q.type,
          prompt: (q.prompt || `${q.name}, ${q.substance}${q.state ? `(${q.state})` : ""}`)
            + (q.steps ? "\n" + q.steps.map((step: string) => step.replace(/\{\{(\d+)\}\}/g, "($1) ____")).join("\n") : ""),
          display: q.display ?? q.correct ?? q.answer ?? "",
        })),
      })));
      for (const row of data ?? []) {
        const profile = unit.restore(row.state);
        let player = students.get(row.student_id);
        if (!player) {
          player = { student: row.students, nickname: "", records: {}, history: [] };
          students.set(row.student_id, player);
        }
        if (profile.name && !player.nickname) player.nickname = profile.name;
        for (const [id, record] of Object.entries(profile.records ?? {})) player.records[key(id)] = record;
        for (const h of profile.history ?? []) {
          const level = unit.levels.find((l: any) => l.id === h.levelId);
          const index = h.questionId ? level?.questions.findIndex((q: any) => q.id === h.questionId) : h.index;
          if (!level || !Number.isInteger(index) || index < 0 || index >= level.questions.length) continue;
          player.history.push({ ...h, levelId: key(h.levelId), index });
        }
      }
    }
    return reply(200, { levels: teacherLevels, students: [...students.values()] });
  }
  if (!["state", "nickname", "start", "answer"].includes(String(input.action))) {
    return reply(400, { error: "Unknown action." });
  }
  try {
    const student = await attachStudent(db, input);
    if (student?.course !== "as") return reply(401, { error: "Sign in to AS Chemistry first." });
    const { data: membership, error: membershipError } = await db.from("student_course_roster")
      .select("student_id").eq("student_id", student.id).eq("course", "as").maybeSingle();
    if (membershipError) throw membershipError;
    if (!membership) return reply(403, { error: "This game is for AS Chemistry students." });

    const { data: stored, error: readError } = await db.from("formula_game_profiles")
      .select("version,state").eq("student_id", student.id).maybeSingle();
    if (readError) throw readError;
    const profile = stored?.state ?? { name: "", records: {}, runs: {} };
    let feedback;
    if (input.action !== "state") {
      const result = updateGame(profile, input, Date.now(), crypto.randomUUID());
      if (result.status !== 200) return reply(result.status, { error: result.error });
      feedback = result.feedback;
      if (!result.unchanged) {
        const row = { state: profile, version: (stored?.version ?? 0) + 1, nickname_key: profile.name.toLowerCase() };
        const query = stored
          ? db.from("formula_game_profiles").update(row).eq("student_id", student.id).eq("version", stored.version)
          : db.from("formula_game_profiles").insert({ ...row, student_id: student.id });
        const { data: written, error: writeError } = await query.select("version").maybeSingle();
        if (writeError?.code === "23505") return reply(409, { error: "Nickname already in use or progress changed. Try again." });
        if (writeError) throw writeError;
        if (!written) return reply(409, { error: "Progress changed. Go back to the map and resume." });
      }
    }
    const { data: rows, error: boardError } = await db.from("formula_game_profiles")
      .select("student_id,state");
    if (boardError) throw boardError;
    const ranking = rankUnit((rows ?? []).map(row => [String(row.student_id), row.state]));
    const ownIndex = ranking.findIndex(row => row.key === String(student.id));
    const entries = ranking.slice(0, 5).map(({ name, total, score, elapsedMs, key }) =>
      ({ name, total, score, elapsedMs, own: key === String(student.id) }));
    return reply(200, {
      ...(input.action === "state" ? { levels: publicLevels } : {}),
      profile: { name: profile.name, records: profile.records, runs: profile.runs },
      entries,
      rank: ownIndex < 0 ? null : ownIndex + 1,
      feedback,
    });
  } catch (error) {
    console.error("formula-game request failed", error instanceof Error ? error.message : "database error");
    return reply(503, { error: "The game is temporarily unavailable. Please try again." });
  }
});
