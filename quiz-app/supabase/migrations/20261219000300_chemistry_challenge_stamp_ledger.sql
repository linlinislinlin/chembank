-- Chemingo Stamp Challenge 的真实印章入账。
--
-- 挑战页显示的 −1 / +1 必须同时写入 stamp_ledger，否则学生 Stamp Card
-- 和教师 Stamps 总数都不会变化。所有入账都由数据库触发器完成，并在同一个
-- 事务里更新；source_key 保证报名、返还和每日奖励各自最多入账一次。

alter table public.stamp_ledger
  add column if not exists source_key text;

-- Postgres 的唯一索引允许多行 NULL，因此老师手工记的章不受影响。
create unique index if not exists stamp_ledger_source_key_uidx
  on public.stamp_ledger(source_key);

-- 把某位学生某一天的挑战结果同步成真实流水：
--   join only             → −1（报名）
--   ≥ 1 个关卡完成         → +1（拿回报名章）
--   ≥ 2 个不同关卡达到 50% → +1（每日奖励）
-- 按来源去重，可安全重复执行。
create or replace function public.sync_chemistry_challenge_stamps(
  p_student_id bigint,
  p_day date
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  joined boolean;
  completed_levels integer;
  qualified_levels integer;
  day_text text := p_day::text;
begin
  select exists (
    select 1
    from public.chemistry_challenge_days d
    where d.student_id = p_student_id and d.day = p_day
  ) into joined;
  if not joined then return; end if;

  select
    count(*)::integer,
    count(*) filter (where l.qualified)::integer
  into completed_levels, qualified_levels
  from public.chemistry_challenge_levels l
  where l.student_id = p_student_id and l.day = p_day;

  insert into public.stamp_ledger
    (student_id, type, delta, reason, note, source_key)
  values
    (p_student_id, 'challenge', -1, 'Chemingo Stamp Challenge',
     'Daily entry · ' || day_text,
     'chemingo-challenge:' || p_student_id || ':' || day_text || ':entry')
  on conflict (source_key) do nothing;

  if completed_levels >= 1 then
    insert into public.stamp_ledger
      (student_id, type, delta, reason, note, source_key)
    values
      (p_student_id, 'challenge', 1, 'Chemingo Stamp Challenge',
       'Entry earned back · ' || day_text,
       'chemingo-challenge:' || p_student_id || ':' || day_text || ':entry-back')
    on conflict (source_key) do nothing;
  end if;

  if qualified_levels >= 2 then
    insert into public.stamp_ledger
      (student_id, type, delta, reason, note, source_key)
    values
      (p_student_id, 'challenge', 1, 'Chemingo Stamp Challenge',
       'Two-level daily bonus · ' || day_text,
       'chemingo-challenge:' || p_student_id || ':' || day_text || ':daily-bonus')
    on conflict (source_key) do nothing;
  end if;
end
$$;

revoke all on function public.sync_chemistry_challenge_stamps(bigint, date) from public;

-- 报名当天立即扣 1 枚。唯一键冲突（重复点报名）不会再触发 INSERT。
create or replace function public.record_chemistry_challenge_entry()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.sync_chemistry_challenge_stamps(new.student_id, new.day);
  return new;
end
$$;

revoke all on function public.record_chemistry_challenge_entry() from public;
drop trigger if exists chemistry_challenge_entry_stamp on public.chemistry_challenge_days;
create trigger chemistry_challenge_entry_stamp
  after insert on public.chemistry_challenge_days
  for each row execute function public.record_chemistry_challenge_entry();

-- 保留原有的关卡达标记录规则，并在每次记录后同步真实印章流水。
create or replace function public.capture_chemistry_challenge_level()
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
  perform public.sync_chemistry_challenge_stamps(new.student_id, local_day);
  return new;
end
$$;
revoke all on function public.capture_chemistry_challenge_level() from public;

-- 修复上线前已经显示过 −1 / +1、但尚未写入账本的记录。
do $$
declare
  challenge_day record;
begin
  for challenge_day in
    select student_id, day from public.chemistry_challenge_days
  loop
    perform public.sync_chemistry_challenge_stamps(challenge_day.student_id, challenge_day.day);
  end loop;
end
$$;
