-- Register new Tokyo itinerary stops without changing existing expenses or links.
insert into public.trip_expense_targets (id, kind) values
  ('stop:dec-26:ikebukuro-shopping', 'stop'),
  ('stop:dec-26:lunch', 'stop'),
  ('stop:dec-26:leave-ikebukuro', 'stop'),
  ('stop:dec-27:montbell', 'stop'),
  ('stop:dec-27:outdoor-gear', 'stop'),
  ('stop:dec-27:l-breath', 'stop'),
  ('stop:dec-27:compare-cameras', 'stop'),
  ('stop:dec-27:back-ikebukuro', 'stop'),
  ('stop:dec-28:daikanyama', 'stop'),
  ('stop:dec-28:daikanyama-lunch', 'stop'),
  ('stop:dec-28:shibuya', 'stop'),
  ('stop:dec-28:aoyama', 'stop'),
  ('stop:dec-28:harajuku-fashion', 'stop'),
  ('stop:dec-28:cosme', 'stop'),
  ('stop:dec-28:dinner-and-pack', 'stop')
on conflict (id) do nothing;
