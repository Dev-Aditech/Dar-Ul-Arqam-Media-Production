-- Run this once in Supabase: SQL Editor > New query > paste > Run

create extension if not exists pgcrypto;

create table if not exists media_items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('video','audio','radio')),
  title text not null,
  description text,
  url text not null,
  station text,
  air_date date,
  category text,
  speaker text,
  lessons int,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (category in ('Story of Islam','Hadith')),
  excerpt text,
  arabic text,
  body text not null,
  published boolean not null default true,
  published_at date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists service_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 5 and 30),
  service text,
  message text not null check (char_length(message) between 1 and 2000),
  status text not null default 'new' check (status in ('new','contacted','done')),
  created_at timestamptz not null default now()
);

alter table media_items enable row level security;
alter table articles enable row level security;
alter table service_requests enable row level security;

-- Visitors can read published content only
create policy "public read media" on media_items for select to anon, authenticated using (published = true);
create policy "public read articles" on articles for select to anon, authenticated using (published = true);

-- Signed-in admin can do everything
create policy "admin all media" on media_items for all to authenticated using (true) with check (true);
create policy "admin all articles" on articles for all to authenticated using (true) with check (true);
create policy "admin all requests" on service_requests for all to authenticated using (true) with check (true);

-- Visitors can send a request but cannot read any
create policy "public send request" on service_requests for insert to anon, authenticated with check (status = 'new');
