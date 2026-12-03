begin;

create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(13);

select ok(has_function_privilege('service_role', 'public.request_airi_classroom_registration(text)', 'execute'), 'Server may submit a registration request');
select ok(not has_function_privilege('anon', 'public.request_airi_classroom_registration(text)', 'execute')
  and not has_function_privilege('authenticated', 'public.request_airi_classroom_registration(text)', 'execute'), 'Browser roles cannot submit a request directly');
select ok(not has_table_privilege('anon', 'airi_private.classroom_registration_requests', 'select, insert')
  and not has_table_privilege('authenticated', 'airi_private.classroom_registration_requests', 'select, insert')
  and not has_table_privilege('service_role', 'airi_private.classroom_registration_requests', 'select, insert'), 'The queue is private, including from normal service-role table access');

set local role service_role;
select throws_ok($$select public.request_airi_classroom_registration('in valid@example.test')$$,
  '22023', 'Invalid classroom registration email', 'Invalid addresses fail with a generic message');
select ok(public.request_airi_classroom_registration('pending-user@example.test'), 'Submitting a new request succeeds');
select ok(public.request_airi_classroom_registration('pending-user@example.test'), 'A repeated request gets the same result');
reset role;

select is((select count(*) from airi_private.classroom_registration_requests where email = 'pending-user@example.test'), 1::bigint, 'The queue contains one row per email');
select ok(not exists (select from auth.users where email = 'pending-user@example.test'), 'The request does not create an Auth user');
select ok((select reviewed_at is null from airi_private.classroom_registration_requests where email = 'pending-user@example.test'), 'The request is pending manual review');

insert into airi_private.classroom_registration_requests (email)
select format('hour-%s@example.test', n) from generate_series(1, 119) as n;
select ok(not public.request_airi_classroom_registration('another-user@example.test'), 'The hourly cap refuses new addresses');
select ok(not public.request_airi_classroom_registration('pending-user@example.test'), 'The same hourly cap applies to repeated addresses');

update airi_private.classroom_registration_requests set requested_at = now() - interval '3 hours'
where email = 'pending-user@example.test' or email like 'hour-%@example.test';
insert into airi_private.classroom_registration_requests (email, requested_at)
select format('day-%s@example.test', n), now() - interval '3 hours' from generate_series(1, 280) as n;
select ok(not public.request_airi_classroom_registration('last-user@example.test'), 'The daily cap also applies after the hourly window');
select ok(not exists (select from airi_private.classroom_registration_requests where email in ('another-user@example.test', 'last-user@example.test')), 'Rejected requests leave no rows');

select * from finish();
rollback;
