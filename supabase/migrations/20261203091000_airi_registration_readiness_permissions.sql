-- The service role can inspect PostgreSQL's trigger catalog without access to AIRI's private schema.
create or replace function public.is_airi_registration_ready()
returns boolean
language sql stable
set search_path = ''
as $$
  select exists (
    select 1
    from pg_catalog.pg_trigger as t
    join pg_catalog.pg_class as rel on rel.oid = t.tgrelid
    join pg_catalog.pg_namespace as tab_schema on tab_schema.oid = rel.relnamespace
    join pg_catalog.pg_proc as fn on fn.oid = t.tgfoid
    join pg_catalog.pg_namespace as fn_schema on fn_schema.oid = fn.pronamespace
    where tab_schema.nspname = 'auth'
      and rel.relname = 'users'
      and t.tgname = 'airi_classroom_registration'
      and fn_schema.nspname = 'airi_private'
      and fn.proname = 'enroll_classroom_registration'
      and t.tgenabled in ('O', 'A')
      and t.tgdeferrable and t.tginitdeferred
  )
$$;

revoke all on function public.is_airi_registration_ready() from public, anon, authenticated, service_role;
grant execute on function public.is_airi_registration_ready() to service_role;
