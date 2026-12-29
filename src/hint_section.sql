-- NOT APPLIED. Waiting for the owner's yes (CLAUDE.md: database access changes need approval).
-- Lesson passage shown in the Hint box: full for Lessons buyers, 3 free looks for others.
create table if not exists public.hint_passages(question_id uuid primary key references public.questions(id) on delete cascade, body text not null);
create table if not exists public.hint_views(user_id uuid not null, question_id uuid not null references public.questions(id) on delete cascade, at timestamptz not null default now(), primary key(user_id,question_id));
alter table public.hint_passages enable row level security;
alter table public.hint_views enable row level security;
create policy hp_team on public.hint_passages for all to authenticated using (private.team_role() is not null) with check (private.team_role() is not null);
-- no policy on hint_views: only the function below reads or writes it

create or replace function public.hint_section(p_q uuid, p_open boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); q record; txt text; used int; owner boolean; seen boolean;
begin
  if me is null then return null; end if;
  select id, module_id, status, faculty, is_sample into q from public.questions where id = p_q;
  if not found then return null; end if;
  -- same reading rule as the questions policy
  if private.team_role() is null and not (q.status = 'published'
       and (q.faculty is null or q.faculty = private.my_faculty())
       and (q.module_id = any(private.my_mod_ids('qbank'))
            or (q.is_sample and (select m.year_id from public.modules m where m.id = q.module_id) = private.my_year()))) then
    return null;
  end if;
  select body into txt from public.hint_passages where question_id = p_q;
  if txt is null then return null; end if;
  owner := private.team_role() is not null or q.module_id = any(private.my_mod_ids('lessons'));
  if owner then return jsonb_build_object('passage', txt, 'full', true); end if;
  perform pg_advisory_xact_lock(hashtext(me::text));
  select exists(select 1 from public.hint_views where user_id = me and question_id = p_q) into seen;
  select count(*) into used from public.hint_views where user_id = me;
  if not seen and p_open and used < 3 then
    insert into public.hint_views(user_id, question_id) values (me, p_q);
    seen := true; used := used + 1;
  end if;
  return jsonb_build_object('passage', case when seen then txt end, 'left', greatest(3 - used, 0), 'full', false);
end $$;
revoke all on function public.hint_section(uuid, boolean) from public, anon;
grant execute on function public.hint_section(uuid, boolean) to authenticated;
