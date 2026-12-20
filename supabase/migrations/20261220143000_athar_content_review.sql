-- Athar content review foundation.
-- DEVELOPMENT ONLY: this migration is not applied to production.
-- It intentionally excludes all group-khatma tables and functions.

begin;

create table if not exists public.athar_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 3 and 180),
  body text not null check (char_length(btrim(body)) between 10 and 20000),
  category text not null check (char_length(btrim(category)) between 2 and 80),
  content_type text not null check (content_type in ('benefit','lesson','action','family_card','resource')),
  source_name text,
  source_url text,
  reference_text text,
  status text not null default 'draft'
    check (status in ('draft','submitted','changes_requested','published','rejected','archived')),
  author_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  approved_by uuid references auth.users(id) on delete restrict,
  approved_at timestamptz,
  constraint athar_published_has_independent_review check (
    status <> 'published'
    or (
      approved_by is not null
      and approved_at is not null
      and approved_by <> author_id
      and nullif(btrim(source_name), '') is not null
      and nullif(btrim(reference_text), '') is not null
    )
  )
);

create table if not exists public.athar_reviews (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.athar_items(id) on delete restrict,
  reviewer_id uuid not null references auth.users(id) on delete restrict,
  decision text not null check (decision in ('approve','reject','request_changes')),
  note text check (note is null or char_length(note) <= 3000),
  created_at timestamptz not null default now()
);

create index if not exists athar_items_public_idx
  on public.athar_items (published_at desc)
  where status = 'published';
create index if not exists athar_items_author_status_idx
  on public.athar_items (author_id, status, updated_at desc);
create index if not exists athar_reviews_item_created_idx
  on public.athar_reviews (item_id, created_at desc);

alter table public.athar_items enable row level security;
alter table public.athar_reviews enable row level security;

revoke all on public.athar_items from anon, authenticated;
revoke all on public.athar_reviews from anon, authenticated;
grant select on public.athar_items to anon, authenticated;
grant insert, update on public.athar_items to authenticated;
grant select on public.athar_reviews to authenticated;

drop policy if exists athar_items_public_read on public.athar_items;
create policy athar_items_public_read
  on public.athar_items for select to anon, authenticated
  using (status = 'published');

drop policy if exists athar_items_owner_read on public.athar_items;
create policy athar_items_owner_read
  on public.athar_items for select to authenticated
  using (
    (select auth.uid()) is not null
    and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'owner'
    and author_id = (select auth.uid())
  );

drop policy if exists athar_items_reviewer_queue_read on public.athar_items;
create policy athar_items_reviewer_queue_read
  on public.athar_items for select to authenticated
  using (
    (select auth.uid()) is not null
    and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'reviewer'
    and author_id <> (select auth.uid())
    and status in ('submitted','changes_requested')
  );

drop policy if exists athar_items_owner_insert_draft on public.athar_items;
create policy athar_items_owner_insert_draft
  on public.athar_items for insert to authenticated
  with check (
    (select auth.uid()) is not null
    and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'owner'
    and author_id = (select auth.uid())
    and status = 'draft'
    and approved_by is null
    and approved_at is null
    and published_at is null
  );

drop policy if exists athar_items_owner_update_draft on public.athar_items;
create policy athar_items_owner_update_draft
  on public.athar_items for update to authenticated
  using (
    (select auth.uid()) is not null
    and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'owner'
    and author_id = (select auth.uid())
    and status in ('draft','changes_requested')
  )
  with check (
    (select auth.uid()) is not null
    and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'owner'
    and author_id = (select auth.uid())
    and status in ('draft','submitted')
    and approved_by is null
    and approved_at is null
    and published_at is null
  );

drop policy if exists athar_reviews_reviewer_read on public.athar_reviews;
create policy athar_reviews_reviewer_read
  on public.athar_reviews for select to authenticated
  using (
    coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false
    and (select auth.jwt()) -> 'app_metadata' ->> 'athar_role' = 'reviewer'
  );

-- No direct INSERT/UPDATE/DELETE policy exists for the immutable review log.
-- Decisions are recorded only by this transactionally atomic RPC.
create or replace function public.athar_review_item(
  p_item_id uuid,
  p_decision text,
  p_note text default null
)
returns text
language plpgsql
security definer
set search_path = pg_catalog, public, auth
as $$
declare
  v_item public.athar_items%rowtype;
  v_reviewer uuid := auth.uid();
  v_role text := auth.jwt() -> 'app_metadata' ->> 'athar_role';
  v_is_anonymous boolean := coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false);
  v_next_status text;
begin
  if v_reviewer is null or v_is_anonymous or v_role <> 'reviewer' then
    raise exception 'not authorized to review Athar content' using errcode = '42501';
  end if;

  if p_decision not in ('approve','reject','request_changes') then
    raise exception 'invalid review decision' using errcode = '22023';
  end if;

  if p_note is not null and char_length(p_note) > 3000 then
    raise exception 'review note is too long' using errcode = '22023';
  end if;

  select * into v_item
  from public.athar_items
  where id = p_item_id
  for update;

  if not found then
    raise exception 'Athar item not found' using errcode = 'P0002';
  end if;
  if v_item.author_id = v_reviewer then
    raise exception 'authors cannot review their own content' using errcode = '42501';
  end if;
  if v_item.status <> 'submitted' then
    raise exception 'only submitted content can be reviewed' using errcode = '22023';
  end if;

  if p_decision = 'approve' then
    if nullif(btrim(v_item.source_name), '') is null
       or nullif(btrim(v_item.reference_text), '') is null then
      raise exception 'source and reference are required before approval' using errcode = '23514';
    end if;
    v_next_status := 'published';
  elsif p_decision = 'reject' then
    v_next_status := 'rejected';
  else
    v_next_status := 'changes_requested';
  end if;

  update public.athar_items
  set status = v_next_status,
      approved_by = case when p_decision = 'approve' then v_reviewer else null end,
      approved_at = case when p_decision = 'approve' then now() else null end,
      published_at = case when p_decision = 'approve' then now() else null end,
      updated_at = now()
  where id = p_item_id;

  insert into public.athar_reviews(item_id, reviewer_id, decision, note)
  values (p_item_id, v_reviewer, p_decision, nullif(btrim(p_note), ''));

  return v_next_status;
end;
$$;

revoke all on function public.athar_review_item(uuid,text,text) from public, anon;
grant execute on function public.athar_review_item(uuid,text,text) to authenticated;

commit;
