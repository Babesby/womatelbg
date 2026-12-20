CREATE OR REPLACE FUNCTION public.canopy_admin_graduation_reflections_2026()
RETURNS TABLE(user_id uuid, display_name text, reflection text, created_at timestamptz, state text)
LANGUAGE plpgsql SECURITY DEFINER SET search_path=''
AS $function$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.canopy_profiles AS p WHERE p.user_id=auth.uid() AND p.role='admin') THEN
   RAISE EXCEPTION 'Admin access required';
 END IF;
 RETURN QUERY SELECT r.user_id,r.display_name,r.reflection,r.created_at,coalesce(m.state,'visible')
 FROM public.canopy_graduation_2026_reflections AS r
 LEFT JOIN public.canopy_graduation_reflection_reviews_2026 AS m ON m.user_id=r.user_id
 ORDER BY r.created_at DESC LIMIT 500;
END
$function$;
REVOKE ALL ON FUNCTION public.canopy_admin_graduation_reflections_2026() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.canopy_admin_graduation_reflections_2026() TO authenticated;
