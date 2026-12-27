-- PDF attachments for Samarth × Ankita direct messages.
-- Run this once in Supabase SQL Editor after the existing messaging setup.
-- The current frontend uses passphrases rather than Supabase Auth, so this
-- bucket follows the app's existing public-access model. Do not upload sensitive PDFs.

alter table public.dsa_messages
  add column if not exists attachment_name text,
  add column if not exists attachment_url text,
  add column if not exists attachment_size bigint;

alter table public.dsa_messages
  drop constraint if exists dsa_messages_message_type_check;

alter table public.dsa_messages
  add constraint dsa_messages_message_type_check
  check (message_type in ('text', 'code', 'file'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('dsa-chat-pdfs', 'dsa-chat-pdfs', true, 10485760, array['application/pdf'])
on conflict (id) do update
set public = true,
    file_size_limit = 10485760,
    allowed_mime_types = array['application/pdf'];

drop policy if exists "Public can upload DSA chat PDFs" on storage.objects;
create policy "Public can upload DSA chat PDFs"
on storage.objects for insert
to anon, authenticated
with check (bucket_id = 'dsa-chat-pdfs');

drop policy if exists "Public can read DSA chat PDFs" on storage.objects;
create policy "Public can read DSA chat PDFs"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'dsa-chat-pdfs');

drop policy if exists "Public can delete DSA chat PDFs" on storage.objects;
create policy "Public can delete DSA chat PDFs"
on storage.objects for delete
to anon, authenticated
using (bucket_id = 'dsa-chat-pdfs');
