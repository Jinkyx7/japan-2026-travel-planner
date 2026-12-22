-- The tour ends at the television tower and the confirmed dinner is a separate stop.
insert into public.trip_expense_targets (id, kind)
values ('stop:dec-23:return', 'stop'), ('stop:dec-23:dinner', 'stop')
on conflict (id) do nothing;
