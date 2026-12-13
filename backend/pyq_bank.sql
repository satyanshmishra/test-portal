-- =====================================================================
--  IIT JEE PYQ BANK in Supabase (login only)
--  Run once in Supabase → SQL Editor (needs live_quiz.sql: live_is_admin()).
--  One row per piece of a bank file; big files are split into several
--  pieces (part 0, 1, 2 …) and joined again by the site.
--    bank : main, adv (Maths) · phy-main, phy-adv · chem-main, chem-adv
--    file : index.json or NN_<unit>.json  (same files as the old pyq/ folder)
--  Students: read only, and only when logged in. Teacher (admin): write.
-- =====================================================================
create table if not exists public.pyq_files (
  bank       text not null,
  file       text not null,
  part       int  not null default 0,
  data       text not null,
  updated_at timestamptz not null default now(),
  primary key (bank, file, part)
);
alter table public.pyq_files enable row level security;

drop policy if exists pyq_files_read  on public.pyq_files;
drop policy if exists pyq_files_admin on public.pyq_files;
create policy pyq_files_read  on public.pyq_files for select to authenticated using (true);
create policy pyq_files_admin on public.pyq_files for all    to authenticated
  using (public.live_is_admin()) with check (public.live_is_admin());

revoke all on public.pyq_files from anon;
grant select, insert, update, delete on public.pyq_files to authenticated;

-- teacher: what is stored (bank → files, pieces, size), without sending the data itself
create or replace function public.pyq_admin_status() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if not public.live_is_admin() then raise exception 'AUTH: Only the teacher account can do this'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('bank', bank, 'files', nf, 'parts', np, 'bytes', nb, 'updated', up) order by bank)
    from (select bank, count(distinct file) nf, count(*) np, sum(length(data)) nb, max(updated_at) up from pyq_files group by bank) t), '[]'::jsonb);
end $$;
grant execute on function public.pyq_admin_status() to authenticated;
