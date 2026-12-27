-- Connect all active Chemingo chapters and recover verifiable first clears.
create or replace function public.capture_chemistry_challenge_level()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  previous_last jsonb;
  latest_last jsonb := new.state -> 'last';
  finished_at timestamptz := statement_timestamp();
  local_day date := (finished_at at time zone 'Asia/Shanghai')::date;
  level text;
  question_count integer;
  points integer;
begin
  if tg_op = 'UPDATE' then
    previous_last := old.state -> 'last';
  end if;

  if finished_at < timestamptz '2026-12-19 12:00:00+08'
    or finished_at >= timestamptz '2027-01-05 12:00:00+08'
    or latest_last is null
    or latest_last is not distinct from previous_last
    or latest_last ->> 'levelId' is null
    or latest_last -> 'feedback' is null
  then return new;
  end if;

  level := latest_last ->> 'levelId';

  -- A replay neither earns a reward nor automatically joins today's challenge.
  -- The game record also covers first clears predating the stamp challenge.
  if tg_op = 'UPDATE' and old.state -> 'records' -> level is not null then
    return new;
  end if;
  if exists (
    select 1 from public.chemistry_challenge_levels l
    where l.student_id = new.student_id and l.game = tg_table_name and l.level_id = level
  ) then return new; end if;

  -- A first attempt at an unfinished level still joins today's challenge.
  insert into public.chemistry_challenge_days(student_id, day, joined_at)
  values (new.student_id, local_day, finished_at)
  on conflict (student_id, day) do nothing;

  question_count := coalesce(
    (latest_last -> 'feedback' ->> 'gradedTotal')::integer,
    (new.state -> 'records' -> level ->> 'total')::integer,
    (latest_last -> 'feedback' ->> 'index')::integer
  );
  points := (latest_last -> 'feedback' ->> 'score')::integer;
  if question_count is null or question_count < 1 or points is null then return new; end if;

  -- 只有本次答题完成了整个关卡（活动 run 已结束）才记录关卡结果。
  if new.state -> 'runs' -> level is not null then return new; end if;
  if tg_op = 'UPDATE' and (
    old.state -> 'runs' -> level ->> 'id' is distinct from latest_last ->> 'runId'
    or old.state -> 'runs' -> level -> 'index' is distinct from latest_last -> 'index'
  ) then return new; end if;

  insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
  values (new.student_id, local_day, tg_table_name, level, points * 2 >= question_count)
  on conflict (student_id, day, game, level_id) do nothing;

  perform public.sync_chemistry_challenge_rewards(new.student_id, local_day);
  return new;
end
$$;

revoke all on function public.capture_chemistry_challenge_level() from public, anon, authenticated;

drop trigger if exists chemistry_challenge_ionisation on public.ionisation_game_profiles;
create trigger chemistry_challenge_ionisation
  after insert or update of state on public.ionisation_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

drop trigger if exists chemistry_challenge_chemical_energetics on public.chemical_energetics_game_profiles;
create trigger chemistry_challenge_chemical_energetics
  after insert or update of state on public.chemical_energetics_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

drop trigger if exists chemistry_challenge_equilibria on public.equilibria_game_profiles;
create trigger chemistry_challenge_equilibria
  after insert or update of state on public.equilibria_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

-- Backfill only where the saved record can be tied to a single recorded attempt.
-- Best-attempt records alone cannot prove the date of a first clear after replay.
do $$
declare
  completion record;
begin
  for completion in
    select p.game, p.student_id, r.key as level_id,
      (to_timestamp((r.value ->> 'achievedAt')::bigint / 1000.0) at time zone 'Asia/Shanghai')::date as day,
      to_timestamp((r.value ->> 'achievedAt')::bigint / 1000.0) as finished_at,
      (r.value ->> 'score')::integer * 2 >= coalesce((r.value ->> 'gradedTotal')::integer, (r.value ->> 'total')::integer) as qualified
    from (
      select 'formula_game_profiles' as game, student_id, state from public.formula_game_profiles
      union all select 'bonding_game_profiles' as game, student_id, state from public.bonding_game_profiles
      union all select 'periodicity_game_profiles' as game, student_id, state from public.periodicity_game_profiles
      union all select 'stoichiometry_game_profiles' as game, student_id, state from public.stoichiometry_game_profiles
      union all select 'ionisation_game_profiles' as game, student_id, state from public.ionisation_game_profiles
      union all select 'states_matter_game_profiles' as game, student_id, state from public.states_matter_game_profiles
      union all select 'chemical_energetics_game_profiles' as game, student_id, state from public.chemical_energetics_game_profiles
      union all select 'equilibria_game_profiles' as game, student_id, state from public.equilibria_game_profiles
    ) p
    cross join lateral jsonb_each(p.state -> 'records') r
    cross join lateral (
      select count(*) filter (where h->>'index' = '0') as starts, count(*) as answers
      from jsonb_array_elements(p.state -> 'history') h
      where h->>'levelId' = r.key and (h->>'at')::bigint <= (r.value->>'achievedAt')::bigint
    ) history
    where (r.value ->> 'achievedAt')::bigint >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
      and (r.value ->> 'achievedAt')::bigint < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
      and coalesce((r.value ->> 'gradedTotal')::integer, (r.value ->> 'total')::integer) > 0
      and history.starts = 1 and history.answers = (r.value ->> 'total')::integer
      and not exists (
        select 1 from public.chemistry_challenge_levels l
        where l.student_id = p.student_id and l.game = p.game and l.level_id = r.key
      )
  loop
    insert into public.chemistry_challenge_days(student_id, day, joined_at)
    values (completion.student_id, completion.day, completion.finished_at)
    on conflict (student_id, day) do nothing;

    insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
    values (completion.student_id, completion.day, completion.game, completion.level_id, completion.qualified)
    on conflict (student_id, day, game, level_id) do nothing;

    perform public.sync_chemistry_challenge_rewards(completion.student_id, completion.day);
  end loop;
end
$$;
