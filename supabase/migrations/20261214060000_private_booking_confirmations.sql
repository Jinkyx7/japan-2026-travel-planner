-- Owner-only Gmail pointers. Never seed production links in source control.
create table public.trip_private_booking_confirmations (
  booking_key text not null check (length(booking_key) between 1 and 100),
  owner_uid uuid not null references auth.users(id) on delete cascade,
  gmail_message_id text not null check (gmail_message_id ~ '^[a-f0-9]{16,32}$'),
  primary key (owner_uid, booking_key)
);
alter table public.trip_private_booking_confirmations enable row level security;
create policy active_owner_reads_booking_confirmation
  on public.trip_private_booking_confirmations for select to authenticated
  using (
    owner_uid = (select auth.uid()) and
    (select exists (select 1 from public.trip_members))
  );
revoke all on public.trip_private_booking_confirmations from public, anon, authenticated;
grant select on public.trip_private_booking_confirmations to authenticated;
grant all on public.trip_private_booking_confirmations to service_role;

-- The December 22 event is free; register the itinerary key so the general
-- stop ledger still supports optional purchases (for example a wish candle).
insert into public.trip_expense_targets(id, kind)
values ('stop:dec-22:otaru-candle-night', 'stop')
on conflict (id) do nothing;
