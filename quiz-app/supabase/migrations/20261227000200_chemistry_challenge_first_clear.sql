-- Only a student’s first clear of each chapter level counts. Existing rewards remain reviewable.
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
  on conflict (student_id, day, game, level_id) do nothing;

  perform public.sync_chemistry_challenge_rewards(new.student_id, local_day);
  return new;
end
$$;

revoke all on function public.capture_chemistry_challenge_level() from public, anon, authenticated;
