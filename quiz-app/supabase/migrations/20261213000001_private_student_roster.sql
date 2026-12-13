create table public.student_course_roster (
  student_id bigint not null references public.students(id) on delete cascade,
  course text not null check (course in ('as', 'ig')),
  class_key text not null,
  name_zh text,
  primary key (student_id, course)
);
alter table public.student_course_roster enable row level security;
revoke all on public.student_course_roster from public, anon, authenticated;
grant select, insert, update, delete on public.student_course_roster to service_role;
