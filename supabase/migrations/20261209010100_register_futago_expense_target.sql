-- Make the booked Futago stop available to the existing linked-expense feature.
insert into public.trip_expense_targets (id, kind)
values ('stop:dec-25:futago-dinner', 'stop')
on conflict (id) do nothing;
