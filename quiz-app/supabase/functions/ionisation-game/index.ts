import { createClient } from "jsr:@supabase/supabase-js@2";
import { attachStudent } from "../_shared/student-session.ts";
import { publicLevels, rankUnit, updateGame, restoreProfile as restoreProgress } from "./game.mjs";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { autoRefreshToken: false, persistSession: false } });
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};
const reply = (status: number, data: unknown) => Response.json(data, { status, headers });

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return reply(405, { error: "Method not allowed." });
  if (Deno.env.get("ENABLE_IONISATION_GAME") !== "true") return reply(503, { error: "This chapter is awaiting teacher approval." });
  let input: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 4096) return reply(413, { error: "Request too large." });
    input = JSON.parse(text);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
  } catch {
    return reply(400, { error: "Invalid request." });
  }
  if (!["state", "nickname", "start", "answer"].includes(String(input.action))) {
    return reply(400, { error: "Unknown action." });
  }
  if (input.levelVersion !== 1) {
    return reply(409, { error: "Ionisation Energy has been updated. Reload the page to continue." });
  }
  try {
    const student = await attachStudent(db, input);
    if (student?.course !== "as") return reply(401, { error: "Sign in to AS Chemistry first." });
    const { data: member, error: memberError } = await db.from("student_course_roster")
      .select("student_id").eq("student_id", student.id).eq("course", "as").maybeSingle();
    if (memberError) throw memberError;
    if (!member) return reply(403, { error: "This game is for AS Chemistry students." });

    const table = db.from("ionisation_game_profiles");
    const { data: stored, error: readError } = await table.select("version,state")
      .eq("student_id", student.id).maybeSingle();
    if (readError) throw readError;
    const profile = restoreProgress(stored?.state ?? { name: "", records: {}, runs: {} });
    let feedback;
    if (input.action !== "state") {
      const result = updateGame(profile, input, Date.now(), crypto.randomUUID());
      if (result.status !== 200) return reply(result.status, { error: result.error });
      feedback = result.feedback;
      if (!result.unchanged) {
        const row = { state: profile, version: (stored?.version ?? 0) + 1, nickname_key: profile.name.toLowerCase() };
        const write = stored
          ? table.update(row).eq("student_id", student.id).eq("version", stored.version)
          : table.insert({ ...row, student_id: student.id });
        const { data: written, error: writeError } = await write.select("version").maybeSingle();
        if (writeError?.code === "23505" || (!writeError && !written)) {
          return reply(409, { error: "Nickname already in use or progress changed. Go back to the map and try again." });
        }
        if (writeError) throw writeError;
      }
    }
    const { data: rows, error: boardError } = await table.select("student_id,state");
    if (boardError) throw boardError;
    const key = String(student.id);
    const ranking = rankUnit((rows ?? []).map(row => [String(row.student_id), restoreProgress(row.state)]));
    const ownIndex = ranking.findIndex(row => row.key === key);
    const entries = ranking.slice(0, 5).map(({ name, total, score, gradedTotal, elapsedMs, key: entryKey }) =>
      ({ name, total, score, gradedTotal, elapsedMs, own: entryKey === key }));
    return reply(200, {
      levels: publicLevels,
      profile: { name: profile.name, records: profile.records, runs: profile.runs },
      entries,
      rank: ownIndex < 0 ? null : ownIndex + 1,
      feedback,
    });
  } catch (error) {
    console.error("ionisation-game request failed", error instanceof Error ? error.message : "database error");
    return reply(503, { error: "The game is temporarily unavailable. Please try again." });
  }
});
