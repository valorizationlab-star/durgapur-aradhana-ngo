-- ============================================================================
-- Supabase Schema for Durgapur Aradhana Social Welfare Society
-- Paste and run this entire script in: Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Society Profiles (Admins, Content Editors, Members, Donors, Pending Applicants)
create table if not exists public.profiles (
  id text primary key,
  full_name text not null,
  username text unique not null,
  email text unique not null,
  password text not null,
  phone text not null default '',
  registration_type text not null check (registration_type in ('member', 'donor')),
  approval_status text not null check (approval_status in ('pending', 'approved', 'rejected')),
  is_admin boolean not null default false,
  has_content_rights boolean not null default false,
  is_member boolean not null default false,
  is_donor boolean not null default true,
  membership_tier text not null default 'None',
  designation text not null default '',
  member_code text,
  bio text not null default '',
  joined_at date not null default current_date,
  created_at timestamptz not null default now()
);

-- 2. Live Website Content & Admin Settings (Home, Leadership, Bank/QR, Org, Partners)
create table if not exists public.site_content (
  id text primary key default 'default',
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3. Payment & Challan Transactions Ledger (Paytm, UPI QR, ICICI NEFT, Challan, In-Kind)
create table if not exists public.transactions (
  id text primary key,
  receipt_no text unique not null,
  challan_no text,
  gateway text not null,
  payment_channel text,
  gateway_ref text not null,
  donor_user_id text references public.profiles(id) on delete set null,
  donor_name text not null,
  donor_email text not null default '',
  donor_phone text not null default '',
  mode text not null,
  cause text not null,
  amount numeric(12, 2) not null default 0,
  in_kind_details text,
  tribute_name text,
  receipt_file_name text,
  receipt_url text,
  status text not null check (status in ('Completed', 'Pending Verification', 'Failed')),
  created_at timestamptz not null default now()
);

-- 4. Grant API access for publishable / anon, authenticated & service_role
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.profiles to anon, authenticated, service_role;
grant select, insert, update, delete on public.site_content to anon, authenticated, service_role;
grant select, insert, update, delete on public.transactions to anon, authenticated, service_role;

alter table public.profiles disable row level security;
alter table public.site_content disable row level security;
alter table public.transactions disable row level security;

-- 5. Public Storage Buckets for Challan Receipts, Custom Logo/QR & Partner Docs
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('ngo-assets', 'ngo-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public read receipts" on storage.objects;
drop policy if exists "Public insert receipts" on storage.objects;

create policy "Public read receipts" on storage.objects
  for select using (bucket_id in ('receipts', 'ngo-assets'));

create policy "Public insert receipts" on storage.objects
  for insert with check (bucket_id in ('receipts', 'ngo-assets'));
