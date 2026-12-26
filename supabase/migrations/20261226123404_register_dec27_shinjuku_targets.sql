-- Register the confirmed December 27 itinerary stops without altering historical expense links.
insert into public.trip_expense_targets (id, kind)
values
  ('stop:dec-27:wake-up', 'stop'),
  ('stop:dec-27:anytime-fitness', 'stop'),
  ('stop:dec-27:morning-rest', 'stop'),
  ('stop:dec-27:shinjuku-bound', 'stop'),
  ('stop:dec-27:map-camera-visit', 'stop'),
  ('stop:dec-27:shinjuku-lunch', 'stop'),
  ('stop:dec-27:bic-uniqlo-gu', 'stop'),
  ('stop:dec-27:asics', 'stop'),
  ('stop:dec-27:isetan', 'stop'),
  ('stop:dec-27:komehyo', 'stop'),
  ('stop:dec-27:beams-japan', 'stop'),
  ('stop:dec-27:shinjuku-dinner', 'stop'),
  ('stop:dec-27:pit-inn-doors', 'stop'),
  ('stop:dec-27:pit-inn-show', 'stop'),
  ('stop:dec-27:return-ikebukuro', 'stop')
on conflict (id) do nothing;
