create extension if not exists pgcrypto;

create type public.user_role as enum ('client', 'professional', 'admin');
create type public.profile_status as enum ('draft', 'pending_review', 'active', 'suspended', 'rejected');
create type public.verification_status as enum ('not_started', 'pending', 'verified', 'rejected');
create type public.contact_status as enum ('contacted', 'coordinating', 'completed', 'not_completed');
create type public.subscription_plan as enum ('free', 'active', 'pro');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.user_role not null default 'client',
  first_name text not null,
  last_name text not null,
  phone text,
  phone_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.professional_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  public_slug text unique not null,
  headline text,
  bio text,
  avatar_path text,
  status public.profile_status not null default 'draft',
  identity_status public.verification_status not null default 'not_started',
  response_rate numeric(5,2),
  total_contacts integer not null default 0 check (total_contacts >= 0),
  is_profile_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id bigint generated always as identity primary key,
  name text unique not null,
  slug text unique not null,
  requires_license boolean not null default false,
  is_active boolean not null default true
);

create table public.professional_services (
  professional_id uuid not null references public.professional_profiles(user_id) on delete cascade,
  service_id bigint not null references public.services(id) on delete restrict,
  description text,
  primary key (professional_id, service_id)
);

create table public.coverage_areas (
  id bigint generated always as identity primary key,
  name text unique not null,
  slug text unique not null,
  is_active boolean not null default true
);

create table public.professional_coverage_areas (
  professional_id uuid not null references public.professional_profiles(user_id) on delete cascade,
  coverage_area_id bigint not null references public.coverage_areas(id) on delete restrict,
  primary key (professional_id, coverage_area_id)
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete restrict,
  professional_id uuid not null references public.professional_profiles(user_id) on delete restrict,
  service_id bigint not null references public.services(id) on delete restrict,
  coverage_area_id bigint references public.coverage_areas(id) on delete set null,
  approximate_location text not null,
  requested_date date not null,
  description text not null check (char_length(description) between 20 and 2000),
  status public.contact_status not null default 'contacted',
  follow_up_at timestamptz not null,
  follow_up_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_status_history (
  id bigint generated always as identity primary key,
  contact_id uuid not null references public.contacts(id) on delete cascade,
  status public.contact_status not null,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid unique not null references public.contacts(id) on delete restrict,
  client_id uuid not null references public.profiles(id) on delete restrict,
  professional_id uuid not null references public.professional_profiles(user_id) on delete restrict,
  rating smallint not null check (rating between 1 and 5),
  punctuality smallint not null check (punctuality between 1 and 5),
  communication smallint not null check (communication between 1 and 5),
  quality smallint not null check (quality between 1 and 5),
  comment text not null check (char_length(comment) between 15 and 1500),
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.identity_verifications (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.professional_profiles(user_id) on delete cascade,
  status public.verification_status not null default 'pending',
  document_front_path text not null,
  document_back_path text not null,
  selfie_path text not null,
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  rejection_reason text,
  delete_documents_after timestamptz,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete restrict,
  professional_id uuid references public.professional_profiles(user_id) on delete restrict,
  review_id uuid references public.reviews(id) on delete restrict,
  contact_id uuid references public.contacts(id) on delete set null,
  reason text not null,
  details text not null,
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  professional_id uuid not null references public.professional_profiles(user_id) on delete cascade,
  plan public.subscription_plan not null default 'free',
  status text not null default 'active' check (status in ('active', 'past_due', 'cancelled', 'trialing')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create index contacts_client_id_idx on public.contacts(client_id);
create index contacts_professional_id_idx on public.contacts(professional_id);
create index contacts_follow_up_idx on public.contacts(follow_up_at) where follow_up_sent_at is null;
create index reviews_professional_id_idx on public.reviews(professional_id) where is_visible;
create index professional_profiles_status_idx on public.professional_profiles(status);

alter table public.profiles enable row level security;
alter table public.professional_profiles enable row level security;
alter table public.services enable row level security;
alter table public.professional_services enable row level security;
alter table public.coverage_areas enable row level security;
alter table public.professional_coverage_areas enable row level security;
alter table public.contacts enable row level security;
alter table public.contact_status_history enable row level security;
alter table public.reviews enable row level security;
alter table public.identity_verifications enable row level security;
alter table public.reports enable row level security;
alter table public.subscriptions enable row level security;

revoke all on all tables in schema public from anon, authenticated;
grant select on public.services, public.coverage_areas to anon, authenticated;
grant select on public.professional_profiles, public.professional_services, public.professional_coverage_areas, public.reviews to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant insert, update on public.professional_profiles to authenticated;
grant insert, update, delete on public.professional_services, public.professional_coverage_areas to authenticated;
grant select, insert, update on public.contacts to authenticated;
grant select, insert on public.contact_status_history to authenticated;
grant insert on public.reviews, public.reports to authenticated;
grant select, insert, update on public.identity_verifications to authenticated;
grant select on public.subscriptions to authenticated;

create policy "Public reads active professional profiles" on public.professional_profiles
for select to anon, authenticated using (status = 'active');
create policy "Professionals read own profile" on public.professional_profiles
for select to authenticated using (auth.uid() = user_id);
create policy "Professionals create own profile" on public.professional_profiles
for insert to authenticated with check (auth.uid() = user_id and status in ('draft', 'pending_review'));
create policy "Professionals update own profile" on public.professional_profiles
for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id and status in ('draft', 'pending_review', 'active'));

create policy "Public reads active services" on public.services
for select to anon, authenticated using (is_active);
create policy "Public reads active coverage areas" on public.coverage_areas
for select to anon, authenticated using (is_active);
create policy "Public reads professional services" on public.professional_services
for select to anon, authenticated using (exists (select 1 from public.professional_profiles p where p.user_id = professional_id and p.status = 'active'));
create policy "Public reads professional coverage" on public.professional_coverage_areas
for select to anon, authenticated using (exists (select 1 from public.professional_profiles p where p.user_id = professional_id and p.status = 'active'));
create policy "Professionals add own services" on public.professional_services
for insert to authenticated with check (auth.uid() = professional_id);
create policy "Professionals update own services" on public.professional_services
for update to authenticated using (auth.uid() = professional_id) with check (auth.uid() = professional_id);
create policy "Professionals remove own services" on public.professional_services
for delete to authenticated using (auth.uid() = professional_id);
create policy "Professionals add own coverage" on public.professional_coverage_areas
for insert to authenticated with check (auth.uid() = professional_id);
create policy "Professionals update own coverage" on public.professional_coverage_areas
for update to authenticated using (auth.uid() = professional_id) with check (auth.uid() = professional_id);
create policy "Professionals remove own coverage" on public.professional_coverage_areas
for delete to authenticated using (auth.uid() = professional_id);

create policy "Users read own profile" on public.profiles
for select to authenticated using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles
for insert to authenticated with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "Contact participants read contact" on public.contacts
for select to authenticated using (auth.uid() = client_id or auth.uid() = professional_id);
create policy "Clients create contacts" on public.contacts
for insert to authenticated with check (auth.uid() = client_id and client_id <> professional_id);
create policy "Clients update own contact" on public.contacts
for update to authenticated using (auth.uid() = client_id) with check (auth.uid() = client_id);

create policy "Contact participants read history" on public.contact_status_history
for select to authenticated using (exists (select 1 from public.contacts c where c.id = contact_id and auth.uid() in (c.client_id, c.professional_id)));
create policy "Contact participants add history" on public.contact_status_history
for insert to authenticated with check (auth.uid() = changed_by and exists (select 1 from public.contacts c where c.id = contact_id and auth.uid() in (c.client_id, c.professional_id)));

create policy "Public reads visible reviews" on public.reviews
for select to anon, authenticated using (is_visible);
create policy "Client reviews completed contact" on public.reviews
for insert to authenticated with check (
  auth.uid() = client_id
  and exists (select 1 from public.contacts c where c.id = contact_id and c.client_id = auth.uid() and c.professional_id = professional_id and c.status = 'completed')
);

create policy "Professionals manage own verification" on public.identity_verifications
for select to authenticated using (auth.uid() = professional_id);
create policy "Professionals submit own verification" on public.identity_verifications
for insert to authenticated with check (auth.uid() = professional_id and status = 'pending');
create policy "Professionals update pending verification" on public.identity_verifications
for update to authenticated using (auth.uid() = professional_id and status = 'pending') with check (auth.uid() = professional_id and status = 'pending');

create policy "Users create reports" on public.reports
for insert to authenticated with check (auth.uid() = reporter_id);
create policy "Professionals read own subscription" on public.subscriptions
for select to authenticated using (auth.uid() = professional_id);

insert into public.services (name, slug, requires_license) values
  ('Limpieza doméstica', 'limpieza-domestica', false),
  ('Electricidad', 'electricidad', true),
  ('Plomería', 'plomeria', false),
  ('Jardinería', 'jardineria', false),
  ('Pintura', 'pintura', false),
  ('Reparaciones', 'reparaciones', false);

insert into public.coverage_areas (name, slug) values
  ('Ciudad', 'ciudad'), ('Cañada Seca', 'canada-seca'), ('Cuadro Benegas', 'cuadro-benegas'),
  ('Cuadro Nacional', 'cuadro-nacional'), ('El Cerrito', 'el-cerrito'), ('El Nihuil', 'el-nihuil'),
  ('El Sosneado', 'el-sosneado'), ('Goudge', 'goudge'), ('Jaime Prats', 'jaime-prats'),
  ('La Llave', 'la-llave'), ('Las Paredes', 'las-paredes'), ('Las Malvinas', 'las-malvinas'),
  ('Monte Comán', 'monte-coman'), ('Punta del Agua', 'punta-del-agua'), ('Rama Caída', 'rama-caida'),
  ('Real del Padre', 'real-del-padre'), ('Villa Atuel', 'villa-atuel'), ('Villa 25 de Mayo', 'villa-25-de-mayo');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('profile-media', 'profile-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('identity-documents', 'identity-documents', false, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Public reads profile media" on storage.objects
for select to anon, authenticated using (bucket_id = 'profile-media');
create policy "Professionals upload own profile media" on storage.objects
for insert to authenticated with check (bucket_id = 'profile-media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Professionals update own profile media" on storage.objects
for update to authenticated using (bucket_id = 'profile-media' and owner_id = auth.uid()::text)
with check (bucket_id = 'profile-media' and owner_id = auth.uid()::text);
create policy "Professionals delete own profile media" on storage.objects
for delete to authenticated using (bucket_id = 'profile-media' and owner_id = auth.uid()::text);

create policy "Professionals upload own identity documents" on storage.objects
for insert to authenticated with check (bucket_id = 'identity-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Professionals read own pending identity documents" on storage.objects
for select to authenticated using (bucket_id = 'identity-documents' and owner_id = auth.uid()::text);
create policy "Professionals delete own pending identity documents" on storage.objects
for delete to authenticated using (bucket_id = 'identity-documents' and owner_id = auth.uid()::text);
