-- LaundryLink waitlist table
-- Run this in your Supabase SQL editor before deploying the waitlist form.

create extension if not exists pgcrypto;

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  city text,
  role text not null default 'customer' check (role in ('customer', 'vendor', 'both', 'other')),
  interest text,
  source text not null default 'landing_page',
  created_at timestamptz not null default now()
);

create unique index if not exists waitlist_email_unique_idx
  on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- No public insert policy is required because the app writes through a protected server route
-- using SUPABASE_SERVICE_ROLE_KEY. Keep the service role key server-only.
