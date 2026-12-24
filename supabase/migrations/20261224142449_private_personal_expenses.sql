-- Private personal ledger: separate from trip_expenses and all shared totals.
create table public.trip_personal_expenses (
  id uuid primary key,
  owner_uid uuid not null default auth.uid() references auth.users(id) on delete cascade,
  description text not null check (length(btrim(description)) between 1 and 120),
  category text not null check (category in ('food','transport','accommodation','shopping','activities','other')),
  amount numeric not null check (amount > 0 and amount <= 1000000000 and amount = round(amount, 2)),
  currency text not null check (currency in ('JPY','CNY','NZD')),
  date date not null,
  note text not null default '' check (length(note) <= 300),
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (currency <> 'JPY' or amount = trunc(amount))
);
create index trip_personal_expenses_owner_date_idx on public.trip_personal_expenses(owner_uid, date desc, id);
alter table public.trip_personal_expenses enable row level security;
revoke all on public.trip_personal_expenses from public, anon, authenticated;
grant select, insert, update, delete on public.trip_personal_expenses to authenticated;
grant all on public.trip_personal_expenses to service_role;

create policy personal_expenses_select on public.trip_personal_expenses for select to authenticated
  using (owner_uid = (select auth.uid()) and (select exists(select 1 from public.trip_members)));
create policy personal_expenses_insert on public.trip_personal_expenses for insert to authenticated
  with check (owner_uid = (select auth.uid()) and (select exists(select 1 from public.trip_members)));
create policy personal_expenses_update on public.trip_personal_expenses for update to authenticated
  using (owner_uid = (select auth.uid()) and (select exists(select 1 from public.trip_members)))
  with check (owner_uid = (select auth.uid()) and (select exists(select 1 from public.trip_members)));
create policy personal_expenses_delete on public.trip_personal_expenses for delete to authenticated
  using (owner_uid = (select auth.uid()) and (select exists(select 1 from public.trip_members)));

create function private.validate_personal_expense() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'Sign in to record personal expenses' using errcode = '42501'; end if;
  if tg_op = 'UPDATE' then
    if new.id <> old.id or new.owner_uid <> old.owner_uid then
      raise exception 'Personal expense ID and owner cannot change' using errcode = '42501';
    end if;
    new.created_at := old.created_at;
    new.version := old.version + 1;
  else
    new.created_at := now();
    new.version := 1;
  end if;
  new.updated_at := clock_timestamp();
  return new;
end;
$$;
revoke all on function private.validate_personal_expense() from public, anon, authenticated;
create trigger validate_personal_expense before insert or update on public.trip_personal_expenses
  for each row execute function private.validate_personal_expense();
