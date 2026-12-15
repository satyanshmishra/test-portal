-- =====================================================================
--  PYQ QUESTION CODES  (PR001 = JEE Main Probability, APR001 = JEE Advanced Probability)
--  Run once in Supabase → SQL Editor (needs pyq_bank.sql and live_quiz.sql).
--  Then: admin page → IIT JEE PYQs → "🔢 Make codes".
--  A code, once given, never changes and is never used again for another question:
--  there is no update / delete permission, and uploading a bank again keeps its codes.
--  Safe to run again.
-- =====================================================================
create table if not exists public.pyq_codes (
  code       text primary key,
  bank       text not null,             -- main, adv, phy-main …
  qid        text not null,             -- question id in the bank (M15-0001 …)
  unit       text not null,             -- unit id in that bank's index.json
  prefix     text not null,             -- PR, APR …
  num        int  not null,
  created_at timestamptz not null default now(),
  unique (bank, qid),
  unique (prefix, num)
);
alter table public.pyq_codes enable row level security;
drop policy if exists pyq_codes_read on public.pyq_codes;
create policy pyq_codes_read on public.pyq_codes for select to authenticated using (true);
revoke all on public.pyq_codes from anon, authenticated;
grant select on public.pyq_codes to authenticated;

-- all codes of one bank in one answer: {"M15-0001": "PR001", …}
create or replace function public.pyq_codes_of(p_bank text) returns jsonb
language sql stable security invoker set search_path = public as $$
  select coalesce(jsonb_object_agg(qid, code), '{}'::jsonb) from pyq_codes where bank = p_bank;
$$;

-- teacher: give codes to the questions of one chapter that do not have one yet (in the given order)
create or replace function public.pyq_codes_make(p_bank text, p_unit text, p_prefix text, p_ids text[]) returns int
language plpgsql security definer set search_path = public as $$
declare v_last int; v_new int;
begin
  if not public.live_is_admin() then raise exception 'AUTH: Only the teacher account can do this'; end if;
  if p_prefix !~ '^[A-Z]{2,3}$' then raise exception 'Chapter letters must be 2 or 3 capital letters: %', p_prefix; end if;
  perform pg_advisory_xact_lock(hashtext('pyq_codes'));
  if exists (select 1 from pyq_codes where prefix = p_prefix and bank <> p_bank) then
    raise exception 'The letters % are already used in another bank', p_prefix;
  end if;
  update pyq_codes set unit = p_unit where bank = p_bank and qid = any(p_ids) and unit <> p_unit;
  select coalesce(max(num), 0) into v_last from pyq_codes where prefix = p_prefix;
  insert into pyq_codes (code, bank, qid, unit, prefix, num)
  select p_prefix || lpad(n::text, greatest(3, length(n::text)), '0'), p_bank, id, p_unit, p_prefix, n
  from (select t.id, (v_last + row_number() over (order by t.ord))::int as n
        from (select id, min(ord) as ord from unnest(p_ids) with ordinality as u(id, ord) group by id) t
        where not exists (select 1 from pyq_codes c where c.bank = p_bank and c.qid = t.id)) x;
  get diagnostics v_new = row_count;
  return v_new;
end $$;

-- teacher: how many codes each bank has
create or replace function public.pyq_codes_status() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not public.live_is_admin() then raise exception 'AUTH: Only the teacher account can do this'; end if;
  return coalesce((select jsonb_object_agg(bank, n) from (select bank, count(*) n from pyq_codes group by bank) t), '{}'::jsonb);
end $$;

revoke all on function public.pyq_codes_of(text), public.pyq_codes_make(text, text, text, text[]), public.pyq_codes_status() from public, anon;
grant execute on function public.pyq_codes_of(text), public.pyq_codes_make(text, text, text, text[]), public.pyq_codes_status() to authenticated;
