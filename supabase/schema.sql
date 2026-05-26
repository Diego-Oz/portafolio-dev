-- Run this in: Supabase Dashboard → SQL Editor → New query

create extension if not exists "uuid-ossp";

-- Projects table
create table public.projects (
  id              uuid default uuid_generate_v4() primary key,
  slug            text unique not null,
  title_es        text not null,
  title_en        text not null,
  description_es  text not null,
  description_en  text not null,
  category        text not null check (category in ('frontend', 'backend', 'fullstack', 'design', 'data', 'other')),
  visibility      text not null default 'public' check (visibility in ('public', 'private')),
  stack           text[] not null default '{}',
  thumbnail_url   text,
  repo_url        text,
  demo_url        text,
  figma_url       text,
  video_url       text,
  highlights_es   text[] not null default '{}',
  highlights_en   text[] not null default '{}',
  private_note_es text,
  private_note_en text,
  show_details    boolean not null default true,
  published       boolean not null default false,
  order_index     integer not null default 0,
  created_at      timestamptz default now() not null,
  updated_at      timestamptz default now() not null
);

-- Row Level Security
alter table public.projects enable row level security;

create policy "public_read_published"
  on public.projects for select
  using (published = true);

create policy "admin_all"
  on public.projects for all
  using (auth.role() = 'authenticated');

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_updated_at
  before update on public.projects
  for each row execute procedure public.set_updated_at();

-- Storage bucket for project images
insert into storage.buckets (id, name, public)
  values ('projects', 'projects', true)
  on conflict do nothing;

create policy "public_read_project_images"
  on storage.objects for select
  using (bucket_id = 'projects');

create policy "admin_upload_project_images"
  on storage.objects for insert
  with check (bucket_id = 'projects' and auth.role() = 'authenticated');

create policy "admin_delete_project_images"
  on storage.objects for delete
  using (bucket_id = 'projects' and auth.role() = 'authenticated');
