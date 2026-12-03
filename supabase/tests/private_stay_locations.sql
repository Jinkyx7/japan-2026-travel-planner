-- All fixtures and membership changes are rolled back; never prints real addresses.
begin;
insert into public.trip_stay_locations(place_id,target_id,address,latitude,longitude)
 values ('susukino','stay:susukino:2026-12-21','Synthetic test address',43,141)
 on conflict(place_id) do update set address=excluded.address;
insert into public.trip_members(email,traveller_id) values ('location-test@example.invalid','traveller-1');
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-8000-000000000001","email":"location-test@example.invalid","role":"authenticated"}',true);
set local role authenticated;
do $$ begin
 if not exists(select 1 from public.trip_stay_locations where place_id='susukino') then raise exception 'Member cannot read stay location'; end if;
 begin
  update public.trip_stay_locations set address='Forged';
  raise exception 'FAIL: member can change location';
 exception when insufficient_privilege then null; end;
 begin
  delete from public.trip_stay_locations;
  raise exception 'FAIL: member can delete locations';
 exception when insufficient_privilege then null; end;
 begin
  insert into public.trip_stay_locations(place_id,target_id,address,latitude,longitude)
   values ('ikebukuro','stay:ikebukuro:2026-12-25','Forged',35,139);
  raise exception 'FAIL: member can insert locations';
 exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-8000-000000000002","email":"outsider@example.invalid","role":"authenticated","user_metadata":{"email":"location-test@example.invalid"}}',true);
do $$ begin
 if exists(select 1 from public.trip_stay_locations) then raise exception 'Nonmember can read locations'; end if;
end $$;
reset role;
update public.trip_members set active=false where email='location-test@example.invalid';
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-8000-000000000001","email":"location-test@example.invalid","role":"authenticated"}',true);
set local role authenticated;
do $$ begin
 if exists(select 1 from public.trip_stay_locations) then raise exception 'Revoked member can read locations'; end if;
end $$;
set local role anon;
do $$ begin
 begin
  perform * from public.trip_stay_locations;
  raise exception 'FAIL: guest can read locations';
 exception when insufficient_privilege then null; end;
end $$;
reset role;
rollback;
select 'PASS: member-only reads, no client writes, outsider isolation, revocation and guest denial; fixtures rolled back' as result;
