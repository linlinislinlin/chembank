-- Keep the existing name + student number login while issuing a scoped session.
-- Student numbers stay in the private database and aren't returned to the browser.
create function public.open_student_number_session(p_name text, p_course text, p_number text)
returns jsonb
language plpgsql
set search_path = ''
as $$
declare
  matched_id bigint;
  matched_name text;
  new_token text;
  expiry timestamptz := now() + interval '12 hours';
begin
  select s.id, s.name into matched_id, matched_name
  from public.student_course_roster roster
  join public.students s on s.id = roster.student_id
  where roster.course = p_course
    and upper(s.student_no) = upper(btrim(p_number))
    and (lower(s.name) = lower(btrim(p_name)) or lower(roster.name_zh) = lower(btrim(p_name)))
  for update of roster;

  if matched_id is null then
    return null;
  end if;

  -- Ensure this enrollment can own sessions without issuing a private code to the student.
  insert into public.student_login_codes(student_id, course, code_hash)
  values (matched_id, p_course, extensions.gen_random_bytes(32))
  on conflict (student_id, course) do nothing;

  delete from public.student_login_sessions
  where student_id = matched_id and course = p_course and expires_at <= now();

  new_token := encode(extensions.gen_random_bytes(32), 'hex');
  insert into public.student_login_sessions(token_hash, student_id, course, expires_at)
  values (extensions.digest(new_token, 'sha256'), matched_id, p_course, expiry);

  return jsonb_build_object('token', new_token, 'expires_at', expiry, 'name', matched_name, 'course', p_course, 'account', matched_id::text);
end;
$$;

revoke all on function public.open_student_number_session(text, text, text)
  from public, anon, authenticated;
grant execute on function public.open_student_number_session(text, text, text) to service_role;
