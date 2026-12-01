begin;

create extension if not exists pgtap with schema extensions;
grant usage on schema extensions to anon, authenticated, service_role;
set local search_path = public, extensions;

select plan(29);

insert into auth.users (id, email)
values
  ('10000000-0000-0000-0000-000000000001', 'alice@airi-test.example'),
  ('10000000-0000-0000-0000-000000000002', 'bob@airi-test.example'),
  ('10000000-0000-0000-0000-000000000003', 'outside@airi-test.example');

insert into airi_private.classroom_members (user_id)
values ('10000000-0000-0000-0000-000000000001'), ('10000000-0000-0000-0000-000000000002');

select ok(
  (select relrowsecurity and relforcerowsecurity from pg_class where oid = 'public.cloud_documents'::regclass),
  'RLS is enabled and forced for cloud documents'
);

set local role anon;
select throws_ok('select id from public.cloud_documents', '42501', null, 'Anon cannot read documents');
select throws_ok('select public.is_airi_classroom_member()', '42501', null, 'Anon cannot call membership checks');
select throws_ok(
  'select * from public.match_cloud_documents((array[1] || array_fill(0, array[383]))::extensions.vector)',
  '42501', null, 'Anon cannot call vector matching'
);

set local role authenticated;
select is((select count(*) from public.cloud_documents), 0::bigint, 'No user ID returns no rows');

set local request.jwt.claim.sub = '10000000-0000-0000-0000-000000000003';
select is(public.is_airi_classroom_member(), false, 'A valid account outside the allowlist is not a classroom member');
select throws_ok(
  $$insert into public.cloud_documents (title, content, embedding)
  values ('Outside', 'Outside', (array[1] || array_fill(0, array[383]))::extensions.vector)$$,
  '42501', null, 'An authenticated nonmember cannot create a note'
);

set local request.jwt.claim.sub = '10000000-0000-0000-0000-000000000002';
select results_eq(
  $$insert into public.cloud_documents (title, content, embedding)
  values ('Bob note', 'Only Bob may read this', (array[0, 1] || array_fill(0, array[382]))::extensions.vector)
  returning title$$,
  array['Bob note'], 'Bob can add a note'
);

set local request.jwt.claim.sub = '10000000-0000-0000-0000-000000000001';
select is(public.is_airi_classroom_member(), true, 'Alice is a classroom member');
select results_eq(
  $$insert into public.cloud_documents (title, content, embedding)
  values ('Alice note', 'Only Alice may read this', (array[1] || array_fill(0, array[383]))::extensions.vector)
  returning owner_id$$,
  array['10000000-0000-0000-0000-000000000001'::uuid], 'Alice can add a note and ownership is assigned from her JWT'
);
select results_eq('select title from public.cloud_documents', array['Alice note'], 'Alice sees only her note');
select results_eq(
  'select title from public.match_cloud_documents((array[0, 1] || array_fill(0, array[382]))::extensions.vector)',
  array['Alice note'], 'Vector matching does not return Bob’s note even for an exact query vector match'
);
select is_empty(
  'select title from public.match_cloud_documents(array[0, 1]::extensions.vector)',
  'A malformed query dimension returns no documents'
);
select results_eq(
  $$update public.cloud_documents set title = 'Alice edited' where title = 'Alice note' returning title$$,
  array['Alice edited'], 'Alice can edit her own note'
);
select is_empty(
  $$update public.cloud_documents set title = 'Unauthorised edit' where title = 'Bob note' returning id$$,
  'Alice cannot edit Bob’s note'
);
select is_empty(
  $$delete from public.cloud_documents where title = 'Bob note' returning id$$,
  'Alice cannot delete Bob’s note'
);
select throws_ok(
  $$update public.cloud_documents set owner_id = '10000000-0000-0000-0000-000000000002'$$,
  '42501', null, 'Users have no column privilege to write ownership'
);
select throws_ok(
  $$select public.reserve_airi_request('10000000-0000-0000-0000-000000000001')$$,
  '42501', null, 'An authenticated user cannot reserve server quota directly'
);
select throws_ok('select public.read_airi_metrics()', '42501', null, 'An authenticated user cannot read server metrics');

reset role;
grant insert (owner_id), update (owner_id) on public.cloud_documents to authenticated;
set local role authenticated;
select throws_ok(
  $$insert into public.cloud_documents (owner_id, title, content, embedding)
  values ('10000000-0000-0000-0000-000000000002', 'Wrong owner', 'Wrong owner',
          (array[1] || array_fill(0, array[383]))::extensions.vector)$$,
  '42501', null, 'Insert RLS rejects a different owner even if column grants change'
);
select throws_ok(
  $$update public.cloud_documents set owner_id = '10000000-0000-0000-0000-000000000002'$$,
  '42501', null, 'Update RLS rejects a different owner even if column grants change'
);

set local request.jwt.claim.sub = '10000000-0000-0000-0000-000000000002';
select results_eq('select title from public.cloud_documents', array['Bob note'], 'Bob’s note is intact and Alice’s is hidden');
select results_eq('delete from public.cloud_documents returning title', array['Bob note'], 'Bob can delete his own note');

set local role service_role;
select throws_ok('select id from public.cloud_documents', '42501', null, 'The metrics service role has no document grant');
select is(public.reserve_airi_request('10000000-0000-0000-0000-000000000003'), false, 'Quota rejects a nonmember');
select is(
  (select count(*) from generate_series(1, 9) where public.reserve_airi_request('10000000-0000-0000-0000-000000000001')),
  8::bigint, 'The server admits eight requests for one user per minute'
);
select ok(public.reserve_airi_request('10000000-0000-0000-0000-000000000002'), 'Bob has an independent user quota');
select lives_ok($$select public.record_airi_result('success', 200)$$, 'Server can record aggregate metrics');
select is(
  jsonb_path_query_first(public.read_airi_metrics(), '$.results[*] ? (@.outcome == "success")'),
  '{"outcome":"success","count":1,"duration_ms_sum":200}'::jsonb,
  'Metrics record the outcome count and duration sum'
);

select * from finish();
rollback;
