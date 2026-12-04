CREATE TABLE private.canopy_2027_quiz_results(cohort_key text NOT NULL,user_id uuid NOT NULL,module_id text NOT NULL CHECK(module_id ~ '^0[1-5]$'),score integer NOT NULL CHECK(score>=0),total integer NOT NULL CHECK(total BETWEEN 1 AND 20 AND score<=total),updated_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(cohort_key,user_id,module_id));
ALTER TABLE private.canopy_2027_quiz_results ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON private.canopy_2027_quiz_results FROM PUBLIC,anon,authenticated;
CREATE FUNCTION public.canopy_27_save_practice_quiz(p_cohort text,p_module text,p_score integer,p_total integer) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
IF auth.uid() IS NULL OR NOT coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) THEN RAISE EXCEPTION 'Active cohort membership required'; END IF;
IF p_module IS NULL OR p_module !~ '^0[1-5]$' OR NOT coalesce(private.canopy_27_module_open(p_cohort,p_module),false) THEN RAISE EXCEPTION 'Module not open'; END IF;
IF p_score IS NULL OR p_total IS NULL OR p_total NOT BETWEEN 1 AND 20 OR p_score NOT BETWEEN 0 AND p_total THEN RAISE EXCEPTION 'Invalid practice result'; END IF;
INSERT INTO private.canopy_2027_quiz_results(cohort_key,user_id,module_id,score,total) VALUES(p_cohort,auth.uid(),p_module,p_score,p_total) ON CONFLICT(cohort_key,user_id,module_id) DO UPDATE SET score=excluded.score,total=excluded.total,updated_at=now();
RETURN true;
END $$;
CREATE FUNCTION public.canopy_27_my_practice_quizzes(p_cohort text) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path='' AS $$
BEGIN
IF auth.uid() IS NULL OR NOT coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) THEN RAISE EXCEPTION 'Active cohort membership required'; END IF;
RETURN coalesce((SELECT jsonb_agg(jsonb_build_object('module_id',module_id,'score',score,'total',total,'updated_at',updated_at) ORDER BY module_id) FROM private.canopy_2027_quiz_results WHERE cohort_key=p_cohort AND user_id=auth.uid()),'[]'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.canopy_27_save_practice_quiz(text,text,integer,integer),public.canopy_27_my_practice_quizzes(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.canopy_27_save_practice_quiz(text,text,integer,integer),public.canopy_27_my_practice_quizzes(text) TO authenticated;

