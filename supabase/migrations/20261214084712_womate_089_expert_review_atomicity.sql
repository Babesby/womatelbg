-- Release 08.9: serialize Expert Studio authoring and review submission.
CREATE OR REPLACE FUNCTION public.womate_course_expert_save_lesson(p_course uuid,p_module integer,p_number integer,p_title text,p_objective text,p_body text,p_activity text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE r uuid; owner uuid; status_text text;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in'; END IF;
 SELECT instructor_id,expert_review_status INTO owner,status_text FROM public.womate_short_course_catalog WHERE id=p_course AND instructor_id=auth.uid() FOR UPDATE;
 IF NOT FOUND OR owner IS DISTINCT FROM auth.uid() OR coalesce(status_text,'') NOT IN ('draft','changes_requested') THEN RAISE EXCEPTION 'This course is not editable by you'; END IF;
 IF p_module IS NULL OR p_module NOT BETWEEN 1 AND 12 OR p_number IS NULL OR p_number NOT BETWEEN 1 AND 12 OR length(btrim(coalesce(p_title,'')))<5 OR length(btrim(coalesce(p_body,'')))<250 OR length(btrim(coalesce(p_activity,'')))<40 THEN RAISE EXCEPTION 'Provide module, lesson, substantive original content (250+ characters) and activity'; END IF;
 INSERT INTO public.womate_course_lessons(course_id,module_number,lesson_number,title,objective,body,activity,is_published)
 VALUES(p_course,p_module,p_number,btrim(p_title),btrim(p_objective),btrim(p_body),btrim(p_activity),false)
 ON CONFLICT(course_id,module_number,lesson_number) DO UPDATE SET title=excluded.title,objective=excluded.objective,body=excluded.body,activity=excluded.activity,is_published=false,updated_at=now() RETURNING id INTO r;
 RETURN r;
END $function$;
CREATE OR REPLACE FUNCTION public.womate_course_expert_save_assessment(p_course uuid,p_module integer,p_title text,p_instructions text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE v_id uuid;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Only your editable draft courses can be changed'; END IF;
 PERFORM 1 FROM public.womate_short_course_catalog WHERE id=p_course AND instructor_id=auth.uid() AND expert_review_status IN ('draft','changes_requested') FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Only your editable draft courses can be changed'; END IF;
 IF p_module IS NULL OR p_module NOT BETWEEN 1 AND 12 OR length(btrim(coalesce(p_title,''))) NOT BETWEEN 10 AND 160 OR length(btrim(coalesce(p_instructions,''))) NOT BETWEEN 120 AND 6000 THEN RAISE EXCEPTION 'Provide a valid module, assessment title, and detailed instructions (120–6000 characters)'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.womate_course_lessons WHERE course_id=p_course AND module_number=p_module) THEN RAISE EXCEPTION 'Add lessons to this module first'; END IF;
 INSERT INTO public.womate_course_assessments(course_id,module_number,title,instructions,rubric,required)
 VALUES(p_course,p_module,btrim(p_title),btrim(p_instructions),'["Accuracy and credible evidence (25%)","Local relevance and inclusive practice (25%)","Practical feasibility and thoughtful judgement (25%)","Clarity, originality and ethical sourcing (25%)"]'::jsonb,true)
 ON CONFLICT(course_id,module_number) DO UPDATE SET title=excluded.title,instructions=excluded.instructions,rubric=excluded.rubric RETURNING id INTO v_id;
 RETURN v_id;
END $function$;
CREATE OR REPLACE FUNCTION public.womate_course_expert_submit(p_course uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $function$
DECLARE lesson_count int;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Course not available for submission'; END IF;
 PERFORM 1 FROM public.womate_short_course_catalog WHERE id=p_course AND instructor_id=auth.uid() AND expert_review_status IN ('draft','changes_requested') FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Course not available for submission'; END IF;
 SELECT count(*) INTO lesson_count FROM public.womate_course_lessons WHERE course_id=p_course;
 IF lesson_count<3 THEN RAISE EXCEPTION 'At least three substantive lessons are required'; END IF;
 IF EXISTS(SELECT 1 FROM public.womate_course_lessons l WHERE l.course_id=p_course AND NOT EXISTS(SELECT 1 FROM public.womate_course_assessments a WHERE a.course_id=l.course_id AND a.module_number=l.module_number AND a.required)) THEN RAISE EXCEPTION 'Add one applied assessment for each module'; END IF;
 UPDATE public.womate_short_course_catalog SET expert_review_status='submitted',review_note=null,updated_at=now() WHERE id=p_course;
 RETURN 'submitted';
END $function$;
