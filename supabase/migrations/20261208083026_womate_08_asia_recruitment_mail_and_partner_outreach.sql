
-- Shared mail ledger, distinct staff application relationship.
alter table public.womate_admissions_email_queue alter column application_id drop not null;
alter table public.womate_admissions_email_queue add column recruitment_application_id uuid references private.womate_asia_team_applications(id) on delete cascade;
alter table public.womate_admissions_email_queue add constraint womate_mail_exactly_one_application check ((application_id is not null) <> (recruitment_application_id is not null));
alter table public.womate_admissions_email_queue add constraint womate_mail_recruitment_scope check (recruitment_application_id is null or (cohort_key='she-leads-asia-c1-2027' and template_key like 'asia_team_%'));
create index womate_asia_team_mail_application_idx on public.womate_admissions_email_queue(recruitment_application_id) where recruitment_application_id is not null;

create table private.womate_asia_team_mail_config(singleton boolean primary key default true check(singleton), enabled boolean not null default false);
alter table private.womate_asia_team_mail_config enable row level security;
revoke all on private.womate_asia_team_mail_config from public,anon,authenticated;
insert into private.womate_asia_team_mail_config(singleton,enabled) values(true,false);

create table private.womate_asia_team_email_tokens(application_id uuid primary key references private.womate_asia_team_applications(id) on delete cascade, token_hash text not null unique, expires_at timestamptz not null, used_at timestamptz);
alter table private.womate_asia_team_email_tokens enable row level security;
revoke all on private.womate_asia_team_email_tokens from public,anon,authenticated;

insert into public.womate_admissions_email_templates(template_key,subject_template,heading,body_template,cta_label,cta_path) values
('asia_team_verify','Confirm your WOMATE She Leads Asia recruitment email','Confirm your email address','An application was submitted to WOMATE for the {{role_label}} pathway. Please confirm that you control this email address and intended to apply. This is not an appointment or a request to create a Canopy account. If you did not apply, ignore this message. The confirmation link expires in 14 days.','Confirm my email','{{verification_url}}'),
('asia_team_received','WOMATE She Leads Asia — application received','Your application has been received','Thank you for your interest in the {{role_label}} pathway for She Leads Asia 2027. WOMATE will review the application and communicate next steps. Receipt does not guarantee selection or access to Canopy.',null,null),
('asia_team_shortlisted','WOMATE She Leads Asia — shortlisted','Your application has been shortlisted','Thank you for your interest in the {{role_label}} pathway. Your application has been shortlisted for further review. WOMATE will contact you about the next steps. This is not an appointment or a binding partnership commitment.',null,null),
('asia_team_selected','WOMATE She Leads Asia — selected for next steps','You have been selected for the next stage','Your application for the {{role_label}} pathway has been selected for the next stage. Please reply to this email to discuss and confirm the proposed responsibilities or institutional collaboration. Staff engagements are voluntary and unpaid. Any appointment or institutional commitment is subject to final agreed terms. Do not create a Canopy account unless WOMATE instructs you to.',null,null),
('asia_team_rejected','WOMATE She Leads Asia — application update','Thank you for your interest','Thank you for applying to the {{role_label}} pathway for She Leads Asia 2027. Following our review, we are unable to progress your application on this occasion. We appreciate your interest in advancing inclusive climate leadership.',null,null),
('asia_team_appointed','WOMATE She Leads Asia — confirmation','Your engagement has been confirmed','WOMATE has recorded your confirmed engagement for the {{role_label}} pathway. Please refer to the individually agreed scope, terms and orientation instructions. This message does not grant Canopy permissions or create additional institutional commitments.',null,null)
on conflict(template_key) do nothing;

create function private.womate_asia_team_queue_event(p_app private.womate_asia_team_applications,p_event text) returns boolean language plpgsql security definer set search_path='' as $$
declare v_key text; v_label text; v_token text; v_url text; v_payload jsonb; v_enabled boolean; v_rows integer;
begin
 if p_app.cohort_key<>'she-leads-asia-c1-2027' or p_app.role_key not in ('hosts','speakers','coordinators','partners') or p_event not in ('verify','received','shortlisted','selected','rejected','appointed') then return false; end if;
 if p_event<>'verify' and p_app.email_verified_at is null then return false; end if;
 if p_app.email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_~|-]+@[A-Za-z0-9-]+([.][A-Za-z0-9-]+)+$' or length(p_app.email)>254 then return false; end if;
 v_key:='asia-team:'||p_app.id::text||':'||p_event;
 if exists(select 1 from public.womate_admissions_email_queue where event_key=v_key) then return true; end if;
 v_label:=case p_app.role_key when 'hosts' then 'Programme Host / Moderator' when 'speakers' then 'Guest Speaker' when 'coordinators' then 'Learning Experience Coordinator' else 'University and Institutional Partner' end;
 v_payload:=jsonb_build_object('role_label',v_label);
 if p_event='verify' then
   if p_app.email_verified_at is not null or p_app.status<>'received' then return false; end if;
   perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('womate-asia-team-verification-mail',0));
   -- Prevent arbitrary public submissions from consuming the shared Gmail allowance.
   if exists(select 1 from public.womate_admissions_email_queue where template_key='asia_team_verify' and recipient_email=p_app.email and created_at>=now()-interval '24 hours') or (select count(*) from public.womate_admissions_email_queue where template_key='asia_team_verify' and created_at>=now()-interval '24 hours')>=30 then return false; end if;
   v_token:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
   insert into private.womate_asia_team_email_tokens(application_id,token_hash,expires_at) values(p_app.id,encode(sha256(convert_to(v_token,'UTF8')),'hex'),now()+interval '14 days') on conflict(application_id) do nothing;
   if not found then return false; end if;
   v_url:='https://www.womate.org/she-leads/asia/'||case when p_app.role_key='hosts' then 'host' else p_app.role_key end||'#verify-email='||v_token;
   v_payload:=v_payload||jsonb_build_object('verification_url',v_url);
 end if;
 select enabled into v_enabled from private.womate_asia_team_mail_config where singleton;
 insert into public.womate_admissions_email_queue(application_id,recruitment_application_id,cohort_key,recipient_email,recipient_name,template_key,subject,payload,event_key,next_attempt_at)
 select null,p_app.id,p_app.cohort_key,p_app.email,'WOMATE applicant',t.template_key,t.subject_template,v_payload,v_key,case when v_enabled then now() else 'infinity'::timestamptz end
 from public.womate_admissions_email_templates t where t.template_key='asia_team_'||p_event and t.active
 on conflict(event_key) do nothing;
 get diagnostics v_rows=row_count;
 return v_rows>0;
end $$;
revoke all on function private.womate_asia_team_queue_event(private.womate_asia_team_applications,text) from public,anon,authenticated;

create function private.womate_asia_team_mail_trigger() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.cohort_key<>'she-leads-asia-c1-2027' then return new; end if;
 if tg_op='INSERT' then
   perform private.womate_asia_team_queue_event(new,case when new.email_verified_at is null then 'verify' else 'received' end);
 elsif new.email_verified_at is not null and old.email_verified_at is null then
   update public.womate_admissions_email_queue set status='cancelled',payload=payload-'verification_url',updated_at=now() where recruitment_application_id=new.id and template_key='asia_team_verify' and status in ('pending','failed');
   perform private.womate_asia_team_queue_event(new,'received');
 end if;
 if tg_op='UPDATE' and new.status is distinct from old.status then
   if new.status in ('shortlisted','selected','rejected','appointed') then
     update public.womate_admissions_email_queue set status='cancelled',updated_at=now() where recruitment_application_id=new.id and template_key in ('asia_team_shortlisted','asia_team_selected') and status in ('pending','failed');
     perform private.womate_asia_team_queue_event(new,new.status);
   elsif new.status='closed' then
     update public.womate_admissions_email_queue set status='cancelled',payload=payload-'verification_url',updated_at=now() where recruitment_application_id=new.id and status in ('pending','failed');
   end if;
 end if;
 return new;
end $$;
revoke all on function private.womate_asia_team_mail_trigger() from public,anon,authenticated;
create trigger womate_asia_team_mail_events after insert or update of status,email_verified_at on private.womate_asia_team_applications for each row execute function private.womate_asia_team_mail_trigger();

create function public.womate_asia_team_verify_email(p_token text) returns boolean language plpgsql security definer set search_path='' as $$
declare v_id uuid;
begin
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then return false; end if;
 update private.womate_asia_team_email_tokens t set used_at=now() where t.token_hash=encode(sha256(convert_to(p_token,'UTF8')),'hex') and t.used_at is null and t.expires_at>now() and exists(select 1 from private.womate_asia_team_applications a where a.id=t.application_id and a.cohort_key='she-leads-asia-c1-2027' and a.status='received') returning t.application_id into v_id;
 if v_id is null then return false; end if;
 update private.womate_asia_team_applications set email_verified_at=coalesce(email_verified_at,now()),updated_at=now() where id=v_id and cohort_key='she-leads-asia-c1-2027';
 return found;
end $$;
revoke all on function public.womate_asia_team_verify_email(text) from public,anon,authenticated;
grant execute on function public.womate_asia_team_verify_email(text) to anon,authenticated;

create function public.womate_asia_team_queue_receipt(p_id uuid) returns boolean language plpgsql security definer set search_path='' as $$
declare a private.womate_asia_team_applications%rowtype;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and status='received' for update;
 if not found then return false; end if;
 return private.womate_asia_team_queue_event(a,case when a.email_verified_at is null then 'verify' else 'received' end);
end $$;
revoke all on function public.womate_asia_team_queue_receipt(uuid) from public,anon,authenticated;
grant execute on function public.womate_asia_team_queue_receipt(uuid) to authenticated;

create or replace function public.womate_asia_team_admin(p_role text,p_offset integer default 0) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 return jsonb_build_object('settings',(select to_jsonb(s) from private.womate_asia_team_recruitment_settings s where s.role_key=p_role),
 'mail_enabled',(select enabled from private.womate_asia_team_mail_config where singleton),
 'applications',coalesce((select jsonb_agg(to_jsonb(q)||jsonb_build_object('mail_events',coalesce((select jsonb_agg(jsonb_build_object('template',e.template_key,'status',e.status,'attempts',e.attempts,'sent_at',e.sent_at) order by e.created_at) from public.womate_admissions_email_queue e where e.recruitment_application_id=q.id),'[]'::jsonb))) from (select * from private.womate_asia_team_applications where cohort_key='she-leads-asia-c1-2027' and role_key=p_role order by created_at desc,id limit 50 offset greatest(coalesce(p_offset,0),0)) q),'[]'::jsonb));
end $$;

-- Admin-only partner contact and follow-up records; never exposed as a public table.
create table private.womate_asia_partner_outreach(
 id uuid primary key default gen_random_uuid(), cohort_key text not null default 'she-leads-asia-c1-2027' check(cohort_key='she-leads-asia-c1-2027'),
 institution text not null, country text not null, contact_name text not null default '', email text not null default '', website text not null default '',
 stage text not null default 'identified' check(stage in ('identified','enquiry','contacted','replied','meeting','proposal','agreement_review','confirmed','declined','closed')),
 next_action date, note text not null default '', source_application_id uuid references private.womate_asia_team_applications(id) on delete set null,
 created_by uuid not null, updated_by uuid not null, created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create unique index womate_asia_partner_outreach_unique on private.womate_asia_partner_outreach(lower(btrim(institution)),lower(btrim(country)));
alter table private.womate_asia_partner_outreach enable row level security;
revoke all on private.womate_asia_partner_outreach from public,anon,authenticated;
create table private.womate_asia_partner_outreach_events(id uuid primary key default gen_random_uuid(), partner_id uuid not null references private.womate_asia_partner_outreach(id) on delete cascade, stage text not null, note text not null, actor uuid not null, created_at timestamptz not null default now());
alter table private.womate_asia_partner_outreach_events enable row level security;
revoke all on private.womate_asia_partner_outreach_events from public,anon,authenticated;
create index womate_asia_partner_events_idx on private.womate_asia_partner_outreach_events(partner_id,created_at desc);

create function public.womate_asia_partner_list(p_country text default '',p_offset integer default 0) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 return coalesce((select jsonb_agg(to_jsonb(q)||jsonb_build_object('history',coalesce((select jsonb_agg(to_jsonb(h) order by h.created_at desc) from (select stage,note,created_at from private.womate_asia_partner_outreach_events where partner_id=q.id order by created_at desc limit 10) h),'[]'::jsonb))) from (select * from private.womate_asia_partner_outreach where cohort_key='she-leads-asia-c1-2027' and (coalesce(trim(p_country),'')='' or lower(country)=lower(trim(p_country))) order by next_action asc nulls last,updated_at desc,id limit 50 offset greatest(0,coalesce(p_offset,0))) q),'[]'::jsonb);
end $$;
revoke all on function public.womate_asia_partner_list(text,integer) from public,anon,authenticated;
grant execute on function public.womate_asia_partner_list(text,integer) to authenticated;

create function public.womate_asia_partner_save(p_id uuid,p_institution text,p_country text,p_contact text,p_email text,p_website text,p_stage text,p_next_action date,p_note text,p_source uuid default null) returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid; v_user uuid:=auth.uid();
begin
 if v_user is null or not public.canopy_is_womate_admin(v_user) then raise exception 'Administrator required'; end if;
 if length(trim(coalesce(p_institution,''))) not between 2 and 180 or length(trim(coalesce(p_country,''))) not between 2 and 100 or length(coalesce(p_contact,''))>120 or length(coalesce(p_email,''))>254 or (coalesce(p_email,'')<>'' and p_email !~ '^[A-Za-z0-9.!#$%&''*+/=?^_~|-]+@[A-Za-z0-9-]+([.][A-Za-z0-9-]+)+$') or length(coalesce(p_website,''))>500 or (coalesce(p_website,'')<>'' and p_website !~ '^https://[^[:space:]]+$') or length(coalesce(p_note,''))>2000 or p_stage is null or p_stage not in ('identified','enquiry','contacted','replied','meeting','proposal','agreement_review','confirmed','declined','closed') then raise exception 'Check institution, country, contact, stage and note'; end if;
 if p_stage='confirmed' and length(trim(coalesce(p_note,'')))<15 then raise exception 'Record approval and agreed scope before confirming'; end if;
 if p_source is not null and not exists(select 1 from private.womate_asia_team_applications where id=p_source and cohort_key='she-leads-asia-c1-2027' and role_key='partners' and email_verified_at is not null) then raise exception 'Verified partner enquiry required'; end if;
 if p_id is null then
   insert into private.womate_asia_partner_outreach(institution,country,contact_name,email,website,stage,next_action,note,source_application_id,created_by,updated_by) values(trim(p_institution),trim(p_country),trim(coalesce(p_contact,'')),lower(trim(coalesce(p_email,''))),trim(coalesce(p_website,'')),p_stage,p_next_action,trim(coalesce(p_note,'')),p_source,v_user,v_user) returning id into v_id;
 else
   update private.womate_asia_partner_outreach set institution=trim(p_institution),country=trim(p_country),contact_name=trim(coalesce(p_contact,'')),email=lower(trim(coalesce(p_email,''))),website=trim(coalesce(p_website,'')),stage=p_stage,next_action=p_next_action,note=trim(coalesce(p_note,'')),source_application_id=coalesce(p_source,source_application_id),updated_by=v_user,updated_at=now() where id=p_id and cohort_key='she-leads-asia-c1-2027' returning id into v_id;
 end if;
 if v_id is null then raise exception 'Partner not found'; end if;
 insert into private.womate_asia_partner_outreach_events(partner_id,stage,note,actor) values(v_id,p_stage,trim(coalesce(p_note,'')),v_user);
 return v_id;
end $$;
revoke all on function public.womate_asia_partner_save(uuid,text,text,text,text,text,text,date,text,uuid) from public,anon,authenticated;
grant execute on function public.womate_asia_partner_save(uuid,text,text,text,text,text,text,date,text,uuid) to authenticated;

