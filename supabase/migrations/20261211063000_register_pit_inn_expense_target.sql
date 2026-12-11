-- Register the new Pit Inn stop without altering any historical expense links.
insert into public.trip_expense_targets (id, kind)
values ('stop:dec-27:pit-inn', 'stop')
on conflict (id) do nothing;
