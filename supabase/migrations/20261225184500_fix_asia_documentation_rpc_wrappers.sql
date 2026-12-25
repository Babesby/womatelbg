-- Document RPC wrappers need privileged access to private schema; underlying functions enforce audience and admin checks.
alter function public.womate_asia_document_list() security definer;
alter function public.womate_asia_document_change(text,integer,text,text) security definer;
