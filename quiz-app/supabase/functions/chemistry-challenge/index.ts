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
    // ---- 教师：待发放与已处理的打卡奖励 ----
    if (input.action === "report") {
      if (!teacher(input.teacher_token)) return reply(401,{error:"Teacher sign-in required."});
      const {data, error} = await db.from("chemistry_challenge_rewards")
        .select("id,day,kind,delta,status,created_at,approved_at,voided_at,students!inner(name,student_no,class_name)")
        .order("id",{ascending:false}).limit(500);
      if (error) throw error;
      const rewards = (data || []).map(row => {
        const student = row.students as unknown as {name:string;student_no:string;class_name:string|null};
        return {id:Number(row.id),day:row.day,kind:row.kind,delta:Number(row.delta),status:row.status,
          created_at:row.created_at,approved_at:row.approved_at,voided_at:row.voided_at,
          name:student.name,student_no:student.student_no,class_name:student.class_name || ""};
      });
      return reply(200,{rewards});
    }

    // ---- 教师：逐条或批量确认加减章 / 作废。每条入账由数据库函数原子完成。 ----
    const teacherAction = String(input.action || "");
    if (["approve", "void", "approve_batch", "void_batch"].includes(teacherAction)) {
      if (!teacher(input.teacher_token)) return reply(401,{error:"Teacher sign-in required."});
      const batch = teacherAction.endsWith("_batch");
      const approving = teacherAction.startsWith("approve");
      let rewardIds: number[];
      if (batch) {
        if (!Array.isArray(input.reward_ids) || input.reward_ids.length === 0 || input.reward_ids.length > 500) {
          return reply(400,{error:"Choose between 1 and 500 records."});
        }
        rewardIds = input.reward_ids.map(Number);
        if (rewardIds.some(id => !Number.isSafeInteger(id) || id <= 0)) return reply(400,{error:"Invalid reward list."});
        rewardIds = [...new Set(rewardIds)];
      } else {
        const rewardId = Number(input.reward_id);
        if (!Number.isSafeInteger(rewardId) || rewardId <= 0) return reply(400,{error:"Invalid reward."});
        rewardIds = [rewardId];
      }
      const rpc = approving ? "approve_chemistry_challenge_reward" : "void_chemistry_challenge_reward";
      if (!batch) {
        const {data, error} = await db.rpc(rpc,{p_reward_id:rewardIds[0]});
        if (error) throw error;
        const result = data as {ok?:boolean;status?:string;already?:boolean;delta?:number;ledger_id?:number};
        if (result.status === "missing") return reply(404,{error:"Reward not found."});
        if (!result.ok && result.status === "voided") return reply(409,{error:"This reward was voided."});
        if (!result.ok && result.status === "approved") {
          return reply(409,{error:"Already processed — change it from the stamp ledger if needed."});
        }
        return reply(200,result);
      }

      let processed = 0;
      let already = 0;
      let skipped = 0;
      let added = 0;
      let deducted = 0;
      for (const rewardId of rewardIds) {
        const {data, error} = await db.rpc(rpc,{p_reward_id:rewardId});
        if (error) throw error;
        const result = data as {ok?:boolean;status?:string;already?:boolean;delta?:number};
        if (!result.ok) { skipped++; continue; }
        if (result.already) { already++; continue; }
        processed++;
        if (approving) {
          const delta = Number(result.delta ?? 0);
          if (delta > 0) added += delta;
          else if (delta < 0) deducted += Math.abs(delta);
        }
      }
      return reply(200,{ok:true,processed,already,skipped,added,deducted,net:added-deducted});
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
