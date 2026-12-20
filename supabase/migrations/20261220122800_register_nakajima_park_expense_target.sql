-- Register the new park stop without modifying existing expense links.
insert into public.trip_expense_targets (id, kind)
values ('stop:dec-24:nakajima-park', 'stop')
on conflict (id) do nothing;
