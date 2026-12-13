-- Run this once in Supabase: SQL Editor > New query > paste > Run
-- Adds editable categories for eBooks and articles.

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('book', 'article')),
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now(),
  unique (kind, name)
);

alter table categories enable row level security;

create policy "public read categories" on categories for select to anon, authenticated using (true);
create policy "admin all categories" on categories for all to authenticated using (true) with check (true);

grant select on categories to anon;
grant select, insert, update, delete on categories to authenticated;

-- Articles used a fixed list of two categories. Allow any category name now.
alter table articles drop constraint if exists articles_category_check;

-- Starting categories (you can rename, add or delete them in the admin)
insert into categories (kind, name) values
  ('book', 'Hadith Books'),
  ('book', 'Aqeedah Books'),
  ('book', 'Seerah Books'),
  ('book', 'Fiqh Books'),
  ('book', 'Fataawaa'),
  ('book', 'Women''s Corner'),
  ('book', 'Other Islamic Materials'),
  ('article', 'Hadith'),
  ('article', 'Story of Islam')
on conflict do nothing;