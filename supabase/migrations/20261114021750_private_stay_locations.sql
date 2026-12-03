-- Private booking locations are data, not a committed seed or a frontend asset.
create table public.trip_stay_locations (
  place_id text primary key check (place_id in ('susukino', 'ikebukuro')),
  target_id text not null unique references public.trip_expense_targets(id),
  address text not null check (length(btrim(address)) between 1 and 500),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  google_place_id text check (google_place_id is null or length(btrim(google_place_id)) between 1 and 200),
  verified_at date not null default current_date,
  check (target_id like 'stay:' || place_id || ':%')
);
alter table public.trip_stay_locations enable row level security;
create policy members_read_stay_locations on public.trip_stay_locations
  for select to authenticated
  using ((select exists(select 1 from public.trip_members)));
revoke all on public.trip_stay_locations from public, anon, authenticated;
grant select on public.trip_stay_locations to authenticated;
grant all on public.trip_stay_locations to service_role;
