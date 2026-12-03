create table airi_private.classroom_registration_requests (
  email text primary key,
  requested_at timestamptz not null default pg_catalog.clock_timestamp(),
  reviewed_at timestamptz
);

create index classroom_registration_requests_requested_at_idx
  on airi_private.classroom_registration_requests (requested_at);

alter table airi_private.classroom_registration_requests enable row level security;
revoke all on table airi_private.classroom_registration_requests from public, anon, authenticated, service_role;

create function public.request_airi_classroom_registration(p_email text)
returns boolean
language plpgsql volatile security definer
set search_path = ''
as $$
declare
  requested_now timestamptz;
  requests_past_hour bigint;
  requests_past_day bigint;
begin
  if p_email is null or pg_catalog.length(p_email) not between 3 and 254
    or p_email <> pg_catalog.lower(p_email)
    or p_email collate "C" !~ '^[!-~]+$'
    or p_email !~ '^[^@]+@[^@]+\.[^@]+$'
  then
    raise exception using errcode = '22023', message = 'Invalid classroom registration email';
  end if;

  -- Serialize inserts so concurrent public requests cannot exceed the quota.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('airi:classroom-registration-requests:capacity', 0));
  requested_now := pg_catalog.clock_timestamp();
  select count(*) filter (where r.requested_at > requested_now - interval '1 hour'), count(*)
  into requests_past_hour, requests_past_day
  from airi_private.classroom_registration_requests as r
  where r.requested_at > requested_now - interval '24 hours';

  -- Use the same outcome for any address when the queue is at its limit.
  if requests_past_hour >= 120 or requests_past_day >= 400 then
    return false;
  end if;

  insert into airi_private.classroom_registration_requests (email, requested_at)
  values (p_email, requested_now)
  on conflict (email) do nothing;
  return true;
end;
$$;

revoke all on function public.request_airi_classroom_registration(text) from public, anon, authenticated, service_role;
grant execute on function public.request_airi_classroom_registration(text) to service_role;
