-- Draft migration for CANOPY MFA recovery codes. Apply only after review in an isolated Supabase environment.
create schema if not exists private;
create table if not exists private.canopy_mfa_recovery_codes (
 user_id uuid not null references auth.users(id) on delete cascade,
 code_hash text not null,
 created_at timestamptz not null default now(),
 primary key(user_id,code_hash)
);
create table if not exists private.canopy_mfa_recovery_limits (
 user_id uuid primary key references auth.users(id) on delete cascade,
 failures integer not null default 0,
 locked_until timestamptz,
 updated_at timestamptz not null default now()
);
alter table private.canopy_mfa_recovery_codes enable row level security;
alter table private.canopy_mfa_recovery_limits enable row level security;
revoke all on schema private from public, anon, authenticated;
revoke all on private.canopy_mfa_recovery_codes,private.canopy_mfa_recovery_limits from public,anon,authenticated;

create or replace function public.canopy_recovery_replace(p_user_id uuid,p_hashes text[])
returns void language plpgsql security definer set search_path='' as $$
begin
 if current_setting('request.jwt.claim.role',true) is distinct from 'service_role' then raise exception 'Not authorized'; end if;
 if p_user_id is null or cardinality(p_hashes) <> 8 or
    (select count(distinct h) from unnest(p_hashes) as h) <> 8 or
    exists(select 1 from unnest(p_hashes) as h where h !~ '^[0-9a-f]{64}$')
 then raise exception 'Invalid recovery set'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user_id::text,0));
 delete from private.canopy_mfa_recovery_codes where user_id=p_user_id;
 insert into private.canopy_mfa_recovery_codes(user_id,code_hash)
 select p_user_id,h from unnest(p_hashes) as h;
 insert into private.canopy_mfa_recovery_limits(user_id,failures,locked_until,updated_at)
 values(p_user_id,0,null,now())
 on conflict(user_id) do update set failures=0,locked_until=null,updated_at=now();
end; $$;

create or replace function public.canopy_recovery_consume(p_user_id uuid,p_hash text)
returns boolean language plpgsql security definer set search_path='' as $$
declare v_limit private.canopy_mfa_recovery_limits%rowtype; v_deleted integer;
begin
 if current_setting('request.jwt.claim.role',true) is distinct from 'service_role' then raise exception 'Not authorized'; end if;
 if p_user_id is null or p_hash !~ '^[0-9a-f]{64}$' then return false; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user_id::text,0));
 insert into private.canopy_mfa_recovery_limits(user_id) values(p_user_id) on conflict do nothing;
 select * into v_limit from private.canopy_mfa_recovery_limits where user_id=p_user_id for update;
 if v_limit.locked_until > now() then return false; end if;
 delete from private.canopy_mfa_recovery_codes where user_id=p_user_id and code_hash=p_hash;
 get diagnostics v_deleted = row_count;
 if v_deleted > 0 then
   update private.canopy_mfa_recovery_limits set failures=0,locked_until=null,updated_at=now() where user_id=p_user_id;
   return true;
 end if;
 update private.canopy_mfa_recovery_limits set
 failures=case when updated_at < now()-interval '15 minutes' then 1 else failures+1 end,
 locked_until=case when (case when updated_at < now()-interval '15 minutes' then 1 else failures+1 end)>=5 then now()+interval '15 minutes' else null end,
 updated_at=now()
 where user_id=p_user_id;
 return false;
end; $$;
revoke all on function public.canopy_recovery_replace(uuid,text[]) from public,anon,authenticated;
revoke all on function public.canopy_recovery_consume(uuid,text) from public,anon,authenticated;
grant execute on function public.canopy_recovery_replace(uuid,text[]) to service_role;
grant execute on function public.canopy_recovery_consume(uuid,text) to service_role;
