-- Focused Days check-ins for Samarth.
-- The tracker uses frontend passphrases, not Supabase Auth. These policies
-- match the existing public-access model. Do not store sensitive information.
create table if not exists public.focus_checkins (
  study_date date primary key,
  status text not null check (status in ('focused','unfocused')),
  updated_at timestamptz not null default now()
);

alter table public.focus_checkins enable row level security;

drop policy if exists "Public can read focus check-ins" on public.focus_checkins;
create policy "Public can read focus check-ins"
on public.focus_checkins for select to anon, authenticated using (true);

drop policy if exists "Public can insert focus check-ins" on public.focus_checkins;
create policy "Public can insert focus check-ins"
on public.focus_checkins for insert to anon, authenticated with check (true);

drop policy if exists "Public can update focus check-ins" on public.focus_checkins;
create policy "Public can update focus check-ins"
on public.focus_checkins for update to anon, authenticated
using (true) with check (true);

alter table public.focus_checkins replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.focus_checkins;
exception when duplicate_object then null;
end $$;
