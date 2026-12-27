create or replace function private.womate_partner_deletion_audit() returns trigger language plpgsql security definer set search_path='' as $$
declare v_stage text;v_note text;v_partner uuid;
begin
 v_partner:=old.partner_id;
 select stage into v_stage from private.womate_asia_partner_outreach where id=v_partner;
 if tg_table_name='womate_asia_partner_meetings' then v_note:='Meeting draft deleted: '||left(old.title,180);
 else v_note:='Partnership activity deleted: '||left(old.title,180);end if;
 insert into private.womate_asia_partner_outreach_events(partner_id,stage,note,actor) values(v_partner,v_stage,v_note,auth.uid());
 return old;
end $$;
drop trigger if exists womate_partner_meeting_delete_history on private.womate_asia_partner_meetings;
create trigger womate_partner_meeting_delete_history after delete on private.womate_asia_partner_meetings for each row execute function private.womate_partner_deletion_audit();
drop trigger if exists womate_partner_milestone_delete_history on private.womate_asia_partner_milestones;
create trigger womate_partner_milestone_delete_history after delete on private.womate_asia_partner_milestones for each row execute function private.womate_partner_deletion_audit();
create or replace function private.womate_partner_report_delete_audit() returns trigger language plpgsql security definer set search_path='' as $$
declare v_stage text;
begin
 if old.reported_at is not null and new.reported_at is null then
 select stage into v_stage from private.womate_asia_partner_outreach where id=new.partner_id;
 insert into private.womate_asia_partner_outreach_events(partner_id,stage,note,actor) values(new.partner_id,v_stage,'Meeting report deleted: '||left(new.title,180),auth.uid());
 end if;
 return new;
end $$;
drop trigger if exists womate_partner_report_delete_history on private.womate_asia_partner_meetings;
create trigger womate_partner_report_delete_history after update of reported_at on private.womate_asia_partner_meetings for each row execute function private.womate_partner_report_delete_audit();