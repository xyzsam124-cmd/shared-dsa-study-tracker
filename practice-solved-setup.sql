-- Practice Arena: shared solved-question tracking
-- Run this once in the Supabase SQL Editor for the shared DSA tracker project.

create table if not exists public.practice_solved (
  id uuid primary key default gen_random_uuid(),
  person text not null check (person in ('Samarth','Ankita')),
  problem_number integer not null,
  solved_at timestamptz not null default now(),
  constraint practice_solved_person_problem_unique unique (person, problem_number)
);

alter table public.practice_solved enable row level security;

drop policy if exists "Public can read practice solved" on public.practice_solved;
create policy "Public can read practice solved"
on public.practice_solved for select
to anon, authenticated
using (true);

drop policy if exists "Public can insert practice solved" on public.practice_solved;
create policy "Public can insert practice solved"
on public.practice_solved for insert
to anon, authenticated
with check (true);

drop policy if exists "Public can update practice solved" on public.practice_solved;
create policy "Public can update practice solved"
on public.practice_solved for update
to anon, authenticated
using (true)
with check (true);

drop policy if exists "Public can delete practice solved" on public.practice_solved;
create policy "Public can delete practice solved"
on public.practice_solved for delete
to anon, authenticated
using (true);

grant select, insert, update, delete on public.practice_solved to anon, authenticated;

do $$
begin
  alter publication supabase_realtime add table public.practice_solved;
exception when duplicate_object then null;
end $$;
