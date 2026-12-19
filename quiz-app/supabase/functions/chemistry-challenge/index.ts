import { createClient } from "jsr:@supabase/supabase-js@2";
import { timingSafeEqual } from "node:crypto";
import { attachStudent } from "../_shared/student-session.ts";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const start = Date.parse("2026-12-19T12:00:00+08:00");
const end = Date.parse("2027-01-05T12:00:00+08:00");
const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS", "Cache-Control": "no-store" };
const reply = (status: number, data: unknown) => Response.json(data, { status, headers });
const localDay = (ms: number) => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);
const encoder = new TextEncoder();
function teacher(token: unknown) {
  const secret = encoder.encode(Deno.env.get("TEACHER_TOKEN") || "");
  const given = encoder.encode(typeof token === "string" ? token : "");
  return secret.length > 0 && secret.length === given.length && timingSafeEqual(secret, given);
}
function tally(levels: {qualified: boolean}[]) {
  const count = levels.length;
  const qualified = levels.filter(level => level.qualified).length;
  return {count, qualified, change: count === 0 ? -1 : qualified >= 2 ? 1 : 0};
}

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response(null, {status:204, headers});
  if (req.method !== "POST") return reply(405,{error:"Method not allowed."});
  let input: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 4096) return reply(413,{error:"Request too large."});
    input = JSON.parse(raw);
    if (!input || typeof input !== "object" || Array.isArray(input)) throw Error();
  } catch { return reply(400,{error:"Invalid request."}); }

  const now = Date.now();
  const day = localDay(now);
  try {
    if (input.action === "report") {
      if (!teacher(input.teacher_token)) return reply(401,{error:"Teacher sign-in required."});
      const {data, error} = await db.from("chemistry_challenge_days")
        .select("day,students!inner(name),chemistry_challenge_levels(qualified)").order("day",{ascending:false})
        .lte("day",localDay(end)).limit(1000);
      if (error) throw error;
      const reports = (data || []).filter(row => row.day < day || (row.day === localDay(end) && now >= end))
        .map(row => ({day:row.day,name:(row.students as unknown as {name:string}).name,...tally(row.chemistry_challenge_levels)}));
      return reply(200,{reports});
    }
    if (input.action !== "status" && input.action !== "join") return reply(400,{error:"Unknown action."});
    const student = await attachStudent(db,input);
    if (student?.course !== "as") return reply(401,{error:"Sign in to AS Chemistry first."});
    const {data:member,error:memberError} = await db.from("student_course_roster").select("student_id")
      .eq("student_id", student.id).eq("course","as").maybeSingle();
    if (memberError) throw memberError;
    if (!member) return reply(403,{error:"This challenge is for AS students."});
    const active = now >= start && now < end;
    let newlyJoined = false;
    if (input.action === "join") {
      if (!active) return reply(409,{error:"The challenge is closed."});
      const {data,error} = await db.from("chemistry_challenge_days")
        .upsert({student_id:student.id,day},{onConflict:"student_id,day",ignoreDuplicates:true}).select("day");
      if (error) throw error;
      newlyJoined = Boolean(data?.length);
    }
    const {data,error} = await db.from("chemistry_challenge_days")
      .select("chemistry_challenge_levels(qualified)").eq("student_id",student.id).eq("day",day).maybeSingle();
    if (error) throw error;
    return reply(200,{day,active,joined:!!data,newlyJoined,name:input.name,...tally(data?.chemistry_challenge_levels ?? [])});
  } catch (error) {
    console.error("Chemingo challenge:", error instanceof Error ? error.message : "database request failed");
    return reply(503,{error:"The challenge is temporarily unavailable."});
  }
});
