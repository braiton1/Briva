create table public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  client_name text not null check (char_length(client_name) between 2 and 100),
  client_email text not null check (client_email = lower(client_email) and client_email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  client_user_id uuid references public.profiles(id) on delete set null,
  professional_ref integer not null,
  professional_name text not null check (char_length(professional_name) between 2 and 120),
  service_name text not null check (char_length(service_name) between 2 and 120),
  approximate_location text not null check (char_length(approximate_location) between 2 and 300),
  timing text not null check (timing in ('today', 'this_week', 'no_date', 'specific_date')),
  requested_date date,
  description text not null check (char_length(description) between 20 and 2000),
  status public.contact_status not null default 'contacted',
  follow_up_at timestamptz not null,
  follow_up_sent_at timestamptz,
  email_verified_at timestamptz,
  review_token uuid not null default gen_random_uuid(),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint specific_date_required check ((timing = 'specific_date') = (requested_date is not null))
);

create index contact_leads_follow_up_idx on public.contact_leads (follow_up_at) where follow_up_sent_at is null;
create unique index contact_leads_review_token_idx on public.contact_leads (review_token);
alter table public.contact_leads enable row level security;
revoke all on public.contact_leads from anon, authenticated;

create or replace function public.register_contact_lead(
  p_client_name text,
  p_client_email text,
  p_professional_ref integer,
  p_professional_name text,
  p_service_name text,
  p_approximate_location text,
  p_timing text,
  p_requested_date date,
  p_description text,
  p_follow_up_at timestamptz
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare new_id uuid;
begin
  if p_timing not in ('today', 'this_week', 'no_date', 'specific_date') then raise exception 'Invalid timing'; end if;
  if (p_timing = 'specific_date' and p_requested_date is null)
    or (p_timing <> 'specific_date' and p_requested_date is not null) then raise exception 'Invalid requested date'; end if;

  insert into public.contact_leads (
    client_name, client_email, professional_ref, professional_name, service_name,
    approximate_location, timing, requested_date, description, follow_up_at
  ) values (
    trim(p_client_name), lower(trim(p_client_email)), p_professional_ref,
    trim(p_professional_name), trim(p_service_name), trim(p_approximate_location),
    p_timing, p_requested_date, trim(p_description), p_follow_up_at
  ) returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.register_contact_lead(text, text, integer, text, text, text, text, date, text, timestamptz) from public;
grant execute on function public.register_contact_lead(text, text, integer, text, text, text, text, date, text, timestamptz) to anon, authenticated;

create policy "Clients read linked contact leads" on public.contact_leads
for select to authenticated using (auth.uid() = client_user_id);
