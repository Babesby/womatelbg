CREATE TABLE private.womate_2027_staff_codes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 cohort_key text NOT NULL REFERENCES public.canopy_programme_cohorts(cohort_key),
 staff_role text NOT NULL CHECK (staff_role IN ('programme_lead','programme_operations','programme_coordinator','mentor_lead')),
 module_id text,
 intended_email text NOT NULL CHECK (length(intended_email) BETWEEN 3 AND 254),
 code_hash text NOT NULL UNIQUE,
 created_by uuid NOT NULL REFERENCES auth.users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL,
 redeemed_by uuid REFERENCES auth.users(id),
 redeemed_at timestamptz,
 revoked_at timestamptz,
 CHECK ((staff_role IN ('programme_coordinator','mentor_lead') AND module_id IS NOT NULL AND module_id IN ('module-01','module-02','module-03','module-04','module-05')) OR (staff_role IN ('programme_lead','programme_operations') AND module_id IS NULL))
);
ALTER TABLE private.womate_2027_staff_codes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.womate_2027_staff_codes FROM PUBLIC, anon, authenticated;
ALTER TABLE public.canopy_cohort_staff_assignments ADD COLUMN IF NOT EXISTS module_id text;
CREATE OR REPLACE FUNCTION public.womate_2027_create_staff_code(p_cohort text,p_role text,p_module text,p_email text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE v_code text; v_id uuid;
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 IF p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Unsupported cohort'; END IF;
 IF p_email IS NULL OR position('@' in trim(p_email))<2 THEN RAISE EXCEPTION 'Enter intended staff email'; END IF;
 v_code:='W27-'||upper(replace(gen_random_uuid()::text,'-',''))||upper(replace(gen_random_uuid()::text,'-',''));
 INSERT INTO private.womate_2027_staff_codes(cohort_key,staff_role,module_id,intended_email,code_hash,created_by,expires_at)
 VALUES(p_cohort,p_role,p_module,lower(trim(p_email)),encode(sha256(convert_to(v_code,'UTF8')),'hex'),auth.uid(),now()+interval '14 days') RETURNING id INTO v_id;
 RETURN jsonb_build_object('id',v_id,'access_code',v_code,'cohort_key',p_cohort,'staff_role',p_role,'module_id',p_module);
END $$;
CREATE OR REPLACE FUNCTION public.womate_2027_activate_staff_code(p_code text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE c private.womate_2027_staff_codes%rowtype; v_region text; v_email text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in first'; END IF;
 SELECT lower(email) INTO v_email FROM auth.users WHERE id=auth.uid() AND email_confirmed_at IS NOT NULL;
 IF v_email IS NULL THEN RAISE EXCEPTION 'Verify your email first'; END IF;
 SELECT * INTO c FROM private.womate_2027_staff_codes WHERE code_hash=encode(sha256(convert_to(upper(trim(p_code)),'UTF8')),'hex') FOR UPDATE;
 IF NOT FOUND OR c.intended_email<>v_email OR c.revoked_at IS NOT NULL OR c.redeemed_at IS NOT NULL OR c.expires_at<=now() THEN RAISE EXCEPTION 'Invalid or expired staff code'; END IF;
 SELECT region INTO v_region FROM public.canopy_programme_cohorts WHERE cohort_key=c.cohort_key;
 INSERT INTO public.canopy_cohort_staff_assignments(cohort_key,user_id,staff_role,region_scope,module_id,status)
 VALUES(c.cohort_key,auth.uid(),c.staff_role,v_region,c.module_id,'active')
 ON CONFLICT(cohort_key,user_id,staff_role) DO NOTHING;
 IF NOT FOUND THEN RAISE EXCEPTION 'Existing staff assignment; contact administrator'; END IF;
 UPDATE private.womate_2027_staff_codes SET redeemed_by=auth.uid(),redeemed_at=now() WHERE id=c.id;
 RETURN jsonb_build_object('cohort_key',c.cohort_key,'staff_role',c.staff_role,'module_id',c.module_id);
END $$;
CREATE OR REPLACE FUNCTION public.womate_2027_revoke_staff_code(p_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 UPDATE private.womate_2027_staff_codes SET revoked_at=now() WHERE id=p_id AND redeemed_at IS NULL AND revoked_at IS NULL;
 RETURN FOUND;
END $$;
CREATE OR REPLACE FUNCTION public.womate_2027_deactivate_staff(p_assignment uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator access required'; END IF;
 UPDATE public.canopy_cohort_staff_assignments SET status='inactive',updated_at=now() WHERE id=p_assignment AND cohort_key IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027');
 RETURN FOUND;
END $$;
CREATE OR REPLACE FUNCTION public.womate_2027_staff_dashboard(p_cohort text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE wide boolean; modules text[];
BEGIN
 IF auth.uid() IS NULL OR p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Access denied'; END IF;
 wide:=public.canopy_is_womate_admin(auth.uid()) OR EXISTS(SELECT 1 FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_lead','programme_operations'));
 SELECT array_agg(module_id) INTO modules FROM public.canopy_cohort_staff_assignments WHERE user_id=auth.uid() AND cohort_key=p_cohort AND status='active' AND staff_role IN ('programme_coordinator','mentor_lead') AND module_id IS NOT NULL;
 IF NOT wide AND coalesce(cardinality(modules),0)=0 THEN RAISE EXCEPTION 'Access denied'; END IF;
 RETURN jsonb_build_object('cohort_key',p_cohort,'modules',CASE WHEN wide THEN NULL ELSE to_jsonb(modules) END,
 'active_learners',CASE WHEN wide THEN (SELECT count(*) FROM public.canopy_cohort_memberships WHERE cohort_key=p_cohort AND status='active') ELSE NULL END,
 'submission_counts',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT s.module_id,s.status,count(*) AS total FROM public.canopy_2027_submissions s JOIN public.canopy_cohort_memberships m ON m.user_id=s.user_id AND m.cohort_key=s.cohort_key AND m.status='active' WHERE s.cohort_key=p_cohort AND (wide OR s.module_id=ANY(modules)) GROUP BY s.module_id,s.status) t),'[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.womate_2027_create_staff_code(text,text,text,text),public.womate_2027_activate_staff_code(text),public.womate_2027_revoke_staff_code(uuid),public.womate_2027_deactivate_staff(uuid),public.womate_2027_staff_dashboard(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.womate_2027_create_staff_code(text,text,text,text),public.womate_2027_activate_staff_code(text),public.womate_2027_revoke_staff_code(uuid),public.womate_2027_deactivate_staff(uuid),public.womate_2027_staff_dashboard(text) TO authenticated;
