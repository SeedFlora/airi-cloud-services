-- A new account created by the AIRI registration API is enrolled in the same transaction.
-- Supabase users can edit user metadata. Only the server can set this app metadata.
create or replace function airi_private.enroll_classroom_registration()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  -- GoTrue adds app metadata and confirms email after its initial insert.
  -- Read the final row when the Auth transaction is ready to commit.
  insert into airi_private.classroom_members (user_id)
  select u.id
  from auth.users as u
  where u.id = new.id
    and u.email_confirmed_at is not null
    and u.raw_app_meta_data -> 'airi_classroom_registration' = 'true'::jsonb
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function airi_private.enroll_classroom_registration() from public, anon, authenticated, service_role;

drop trigger if exists airi_classroom_registration on auth.users;
create constraint trigger airi_classroom_registration
after insert on auth.users
deferrable initially deferred
for each row
execute function airi_private.enroll_classroom_registration();

-- An older database must reject registration before any Auth user is created.
create or replace function public.is_airi_registration_ready()
returns boolean
language sql stable
set search_path = ''
as $$
  select exists (
    select 1
    from pg_catalog.pg_trigger as t
    where t.tgrelid = 'auth.users'::pg_catalog.regclass
      and t.tgname = 'airi_classroom_registration'
      and t.tgfoid = 'airi_private.enroll_classroom_registration()'::pg_catalog.regprocedure
      and t.tgenabled in ('O', 'A')
      and t.tgdeferrable and t.tginitdeferred
  )
$$;

revoke all on function public.is_airi_registration_ready() from public, anon, authenticated, service_role;
grant execute on function public.is_airi_registration_ready() to service_role;
