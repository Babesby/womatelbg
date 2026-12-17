do $$
declare r private.womate_asia_documents%rowtype; v_id text; v_paragraph text := E'## Professional standards\nTreat participants and colleagues respectfully, fairly and without discrimination or harassment. Use inclusive language and maintain professional boundaries.';
begin
 lock table private.womate_asia_documents in share row exclusive mode;
 if exists(select 1 from private.womate_asia_documents where id='conduct' and status<>'draft') then raise exception 'Approved conduct history exists; preserve it before retirement'; end if;
 foreach v_id in array array['speaker','host','coordinator'] loop
  select * into r from private.womate_asia_documents where id=v_id order by version desc limit 1;
  if not found then raise exception 'Required guide missing: %',v_id; end if;
  if strpos(r.body,v_paragraph)=0 then
   insert into private.womate_asia_documents(id,version,title,category,audience,body)
   values(r.id,r.version+1,r.title,r.category,r.audience,
    case when strpos(r.body,'## Common standards, escalation and success')>0 then replace(r.body,'## Common standards, escalation and success',v_paragraph||E'\n\n## Common standards, escalation and success') else rtrim(r.body)||E'\n\n'||v_paragraph end);
  end if;
 end loop;
 delete from private.womate_asia_documents where id='conduct' and status='draft';
end $$;
