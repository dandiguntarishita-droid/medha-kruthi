
-- Create a public storage bucket for approved client review images
insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'client-review-images',
  'client-review-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Allow visitors to upload review images
create policy "Anyone can upload client review images"
on storage.objects
for insert
to anon, authenticated
with check (
  bucket_id = 'client-review-images'
  and (storage.foldername(name))[1] = 'reviews'
  and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
);

-- Allow visitors to view review images
create policy "Anyone can view client review images"
on storage.objects
for select
to anon, authenticated
using (
  bucket_id = 'client-review-images'
);
