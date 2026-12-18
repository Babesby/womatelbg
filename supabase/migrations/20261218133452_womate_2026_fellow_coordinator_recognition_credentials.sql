-- Register six programme-owner supplied November 2026 staff recognition credentials.
ALTER TABLE private.womate_staff_recognition_credentials
 DROP CONSTRAINT womate_staff_recognition_credentials_certificate_code_check,
 ADD CONSTRAINT womate_staff_recognition_credentials_certificate_code_check CHECK (certificate_code ~ '^SLCMP-C2-((PMM|DPMM)-[A-Z]{2}|(LEF|LEC)-M0[1-5]-[0-9]{3})$');
INSERT INTO private.womate_staff_recognition_credentials (certificate_code,recipient_name,recognition_role,issued_label,status) VALUES
('SLCMP-C2-LEF-M01-001','Ivy Mensah','Learning Experience Fellow — Module 01: Understanding Climate Change','November 2026','issued'),
('SLCMP-C2-LEF-M02-002','Loza Tensae','Learning Experience Fellow — Module 02: Gender & Climate Justice','November 2026','issued'),
('SLCMP-C2-LEF-M03-004','Amandisa Diko','Learning Experience Fellow — Module 03: Climate Advocacy & Digital Innovation','November 2026','issued'),
('SLCMP-C2-LEF-M04-003','Andile Ntshalintshali','Learning Experience Fellow — Module 04: Climate Governance & Policy','November 2026','issued'),
('SLCMP-C2-LEC-M03-003','Lilian Musa Charles','Learning Experience Coordinator — Module 03: Climate Advocacy & Digital Innovation','November 2026','issued'),
('SLCMP-C2-LEC-M04-001','Riya Saini','Learning Experience Coordinator — Module 04: Climate Governance & Policy','November 2026','issued')
ON CONFLICT (certificate_code) DO NOTHING;
CREATE OR REPLACE FUNCTION public.womate_verify_certificate(p_code text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE rec private.womate_staff_recognition_credentials%rowtype; c public.womate_certificate_credentials%rowtype; code text:=upper(btrim(coalesce(p_code,'')));
BEGIN
 IF code ~ '^SLCMP-C2-((PMM|DPMM)-[A-Z]{2}|(LEF|LEC)-M0[1-5]-[0-9]{3})$' THEN
  SELECT * INTO rec FROM private.womate_staff_recognition_credentials WHERE certificate_code=code;
  IF FOUND THEN
   RETURN jsonb_build_object('found',true,'certificate_id',rec.certificate_code,'recipient_name',rec.recipient_name,'programme_name','She Leads Climate Mentorship Programme','cohort','Cohort 2 · 2026','award_type','Certificate of Recognition','recognition_role',rec.recognition_role,'issued_label',rec.issued_label,'status',rec.status);
  END IF;
  RETURN jsonb_build_object('found',false);
 END IF;
 IF code !~ '^SLCMPC02-[0-9]{3,10}$' THEN RETURN jsonb_build_object('found',false); END IF;
 IF now()<'2026-10-29 00:00:00+00'::timestamptz THEN RETURN jsonb_build_object('found',false,'status','not_released'); END IF;
 SELECT * INTO c FROM public.womate_certificate_credentials WHERE credential_code=code LIMIT 1;
 IF FOUND THEN
  IF NOT EXISTS(SELECT 1 FROM public.womate_c2_graduation_release r WHERE r.user_id=c.recipient_id)
   THEN RETURN jsonb_build_object('found',false,'status','pending_final_clearance'); END IF;
  RETURN jsonb_build_object('found',true,'certificate_id',c.credential_code,'recipient_name',c.recipient_name,'programme_name',c.programme_name,'cohort',c.cohort_label,'award_type',c.award_type,'issued_at',c.issued_at,'status',c.status);
 END IF;
 RETURN jsonb_build_object('found',false);
END;$function$;
