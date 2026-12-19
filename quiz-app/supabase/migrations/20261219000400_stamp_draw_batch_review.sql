-- 抽奖管理批量复核：教师可勾选多条待处理记录，一次作废或一次对奖加章。
-- 函数在数据库事务中逐条加行锁并处理，重复点击不会重复加章。

create or replace function public.redeem_stamp_draws(p_draw_ids bigint[])
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  draw_id bigint;
  draw_row public.stamp_draws%rowtype;
  stamps integer;
  processed integer := 0;
  already integer := 0;
  skipped integer := 0;
  stamps_added integer := 0;
  skipped_ids jsonb := '[]'::jsonb;
begin
  if p_draw_ids is null or coalesce(array_length(p_draw_ids, 1), 0) = 0 then
    return jsonb_build_object('ok', false, 'error', 'missing draw_ids');
  end if;
  if array_length(p_draw_ids, 1) > 500 then
    return jsonb_build_object('ok', false, 'error', 'too many draw_ids');
  end if;

  -- 固定按 id 顺序加锁，避免多个教师同时批量操作时发生死锁。
  for draw_id in select distinct unnest(p_draw_ids) order by 1 loop
    if draw_id is null or draw_id <= 0 then
      skipped := skipped + 1;
      skipped_ids := skipped_ids || to_jsonb(draw_id);
      continue;
    end if;

    select * into draw_row
    from public.stamp_draws
    where id = draw_id
    for update;

    if not found or draw_row.voided then
      skipped := skipped + 1;
      skipped_ids := skipped_ids || to_jsonb(draw_id);
      continue;
    end if;
    if draw_row.redeemed then
      already := already + 1;
      continue;
    end if;

    stamps := case when draw_row.prize in ('1', '2', '3') then draw_row.prize::integer else 0 end;
    if stamps > 0 then
      insert into public.stamp_ledger(student_id, type, delta, reason, note)
      values (
        draw_row.student_id,
        'award',
        stamps,
        'Lucky draw',
        'Won ' || stamps || ' stamp' || case when stamps > 1 then 's' else '' end || ' (draw #' || draw_row.id || ')'
      );
      stamps_added := stamps_added + stamps;
    end if;

    update public.stamp_draws
    set redeemed = true, redeemed_at = now()
    where id = draw_id;
    processed := processed + 1;
  end loop;

  return jsonb_build_object(
    'ok', true, 'processed', processed, 'already', already, 'skipped', skipped,
    'awarded', stamps_added, 'skipped_ids', skipped_ids
  );
end
$$;

revoke all on function public.redeem_stamp_draws(bigint[]) from public, anon, authenticated;
grant execute on function public.redeem_stamp_draws(bigint[]) to service_role;

create or replace function public.void_stamp_draws(p_draw_ids bigint[])
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  draw_id bigint;
  draw_row public.stamp_draws%rowtype;
  processed integer := 0;
  already integer := 0;
  skipped integer := 0;
  skipped_ids jsonb := '[]'::jsonb;
begin
  if p_draw_ids is null or coalesce(array_length(p_draw_ids, 1), 0) = 0 then
    return jsonb_build_object('ok', false, 'error', 'missing draw_ids');
  end if;
  if array_length(p_draw_ids, 1) > 500 then
    return jsonb_build_object('ok', false, 'error', 'too many draw_ids');
  end if;

  for draw_id in select distinct unnest(p_draw_ids) order by 1 loop
    if draw_id is null or draw_id <= 0 then
      skipped := skipped + 1;
      skipped_ids := skipped_ids || to_jsonb(draw_id);
      continue;
    end if;

    select * into draw_row
    from public.stamp_draws
    where id = draw_id
    for update;

    if not found then
      skipped := skipped + 1;
      skipped_ids := skipped_ids || to_jsonb(draw_id);
      continue;
    end if;
    -- 已经加过章的记录不能直接作废；需先在 Stamps 流水中撤销对应加章。
    if draw_row.redeemed then
      skipped := skipped + 1;
      skipped_ids := skipped_ids || to_jsonb(draw_id);
      continue;
    end if;
    if draw_row.voided then
      already := already + 1;
      continue;
    end if;

    update public.stamp_draws set voided = true where id = draw_id;
    processed := processed + 1;
  end loop;

  return jsonb_build_object(
    'ok', true, 'processed', processed, 'already', already, 'skipped', skipped,
    'voided', processed, 'skipped_ids', skipped_ids
  );
end
$$;

revoke all on function public.void_stamp_draws(bigint[]) from public, anon, authenticated;
grant execute on function public.void_stamp_draws(bigint[]) to service_role;
