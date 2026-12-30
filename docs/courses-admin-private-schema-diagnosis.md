# Courses Academy — Admin permission incident (read-only diagnosis)

**Status:** Open. **Symptom:** Admin Courses at `/canopy/manage/courses` returns `permission denied for schema private` while invoking `public.womate_course_admin_workspace`.

**Safety boundary:** Do not grant `USAGE` on `private` to `anon`, `authenticated` or `PUBLIC`. Do not switch functions to `SECURITY DEFINER` or edit policies without separate owner approval. No changes to cohort functions, admissions, handbooks or checkpoint 05.001.

## Run in the authorised Supabase SQL editor (read-only)

```sql
-- Locate exact overloads, owners, security mode, grants and schema path.
select p.oid::regprocedure::text as signature,
       n.nspname as schema_name,
       pg_get_userbyid(p.proowner) as function_owner,
       p.prosecdef as security_definer,
       p.proconfig as function_settings,
       p.proacl as explicit_execute_grants,
       pg_get_functiondef(p.oid) as definition
from pg_proc p
join pg_namespace n on n.oid=p.pronamespace
where p.proname='womate_course_admin_workspace'
order by n.nspname,p.oid::regprocedure::text;

-- Inspect role/schema usage only. This query does not change grants.
select n.nspname as schema_name,
       has_schema_privilege('authenticated',n.oid,'USAGE') as authenticated_has_usage,
       has_schema_privilege('anon',n.oid,'USAGE') as anon_has_usage,
       has_schema_privilege('service_role',n.oid,'USAGE') as service_role_has_usage
from pg_namespace n where n.nspname in ('public','private');

-- Discover direct function dependencies on objects in private schema.
select p.oid::regprocedure::text as function_signature,
       d.refobjid::regclass::text as referenced_relation,
       d.deptype
from pg_proc p
join pg_depend d on d.objid=p.oid and d.classid='pg_proc'::regclass
join pg_class c on c.oid=d.refobjid and d.refclassid='pg_class'::regclass
join pg_namespace n on n.oid=c.relnamespace
where p.proname='womate_course_admin_workspace' and n.nspname='private';
```

## Review before any change

1. Confirm the actual function definition and which SQL statement references `private`. Dynamic SQL may not appear in `pg_depend`; review the full definition.
2. Check the executing role, the function's `SECURITY INVOKER`/`DEFINER` mode, and whether it calls nested functions or views.
3. Determine whether the correct fix is a narrowly scoped server-side interface, a missing function-level grant, or a faulty dependency. Preserve the established admin authorisation checks.
4. Obtain explicit owner approval for any SQL, RLS, grant, owner or permission change.
5. After approval, verify authorised admin success **and** non-admin denial, with representative empty and populated results. Recheck Africa 2026, Africa 2027 and Asia 2027 routes.
6. Record observed results and rollback plan before requesting production release.

**Note:** A successful Vercel build does not verify database permissions. The frontend's explanatory error state is not a backend fix.
