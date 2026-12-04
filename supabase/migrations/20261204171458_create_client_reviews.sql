
-- Create client reviews table
create table public.client_reviews (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  business_name text,
  service text not null,
  rating integer not null check (rating between 1 and 5),
  review text not null,
  image_urls text[] not null default '{}',
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.client_reviews enable row level security;

-- Allow customers to submit pending reviews
create policy "Anyone can submit pending reviews"
on public.client_reviews
for insert
to anon, authenticated
with check (status = 'pending');

-- Allow visitors to see approved reviews only
create policy "Anyone can view approved reviews"
on public.client_reviews
for select
to anon, authenticated
using (status = 'approved');
