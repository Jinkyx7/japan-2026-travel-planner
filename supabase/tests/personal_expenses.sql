-- Transaction-scoped, synthetic fixtures. No production expenses or memberships changed.
begin;
insert into auth.users (id,email) values
('ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f01','personal-rls-a@example.invalid'),
('ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f02','personal-rls-b@example.invalid');
insert into public.trip_members(email,traveller_id,active) values
('personal-rls-a@example.invalid','traveller-1',true),
('personal-rls-b@example.invalid','traveller-2',true);
select set_config('request.jwt.claims','{"sub":"ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f01","email":"personal-rls-a@example.invalid","role":"authenticated"}',true);
set local role authenticated;
do $$ declare n int; begin
  insert into public.trip_personal_expenses(id,description,category,amount,currency,date)
  values ('ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11','Synthetic private A','shopping',100,'JPY','2026-12-24');
  if (select count(*) from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11' and owner_uid=auth.uid()) <> 1 then raise exception 'Owner cannot read'; end if;
  if exists(select 1 from public.trip_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11') then raise exception 'Personal leaked into trip expenses'; end if;
  update public.trip_personal_expenses set amount=200 where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11' and version=1;
  if not found then raise exception 'Owner cannot update'; end if;
  if not exists(select 1 from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11' and version=2) then raise exception 'Version must increment'; end if;
  update public.trip_personal_expenses set amount=300 where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11' and version=1;
  if found then raise exception 'Stale edit permitted'; end if;
  begin
    update public.trip_personal_expenses set owner_uid='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f02' where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11';
    raise exception 'Owner can be changed';
  exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claims','{"sub":"ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f02","email":"personal-rls-b@example.invalid","role":"authenticated"}',true);
do $$ begin
  if exists(select 1 from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11') then raise exception 'Another member can read'; end if;
  update public.trip_personal_expenses set amount=300 where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11';
  if found then raise exception 'Another member can update'; end if;
  delete from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11';
  if found then raise exception 'Another member can delete'; end if;
  begin
    insert into public.trip_personal_expenses(id,owner_uid,description,category,amount,currency,date)
    values ('ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f13','ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f01','Denied','shopping',1,'JPY','2026-12-24');
    raise exception 'Another member can forge owner';
  exception when insufficient_privilege then null; end;
  insert into public.trip_personal_expenses(id,description,category,amount,currency,date)
  values ('ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f12','Synthetic private B','food',100,'JPY','2026-12-24');
  if not exists(select 1 from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f12') then raise exception 'Second owner cannot read'; end if;
end $$;
reset role;
update public.trip_members set active=false where email='personal-rls-b@example.invalid';
set local role authenticated;
do $$ begin
  if exists(select 1 from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f12') then raise exception 'Revoked member can read'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f01","email":"personal-rls-a@example.invalid","role":"authenticated"}',true);
do $$ begin
  if exists(select 1 from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f12') then raise exception 'First member can read other member'; end if;
  delete from public.trip_personal_expenses where id='ac7367ab-10cb-4e0d-b6ba-72c5ab0e9f11' and version=2;
  if not found then raise exception 'Owner cannot delete'; end if;
end $$;
set local role anon;
do $$ begin
  begin
    perform 1 from public.trip_personal_expenses;
    raise exception 'Anon can query personal expenses';
  exception when insufficient_privilege then null; end;
end $$;
rollback;
