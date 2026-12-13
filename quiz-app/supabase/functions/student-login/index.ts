import { createClient } from "jsr:@supabase/supabase-js@2";

const db = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};

function respond(status: number, body: unknown): Response {
  return Response.json(body, { status, headers });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return respond(405, { error: "Method not allowed." });

  let input: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return respond(400, { error: "Invalid request." });
    }
    input = parsed;
  } catch {
    return respond(400, { error: "Invalid request." });
  }

  if (input.action === "teacherRoster") {
    const expected = Deno.env.get("TEACHER_TOKEN") || "";
    const received = typeof input.teacher_token === "string" ? input.teacher_token : "";
    if (!expected || expected.length !== received.length) return respond(401, { error: "Unauthorized" });
    let difference = 0;
    for (let i = 0; i < expected.length; i++) difference |= expected.charCodeAt(i) ^ received.charCodeAt(i);
    if (difference) return respond(401, { error: "Unauthorized" });
    const { data, error } = await db.from("student_course_roster")
      .select("course, class_key, name_zh, students!inner(name, student_no, class_name)");
    if (error) return respond(503, { error: "Could not load the teacher roster." });
    const roster = { as: [] as unknown[], ig: [] as unknown[] };
    for (const row of data || []) {
      if (row.course === "as" || row.course === "ig") {
        roster[row.course].push({ ...row.students, class: row.class_key, name_zh: row.name_zh });
      }
    }
    return respond(200, roster);
  }

  if (input.action === "login") {
    const name = typeof input.name === "string" ? input.name.trim() : "";
    const number = typeof input.student_number === "string" ? input.student_number.trim() : "";
    const course = input.course;
    if (
      !name || name.length > 150 || !number || number.length > 64 ||
      (course !== "as" && course !== "ig")
    ) {
      return respond(401, { error: "That name and student number do not match this course." });
    }

    const { data, error } = await db.rpc("open_student_number_session", {
      p_name: name,
      p_course: course,
      p_number: number,
    });
    if (error) return respond(503, { error: "Student sign-in is temporarily unavailable." });
    if (!data) return respond(401, { error: "That name and student number do not match this course." });
    return respond(200, data);
  }

  if (input.action === "logout") {
    const token = input.token;
    if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) {
      return respond(400, { error: "Invalid session." });
    }
    const { error } = await db.rpc("close_student_login_session", { p_token: token });
    if (error) return respond(503, { error: "Could not end the session." });
    return respond(200, { signed_out: true });
  }

  return respond(400, { error: "Unknown action." });
});
