-- DSA Friends Portal additions.
-- Run this in the SAME Supabase project used by the original Samarth × Ankita portal.
-- This creates a separate table for friends. Existing study_logs are left unchanged.

create table if not exists public.community_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.community_study_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  username text not null,
  study_date date not null,
  slots text[] not null default '{}',
  topic text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint community_at_least_one_slot check (cardinality(slots) >= 1),
  constraint community_valid_slots check (
    slots <@ array['M1','M2','M3','E1','E2','E3','E4']::text[]
  )
);

create unique index if not exists community_profiles_username_lower_uidx
on public.community_profiles (lower(username));

-- Match the username-to-login alias normalization and prevent ambiguous aliases.
create unique index if not exists community_profiles_login_alias_uidx
on public.community_profiles (regexp_replace(lower(username), '[^a-z0-9]', '', 'g'));

alter table public.community_profiles enable row level security;
alter table public.community_study_logs enable row level security;

drop policy if exists "Members can view community profiles" on public.community_profiles;
create policy "Members can view community profiles"
on public.community_profiles for select
to authenticated using (true);

drop policy if exists "Users can create own community profile" on public.community_profiles;
create policy "Users can create own community profile"
on public.community_profiles for insert
to authenticated with check (
  auth.uid() = id
  and regexp_replace(lower(username), '[^a-z0-9]', '', 'g') not in ('samarth', 'ankita')
);

drop policy if exists "Users can update own community profile" on public.community_profiles;
create policy "Users can update own community profile"
on public.community_profiles for update
to authenticated using (auth.uid() = id) with check (
  auth.uid() = id
  and regexp_replace(lower(username), '[^a-z0-9]', '', 'g') not in ('samarth', 'ankita')
);

drop policy if exists "Members can view all community study logs" on public.community_study_logs;
create policy "Members can view all community study logs"
on public.community_study_logs for select
to authenticated using (true);

drop policy if exists "Users can insert own community study logs" on public.community_study_logs;
create policy "Users can insert own community study logs"
on public.community_study_logs for insert
to authenticated with check (
  auth.uid() = user_id and exists (
    select 1 from public.community_profiles p
    where p.id = auth.uid() and p.username = community_study_logs.username
  )
);

drop policy if exists "Users can update own community study logs" on public.community_study_logs;
create policy "Users can update own community study logs"
on public.community_study_logs for update
to authenticated using (auth.uid() = user_id)
with check (
  auth.uid() = user_id and exists (
    select 1 from public.community_profiles p
    where p.id = auth.uid() and p.username = community_study_logs.username
  )
);

drop policy if exists "Users can delete own community study logs" on public.community_study_logs;
create policy "Users can delete own community study logs"
on public.community_study_logs for delete
to authenticated using (auth.uid() = user_id);

create index if not exists community_study_logs_date_idx
on public.community_study_logs (study_date desc);
create index if not exists community_study_logs_user_idx
on public.community_study_logs (user_id, study_date desc);

-- Enable live updates for both the member list and study log table.
do $
begin
  alter publication supabase_realtime add table public.community_profiles;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $;

do $
begin
  alter publication supabase_realtime add table public.community_study_logs;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $;