-- ChocoCritique – Supabase schema, written to be ADDED to an existing project.
--
--   * Safe to run more than once (idempotent).
--   * Never drops or rewrites your data: tables are created only if missing, columns are added only if
--     missing, and the two averages views are replaced in place (same columns as before).
--   * Works on an empty project too, and on the schema from the original "sql commands" file.
--
-- PRIVACY MODEL
--   * A person can read, edit and delete ONLY their own ratings (matched via the X-Client-Id header).
--   * Everyone can read AGGREGATES of all ratings (the averages views) but never anyone else's raw rows.
--   * Consequently this script REMOVES the open "ratings_select_anon ... using (true)" policy from the
--     original schema, if it exists. It is the only existing policy this script deletes.
--
-- Run it in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

------------------------------------------------------------------------------------------------------------
-- 1. Tables (created only if they don't exist yet)
------------------------------------------------------------------------------------------------------------

create table if not exists public.drinks (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  percent        smallint check (percent between 0 and 100),
  description_en text,
  description_fr text,
  venue_name     text,
  created_at     timestamptz default now()
);

create table if not exists public.ratings (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid,
  drink_name           text not null,
  venue_name           text,
  item_type            text not null default 'hotChocolate' check (item_type in ('hotChocolate', 'pastry')),
  milk                 text not null,
  overall              smallint not null check (overall between 1 and 5),
  cocoa_intensity      smallint not null check (cocoa_intensity between 1 and 5),
  sweet_bitter_balance smallint not null check (sweet_bitter_balance between 1 and 5),
  texture              smallint not null check (texture between 1 and 5),
  complexity           smallint check (complexity between 1 and 5),
  notes                text,
  locale               text,
  created_at           timestamptz default now()
);

------------------------------------------------------------------------------------------------------------
-- 2. Columns added after the first version of the app (no-ops if already present)
------------------------------------------------------------------------------------------------------------

alter table public.drinks  add column if not exists venue_name text;

alter table public.ratings add column if not exists user_id    uuid;   -- anonymous client id (X-Client-Id)
alter table public.ratings add column if not exists venue_name text;
alter table public.ratings add column if not exists item_type  text not null default 'hotChocolate'
  check (item_type in ('hotChocolate', 'pastry'));

------------------------------------------------------------------------------------------------------------
-- 3. Indexes
------------------------------------------------------------------------------------------------------------

create index if not exists ratings_user_id_idx    on public.ratings (user_id);
create index if not exists ratings_venue_drink_idx on public.ratings (venue_name, drink_name);
create index if not exists drinks_venue_name_idx  on public.drinks (venue_name);

-- One drink per (name, venue), case-insensitive, so the app can't create duplicates. If your existing data
-- already contains duplicates the index can't be built; we skip it with a notice instead of failing.
do $$
begin
  create unique index if not exists drinks_name_venue_uniq
    on public.drinks (lower(name), lower(coalesce(venue_name, '')));
exception when unique_violation then
  raise notice 'drinks_name_venue_uniq skipped: duplicate drinks exist. Remove duplicates, then re-run this script.';
end $$;

------------------------------------------------------------------------------------------------------------
-- 4. Anonymous client identity
--
-- The app sends its anonymous device id in an `X-Client-Id` request header (and stores it as ratings.user_id).
-- PostgREST exposes request headers via the `request.headers` setting.
------------------------------------------------------------------------------------------------------------

create or replace function public.request_client_id()
returns text
language sql
stable
as $$
  select nullif(lower(trim(coalesce(current_setting('request.headers', true), '{}')::json ->> 'x-client-id')), '')
$$;

------------------------------------------------------------------------------------------------------------
-- 5. Row level security
--
-- Policies are created only if a policy with that name doesn't exist, so anything you already defined is left
-- as it is -- with one deliberate exception: the open read on ratings is dropped (see below).
------------------------------------------------------------------------------------------------------------

alter table public.drinks  enable row level security;
alter table public.ratings enable row level security;

do $$
declare
  p record;
begin
  for p in
    select * from (values
      -- table,     policy name,            command,  USING,                                       WITH CHECK
      ('drinks',  'drinks_select_anon',   'select', 'true',                                       null),
      ('drinks',  'drinks_insert_anon',   'insert', null,                                         'true'),
      ('ratings', 'ratings_insert_anon',  'insert', null,                                         'true'),
      -- A client may read, edit and delete only the ratings it created. There is deliberately NO policy that
      -- lets a client read other people's raw ratings.
      ('ratings', 'ratings_select_own',   'select', 'lower(user_id::text) = public.request_client_id()', null),
      ('ratings', 'ratings_update_own',   'update', 'lower(user_id::text) = public.request_client_id()',
                                                    'lower(user_id::text) = public.request_client_id()'),
      ('ratings', 'ratings_delete_own',   'delete', 'lower(user_id::text) = public.request_client_id()', null)
    ) as v(tbl, pol, cmd, using_expr, check_expr)
  loop
    if not exists (
      select 1 from pg_policies
      where schemaname = 'public' and tablename = p.tbl and policyname = p.pol
    ) then
      execute format(
        'create policy %I on public.%I for %s%s%s',
        p.pol, p.tbl, p.cmd,
        case when p.using_expr is not null then ' using (' || p.using_expr || ')' else '' end,
        case when p.check_expr is not null then ' with check (' || p.check_expr || ')' else '' end
      );
    end if;
  end loop;
end $$;

-- The original schema let anyone with the public key read every rating (notes and user_id included). Because
-- user_id also authorises edit/delete, that open read would let anyone impersonate any other client. Remove it.
-- Other permissive policies you may have added yourself on ratings (select) would also expose other people's
-- rows, so list what remains:
drop policy if exists ratings_select_anon on public.ratings;

do $$
declare
  p record;
begin
  for p in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'ratings' and cmd in ('SELECT', 'ALL')
      and policyname <> 'ratings_select_own'
  loop
    raise warning 'ratings policy "%" also grants read access; check that it does not expose other users'' ratings.', p.policyname;
  end loop;
end $$;

------------------------------------------------------------------------------------------------------------
-- 6. Averages views (replaced in place; the first one keeps its original columns)
--
-- Views run with their owner's rights (the Postgres default), so anyone can read the aggregates even though
-- they can no longer read the underlying rows. Supabase's linter may flag this; it is intentional here.
-- Any further "community" metric you add must follow the same pattern: an aggregate view, never raw rows.
------------------------------------------------------------------------------------------------------------

create or replace view public.rating_averages as
select
  drink_name,
  avg(overall)::numeric(4,2) as overall_avg
from public.ratings
group by drink_name;

create or replace view public.rating_averages_by_venue as
select
  drink_name,
  venue_name,
  avg(overall)::numeric(4,2) as overall_avg
from public.ratings
group by drink_name, venue_name;

------------------------------------------------------------------------------------------------------------
-- 7. API privileges (Supabase grants these by default; stated explicitly so the script is self-contained)
------------------------------------------------------------------------------------------------------------

grant usage on schema public to anon, authenticated;
grant select, insert on public.drinks  to anon, authenticated;
grant select, insert, update, delete on public.ratings to anon, authenticated;
grant select on public.rating_averages, public.rating_averages_by_venue to anon, authenticated;
grant execute on function public.request_client_id() to anon, authenticated;

------------------------------------------------------------------------------------------------------------
-- 8. Starter drinks (only added while the table is empty). Same list as lib/defaultDrinks.ts.
------------------------------------------------------------------------------------------------------------

insert into public.drinks (name, percent)
select v.name, v.percent::smallint
from (values
  ('El Blanco Bio', 36),
  ('Blanc Vegan Bio', 36),
  ('Papocrillo', null),
  ('Vanille', 38),
  ('Désirs Intenses', 40),
  ('Costa Rica', 40),
  ('Bolivia', 45),
  ('Honoré de BALZAC', 49),
  ('Masala Créole', 49),
  ('Éclat d''orange Bio', 63),
  ('Fuego Maya Bio', 63),
  ('Nasca Bio', 63),
  ('Cusco Noir Bio', 63),
  ('Terre de Gingembre', 64),
  ('St‑Georges', 65),
  ('Maracaibo', 65),
  ('Havana', 65),
  ('Sambirano', 68),
  ('Sauvage Bolivie', 68),
  ('Arriba', 72),
  ('Domencia Bio', 74),
  ('Uganda', 75),
  ('Sauvage Cru Pérou Bio', 75),
  ('Pérou Grand Cru Bio', 85),
  ('Grand Cru', 88)
) as v(name, percent)
where not exists (select 1 from public.drinks);
