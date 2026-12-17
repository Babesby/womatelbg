create function private.womate_host_escape(p text) returns text language sql immutable set search_path='' as $$ select replace(replace(replace(replace(replace(coalesce(p,''),'&','&amp;'),'<','&lt;'),'>','&gt;'),'"','&quot;'),'''','&#39;') $$;
create function private.womate_host_mail_content(p_name text,p_module text,p_allow_draft boolean default false) returns jsonb language plpgsql stable set search_path='' as $fn$
declare d private.womate_asia_documents%rowtype; s jsonb; starts timestamptz; ends timestamptz; schedule text; module_title text; html text; subject text:='Your confirmed WOMATE She Leads Asia host appointment'; approved boolean; calendar text;
begin
 if p_module is null or p_module not in ('01','02','03','04','05') then raise exception 'Select a valid module'; end if;
 select * into d from private.womate_asia_documents where id='host' and audience='admin' and status='approved' order by version desc limit 1;
 approved:=found;
 if not approved then
  if not p_allow_draft then raise exception 'Approve the Host Guide before confirming a host appointment'; end if;
  select * into d from private.womate_asia_documents where id='host' and audience='admin' order by version desc limit 1;
  if not found then raise exception 'Host Guide is missing'; end if;
 end if;
 select delivery_rules->'live_sessions'->p_module into s from public.canopy_programme_cohorts where cohort_key='she-leads-asia-c1-2027';
 starts:=nullif(s->>'starts_at','')::timestamptz; ends:=nullif(s->>'ends_at','')::timestamptz;
 if starts is null or ends is null or ends<=starts then
  schedule:='Session date and time to be confirmed by WOMATE.';
  calendar:='';
 else
  schedule:=to_char(starts at time zone 'UTC','FMDay, DD FMMonth YYYY')||', '||to_char(starts at time zone 'UTC','HH24:MI')||' – '||to_char(ends at time zone 'UTC','HH24:MI')||' GMT';
  calendar:='https://calendar.google.com/calendar/render?action=TEMPLATE&text=WOMATE%20She%20Leads%20Asia%20Module%20'||p_module||'&dates='||to_char(starts at time zone 'UTC','YYYYMMDD"T"HH24MISS"Z"')||'/'||to_char(ends at time zone 'UTC','YYYYMMDD"T"HH24MISS"Z"');
 end if;
 module_title:=case p_module when '01' then 'Climate Risk Across Asian Communities' when '02' then 'Gender-Responsive Resilience and Adaptation' when '03' then 'Regional Climate Solutions and Responsible Innovation' when '04' then 'Governance, Finance and Public Influence' else 'Cross-Regional Leadership and Professional Pathways' end;
 html:='<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f1f6f2;color:#173d35;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 10px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#fff;border:1px solid #dce8df"><tr><td style="background:#073B39;padding:24px 28px;color:white"><strong style="font-size:28px">WOMATE<span style="color:#C6FF52">.</span></strong><div style="font-size:11px;letter-spacing:1.5px;margin-top:4px">WOMEN IN CLIMATE</div></td></tr><tr><td style="background:#0E4D4A;color:#fff;padding:30px 28px"><div style="color:#C6FF52;font-size:11px;font-weight:bold;letter-spacing:1px">SHE LEADS ASIA · COHORT 1 · 2027</div><h1 style="font:700 32px/1.15 Georgia,serif;margin:16px 0 8px">Your host appointment is confirmed.</h1><p style="margin:0;font-size:15px">Welcome to the programme delivery team.</p></td></tr><tr><td style="padding:28px;font-size:15px;line-height:1.7"><p><strong>Dear '||private.womate_host_escape(p_name)||',</strong></p><p>Thank you for accepting your voluntary engagement. We are pleased to confirm your appointment as Programme Host / Moderator for She Leads Asia 2027.</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f8f0;border-left:4px solid #91bd58"><tr><td style="padding:18px"><div style="font-size:11px;font-weight:bold;color:#416b49">YOUR APPOINTMENT</div><h2 style="margin:8px 0;font-size:21px">Module '||p_module||' · '||private.womate_host_escape(module_title)||'</h2><p style="margin:8px 0"><strong>Scheduled live session (GMT):</strong><br>'||private.womate_host_escape(schedule)||'</p><p style="margin:8px 0"><strong>Guest speaker:</strong> '||private.womate_host_escape(coalesce(nullif(s->>'speaker_name',''),'To be confirmed by WOMATE'))||'</p></td></tr></table>'||
 case when calendar<>'' then '<p><a href="'||private.womate_host_escape(calendar)||'" style="display:inline-block;background:#073B39;color:white;padding:12px 18px;text-decoration:none;border-radius:6px;font-weight:bold">Add session to Google Calendar</a></p>' else '' end||
 '<h2 style="font-size:22px;color:#073B39">Your next steps</h2><p>Review the guide below. Prepare your introduction, speaker transitions and moderation responsibilities. The programme team will communicate the private joining link, rehearsal arrangements, conversation guide and confirmed escalation contact separately. Reply to this email if you need clarification.</p><p>Host appointments do not grant Canopy staff access or access to participant records.</p><hr style="border:0;border-top:1px solid #dce8df;margin:26px 0"><div style="font-size:11px;font-weight:bold;color:#416b49">HOST GUIDE · VERSION '||d.version||'</div><h2 style="font-size:22px;color:#073B39">Programme Host / Moderator Guide</h2><div style="font-size:14px;line-height:1.75;overflow-wrap:anywhere">'||replace(replace(private.womate_host_escape(d.body),chr(13),''),chr(10),'<br>')||'</div><p style="margin-top:24px">Thank you for your contribution.<br><strong>The WOMATE Team</strong></p></td></tr><tr><td style="background:#073B39;color:#d5e8df;padding:24px 28px;font-size:12px"><strong style="color:#fff;font-size:16px">WOMATE</strong><br>Women in Climate · <a href="https://www.womate.org" style="color:#C6FF52">womate.org</a><br>womatead@gmail.com</td></tr></table></td></tr></table></body></html>';
 return jsonb_build_object('subject',subject,'html',html,'guide_version',d.version,'guide_approved',approved,'module',p_module,'session_schedule',schedule,'session_ready',starts is not null and ends is not null and ends>starts,'calendar_url',calendar,'fingerprint',encode(sha256(convert_to(subject||html,'UTF8')),'hex'));
end $fn$;
create function private.womate_host_queue_snapshot() returns trigger language plpgsql security definer set search_path='' as $fn$
declare a private.womate_asia_team_applications%rowtype; content jsonb;
begin
 if new.template_key<>'asia_team_staff_onboarding' or new.cohort_key<>'she-leads-asia-c1-2027' then return new; end if;
 select * into a from private.womate_asia_team_applications where id=new.recruitment_application_id and role_key='hosts';
 if not found then return new; end if;
 if a.status<>'appointed' or a.email_verified_at is null or a.module_confirmed_at is null or a.module_confirmed_by is null or lower(btrim(a.email))<>lower(btrim(new.recipient_email)) or not exists(select 1 from private.womate_asia_staff_offers o where o.application_id=a.id and o.accepted_at is not null and o.declined_at is null) then raise exception 'Confirmed host appointment and accepted engagement required'; end if;
 content:=private.womate_host_mail_content(a.full_name,a.module_id,false);
 if not coalesce((content->>'session_ready')::boolean,false) then raise exception 'Configure the host module session before confirming appointment'; end if;
 new.subject:=content->>'subject';
 new.payload:=new.payload||jsonb_build_object('host_appointment',content);
 return new;
end $fn$;
create trigger womate_host_appointment_snapshot before insert on public.womate_admissions_email_queue for each row execute function private.womate_host_queue_snapshot();
create function private.womate_host_appointment_preview(p_id uuid default null,p_module text default '01') returns jsonb language plpgsql stable security definer set search_path='' as $fn$
declare a private.womate_asia_team_applications%rowtype; q public.womate_admissions_email_queue%rowtype; content jsonb; ready boolean:=false; accepted boolean:=false;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 if p_id is null then return private.womate_host_mail_content('Example Host',p_module,true)||jsonb_build_object('sample',true,'ready',false,'recipient','Preview only — no email recipient'); end if;
 select * into a from private.womate_asia_team_applications where id=p_id and cohort_key='she-leads-asia-c1-2027' and role_key='hosts';
 if not found then raise exception 'Host application not found'; end if;
 select * into q from public.womate_admissions_email_queue where recruitment_application_id=a.id and template_key='asia_team_staff_onboarding' order by created_at desc limit 1;
 if found and q.payload ? 'host_appointment' then content:=q.payload->'host_appointment';
 else content:=private.womate_host_mail_content(a.full_name,coalesce(nullif(a.module_id,''),p_module),true); end if;
 accepted:=exists(select 1 from private.womate_asia_staff_offers o where o.application_id=a.id and o.accepted_at is not null and o.declined_at is null);
 ready:=a.status='accepted' and a.email_verified_at is not null and a.module_confirmed_at is not null and a.module_confirmed_by is not null and accepted and coalesce((content->>'guide_approved')::boolean,false) and coalesce((content->>'session_ready')::boolean,false);
 return content||jsonb_build_object('sample',false,'recipient',a.email,'ready',ready,'offer_accepted',accepted,'module_confirmed',a.module_confirmed_at is not null and a.module_confirmed_by is not null,'application_status',a.status,'delivery',case when q.id is null then null else jsonb_build_object('status',q.status,'attempts',q.attempts,'sent_at',q.sent_at,'last_error',q.last_error,'next_attempt_at',q.next_attempt_at) end);
end $fn$;
create function public.womate_host_appointment_preview(p_id uuid default null,p_module text default '01') returns jsonb language sql stable security invoker set search_path='' as $$ select private.womate_host_appointment_preview(p_id,p_module) $$;
create function private.womate_host_confirm_appointment(p_id uuid,p_fingerprint text,p_note text) returns boolean language plpgsql security definer set search_path='' as $fn$
declare result jsonb;
begin
 if auth.uid() is null or not public.canopy_is_womate_admin(auth.uid()) then raise exception 'Administrator required'; end if;
 perform 1 from private.womate_asia_team_applications where id=p_id and role_key='hosts' and cohort_key='she-leads-asia-c1-2027' for update;
 if not found then raise exception 'Host application not found'; end if;
 -- Prevent a concurrent guide revision or schedule change between preview validation and queue snapshot.
 lock table private.womate_asia_documents in share mode;
 perform 1 from public.canopy_programme_cohorts where cohort_key='she-leads-asia-c1-2027' for share;
 result:=private.womate_host_appointment_preview(p_id,'01');
 if not coalesce((result->>'ready')::boolean,false) then raise exception 'Host appointment not ready: verify email, accepted offer, module, session and approved guide'; end if;
 if p_fingerprint is null or p_fingerprint<>result->>'fingerprint' then raise exception 'Email content changed; refresh the preview before confirming'; end if;
 return public.womate_asia_team_decide(p_id,'appointed',p_note);
end $fn$;
create function public.womate_host_confirm_appointment(p_id uuid,p_fingerprint text,p_note text) returns boolean language sql security invoker set search_path='' as $$ select private.womate_host_confirm_appointment(p_id,p_fingerprint,p_note) $$;
revoke all on function private.womate_host_escape(text),private.womate_host_mail_content(text,text,boolean),private.womate_host_queue_snapshot() from public,anon,authenticated;
revoke all on function private.womate_host_appointment_preview(uuid,text),public.womate_host_appointment_preview(uuid,text),private.womate_host_confirm_appointment(uuid,text,text),public.womate_host_confirm_appointment(uuid,text,text) from public,anon;
grant execute on function private.womate_host_appointment_preview(uuid,text),public.womate_host_appointment_preview(uuid,text),private.womate_host_confirm_appointment(uuid,text,text),public.womate_host_confirm_appointment(uuid,text,text) to authenticated;
