-- Count authenticated States of Matter completions in the Chemingo stamp challenge.
-- Qualify using first-pass graded questions, excluding review and ungraded answers.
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

  -- 答题即参加。AFTER INSERT 触发器据此排队 −1；已参加者不受影响。
  insert into public.chemistry_challenge_days(student_id, day, joined_at)
  values (new.student_id, local_day, finished_at)
  on conflict (student_id, day) do nothing;

  level := latest_last ->> 'levelId';
  if tg_table_name = 'states_matter_game_profiles' then
    question_count := (latest_last -> 'feedback' ->> 'gradedTotal')::integer;
  else
    question_count := (latest_last -> 'feedback' ->> 'index')::integer;
  end if;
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
  on conflict (student_id, day, game, level_id) do update
    set qualified = chemistry_challenge_levels.qualified or excluded.qualified;

  perform public.sync_chemistry_challenge_rewards(new.student_id, local_day);
  return new;
end
$$;

revoke all on function public.capture_chemistry_challenge_level() from public, anon, authenticated;

drop trigger if exists chemistry_challenge_states_matter on public.states_matter_game_profiles;
create trigger chemistry_challenge_states_matter
  after insert or update of state on public.states_matter_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

-- Recover recorded completions on their original Beijing dates. Rewards enter
-- the existing review queue; the backfill does not write to the stamp ledger.
do $$
declare
  completion record;
begin
  for completion in
    select p.student_id, r.key as level_id,
      to_timestamp((r.value ->> 'achievedAt')::bigint / 1000.0) as finished_at,
      (r.value ->> 'score')::integer as score,
      (r.value ->> 'gradedTotal')::integer as graded_total
    from public.states_matter_game_profiles p
    cross join lateral jsonb_each(p.state -> 'records') r
    where (r.value ->> 'achievedAt')::bigint >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
      and (r.value ->> 'achievedAt')::bigint < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
      and (r.value ->> 'gradedTotal')::integer > 0
  loop
    insert into public.chemistry_challenge_days(student_id, day, joined_at)
    values (completion.student_id, (completion.finished_at at time zone 'Asia/Shanghai')::date, completion.finished_at)
    on conflict (student_id, day) do nothing;

    insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
    values (completion.student_id, (completion.finished_at at time zone 'Asia/Shanghai')::date,
      'states_matter_game_profiles', completion.level_id, completion.score * 2 >= completion.graded_total)
    on conflict (student_id, day, game, level_id) do update
      set qualified = chemistry_challenge_levels.qualified or excluded.qualified;

    perform public.sync_chemistry_challenge_rewards(completion.student_id,
      (completion.finished_at at time zone 'Asia/Shanghai')::date);
  end loop;
end
$$;
