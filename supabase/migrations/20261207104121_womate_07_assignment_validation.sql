CREATE OR REPLACE FUNCTION public.canopy_27_save_assignment_draft(p_cohort text, p_module text, p_paragraph text, p_evidence text DEFAULT ''::text, p_speaker text DEFAULT ''::text)
 RETURNS timestamp with time zone
 LANGUAGE plpgsql
 SET search_path TO 'public', 'auth', 'pg_temp'
AS $function$
declare updated timestamptz;
begin
 if auth.uid() is null or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Cohort membership required'; end if;
 if p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid module'; end if;
 if not exists(select 1 from public.canopy_programme_cohorts where cohort_key=p_cohort and cohort_year=2027) then raise exception 'Not a 2027 cohort'; end if;
 if length(coalesce(p_paragraph,''))>10000 then raise exception 'Draft exceeds 10000 characters'; end if;
 if length(coalesce(p_evidence,''))>1000 or length(coalesce(p_speaker,''))>1000 then raise exception 'Link too long'; end if;
 if btrim(coalesce(p_evidence,''))<>'' and p_evidence !~* '^https://[^[:space:]]+$' then raise exception 'Practical evidence requires an HTTPS link'; end if;
 if btrim(coalesce(p_speaker,''))<>'' and p_speaker !~* '^https://[^[:space:]]+$' then raise exception 'Speaker evidence requires an HTTPS link'; end if;
 insert into public.canopy_2027_assignment_drafts(cohort_key,user_id,module_id,paragraph_response,evidence_url,speaker_url)
 values(p_cohort,auth.uid(),p_module,coalesce(p_paragraph,''),coalesce(p_evidence,''),coalesce(p_speaker,''))
 on conflict(cohort_key,user_id,module_id) do update set
 paragraph_response=excluded.paragraph_response,evidence_url=excluded.evidence_url,
 speaker_url=excluded.speaker_url,updated_at=now()
 returning updated_at into updated;
 return updated;
end $function$;
CREATE OR REPLACE FUNCTION public.canopy_27_submit_assignment_v2(p_cohort text, p_module text, p_response text, p_evidence text, p_speaker text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'auth', 'private', 'pg_temp'
AS $function$
declare attempts integer; next_id uuid; v_rules jsonb; v_speaker_at timestamptz; v_due_at timestamptz;
begin
 if auth.uid() is null or not coalesce(public.canopy_27_member(p_cohort,auth.uid()),false) then raise exception 'Cohort membership required'; end if;
 if p_module is null or p_module !~ '^0[1-5]$' then raise exception 'Invalid module'; end if;
 if not coalesce(private.canopy_27_module_open(p_cohort,p_module),false) then raise exception 'This module is not yet open'; end if;
 select delivery_rules into v_rules from public.canopy_programme_cohorts
 where cohort_key=p_cohort and cohort_year=2027;
 if v_rules is null then raise exception 'Unknown 2027 cohort'; end if;
 -- Mirrors Cohort 2's published three-part workflow, not invented session timing.
 if nullif(v_rules->'speaker_unlock_dates'->>p_module,'') is null or
    nullif(v_rules->'assignment_due_dates'->>p_module,'') is null then
    raise exception 'The speaker challenge and submission deadline have not been published for this week';
 end if;
 v_speaker_at:=(v_rules->'speaker_unlock_dates'->>p_module)::timestamptz;
 v_due_at:=(v_rules->'assignment_due_dates'->>p_module)::timestamptz;
 if now()<v_speaker_at then raise exception 'Speaker challenge is not open yet'; end if;
 if now()>coalesce(nullif(v_rules->'assignment_grace_dates'->>p_module,'')::timestamptz,v_due_at) then raise exception 'The submission deadline and any approved grace period have passed'; end if;
 if p_response is null or cardinality(regexp_split_to_array(btrim(p_response),'[[:space:]]+'))<80 or length(p_response)>10000 then raise exception 'The paragraph requires at least 80 words (maximum 10000 characters)'; end if;
 if p_evidence is null or btrim(p_evidence) !~* '^https://[^[:space:]]+$' or length(p_evidence)>1000 then
   raise exception 'Provide a viewable HTTPS link to your practical evidence';
 end if;
 if p_speaker is null or btrim(p_speaker) !~* '^https://[^[:space:]]+$' or length(p_speaker)>1000 then
   raise exception 'Provide a valid HTTPS link for your speaker challenge evidence';
 end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text||p_cohort||p_module,0));
 if exists(select 1 from public.canopy_2027_submissions
   where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module and status='approved') then
   raise exception 'This module has already been approved';
 end if;
 if exists(select 1 from public.canopy_2027_submissions
   where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module and status='submitted') then
   raise exception 'Your latest response is awaiting WOMATE review';
 end if;
 select count(*) into attempts from public.canopy_2027_submissions
 where user_id=auth.uid() and cohort_key=p_cohort and module_id=p_module;
 if attempts>=3 then raise exception 'Maximum of three assignment attempts reached; contact WOMATE'; end if;
 insert into public.canopy_2027_submissions(cohort_key,user_id,module_id,response,evidence_url,speaker_url,attempt)
 values(p_cohort,auth.uid(),p_module,btrim(p_response),btrim(p_evidence),btrim(p_speaker),attempts+1)
 returning id into next_id;
 return next_id;
end $function$;
