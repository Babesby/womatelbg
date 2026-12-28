-- Additive evaluation video URL support; preserves all existing feedback records.
ALTER TABLE private.canopy_graduation_feedback ADD COLUMN IF NOT EXISTS video_testimonial_url text;
CREATE OR REPLACE FUNCTION public.canopy_27_submit_evaluation_with_video(
 p_cohort text,p_satisfaction integer,p_relevance integer,p_confidence integer,p_support integer,
 p_most_useful text,p_improvements text,p_full_name text,p_nationality text,p_overall_feedback text,
 p_publicity_consent boolean,p_recommend text,p_video_testimonial_url text DEFAULT NULL
) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE v jsonb; url text := nullif(btrim(p_video_testimonial_url),'');
BEGIN
 IF url IS NOT NULL AND (length(url)>4096 OR url !~* '^https?://[^[:space:]/?#]+[^[:space:]]*$')
 THEN RAISE EXCEPTION 'Enter a valid http or https video testimonial URL'; END IF;
 v:=public.canopy_27_submit_evaluation(p_cohort,p_satisfaction,p_relevance,p_confidence,p_support,p_most_useful,p_improvements,p_full_name,p_nationality,p_overall_feedback,p_publicity_consent,p_recommend);
 IF coalesce((v->>'submitted')::boolean,false) THEN
   UPDATE private.canopy_graduation_feedback SET video_testimonial_url=url
   WHERE cohort_key=p_cohort AND user_id=auth.uid() AND video_testimonial_url IS NULL;
 END IF;
 RETURN v;
END $$;
REVOKE ALL ON FUNCTION public.canopy_27_submit_evaluation_with_video(text,integer,integer,integer,integer,text,text,text,text,text,boolean,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.canopy_27_submit_evaluation_with_video(text,integer,integer,integer,integer,text,text,text,text,text,boolean,text,text) TO authenticated;
CREATE OR REPLACE FUNCTION public.canopy_27_admin_feedback(p_cohort text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.canopy_is_womate_admin(auth.uid()) THEN RAISE EXCEPTION 'Administrator required'; END IF;
 IF p_cohort IS NULL OR p_cohort NOT IN ('she-leads-asia-c1-2027','she-leads-climate-c3-2027') THEN RAISE EXCEPTION 'Select a 2027 cohort'; END IF;
 RETURN coalesce((SELECT jsonb_agg(jsonb_build_object(
 'user_id',m.user_id,'name',p.full_name,'country',p.country,'submitted_at',f.submitted_at,
 'satisfaction',f.satisfaction,'relevance',f.relevance,'confidence',f.confidence,'support',f.support,
 'most_useful',f.most_useful,'improvements',f.improvements,'respondent_name',f.respondent_name,
 'respondent_email',f.respondent_email,'nationality',f.nationality,'overall_feedback',f.overall_feedback,
 'publicity_consent',f.publicity_consent,'recommend',f.recommend,'video_testimonial_url',f.video_testimonial_url)
 ORDER BY f.submitted_at DESC NULLS LAST,p.full_name)
 FROM public.canopy_cohort_memberships m JOIN public.canopy_profiles p ON p.user_id=m.user_id
 LEFT JOIN private.canopy_graduation_feedback f ON f.cohort_key=m.cohort_key AND f.user_id=m.user_id
 WHERE m.cohort_key=p_cohort AND m.status IN ('active','completed')),'[]'::jsonb);
END $$;
