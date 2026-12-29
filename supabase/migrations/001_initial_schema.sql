-- ============================================================================
-- Umesh Enterprises — Optional Supabase PostgreSQL Schema
-- Execute only when migrating from CONTENT_SOURCE=local to CONTENT_SOURCE=supabase
-- ============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  headline text not null,
  short_description text not null,
  offerings jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client_name text,
  category text not null,
  location text,
  year integer,
  short_description text,
  description text,
  challenge text,
  solution text,
  materials jsonb default '[]'::jsonb,
  services jsonb default '[]'::jsonb,
  cover_image_url text not null,
  video_url text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 100,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now()
);

create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  image_url text not null,
  alt_text text,
  caption text,
  width integer,
  height integer,
  sort_order integer not null default 0
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null,
  website text,
  industry text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 100
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  role text,
  company text,
  quote text not null,
  service_slug text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.machinery (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  manufacturer text,
  model text,
  description text not null,
  image_url text,
  specifications jsonb default '{}'::jsonb,
  applications jsonb default '[]'::jsonb,
  published boolean not null default false
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text,
  mobile_number text not null,
  email text,
  subject text not null,
  message text not null,
  preferred_contact_method text not null default 'whatsapp',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text,
  mobile_number text not null,
  email text,
  city_location text not null,
  service_slug text not null,
  project_description text not null,
  dimensions text,
  quantity text,
  preferred_completion_date date,
  preferred_contact_method text not null default 'whatsapp',
  service_details jsonb not null default '{}'::jsonb,
  attachment_url text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security on all tables
alter table public.admin_profiles enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.clients enable row level security;
alter table public.testimonials enable row level security;
alter table public.machinery enable row level security;
alter table public.site_settings enable row level security;
alter table public.enquiries enable row level security;
alter table public.quote_requests enable row level security;

-- Helper check for authenticated admins
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.admin_profiles where id = auth.uid()
  );
$$;

-- Public read access ONLY for published portfolio/service/client/machinery/testimonial content
create policy "Public read published services" on public.services for select using (published = true);
create policy "Public read published projects" on public.projects for select using (published = true);
create policy "Public read published project images" on public.project_images for select using (
  exists (select 1 from public.projects p where p.id = project_id and p.published = true)
);
create policy "Public read published clients" on public.clients for select using (published = true);
create policy "Public read published testimonials" on public.testimonials for select using (published = true);
create policy "Public read published machinery" on public.machinery for select using (published = true);

-- Enquiries & Quote Requests: NEVER publicly readable; insert via server-side validated endpoint or authenticated admin
create policy "Admin manage all enquiries" on public.enquiries for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage all quotes" on public.quote_requests for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage services" on public.services for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage clients" on public.clients for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage machinery" on public.machinery for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
