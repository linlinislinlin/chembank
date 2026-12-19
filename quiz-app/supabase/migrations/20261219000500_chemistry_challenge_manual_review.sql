-- Chemingo Stamp Challenge：答题即参加；所有加减章先进入教师审核队列。
--
-- 学生端不直接写 stamp_ledger。只有在教师后台点击「扣章」或「加章」后，
-- 对应的一条待审核记录才会写入真实印章账本。

-- 奖励队列现在同时保存待审核的扣章（entry-fee, -1）和加章奖励。
alter table public.chemistry_challenge_rewards
  drop constraint if exists chemistry_challenge_rewards_kind_check;
alter table public.chemistry_challenge_rewards
  add constraint chemistry_challenge_rewards_kind_check
  check (kind in ('entry-fee', 'entry-back', 'daily-bonus'));

alter table public.chemistry_challenge_rewards
  drop constraint if exists chemistry_challenge_rewards_delta_check;
alter table public.chemistry_challenge_rewards
  add constraint chemistry_challenge_rewards_delta_check
  check (
    (kind = 'entry-fee' and delta = -1)
    or (kind in ('entry-back', 'daily-bonus') and delta > 0)
  );

-- 每个挑战日只排队一次入场扣章；每完成一关排队一次赚回奖励；
-- 两个不同关卡达到 50% 再排队一次每日奖励。重复调用不会重复生成。
create or replace function public.sync_chemistry_challenge_rewards(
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
begin
  select exists (
    select 1 from public.chemistry_challenge_days d
    where d.student_id = p_student_id and d.day = p_day
  ) into joined;
  if not joined then return; end if;

  -- 参加挑战：先进入教师待审核队列，审核前不扣真实印章。
  insert into public.chemistry_challenge_rewards(student_id, day, kind, delta)
  values (p_student_id, p_day, 'entry-fee', -1)
  on conflict (student_id, day, kind) do nothing;

  select count(*)::integer, count(*) filter (where l.qualified)::integer
  into completed_levels, qualified_levels
  from public.chemistry_challenge_levels l
  where l.student_id = p_student_id and l.day = p_day;

  -- 完成任意一关：赚回报名章，仍需教师审核。
  if completed_levels >= 1 then
    insert into public.chemistry_challenge_rewards(student_id, day, kind, delta)
    values (p_student_id, p_day, 'entry-back', 1)
    on conflict (student_id, day, kind) do nothing;
  end if;

  -- 两个不同关卡都达到 50%：再赚一枚每日奖励，仍需教师审核。
  if qualified_levels >= 2 then
    insert into public.chemistry_challenge_rewards(student_id, day, kind, delta)
    values (p_student_id, p_day, 'daily-bonus', 1)
    on conflict (student_id, day, kind) do nothing;
  end if;
end
$$;

revoke all on function public.sync_chemistry_challenge_rewards(bigint, date) from public, anon, authenticated;

-- 点击 Join 时只创建挑战日；随后由该触发器把 −1 排入待审核队列。
create or replace function public.queue_chemistry_challenge_entry_fee()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.sync_chemistry_challenge_rewards(new.student_id, new.day);
  return new;
end
$$;

revoke all on function public.queue_chemistry_challenge_entry_fee() from public, anon, authenticated;

drop trigger if exists chemistry_challenge_entry_fee on public.chemistry_challenge_days;
create trigger chemistry_challenge_entry_fee
  after insert on public.chemistry_challenge_days
  for each row execute function public.queue_chemistry_challenge_entry_fee();

-- 每次真实答题都视为参加当天挑战，不需要先点 Join。
-- 若该次答题同时完成关卡，也捕获关卡和达标状态；其余奖励仍只排队、不直接入账。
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
  question_count := (latest_last -> 'feedback' ->> 'index')::integer;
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

-- 首次写入档案就可能是答题（例如学生此前只点过开始，档案在首答时才创建），
-- 因此 INSERT 和 UPDATE 都要监听。
drop trigger if exists chemistry_challenge_formula on public.formula_game_profiles;
create trigger chemistry_challenge_formula
  after insert or update of state on public.formula_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

drop trigger if exists chemistry_challenge_bonding on public.bonding_game_profiles;
create trigger chemistry_challenge_bonding
  after insert or update of state on public.bonding_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

drop trigger if exists chemistry_challenge_periodicity on public.periodicity_game_profiles;
create trigger chemistry_challenge_periodicity
  after insert or update of state on public.periodicity_game_profiles
  for each row execute function public.capture_chemistry_challenge_level();

-- 教师审核通过后才写入真实账本；delta 为负即扣章，为正即加章。
create or replace function public.approve_chemistry_challenge_reward(p_reward_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  reward public.chemistry_challenge_rewards%rowtype;
  new_ledger_id bigint;
  note_text text;
begin
  select * into reward
  from public.chemistry_challenge_rewards
  where id = p_reward_id
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'status', 'missing');
  end if;
  if reward.status = 'approved' then
    return jsonb_build_object('ok', true, 'already', true, 'status', reward.status,
      'delta', reward.delta, 'ledger_id', reward.ledger_id);
  end if;
  if reward.status = 'voided' then
    return jsonb_build_object('ok', false, 'status', reward.status);
  end if;

  note_text := case reward.kind
    when 'entry-fee' then 'Entry fee · ' || reward.day::text
    when 'entry-back' then 'Entry earned back · ' || reward.day::text
    when 'daily-bonus' then 'Two-level daily bonus · ' || reward.day::text
    else 'Challenge reward · ' || reward.day::text
  end;

  insert into public.stamp_ledger(student_id, type, delta, reason, note)
  values (reward.student_id, 'challenge', reward.delta, 'Chemingo Stamp Challenge', note_text)
  returning id into new_ledger_id;

  update public.chemistry_challenge_rewards
  set status = 'approved', approved_at = now(), ledger_id = new_ledger_id
  where id = p_reward_id;

  return jsonb_build_object('ok', true, 'already', false, 'status', 'approved',
    'delta', reward.delta, 'ledger_id', new_ledger_id);
end
$$;

revoke all on function public.approve_chemistry_challenge_reward(bigint) from public, anon, authenticated;
grant execute on function public.approve_chemistry_challenge_reward(bigint) to service_role;

-- 补录：挑战期间真正答过题、但从未点 Join 的学生，按第一次答题时间记为参加。
with answer_times as (
  select p.student_id, (e.value ->> 'at')::double precision as answered_ms
  from public.formula_game_profiles p
  cross join lateral jsonb_array_elements(coalesce(p.state -> 'history', '[]'::jsonb)) e
  union all
  select p.student_id, (e.value ->> 'at')::double precision
  from public.bonding_game_profiles p
  cross join lateral jsonb_array_elements(coalesce(p.state -> 'history', '[]'::jsonb)) e
  union all
  select p.student_id, (e.value ->> 'at')::double precision
  from public.periodicity_game_profiles p
  cross join lateral jsonb_array_elements(coalesce(p.state -> 'history', '[]'::jsonb)) e
), first_answers as (
  select student_id, min(answered_ms) as first_ms
  from answer_times
  where answered_ms >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
    and answered_ms < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
  group by student_id
)
insert into public.chemistry_challenge_days(student_id, day, joined_at)
select student_id,
  (to_timestamp(first_ms / 1000) at time zone 'Asia/Shanghai')::date,
  to_timestamp(first_ms / 1000)
from first_answers
on conflict (student_id, day) do update
  set joined_at = least(chemistry_challenge_days.joined_at, excluded.joined_at);

-- 补录：已经在挑战期间完成、但当时因为未点 Join 而没被捕获的关卡。
insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
select p.student_id,
  (to_timestamp((r.value ->> 'achievedAt')::double precision / 1000) at time zone 'Asia/Shanghai')::date,
  'formula_game_profiles', r.key,
  (r.value ->> 'score')::integer * 2 >= (r.value ->> 'total')::integer
from public.formula_game_profiles p
cross join lateral jsonb_each(coalesce(p.state -> 'records', '{}'::jsonb)) r
where (r.value ->> 'achievedAt')::double precision >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
  and (r.value ->> 'achievedAt')::double precision < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
on conflict (student_id, day, game, level_id) do update
  set qualified = chemistry_challenge_levels.qualified or excluded.qualified;

insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
select p.student_id,
  (to_timestamp((r.value ->> 'achievedAt')::double precision / 1000) at time zone 'Asia/Shanghai')::date,
  'bonding_game_profiles', r.key,
  (r.value ->> 'score')::integer * 2 >= (r.value ->> 'total')::integer
from public.bonding_game_profiles p
cross join lateral jsonb_each(coalesce(p.state -> 'records', '{}'::jsonb)) r
where (r.value ->> 'achievedAt')::double precision >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
  and (r.value ->> 'achievedAt')::double precision < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
on conflict (student_id, day, game, level_id) do update
  set qualified = chemistry_challenge_levels.qualified or excluded.qualified;

insert into public.chemistry_challenge_levels(student_id, day, game, level_id, qualified)
select p.student_id,
  (to_timestamp((r.value ->> 'achievedAt')::double precision / 1000) at time zone 'Asia/Shanghai')::date,
  'periodicity_game_profiles', r.key,
  (r.value ->> 'score')::integer * 2 >= (r.value ->> 'total')::integer
from public.periodicity_game_profiles p
cross join lateral jsonb_each(coalesce(p.state -> 'records', '{}'::jsonb)) r
where (r.value ->> 'achievedAt')::double precision >= extract(epoch from timestamptz '2026-12-19 12:00:00+08') * 1000
  and (r.value ->> 'achievedAt')::double precision < extract(epoch from timestamptz '2027-01-05 12:00:00+08') * 1000
on conflict (student_id, day, game, level_id) do update
  set qualified = chemistry_challenge_levels.qualified or excluded.qualified;

-- 按完整进度重算所有待审核项；已审核或作废的记录保持不变，真实账本不动。
do $$
declare
  challenge_day record;
begin
  for challenge_day in
    select student_id, day from public.chemistry_challenge_days
  loop
    perform public.sync_chemistry_challenge_rewards(challenge_day.student_id, challenge_day.day);
  end loop;
end
$$;
