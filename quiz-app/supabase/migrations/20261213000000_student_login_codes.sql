-- Individual student credentials. Existing coursework stays linked to students.id.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table public.student_login_codes (
  student_id bigint not null references public.students(id) on delete cascade,
  course text not null check (course in ('as', 'ig')),
  code_hash bytea not null unique,
  issued_at timestamptz not null default now(),
  primary key (student_id, course)
);

create table public.student_login_sessions (
  token_hash bytea primary key,
  student_id bigint not null,
  course text not null,
  expires_at timestamptz not null,
  foreign key (student_id, course)
    references public.student_login_codes(student_id, course) on delete cascade
);

create index student_login_sessions_student_idx
  on public.student_login_sessions(student_id, course);

alter table public.student_login_codes enable row level security;
alter table public.student_login_sessions enable row level security;
revoke all on public.student_login_codes, public.student_login_sessions from public, anon, authenticated;

-- The returned code is shown once to an authorized issuer. A rotation ends existing sessions.
create function public.issue_student_login_code(p_student_id bigint, p_course text)
returns text
language plpgsql
set search_path = ''
as $$
declare
  new_code text := encode(extensions.gen_random_bytes(12), 'hex');
begin
  insert into public.student_login_codes(student_id, course, code_hash)
  values (p_student_id, p_course, extensions.digest(new_code, 'sha256'))
  on conflict (student_id, course) do update
    set code_hash = excluded.code_hash, issued_at = now();

  delete from public.student_login_sessions
  where student_id = p_student_id and course = p_course;

  return new_code;
end;
$$;

create function public.open_student_login_session(p_name text, p_course text, p_code text)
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
  if p_code is null or p_code !~ '^[0-9A-Fa-f]{24}$' then
    return null;
  end if;

  select student.id, student.name into matched_id, matched_name
  from public.student_login_codes code
  join public.students student on student.id = code.student_id
  where code.course = p_course
    and code.code_hash = extensions.digest(lower(p_code), 'sha256')
    and lower(student.name) = lower(btrim(p_name))
  for update of code;

  if matched_id is null then
    return null;
  end if;

  delete from public.student_login_sessions
  where student_id = matched_id and course = p_course and expires_at <= now();

  new_token := encode(extensions.gen_random_bytes(32), 'hex');
  insert into public.student_login_sessions(token_hash, student_id, course, expires_at)
  values (extensions.digest(new_token, 'sha256'), matched_id, p_course, expiry);

  return jsonb_build_object('token', new_token, 'expires_at', expiry, 'name', matched_name, 'course', p_course, 'account', matched_id::text);
end;
$$;

create function public.resolve_student_login_session(p_token text)
returns table(student_id bigint, course text)
language sql stable
set search_path = ''
as $$
  select login.student_id, login.course
  from public.student_login_sessions login
  where login.token_hash = extensions.digest(p_token, 'sha256')
    and login.expires_at > now();
$$;

create function public.close_student_login_session(p_token text)
returns void
language sql
set search_path = ''
as $$
  delete from public.student_login_sessions where token_hash = extensions.digest(p_token, 'sha256');
$$;

revoke all on function public.issue_student_login_code(bigint, text),
  public.open_student_login_session(text, text, text),
  public.resolve_student_login_session(text),
  public.close_student_login_session(text)
  from public, anon, authenticated;

grant select, insert, update, delete on public.student_login_codes, public.student_login_sessions to service_role;
grant execute on function public.issue_student_login_code(bigint, text),
  public.open_student_login_session(text, text, text),
  public.resolve_student_login_session(text),
  public.close_student_login_session(text)
  to service_role;
