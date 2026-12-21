-- Run in the Supabase SQL editor. Keep the service-role key server-side only.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz
);
alter table public.contact_messages enable row level security;
-- No public SELECT/UPDATE/DELETE policies: only the server route using the service role can insert.

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null default '',
  content jsonb not null default '{}'::jsonb,
  thumbnail_path text,
  featured boolean not null default false,
  display_order integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.portfolio_projects enable row level security;
create policy "Public can read portfolio projects" on public.portfolio_projects for select using (true);
-- Mutations should be performed by authenticated owner-only server actions after email verification.

insert into storage.buckets (id, name, public) values ('portfolio-media','portfolio-media',true)
on conflict (id) do nothing;
create policy "Public can view portfolio media" on storage.objects for select using (bucket_id='portfolio-media');
-- Add authenticated owner-only upload/update/delete policies after setting up the owner auth account.
