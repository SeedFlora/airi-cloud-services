-- Public teaching phrases are indexed separately from members' private notes.
create table airi_private.binus_material (
  id text primary key check (id collate "C" ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  topic_id text not null check (topic_id collate "C" ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  phrase text not null check (pg_catalog.char_length(phrase) between 3 and 500 and phrase = pg_catalog.btrim(phrase)),
  embedding extensions.vector(384) not null check (pg_catalog.abs(extensions.vector_norm(embedding) - 1.0) <= 0.001)
);

alter table airi_private.binus_material enable row level security;
revoke all on table airi_private.binus_material from public, anon, authenticated, service_role;

create function public.match_airi_binus_material(p_embedding extensions.vector)
returns table (topic_id text, score double precision)
language plpgsql stable security definer
set search_path = ''
as $$
begin
  if not public.is_airi_classroom_member() then
    raise exception using errcode = '42501', message = 'Classroom membership required';
  end if;
  if p_embedding is null or extensions.vector_dims(p_embedding) <> 384
    or pg_catalog.abs(extensions.vector_norm(p_embedding) - 1.0) > 0.001
  then
    raise exception using errcode = '22023', message = 'Expected a normalized 384-dimensional embedding';
  end if;

  -- The small corpus supports exact cosine ranking; keep each topic's nearest phrase.
  return query
    select nearest.topic_id, 1.0 - nearest.distance
    from (
      select distinct on (m.topic_id)
        m.topic_id, m.embedding operator(extensions.<=>) p_embedding as distance
      from airi_private.binus_material as m
      order by m.topic_id, distance, m.id
    ) as nearest
    order by nearest.distance, nearest.topic_id
    limit 8;
end;
$$;

revoke all on function public.match_airi_binus_material(extensions.vector) from public, anon, authenticated, service_role;
grant execute on function public.match_airi_binus_material(extensions.vector) to authenticated;

create function public.replace_airi_binus_material(p_rows jsonb)
returns integer
language plpgsql volatile security definer
set search_path = ''
as $$
declare
  row_count integer;
begin
  if p_rows is null or pg_catalog.jsonb_typeof(p_rows) <> 'array' then
    raise exception using errcode = '22023', message = 'Expected an array of BINUS index rows';
  end if;

  row_count := pg_catalog.jsonb_array_length(p_rows);
  if row_count not between 1 and 99 or exists (
    select 1
    from pg_catalog.jsonb_array_elements(p_rows) as items(value)
    where case
      when pg_catalog.jsonb_typeof(items.value) = 'object'
        and pg_catalog.jsonb_typeof(items.value -> 'embedding') = 'array'
      then pg_catalog.jsonb_typeof(items.value -> 'id') is distinct from 'string'
        or pg_catalog.jsonb_typeof(items.value -> 'topic_id') is distinct from 'string'
        or pg_catalog.jsonb_typeof(items.value -> 'phrase') is distinct from 'string'
        or pg_catalog.jsonb_array_length(items.value -> 'embedding') <> 384
        or items.value - array['id', 'topic_id', 'phrase', 'embedding'] <> '{}'::jsonb
      else true
    end
  ) then
    raise exception using errcode = '22023', message = 'Invalid BINUS index row count or shape';
  end if;

  -- Serialize replacements. Readers see either complete corpus, even if new rows fail validation.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('airi:binus-material:replace', 0));
  delete from airi_private.binus_material;
  insert into airi_private.binus_material (id, topic_id, phrase, embedding)
  select items.value ->> 'id', items.value ->> 'topic_id', items.value ->> 'phrase',
    (items.value -> 'embedding')::text::extensions.vector
  from pg_catalog.jsonb_array_elements(p_rows) as items(value);
  return row_count;
end;
$$;

revoke all on function public.replace_airi_binus_material(jsonb) from public, anon, authenticated, service_role;
grant execute on function public.replace_airi_binus_material(jsonb) to service_role;
