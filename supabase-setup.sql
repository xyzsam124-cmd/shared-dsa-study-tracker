-- Shared DSA Study Tracker
-- This intentionally allows anonymous read/write access because the app has no PIN/login.
-- Anyone with the project URL and its public configuration can alter records.
-- Do not store private or sensitive information in this tracker.

create table if not exists public.study_logs (
  id uuid primary key default gen_random_uuid(),
  person text not null check (person in ('Samarth', 'Ankita')),
  study_date date not null,
  slots text[] not null default '{}',
  topic text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint at_least_one_slot check (cardinality(slots) >= 1),
  constraint valid_slots check (
    slots <@ array['M1','M2','M3','E1','E2','E3','E4']::text[]
  )
);

alter table public.study_logs enable row level security;

drop policy if exists "Public can read study logs" on public.study_logs;
create policy "Public can read study logs"
on public.study_logs for select
to anon, authenticated
using (true);

drop policy if exists "Public can insert study logs" on public.study_logs;
create policy "Public can insert study logs"
on public.study_logs for insert
to anon, authenticated
with check (true);

drop policy if exists "Public can update study logs" on public.study_logs;
create policy "Public can update study logs"
on public.study_logs for update
to anon, authenticated
using (true)
with check (true);

drop policy if exists "Public can delete study logs" on public.study_logs;
create policy "Public can delete study logs"
on public.study_logs for delete
to anon, authenticated
using (true);

create index if not exists study_logs_study_date_idx
on public.study_logs (study_date desc);


-- Direct messages between the two tracker profiles.
-- Like study_logs above, these policies are public to the anon client because
-- the current app uses a frontend passphrase rather than Supabase Auth.
-- Do not use this table for sensitive/private information.
create table if not exists public.dsa_messages (
  id uuid primary key default gen_random_uuid(),
  sender text not null check (sender in ('Samarth', 'Ankita')),
  recipient text not null check (recipient in ('Samarth', 'Ankita')),
  body text not null check (length(trim(body)) > 0),
  message_type text not null default 'text' check (message_type in ('text', 'code')),
  code_language text,
  created_at timestamptz not null default now(),
  constraint different_message_participants check (sender <> recipient)
);

alter table public.dsa_messages enable row level security;

drop policy if exists "Public can read DSA messages" on public.dsa_messages;
create policy "Public can read DSA messages"
on public.dsa_messages for select to anon, authenticated using (true);

drop policy if exists "Public can send DSA messages" on public.dsa_messages;
create policy "Public can send DSA messages"
on public.dsa_messages for insert to anon, authenticated with check (true);

create index if not exists dsa_messages_created_at_idx
on public.dsa_messages (created_at asc);

alter table public.dsa_messages replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.dsa_messages;
exception when duplicate_object then null;
end $$;
