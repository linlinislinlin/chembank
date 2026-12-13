import type { SupabaseClient } from "jsr:@supabase/supabase-js@2";

export async function attachStudent(db: SupabaseClient, body: Record<string, unknown>) {
  const token = body.student_session;
  if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) return null;
  const { data: identity, error } = await db.rpc("resolve_student_login_session", {
    p_token: token,
  }).maybeSingle<{ student_id: number; course: string }>();
  if (error) throw new Error("Could not verify student session.");
  if (!identity) return null;
  const { data: student, error: studentError } = await db.from("students")
    .select("id, name, student_no, class_name").eq("id", identity.student_id).maybeSingle();
  if (studentError) throw new Error("Could not load student profile.");
  if (!student) return null;
  body.name = student.name;
  body.student_no = student.student_no;
  body.class_name = student.class_name;
  return { id: student.id, course: identity.course };
}
