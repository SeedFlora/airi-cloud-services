begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(9);

insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data, email_confirmed_at)
values
  ('30000000-0000-0000-0000-000000000001', 'registered@airi-test.example', '{}', '{}', null),
  ('30000000-0000-0000-0000-000000000002', 'ordinary@airi-test.example', '{"airi_classroom_registration":true}', '{}', now()),
  ('30000000-0000-0000-0000-000000000003', 'unconfirmed@airi-test.example', '{}', '{"airi_classroom_registration":true}', null);

update auth.users set raw_app_meta_data = '{"airi_classroom_registration":true}'
  where id = '30000000-0000-0000-0000-000000000001';
update auth.users set email_confirmed_at = now()
  where id = '30000000-0000-0000-0000-000000000001';

select ok(not exists (
  select from airi_private.classroom_members where user_id = '30000000-0000-0000-0000-000000000001'
), 'Enrollment waits until Auth metadata and confirmation are finalized');
set constraints all immediate;

select ok(exists (
  select from airi_private.classroom_members where user_id = '30000000-0000-0000-0000-000000000001'
), 'Server-created confirmed user is enrolled');
select ok(not exists (
  select from airi_private.classroom_members where user_id = '30000000-0000-0000-0000-000000000002'
), 'User-controlled metadata cannot enroll an ordinary signup');
select ok(not exists (
  select from airi_private.classroom_members where user_id = '30000000-0000-0000-0000-000000000003'
), 'Unconfirmed accounts cannot enroll');

update auth.users set raw_app_meta_data = '{"airi_classroom_registration":true}'
  where id = '30000000-0000-0000-0000-000000000002';
select ok(not exists (
  select from airi_private.classroom_members where user_id = '30000000-0000-0000-0000-000000000002'
), 'A later metadata update cannot enroll an existing account');
select ok(public.is_airi_registration_ready(), 'Server sees the deployed registration trigger');
select ok(has_function_privilege('service_role', 'public.is_airi_registration_ready()', 'execute'), 'Server can check readiness');
select ok(not has_function_privilege('anon', 'public.is_airi_registration_ready()', 'execute')
  and not has_function_privilege('authenticated', 'public.is_airi_registration_ready()', 'execute'), 'Browser roles cannot call the server readiness RPC');
set local role service_role;
select ok(public.is_airi_registration_ready(), 'The service role can check readiness without private schema access');
reset role;

select * from finish();
rollback;
