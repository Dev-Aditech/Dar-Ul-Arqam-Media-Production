-- Run this once in Supabase: SQL Editor > New query > paste > Run
-- Adds the eBook library table.

create table if not exists books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  category text not null,
  description text,
  url text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table books enable row level security;

-- Visitors can read published books only
create policy "public read books" on books for select to anon, authenticated using (published = true);
-- The signed-in admin can do everything
create policy "admin all books" on books for all to authenticated using (true) with check (true);

grant select on books to anon;
grant select, insert, update, delete on books to authenticated;
