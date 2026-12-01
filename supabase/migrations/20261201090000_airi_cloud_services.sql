create schema if not exists extensions;
create extension if not exists vector with schema extensions;

create schema airi_private;
revoke all on schema airi_private from public, anon, authenticated, service_role;

create table airi_private.classroom_members (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create function public.is_airi_classroom_member()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from airi_private.classroom_members where user_id = (select auth.uid()))
$$;

revoke all on function public.is_airi_classroom_member() from public, anon, authenticated, service_role;
grant execute on function public.is_airi_classroom_member() to authenticated;

create table public.cloud_documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) <= 120 and btrim(title) <> ''),
  content text not null check (char_length(content) <= 4000 and btrim(content) <> ''),
  embedding extensions.vector(384) not null check (extensions.vector_norm(embedding) > 0),
  created_at timestamptz not null default now()
);

create index cloud_documents_owner_created_idx
  on public.cloud_documents (owner_id, created_at desc);

alter table public.cloud_documents enable row level security;
alter table public.cloud_documents force row level security;

revoke all on table public.cloud_documents from public, anon, authenticated, service_role;
grant usage on schema extensions to authenticated;
grant select, delete on table public.cloud_documents to authenticated;
grant insert (title, content, embedding), update (title, content, embedding)
  on table public.cloud_documents to authenticated;

create policy cloud_documents_select_own on public.cloud_documents
  for select to authenticated
  using ((select auth.uid()) = owner_id and (select public.is_airi_classroom_member()));

create policy cloud_documents_insert_own on public.cloud_documents
  for insert to authenticated
  with check ((select auth.uid()) = owner_id and (select public.is_airi_classroom_member()));

create policy cloud_documents_update_own on public.cloud_documents
  for update to authenticated
  using ((select auth.uid()) = owner_id and (select public.is_airi_classroom_member()))
  with check ((select auth.uid()) = owner_id and (select public.is_airi_classroom_member()));

create policy cloud_documents_delete_own on public.cloud_documents
  for delete to authenticated
  using ((select auth.uid()) = owner_id and (select public.is_airi_classroom_member()));

create function public.match_cloud_documents(query_embedding extensions.vector, match_count integer default 4)
returns table (id uuid, title text, content text, similarity double precision)
language sql stable security invoker
set search_path = ''
as $$
  select d.id, d.title, d.content, 1 - (d.embedding operator(extensions.<=>) query_embedding)
  from public.cloud_documents as d
  where d.owner_id = (select auth.uid())
    and extensions.vector_dims(query_embedding) = 384
    and extensions.vector_norm(query_embedding) > 0
  order by d.embedding operator(extensions.<=>) query_embedding
  limit least(greatest(coalesce(match_count, 4), 1), 10)
$$;

revoke all on function public.match_cloud_documents(extensions.vector, integer)
  from public, anon, authenticated, service_role;
grant execute on function public.match_cloud_documents(extensions.vector, integer) to authenticated;

-- The browser cannot access these counters. Only the Vercel server calls the RPCs below.
create table airi_private.global_request_quota (
  singleton boolean primary key default true check (singleton),
  minute_start timestamptz not null,
  minute_count integer not null default 0,
  day_start date not null,
  day_count integer not null default 0
);

insert into airi_private.global_request_quota (minute_start, day_start)
values ('-infinity', '-infinity');

create table airi_private.user_request_quotas (
  user_id uuid primary key references auth.users (id) on delete cascade,
  minute_start timestamptz not null,
  minute_count integer not null default 0,
  day_start date not null,
  day_count integer not null default 0
);

create table airi_private.chat_metrics (
  outcome text primary key check (outcome in ('success', 'upstream_error', 'client_cancelled')),
  result_count bigint not null default 0,
  duration_ms_sum bigint not null default 0
);

insert into airi_private.chat_metrics (outcome) values ('success'), ('upstream_error'), ('client_cancelled');

revoke all on all tables in schema airi_private from public, anon, authenticated, service_role;

create function public.reserve_airi_request(p_user_id uuid)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  observed_at timestamptz;
  minute_bucket timestamptz;
  day_bucket date;
  global_usage airi_private.global_request_quota%rowtype;
  user_usage airi_private.user_request_quotas%rowtype;
begin
  if not exists (select 1 from airi_private.classroom_members where user_id = p_user_id) then
    return false;
  end if;

  -- Always lock the global row first, so concurrent functions cannot exceed either quota.
  select * into strict global_usage from airi_private.global_request_quota where singleton for update;
  observed_at := clock_timestamp();
  minute_bucket := date_trunc('minute', observed_at);
  day_bucket := (observed_at at time zone 'UTC')::date;
  if (global_usage.minute_start = minute_bucket and global_usage.minute_count >= 30)
     or (global_usage.day_start = day_bucket and global_usage.day_count >= 180) then
    return false;
  end if;

  insert into airi_private.user_request_quotas (user_id, minute_start, day_start)
  values (p_user_id, minute_bucket, day_bucket)
  on conflict (user_id) do nothing;

  select * into strict user_usage from airi_private.user_request_quotas where user_id = p_user_id for update;
  if (user_usage.minute_start = minute_bucket and user_usage.minute_count >= 8)
     or (user_usage.day_start = day_bucket and user_usage.day_count >= 60) then
    return false;
  end if;

  update airi_private.user_request_quotas
  set minute_start = minute_bucket,
      minute_count = case when user_usage.minute_start = minute_bucket then user_usage.minute_count + 1 else 1 end,
      day_start = day_bucket,
      day_count = case when user_usage.day_start = day_bucket then user_usage.day_count + 1 else 1 end
  where user_id = p_user_id;

  update airi_private.global_request_quota
  set minute_start = minute_bucket,
      minute_count = case when global_usage.minute_start = minute_bucket then global_usage.minute_count + 1 else 1 end,
      day_start = day_bucket,
      day_count = case when global_usage.day_start = day_bucket then global_usage.day_count + 1 else 1 end
  where singleton;

  return true;
end
$$;

create function public.record_airi_result(p_outcome text, p_ms integer)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  if p_ms is null or p_ms < 0 or p_ms > 900000 then
    raise exception 'Invalid request duration' using errcode = '22023';
  end if;

  update airi_private.chat_metrics
  set result_count = result_count + 1,
      duration_ms_sum = duration_ms_sum + p_ms
  where outcome = p_outcome;

  if not found then
    raise exception 'Invalid request outcome' using errcode = '22023';
  end if;
end
$$;

create function public.read_airi_metrics()
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select jsonb_build_object('results', jsonb_agg(jsonb_build_object(
    'outcome', outcome,
    'count', result_count,
    'duration_ms_sum', duration_ms_sum
  ) order by outcome))
  from airi_private.chat_metrics
$$;

revoke all on function public.reserve_airi_request(uuid) from public, anon, authenticated, service_role;
revoke all on function public.record_airi_result(text, integer) from public, anon, authenticated, service_role;
revoke all on function public.read_airi_metrics() from public, anon, authenticated, service_role;
grant execute on function public.reserve_airi_request(uuid) to service_role;
grant execute on function public.record_airi_result(text, integer) to service_role;
grant execute on function public.read_airi_metrics() to service_role;
