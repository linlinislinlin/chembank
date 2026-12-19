create table public.chemistry_challenge_days (
  student_id bigint not null references public.students(id) on delete cascade,
  day date not null,
  joined_at timestamptz not null default statement_timestamp(),
  primary key (student_id, day)
);
create table public.chemistry_challenge_levels (
  student_id bigint not null,
  day date not null,
  game text not null,
  level_id text not null,
  qualified boolean not null,
  primary key (student_id, day, game, level_id),
  foreign key (student_id, day) references public.chemistry_challenge_days on delete cascade
);
alter table public.chemistry_challenge_days enable row level security;
alter table public.chemistry_challenge_levels enable row level security;
revoke all on public.chemistry_challenge_days, public.chemistry_challenge_levels from anon, authenticated;
grant select, insert on public.chemistry_challenge_days to service_role;
grant select on public.chemistry_challenge_levels to service_role;

create function public.capture_chemistry_challenge_level()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  completed jsonb := new.state -> 'last';
  level text := completed ->> 'levelId';
  finished_at timestamptz := statement_timestamp();
  local_day date := (finished_at at time zone 'Asia/Shanghai')::date;
  question_count integer;
  points integer;
begin
  if finished_at < timestamptz '2026-12-19 12:00:00+08'
    or finished_at >= timestamptz '2027-01-05 12:00:00+08'
    or level is null
    or completed is not distinct from old.state -> 'last'
    or new.state -> 'runs' -> level is not null
    or old.state -> 'runs' -> level ->> 'id' is distinct from completed ->> 'runId'
    or old.state -> 'runs' -> level -> 'index' is distinct from completed -> 'index'
  then return new;
  end if;
  question_count := (completed -> 'feedback' ->> 'index')::integer;
  points := (completed -> 'feedback' ->> 'score')::integer;
  if question_count is null or question_count < 1 or points is null then return new; end if;
  insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
    select new.student_id, local_day, TG_TABLE_NAME, level, points * 2 >= question_count
    from public.chemistry_challenge_days d
    where d.student_id = new.student_id and d.day = local_day and d.joined_at <= finished_at
    on conflict (student_id, day, game, level_id) do update
      set qualified = chemistry_challenge_levels.qualified or excluded.qualified;
  return new;
end
$$;
revoke all on function public.capture_chemistry_challenge_level() from public;
create trigger chemistry_challenge_formula after update of state on public.formula_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();
create trigger chemistry_challenge_bonding after update of state on public.bonding_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();
do $$
begin
  if to_regclass('public.periodicity_game_profiles') is not null then
    execute 'create trigger chemistry_challenge_periodicity after update of state on public.periodicity_game_profiles for each row execute function public.capture_chemistry_challenge_level()';
  end if;
end
$$;
