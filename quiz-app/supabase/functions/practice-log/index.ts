import { attachStudent } from "../_shared/student-session.ts";
// Practice history and AS homework mistakes are read server-side for the
// student in the verified session. The browser never queries these tables.
import { createClient } from "jsr:@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  // service_role 绕过 RLS。此密钥只存于 Supabase secrets，绝不放进前端。
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...CORS, "content-type": "application/json" },
  });
}

const clean = (s: unknown): string => String(s ?? "").trim();

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { status: 204, headers: CORS });
  }
  if (req.method !== "POST") {
    return json(405, { error: "method not allowed" });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { body = {}; }

  const action = clean(body.action);
  const needsStudent = ["getHistory", "getHomeworkMistakes", "record"].includes(action);
  const student = needsStudent ? await attachStudent(supabase, body) : null;
  if (needsStudent && !student) return json(401, { error: "Student sign-in required" });
  const name = clean(body.name);
  const studentNo = clean(body.student_no);

  if (action === "getHistory" || action === "getHomeworkMistakes") {
    if (!name || !studentNo) return json(400, { error: "missing name or student_no" });
    const limit = Math.max(1, Math.min(500, Math.floor(Number(body.limit) || 200)));
    const offset = Number(body.offset ?? 0);
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 100_000) {
      return json(400, { error: "invalid history offset" });
    }

    if (!student) return json(401, { error: "Student sign-in required" });
    if (action === "getHomeworkMistakes" && student.course !== "as") {
      return json(403, { error: "AS student sign-in required" });
    }
    const isHomework = action === "getHomeworkMistakes";
    const query = isHomework
      ? supabase.from("answers")
        .select("question_id, chosen, correct, answered_at, assignments!inner(question_snapshot)")
        .eq("student_id", student.id).eq("correct", false).eq("assignments.programme", "as")
      : supabase.from("practice_logs")
        .select("question_id, qtype, paper, year, session, qno, correct, answered_at")
        .eq("student_id", student.id);
    const { data: rows, error: rowsErr } = await query
      .order("answered_at", { ascending: false })
      .order("question_id", { ascending: true })
      .order("id", { ascending: true })
      .range(offset, offset + limit - 1);
    if (rowsErr) return json(500, { error: rowsErr.message });
    const page = (rows ?? []).map((row) => {
      if (!("assignments" in row)) return row;
      const { assignments, ...answer } = row;
      const snapshot = assignments?.question_snapshot;
      const original = Array.isArray(snapshot)
        ? snapshot.find((question) => question?.id === answer.question_id)
        : undefined;
      return { ...answer, original };
    });
    return json(200, { rows: page, next_offset: page.length === limit ? offset + limit : null });
  }

  if (action === "record") {
    if (!name || !studentNo) return json(400, { error: "missing name or student_no" });
    const log = (body.log && typeof body.log === "object") ? body.log as Record<string, unknown> : {};
    const questionId = clean(log.question_id);
    const qtype = clean(log.qtype) === "structured" ? "structured" : "mcq";
    if (!questionId) return json(400, { error: "missing question_id" });

    let stu = (await supabase
      .from("students").select("id")
      .eq("name", name).eq("student_no", studentNo).maybeSingle()).data;
    if (!stu) {
      const ins = await supabase
        .from("students")
        .insert({ name, student_no: studentNo, class_name: clean(body.class_name) || null })
        .select("id").single();
      if (ins.error || !ins.data) {
        const again = await supabase
          .from("students").select("id")
          .eq("name", name).eq("student_no", studentNo).maybeSingle();
        if (!again.data) return json(500, { error: ins.error?.message || "could not save student" });
        stu = again.data;
      } else {
        stu = ins.data;
      }
    }

    const { error } = await supabase.from("practice_logs").upsert({
      student_id: stu.id,
      question_id: questionId,
      qtype,
      paper: clean(log.paper) || null,
      year: log.year == null || log.year === "" ? null : Number(log.year),
      session: clean(log.session) || null,
      qno: clean(log.qno) || null,
      correct: log.correct === true,
      answered_at: new Date().toISOString(),
    }, { onConflict: "student_id,question_id" });
    if (error) return json(500, { error: error.message });
    return json(200, { ok: true, student_id: stu.id });
  }

  return json(400, { error: "unknown action" });
});
