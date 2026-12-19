create table public.periodicity_game_profiles (
  student_id bigint primary key references public.students(id) on delete cascade,
  nickname_key text unique,
  version integer not null default 0,
  state jsonb not null default '{"name":"","records":{},"runs":{}}'::jsonb
);

alter table public.periodicity_game_profiles enable row level security;
revoke all on public.periodicity_game_profiles from public, anon, authenticated;
grant select, insert, update on public.periodicity_game_profiles to service_role;
