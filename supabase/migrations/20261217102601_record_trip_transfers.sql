-- Repayments between trip members, separate from actual purchases.
create table public.trip_transfers (
  id uuid primary key default gen_random_uuid(),
  payer_id text not null references public.trip_travellers(id),
  recipient_id text not null references public.trip_travellers(id),
  amount numeric not null check (amount > 0 and amount <= 1000000000 and amount = round(amount, 2)),
  currency text not null check (currency in ('CNY', 'JPY', 'NZD')),
  paid_on date not null check (paid_on between date '2000-01-01' and date '2100-12-31'),
  created_at timestamptz not null default now(),
  check (payer_id <> recipient_id),
  check (currency <> 'JPY' or amount = trunc(amount))
);
create index trip_transfers_date_idx on public.trip_transfers(paid_on desc, created_at desc, id);
alter table public.trip_transfers enable row level security;
revoke all on public.trip_transfers from public, anon, authenticated;
grant select, delete on public.trip_transfers to authenticated;
grant insert (id, payer_id, recipient_id, amount, currency, paid_on) on public.trip_transfers to authenticated;
grant all on public.trip_transfers to service_role;

-- trip_members RLS exposes only the active allowlist row for the signed-in user.
create policy members_read_transfers on public.trip_transfers for select to authenticated
  using ((select exists (select 1 from public.trip_members where active)));
create policy members_record_transfers on public.trip_transfers for insert to authenticated
  with check ((select exists (select 1 from public.trip_members where active)));
create policy members_remove_transfers on public.trip_transfers for delete to authenticated
  using ((select exists (select 1 from public.trip_members where active)));
