-- Batch 03: admin-only institutional partnership milestones and commitments.
create table if not exists private.womate_asia_partner_milestones (
 id uuid primary key default gen_random_uuid(),
 partner_id uuid not null references private.womate_asia_partner_outreach(id) on delete cascade,
 kind text not null check(kind in ('meeting','proposal','agreement','contribution','reminder')),
 title text not null check(length(title) between 3 and 180),
 detail text not null default '' check(length(detail)<=2000),
 due_on date,
 status text not null default 'planned' check(status in ('planned','in_progress','completed','cancelled')),
 created_by uuid not null,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists womate_partner_milestones_partner_idx on private.womate_asia_partner_milestones(partner_id,created_at desc);
alter table private.womate_asia_partner_milestones enable row level security;
revoke all on private.womate_asia_partner_milestones from anon,authenticated;
create or replace function public.womate_asia_partner_milestones(p_partner uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if not exists(select 1 from private.womate_asia_partner_outreach where id=p_partner and cohort_key='she-leads-asia-c1-2027') then raise exception 'Partner not found'; end if;
 return coalesce((select jsonb_agg(to_jsonb(m) order by m.created_at desc) from private.womate_asia_partner_milestones m where m.partner_id=p_partner),'[]'::jsonb);
end $$;
create or replace function public.womate_asia_partner_milestone_save(p_partner uuid,p_kind text,p_title text,p_detail text,p_due_on date,p_status text,p_id uuid default null)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if not exists(select 1 from private.womate_asia_partner_outreach where id=p_partner and cohort_key='she-leads-asia-c1-2027') then raise exception 'Partner not found'; end if;
 if p_kind not in ('meeting','proposal','agreement','contribution','reminder') or p_status not in ('planned','in_progress','completed','cancelled') or length(trim(coalesce(p_title,''))) not between 3 and 180 or length(coalesce(p_detail,''))>2000 then raise exception 'Check milestone fields'; end if;
 if p_id is null then
  insert into private.womate_asia_partner_milestones(partner_id,kind,title,detail,due_on,status,created_by)
  values(p_partner,p_kind,trim(p_title),trim(coalesce(p_detail,'')),p_due_on,p_status,auth.uid()) returning id into v_id;
 else
  update private.womate_asia_partner_milestones set kind=p_kind,title=trim(p_title),detail=trim(coalesce(p_detail,'')),due_on=p_due_on,status=p_status,updated_at=now()
  where id=p_id and partner_id=p_partner returning id into v_id;
 end if;
 if v_id is null then raise exception 'Milestone not found'; end if;
 return v_id;
end $$;
revoke all on function public.womate_asia_partner_milestones(uuid) from public;
revoke all on function public.womate_asia_partner_milestone_save(uuid,text,text,text,date,text,uuid) from public;
grant execute on function public.womate_asia_partner_milestones(uuid) to authenticated;
grant execute on function public.womate_asia_partner_milestone_save(uuid,text,text,text,date,text,uuid) to authenticated;