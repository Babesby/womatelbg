-- WOMATE 08.6H.3C.2
-- Extend the existing authenticated workspace response.
-- Preserve membership checks and existing workspace fields.

do $migration$
declare

 v_definition text;

 v_old text:=
  '''score'',s.score,''feedback'',s.feedback';

 v_new text:=
  '''score'',s.score,''paragraph_mark'',s.paragraph_mark,''practical_mark'',s.practical_mark,''speaker_mark'',s.speaker_mark,''feedback'',s.feedback';

begin

 select pg_get_functiondef(
  'public.canopy_27_my_workspace(text)'::regprocedure
 )
 into v_definition;

 if v_definition is null then

  raise exception 'Existing learner workspace function not found';

 end if;

 if strpos(v_definition,v_new)>0 then

  return;

 end if;

 if strpos(v_definition,v_old)=0 then

  raise exception 'Learner workspace definition differs from expected schema. Review before release.';

 end if;

 execute replace(
  v_definition,
  v_old,
  v_new
 );

end;
$migration$;

-- The existing function signature, owner,
-- execution privileges and membership checks remain intact.
-- No learner grades are inserted or updated.
