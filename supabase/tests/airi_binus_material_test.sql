begin;

create extension if not exists pgtap with schema extensions;
grant usage on schema extensions to anon, authenticated, service_role;
set local search_path = public, extensions;
select plan(17);

create function pg_temp.airi_binus_vector(a double precision, b double precision)
returns double precision[] language sql immutable as $$
  select array[a, b] || array_fill(0.0::double precision, array[382])
$$;

create function pg_temp.airi_binus_rows() returns jsonb language sql stable as $$
  select jsonb_agg(jsonb_build_object('id', id, 'topic_id', topic, 'phrase', 'Frasa uji ' || id,
    'embedding', pg_temp.airi_binus_vector(x, y)))
  from (values
    ('campus-paskal-01', 'campus-paskal', 0.8, 0.6),
    ('campus-paskal-02', 'campus-paskal', 1.0, 0.0),
    ('binusmaya-01', 'binusmaya', 0.6, 0.8),
    ('enrichment-01', 'enrichment', 0.0, 1.0),
    ('support-01', 'support', -1.0, 0.0)
  ) as rows(id, topic, x, y)
$$;

insert into auth.users (id, email)
values ('40000000-0000-0000-0000-000000000001', 'binus-vector-a@airi-test.example'),
  ('40000000-0000-0000-0000-000000000002', 'binus-vector-b@airi-test.example'),
  ('40000000-0000-0000-0000-000000000003', 'binus-vector-outside@airi-test.example');
insert into airi_private.classroom_members (user_id)
values ('40000000-0000-0000-0000-000000000001'), ('40000000-0000-0000-0000-000000000002');

select ok((select relrowsecurity from pg_class where oid = 'airi_private.binus_material'::regclass)
  and not has_table_privilege('anon', 'airi_private.binus_material', 'select, insert, update, delete')
  and not has_table_privilege('authenticated', 'airi_private.binus_material', 'select, insert, update, delete')
  and not has_table_privilege('service_role', 'airi_private.binus_material', 'select, insert, update, delete'), 'Index table is private');

set local role anon;
select throws_ok('select * from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector)', '42501', null, 'Anonymous callers cannot search');
select throws_ok('select public.replace_airi_binus_material(pg_temp.airi_binus_rows())', '42501', null, 'Anonymous callers cannot seed');

set local role authenticated;
set local request.jwt.claim.sub = '40000000-0000-0000-0000-000000000001';
select throws_ok('select public.replace_airi_binus_material(pg_temp.airi_binus_rows())', '42501', null, 'Classroom members cannot seed');
set local request.jwt.claim.sub = '40000000-0000-0000-0000-000000000003';
select throws_ok('select * from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector)',
  '42501', 'Classroom membership required', 'An authenticated nonmember cannot search');

set local role service_role;
select throws_ok('select * from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector)', '42501', null, 'Service role only seeds');
select is(public.replace_airi_binus_material(pg_temp.airi_binus_rows()), 5, 'Service role replaces the complete corpus');
select is(public.replace_airi_binus_material(pg_temp.airi_binus_rows()), 5, 'Exact rerun is idempotent');
select throws_ok($$select public.replace_airi_binus_material(jsonb_build_array((pg_temp.airi_binus_rows() -> 0) || '{"unexpected":true}'))$$,
  '22023', 'Invalid BINUS index row count or shape', 'Reject unknown row fields');
select throws_ok($$select public.replace_airi_binus_material((select jsonb_agg(pg_temp.airi_binus_rows() -> 0) from generate_series(1, 100)))$$,
  '22023', 'Invalid BINUS index row count or shape', 'Reject more than 99 rows');
select throws_ok($$select public.replace_airi_binus_material(jsonb_build_array(jsonb_set(pg_temp.airi_binus_rows() -> 0,
  '{embedding}', to_jsonb(pg_temp.airi_binus_vector(0, 0)))))$$, '23514', null, 'A non-unit indexed vector is rejected and replacement rolls back');

set local role authenticated;
set local request.jwt.claim.sub = '40000000-0000-0000-0000-000000000001';
select throws_ok($$select * from public.match_airi_binus_material('[1,0]'::extensions.vector)$$,
  '22023', 'Expected a normalized 384-dimensional embedding', 'Wrong search dimensions are rejected');
select throws_ok('select * from public.match_airi_binus_material(pg_temp.airi_binus_vector(0, 0)::extensions.vector)',
  '22023', 'Expected a normalized 384-dimensional embedding', 'Zero search vector is rejected');
select results_eq('select topic_id from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector) limit 3',
  array['campus-paskal', 'binusmaya', 'enrichment'], 'Nearest three distinct topics survive a rejected replacement');
select results_eq('select topic_id from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector)',
  array['campus-paskal', 'binusmaya', 'enrichment', 'support'], 'Returns the full ranked list of known topics up to eight');
select ok((select abs(score - 0.6) < 0.00001 from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector) where topic_id = 'binusmaya'),
  'Score is the cosine similarity');

set local request.jwt.claim.sub = '40000000-0000-0000-0000-000000000002';
select results_eq('select topic_id from public.match_airi_binus_material(pg_temp.airi_binus_vector(1, 0)::extensions.vector)',
  array['campus-paskal', 'binusmaya', 'enrichment', 'support'], 'Another member sees the same public topics');
reset role;

select * from finish();
rollback;
