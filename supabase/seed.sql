-- ============================================================
--  Nexus Student Dashboard , Supabase Setup
--  Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- 1. Create the courses table
create table if not exists public.courses (
  id         uuid primary key default gen_random_uuid(),
  title      text    not null,
  progress   integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name  text    not null default 'BookOpen',
  created_at timestamptz default timezone('utc', now())
);

-- 2. Enable Row Level Security (keeps your data safe with the anon key)
alter table public.courses enable row level security;

-- 3. Allow public read-only access (anon key can SELECT but not mutate)
create policy "Public read access"
  on public.courses
  for select
  using (true);

-- 4. Seed sample data
--    icon_name must exactly match a Lucide icon export name.
--    Full list: https://lucide.dev/icons/
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns',      75, 'Code2'),
  ('TypeScript Deep Dive',         45, 'FileCode'),
  ('System Design Fundamentals',   30, 'Layout'),
  ('Database Engineering',         60, 'Database');
