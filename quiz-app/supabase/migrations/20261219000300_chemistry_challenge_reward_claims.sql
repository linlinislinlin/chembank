-- Chemingo Stamp Challenge：把学生赚到的印章送入教师后台待发放列表。
--
-- 学生端的 −1 / +1 仍是游戏内挑战状态；真实 stamp_ledger 只在老师点击
-- 「加章」后增加。这样和作业抽奖的「对奖后才入账」一致。

create table if not exists public.chemistry_challenge_rewards (
  id bigserial primary key,
  student_id bigint not null references public.students(id) on delete cascade,
  day date not null,
  kind text not null check (kind in ('entry-back', 'daily-bonus')),
  delta integer not null default 1 check (delta > 0),
  status text not null default 'pending' check (status in ('pending', 'approved', 'voided')),
  ledger_id bigint unique references public.stamp_ledger(id) on delete set null,
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  voided_at timestamptz,
  foreign key (student_id, day) references public.chemistry_challenge_days(student_id, day) on delete cascade,
  unique (student_id, day, kind)
);

create index if not exists chemistry_challenge_rewards_status_idx
  on public.chemistry_challenge_rewards(status, id desc);

alter table public.chemistry_challenge_rewards enable row level security;
revoke all on public.chemistry_challenge_rewards from public, anon, authenticated;
grant select on public.chemistry_challenge_rewards to service_role;

-- 根据当天真实的挑战记录生成待发放奖励。重复执行或重复完成同一关卡不会重复生成；
-- 已发放或已作废的记录也保持原状态。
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

  select count(*)::integer, count(*) filter (where l.qualified)::integer
  into completed_levels, qualified_levels
  from public.chemistry_challenge_levels l
  where l.student_id = p_student_id and l.day = p_day;

  -- 完成任意一关：赚回报名章。
  if completed_levels >= 1 then
    insert into public.chemistry_challenge_rewards(student_id, day, kind, delta)
    values (p_student_id, p_day, 'entry-back', 1)
    on conflict (student_id, day, kind) do nothing;
  end if;

  -- 两个不同关卡都达到 50%：再赚一枚每日奖励。
  if qualified_levels >= 2 then
    insert into public.chemistry_challenge_rewards(student_id, day, kind, delta)
    values (p_student_id, p_day, 'daily-bonus', 1)
    on conflict (student_id, day, kind) do nothing;
  end if;
end
$$;

revoke all on function public.sync_chemistry_challenge_rewards(bigint, date) from public, anon, authenticated;

-- 保留原有的关卡达标记录规则，并在每次进度更新后生成待发放奖励。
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
  perform public.sync_chemistry_challenge_rewards(new.student_id, local_day);
  return new;
end
$$;
revoke all on function public.capture_chemistry_challenge_level() from public, anon, authenticated;

-- 教师点击「加章」：锁定对应的待发放记录，写入真实账本并标记已发放。
-- 行锁和状态判断保证连续点击、并发请求不会重复加章。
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

-- 教师可将无效的待发放奖励作废；作废不加章。
create or replace function public.void_chemistry_challenge_reward(p_reward_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  reward public.chemistry_challenge_rewards%rowtype;
begin
  select * into reward
  from public.chemistry_challenge_rewards
  where id = p_reward_id
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'status', 'missing');
  end if;
  if reward.status = 'approved' then
    return jsonb_build_object('ok', false, 'status', reward.status);
  end if;
  if reward.status = 'voided' then
    return jsonb_build_object('ok', true, 'already', true, 'status', reward.status);
  end if;

  update public.chemistry_challenge_rewards
  set status = 'voided', voided_at = now()
  where id = p_reward_id;
  return jsonb_build_object('ok', true, 'already', false, 'status', 'voided');
end
$$;

revoke all on function public.void_chemistry_challenge_reward(bigint) from public, anon, authenticated;
grant execute on function public.void_chemistry_challenge_reward(bigint) to service_role;

-- 把上线前已经达标的学生也送入待发放列表；真实印章仍等老师确认后才加。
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
