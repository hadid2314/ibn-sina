-- Lets a signed-in reader delete their own account (UK GDPR right to erasure) from the Account page.
-- Deleting the auth user cascades to public.user_store (on delete cascade), so nothing they saved is left.
-- security definer runs as the function owner, because readers cannot touch auth.users directly;
-- the where clause limits it to the caller's own row.
create or replace function public.delete_own_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
