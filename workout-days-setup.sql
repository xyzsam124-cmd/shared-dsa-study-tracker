-- Workout-day history for Ankita. Each date stores either a workout or a rest day.
-- This project uses a frontend passphrase lock rather than Supabase Auth;
-- these public policies follow the existing tracker access model.
create table if not exists public.workout_checkins (
  study_date date primary key,
  status text not null check (status in ('workout','rest')),
  updated_at timestamptz not null default now()
);
alter table public.workout_checkins enable row level security;
drop policy if exists "Public can read workout check-ins" on public.workout_checkins;
create policy "Public can read workout check-ins" on public.workout_checkins for select to anon, authenticated using (true);
drop policy if exists "Public can insert workout check-ins" on public.workout_checkins;
create policy "Public can insert workout check-ins" on public.workout_checkins for insert to anon, authenticated with check (true);
drop policy if exists "Public can update workout check-ins" on public.workout_checkins;
create policy "Public can update workout check-ins" on public.workout_checkins for update to anon, authenticated using (true) with check (true);
alter table public.workout_checkins replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.workout_checkins;
exception when duplicate_object then null;
end $$;
