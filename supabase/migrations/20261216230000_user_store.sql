-- One row per reader per stored item (progress, patient log, notebook, level).
-- Readers can only ever see or change their own rows.
create table if not exists public.user_store (
  user_id uuid not null references auth.users (id) on delete cascade,
  key text not null check (key in ('progress', 'log', 'enquiry', 'notebook', 'level')),
  value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.user_store enable row level security;

create policy "read own" on public.user_store for select to authenticated using ((select auth.uid()) = user_id);
create policy "insert own" on public.user_store for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "update own" on public.user_store for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own" on public.user_store for delete to authenticated using ((select auth.uid()) = user_id);
