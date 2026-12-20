-- Hadith Library v1
-- Only rows explicitly marked published are visible to public clients.
-- Inserts/updates/deletes are intentionally unavailable to anon/authenticated roles;
-- trusted moderation/import must use a protected server-side credential.

create table if not exists public.hadith_library (
  id uuid primary key default gen_random_uuid(),
  hadith_text text not null check (length(trim(hadith_text)) > 0),
  narrator text,
  source text not null check (length(trim(source)) > 0),
  reference text,
  grade text not null check (length(trim(grade)) > 0),
  category text not null default 'general',
  status text not null default 'draft'
    check (status in ('draft', 'review', 'published', 'rejected')),
  reviewer_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists hadith_library_public_category_idx
  on public.hadith_library (category, created_at desc)
  where status = 'published';

create index if not exists hadith_library_public_created_idx
  on public.hadith_library (created_at desc)
  where status = 'published';

alter table public.hadith_library enable row level security;

drop policy if exists "Public can read published hadith" on public.hadith_library;
create policy "Public can read published hadith"
  on public.hadith_library
  for select
  to anon, authenticated
  using (status = 'published');

revoke all on table public.hadith_library from anon, authenticated;
grant select on table public.hadith_library to anon, authenticated;

comment on table public.hadith_library is
  'Hadith entries with explicit editorial status. Public clients can read published entries only.';
comment on column public.hadith_library.grade is
  'Hadith grading as recorded from the cited source; do not infer or auto-generate.';
comment on column public.hadith_library.status is
  'draft/review/rejected are private; only published rows are public.';
