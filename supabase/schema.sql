-- LaoBike database. Run once in Supabase → SQL Editor → New query → Run.
-- Safe to run again: it only creates what is missing.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Listings (public part). The WhatsApp number is NOT here: see listing_contacts.
-- ---------------------------------------------------------------------------
create table if not exists public.listings (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  seller_name     text not null,
  seller_provider text not null default 'google',
  brand           text not null,
  model           text not null check (char_length(model) between 1 and 80),
  type            text not null check (type in ('scooter','manual','sport','big')),
  year            int  not null check (year between 1970 and 2100),
  cc              int  not null default 0 check (cc between 0 and 3000),
  km              int  not null default 0 check (km between 0 and 2000000),
  color           text,
  papers          text not null check (papers in ('full','use','raw')),
  description     text check (char_length(description) <= 3000),
  price           bigint not null check (price > 0),
  currency        text not null check (currency in ('LAK','USD','THB')),
  province        text not null,
  district        text,
  photos          text[] not null default '{}',
  search_text     text not null default '',
  phone_last2     text not null default '',
  reveals         int  not null default 0,
  is_live         boolean not null default true,
  created_at      timestamptz not null default now()
);

create index if not exists listings_live_created on public.listings (is_live, created_at desc);
create index if not exists listings_price on public.listings (currency, price);
create index if not exists listings_user on public.listings (user_id);

-- Fast "contains" search on the search text (honda / pcx / 160 ...)
create extension if not exists pg_trgm;
create index if not exists listings_search_trgm on public.listings using gin (search_text gin_trgm_ops);

alter table public.listings enable row level security;

drop policy if exists "anyone can read live listings" on public.listings;
create policy "anyone can read live listings" on public.listings
  for select using (is_live = true);

drop policy if exists "owners can read their own listings" on public.listings;
create policy "owners can read their own listings" on public.listings
  for select using (auth.uid() = user_id);

-- Inserts and admin changes go through the server with the service role key,
-- so no insert/update/delete policies are given to visitors.

-- ---------------------------------------------------------------------------
-- WhatsApp numbers. No policies = nobody can read this table directly.
-- Only the reveal_phone() function below hands a number out, and counts it.
-- ---------------------------------------------------------------------------
create table if not exists public.listing_contacts (
  listing_id uuid primary key references public.listings(id) on delete cascade,
  phone      text not null
);
alter table public.listing_contacts enable row level security;

-- One row per viewer per listing per day: the reveal counter counts people, not clicks,
-- and the same table limits how many different numbers one viewer can open in an hour.
create table if not exists public.listing_reveals (
  listing_id uuid not null references public.listings(id) on delete cascade,
  viewer     text not null,
  day        date not null default current_date,
  created_at timestamptz not null default now(),
  primary key (listing_id, viewer, day)
);
create index if not exists listing_reveals_viewer on public.listing_reveals (viewer, created_at);
alter table public.listing_reveals enable row level security;

-- Older version of the function (callable by anyone): remove it.
drop function if exists public.reveal_phone(uuid, boolean);

create or replace function public.reveal_phone(p_listing uuid, p_viewer text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_phone text;
  v_new int;
begin
  select c.phone into v_phone
  from listing_contacts c join listings l on l.id = c.listing_id
  where c.listing_id = p_listing and l.is_live;
  if v_phone is null then
    return null;
  end if;

  if not exists (select 1 from listing_reveals where listing_id = p_listing and viewer = p_viewer and day = current_date)
     and (select count(*) from listing_reveals where viewer = p_viewer and created_at > now() - interval '1 hour') >= 60 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into listing_reveals (listing_id, viewer) values (p_listing, p_viewer) on conflict do nothing;
  get diagnostics v_new = row_count;
  if v_new > 0 then
    update listings set reveals = reveals + 1 where id = p_listing;
  end if;
  return v_phone;
end;
$$;

-- Only the website's server (service role) may call it, so the count can't be pumped from outside.
revoke all on function public.reveal_phone(uuid, text) from public, anon, authenticated;
grant execute on function public.reveal_phone(uuid, text) to service_role;

-- ---------------------------------------------------------------------------
-- Log of admin email notices (shown on the admin page).
-- ---------------------------------------------------------------------------
create table if not exists public.email_log (
  id         bigserial primary key,
  listing_id uuid references public.listings(id) on delete set null,
  subject    text not null,
  status     text not null,   -- sent | failed | skipped
  detail     text,
  created_at timestamptz not null default now()
);
alter table public.email_log enable row level security;

-- ---------------------------------------------------------------------------
-- Sold bikes. sold_at marks a listing as sold (it is also hidden); sales_log keeps a copy for the admin,
-- even if the listing is deleted later.
-- ---------------------------------------------------------------------------
alter table public.listings add column if not exists sold_at timestamptz;

create table if not exists public.sales_log (
  id          bigserial primary key,
  listing_id  uuid references public.listings(id) on delete set null,
  user_id     uuid references auth.users(id) on delete set null,
  seller_name text not null,
  brand       text not null,
  model       text not null,
  year        int not null,
  price       bigint not null,
  currency    text not null,
  province    text not null,
  reveals     int not null default 0,
  posted_at   timestamptz not null,
  sold_at     timestamptz not null default now(),
  marked_by   text not null default 'seller'   -- seller | admin
);
create index if not exists sales_log_sold_idx on public.sales_log (sold_at desc);
alter table public.sales_log enable row level security;

-- ---------------------------------------------------------------------------
-- Feedback from visitors (the comment button). Only the server (service role) reads or writes it.
-- ---------------------------------------------------------------------------
create table if not exists public.feedback (
  id         bigserial primary key,
  message    text not null check (char_length(message) between 1 and 2000),
  contact    text,
  page       text,
  user_id    uuid references auth.users(id) on delete set null,
  user_email text,
  ip_hash    text,
  created_at timestamptz not null default now()
);
create index if not exists feedback_created_idx on public.feedback (created_at desc);
alter table public.feedback enable row level security;

-- ---------------------------------------------------------------------------
-- Email codes sent for sign-up and forgotten passwords, to limit how many can be asked for in an hour.
-- Holds hashes only, never an email or address. Only the server (service role) reads or writes it.
-- ---------------------------------------------------------------------------
create table if not exists public.auth_codes (
  id         bigserial primary key,
  kind       text not null check (kind in ('signup','reset')),
  email_hash text not null,
  ip_hash    text not null,
  created_at timestamptz not null default now()
);
create index if not exists auth_codes_email_idx on public.auth_codes (email_hash, created_at);
create index if not exists auth_codes_ip_idx on public.auth_codes (ip_hash, created_at);
alter table public.auth_codes enable row level security;

-- ---------------------------------------------------------------------------
-- Photo storage: public bucket, each user uploads only into a folder named after their user id.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bike-photos', 'bike-photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "users upload own bike photos" on storage.objects;
create policy "users upload own bike photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'bike-photos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "users delete own bike photos" on storage.objects;
create policy "users delete own bike photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'bike-photos' and (storage.foldername(name))[1] = auth.uid()::text);
