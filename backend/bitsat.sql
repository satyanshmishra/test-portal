-- =====================================================================
--  BITSAT FOLDERS  (run once in Supabase → SQL Editor, after test_papers.sql)
--  Lets papers be kept in two more folders:
--    bitsat-prev    Previous Year Question Papers
--    bitsat-sample  Sample Papers
--  The BITSAT PYQs need nothing here: they use the pyq_files table (pyq_bank.sql).
--  Nothing is deleted. Safe to run again.
-- =====================================================================
create or replace function public.tp_clean_cat(c text, dur numeric) returns text
language sql immutable as $$
  select case when lower(trim(coalesce(c, ''))) in ('topic', 'full', 'main3h', 'sheet', 'bitsat-prev', 'bitsat-sample') then lower(trim(c))
              when coalesce(dur, 0) >= 180 then 'main3h' else 'topic' end
$$;

-- moving a paper between folders in the admin page
create or replace function public.tp_admin_set(p_id text, p_patch jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform tp_admin_check();
  if p_patch ? 'category' and lower(p_patch->>'category') not in ('topic', 'full', 'main3h', 'sheet', 'bitsat-prev', 'bitsat-sample') then
    raise exception 'Unknown folder';
  end if;
  update tp_papers set
    active   = case when p_patch ? 'active' then (p_patch->>'active')::boolean else active end,
    ord      = case when p_patch ? 'order' then coalesce(tp_num(p_patch->>'order'), 0)::int else ord end,
    category = case when p_patch ? 'category' then lower(p_patch->>'category') else category end,
    data     = case when p_patch ? 'category'
                    then jsonb_set(data, '{settings,category}', to_jsonb(lower(p_patch->>'category'))) else data end
   where id = p_id;
  if not found then raise exception 'Paper not found'; end if;
  return jsonb_build_object('ok', true);
end $$;
