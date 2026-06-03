 -- ============================================================
-- MCG Global — Supabase Database Schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor).
-- ============================================================

-- ----------------------------------------------------------------
-- 0. Extensions
-- ----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------
-- 1. Enums
-- ----------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'user_role') then
    create type user_role as enum ('importer', 'supplier', 'driver', 'warehouse_owner', 'admin');
  end if;
  if not exists (select 1 from pg_type where typname = 'tracking_status') then
    create type tracking_status as enum (
      'request_received',
      'supplier_found',
      'negotiation',
      'production',
      'shipping',
      'arrived',
      'delivered'
    );
  end if;
  if not exists (select 1 from pg_type where typname = 'vehicle_type') then
    create type vehicle_type as enum ('Truck', 'Van', 'Car', 'Motorcycle');
  end if;
end $$;

-- ----------------------------------------------------------------
-- 2. profiles  (1:1 with auth.users)
-- ----------------------------------------------------------------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text,
  role          user_role not null default 'importer',
  phone_number  text,
  avatar_url    text,
  is_verified   boolean not null default false,
  created_at    timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);

-- ----------------------------------------------------------------
-- 3. suppliers  (1:1 with profiles)
-- ----------------------------------------------------------------
create table if not exists public.suppliers (
  id                  uuid primary key references public.profiles(id) on delete cascade,
  company_name        text not null,
  specialization      text,
  country             text,
  city                text,
  years_of_experience int default 0,
  description         text,
  whatsapp_number     text,
  cover_image_url     text,
  rating              numeric(2,1) default 0,
  created_at          timestamptz not null default now()
);

create index if not exists idx_suppliers_city on public.suppliers(city);
create index if not exists idx_suppliers_specialization on public.suppliers(specialization);

-- ----------------------------------------------------------------
-- 4. drivers  (1:1 with profiles)
-- ----------------------------------------------------------------
create table if not exists public.drivers (
  id            uuid primary key references public.profiles(id) on delete cascade,
  vehicle_type  vehicle_type not null default 'Truck',
  city          text,
  is_available  boolean not null default true,
  rating        numeric(2,1) default 0,
  created_at    timestamptz not null default now()
);

create index if not exists idx_drivers_city on public.drivers(city);
create index if not exists idx_drivers_available on public.drivers(is_available);

-- ----------------------------------------------------------------
-- 5. warehouses  (owned by a profile)
-- ----------------------------------------------------------------
create table if not exists public.warehouses (
  id               uuid primary key default gen_random_uuid(),
  owner_id         uuid not null references public.profiles(id) on delete cascade,
  name             text not null,
  city             text,
  total_space_sqm  int default 0,
  price_per_sqm    numeric(10,2) default 0,
  image_url        text,
  is_available     boolean not null default true,
  created_at       timestamptz not null default now()
);

create index if not exists idx_warehouses_owner on public.warehouses(owner_id);
create index if not exists idx_warehouses_city on public.warehouses(city);

-- ----------------------------------------------------------------
-- 6. product_requests
-- ----------------------------------------------------------------
create table if not exists public.product_requests (
  id              uuid primary key default gen_random_uuid(),
  importer_id     uuid not null references public.profiles(id) on delete cascade,
  assigned_supplier_id uuid references public.suppliers(id) on delete set null,
  product_name    text not null,
  category        text,
  quantity        text,
  budget          numeric(12,2) default 0,
  description     text,
  image_url       text,
  status          tracking_status not null default 'request_received',
  created_at      timestamptz not null default now()
);

create index if not exists idx_requests_importer on public.product_requests(importer_id);
create index if not exists idx_requests_status on public.product_requests(status);

-- ----------------------------------------------------------------
-- 7. Auto-create a profile when a new auth user signs up
-- ----------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role, phone_number, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'importer'),
    new.raw_user_meta_data->>'phone_number',
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------
-- 8. Row Level Security
-- ----------------------------------------------------------------
alter table public.profiles         enable row level security;
alter table public.suppliers        enable row level security;
alter table public.drivers          enable row level security;
alter table public.warehouses       enable row level security;
alter table public.product_requests enable row level security;

-- Helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- profiles ---------------------------------------------------------
drop policy if exists "profiles_select_all" on public.profiles;
create policy "profiles_select_all" on public.profiles
  for select using (true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id or public.is_admin());

-- suppliers / drivers / warehouses : public read, owner write ------
drop policy if exists "suppliers_read" on public.suppliers;
create policy "suppliers_read" on public.suppliers for select using (true);
drop policy if exists "suppliers_write_own" on public.suppliers;
create policy "suppliers_write_own" on public.suppliers
  for all using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

drop policy if exists "drivers_read" on public.drivers;
create policy "drivers_read" on public.drivers for select using (true);
drop policy if exists "drivers_write_own" on public.drivers;
create policy "drivers_write_own" on public.drivers
  for all using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

drop policy if exists "warehouses_read" on public.warehouses;
create policy "warehouses_read" on public.warehouses for select using (true);
drop policy if exists "warehouses_write_own" on public.warehouses;
create policy "warehouses_write_own" on public.warehouses
  for all using (auth.uid() = owner_id or public.is_admin())
  with check (auth.uid() = owner_id or public.is_admin());

-- product_requests : importer owns; admin sees/updates all ---------
drop policy if exists "requests_select" on public.product_requests;
create policy "requests_select" on public.product_requests
  for select using (auth.uid() = importer_id or public.is_admin());

drop policy if exists "requests_insert_own" on public.product_requests;
create policy "requests_insert_own" on public.product_requests
  for insert with check (auth.uid() = importer_id);

drop policy if exists "requests_update" on public.product_requests;
create policy "requests_update" on public.product_requests
  for update using (auth.uid() = importer_id or public.is_admin());

-- ----------------------------------------------------------------
-- 9. Storage bucket for product images
-- ----------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product_images_read" on storage.objects;
create policy "product_images_read" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "product_images_insert" on storage.objects;
create policy "product_images_insert" on storage.objects
  for insert with check (bucket_id = 'product-images' and auth.role() = 'authenticated');
