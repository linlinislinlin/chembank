-- States of Matter: authenticated student progress, per-question history and per-blank marking.
create table public.states_matter_game_profiles (
  student_id bigint primary key references public.students(id) on delete cascade,
  nickname_key text unique,
  version integer not null default 0,
  state jsonb not null default '{"name":"","records":{},"runs":{},"history":[]}'::jsonb
);

alter table public.states_matter_game_profiles enable row level security;
revoke all on public.states_matter_game_profiles from public, anon, authenticated;
grant select, insert, update on public.states_matter_game_profiles to service_role;
