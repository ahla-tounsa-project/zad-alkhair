-- Local-only RLS regression harness for Athar.
-- Security regression suite: read isolation, privilege boundaries, and publication integrity.
-- This file is executed only inside an ephemeral Supabase stack in GitHub Actions.
-- It creates uniquely named test tables inside a transaction and rolls everything back.
-- It must never be applied to the production Supabase project.

BEGIN;

CREATE TABLE public.athar_local_items (
  id uuid PRIMARY KEY,
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','submitted','in_review','published','rejected','archived')),
  author_id uuid NOT NULL,
  source_name text,
  reference_text text,
  approved_by uuid,
  approved_at timestamptz,
  CHECK (
    (status = 'published'
      AND approved_by IS NOT NULL
      AND approved_at IS NOT NULL
      AND approved_by <> author_id
      AND nullif(btrim(source_name), '') IS NOT NULL
      AND nullif(btrim(reference_text), '') IS NOT NULL)
    OR status <> 'published'
  )
);

CREATE TABLE public.athar_local_reviews (
  id uuid PRIMARY KEY,
  item_id uuid NOT NULL REFERENCES public.athar_local_items(id),
  reviewer_id uuid NOT NULL,
  decision text NOT NULL CHECK (decision IN ('approve','reject','request_changes')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.athar_local_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.athar_local_reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.athar_local_items TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.athar_local_reviews TO anon, authenticated;

CREATE POLICY athar_local_public_read_published
ON public.athar_local_items FOR SELECT TO anon, authenticated
USING (status = 'published' AND approved_by IS NOT NULL AND approved_at IS NOT NULL);

CREATE POLICY athar_local_owner_read_own
ON public.athar_local_items FOR SELECT TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' ->> 'athar_role') = 'owner'
  AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  AND author_id = (select auth.uid())
);

CREATE POLICY athar_local_reviewer_read_queue
ON public.athar_local_items FOR SELECT TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' ->> 'athar_role') = 'reviewer'
  AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  AND author_id <> (select auth.uid())
  AND status IN ('submitted','in_review')
);

CREATE POLICY athar_local_owner_insert_draft
ON public.athar_local_items FOR INSERT TO authenticated
WITH CHECK (
  (auth.jwt() -> 'app_metadata' ->> 'athar_role') = 'owner'
  AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  AND author_id = (select auth.uid())
  AND status = 'draft'
  AND approved_by IS NULL
  AND approved_at IS NULL
);

CREATE POLICY athar_local_owner_update_draft_only
ON public.athar_local_items FOR UPDATE TO authenticated
USING (
  (auth.jwt() -> 'app_metadata' ->> 'athar_role') = 'owner'
  AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  AND author_id = (select auth.uid())
  AND status = 'draft'
)
WITH CHECK (
  (auth.jwt() -> 'app_metadata' ->> 'athar_role') = 'owner'
  AND coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  AND author_id = (select auth.uid())
  AND status = 'draft'
  AND approved_by IS NULL
  AND approved_at IS NULL
);

INSERT INTO public.athar_local_items (id,title,status,author_id,source_name,reference_text,approved_by,approved_at) VALUES
('10000000-0000-4000-8000-000000000001','Published fixture','published','20000000-0000-4000-8000-000000000001','مصدر تجريبي','مرجع تجريبي','20000000-0000-4000-8000-000000000099',now()),
('10000000-0000-4000-8000-000000000002','Owner draft fixture','draft','20000000-0000-4000-8000-000000000002',NULL,NULL,NULL,NULL),
('10000000-0000-4000-8000-000000000003','Review queue fixture','submitted','20000000-0000-4000-8000-000000000003',NULL,NULL,NULL,NULL),
('10000000-0000-4000-8000-000000000004','Rejected fixture','rejected','20000000-0000-4000-8000-000000000004',NULL,NULL,NULL,NULL),
('10000000-0000-4000-8000-000000000005','Reviewers own submission','submitted','20000000-0000-4000-8000-000000000020',NULL,NULL,NULL,NULL);

-- Database-level publication constraints must reject incomplete references
-- and self-approval even if a privileged server path bypasses RLS.
DO $$
BEGIN
  BEGIN
    INSERT INTO public.athar_local_items
      (id,title,status,author_id,approved_by,approved_at)
    VALUES
      ('10000000-0000-4000-8000-000000000040','missing source and reference','published',
       '20000000-0000-4000-8000-000000000040','20000000-0000-4000-8000-000000000041',now());
    RAISE EXCEPTION 'FAIL: published content without source/reference was accepted';
  EXCEPTION WHEN check_violation THEN
    NULL;
  END;

  BEGIN
    INSERT INTO public.athar_local_items
      (id,title,status,author_id,source_name,reference_text,approved_by,approved_at)
    VALUES
      ('10000000-0000-4000-8000-000000000041','self approved','published',
       '20000000-0000-4000-8000-000000000041','مصدر تجريبي','مرجع تجريبي',
       '20000000-0000-4000-8000-000000000041',now());
    RAISE EXCEPTION 'FAIL: self-approved content was accepted';
  EXCEPTION WHEN check_violation THEN
    NULL;
  END;
END $$;

INSERT INTO public.athar_local_reviews(id,item_id,reviewer_id,decision)
VALUES ('30000000-0000-4000-8000-000000000099','10000000-0000-4000-8000-000000000003','20000000-0000-4000-8000-000000000099','request_changes');

-- Anonymous visitor: exactly published material is visible.
SET LOCAL ROLE anon;
SET LOCAL request.jwt.claims = '{"role":"anon","is_anonymous":false}';
DO $$
BEGIN
  IF (SELECT count(*) FROM public.athar_local_items) <> 1 THEN
    RAISE EXCEPTION 'FAIL: anon must see exactly one published row';
  END IF;
END $$;
RESET ROLE;

-- Permanent ordinary account cannot read drafts or write.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000010","role":"authenticated","is_anonymous":false,"app_metadata":{},"user_metadata":{}}';
DO $$
BEGIN
  IF (SELECT count(*) FROM public.athar_local_items) <> 1 THEN
    RAISE EXCEPTION 'FAIL: ordinary account must see published rows only';
  END IF;
  BEGIN
    INSERT INTO public.athar_local_items(id,title,status,author_id)
    VALUES ('10000000-0000-4000-8000-000000000010','ordinary insert','draft','20000000-0000-4000-8000-000000000010');
    RAISE EXCEPTION 'FAIL: ordinary account insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
END $$;
RESET ROLE;

-- Spoofing user_metadata must not grant owner permissions.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000011","role":"authenticated","is_anonymous":false,"app_metadata":{},"user_metadata":{"athar_role":"owner"}}';
DO $$
BEGIN
  BEGIN
    INSERT INTO public.athar_local_items(id,title,status,author_id)
    VALUES ('10000000-0000-4000-8000-000000000011','spoofed owner','draft','20000000-0000-4000-8000-000000000011');
    RAISE EXCEPTION 'FAIL: user_metadata spoof granted owner access';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
END $$;
RESET ROLE;

-- Anonymous visitor cannot mutate any item, including a known published ID.
SET LOCAL ROLE anon;
SET LOCAL request.jwt.claims = '{"role":"anon","is_anonymous":false}';
DO $$
BEGIN
  BEGIN
    UPDATE public.athar_local_items SET title='tampered' WHERE id='10000000-0000-4000-8000-000000000001';
    IF FOUND THEN RAISE EXCEPTION 'FAIL: anon updated published content'; END IF;
    DELETE FROM public.athar_local_items WHERE id='10000000-0000-4000-8000-000000000001';
    IF FOUND THEN RAISE EXCEPTION 'FAIL: anon deleted published content'; END IF;
    INSERT INTO public.athar_local_items(id,title,status,author_id)
    VALUES ('10000000-0000-4000-8000-000000000030','anon insert','draft','20000000-0000-4000-8000-000000000030');
    RAISE EXCEPTION 'FAIL: anon insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
END $$;
RESET ROLE;

-- A permanent ordinary account cannot update or delete even a known published row.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000010","role":"authenticated","is_anonymous":false,"app_metadata":{},"user_metadata":{}}';
DO $$
BEGIN
  UPDATE public.athar_local_items SET title='ordinary tamper'
  WHERE id='10000000-0000-4000-8000-000000000001';
  IF FOUND THEN RAISE EXCEPTION 'FAIL: ordinary account updated a published row'; END IF;
  DELETE FROM public.athar_local_items WHERE id='10000000-0000-4000-8000-000000000001';
  IF FOUND THEN RAISE EXCEPTION 'FAIL: ordinary account deleted a published row'; END IF;
END $$;
RESET ROLE;

-- A trusted owner can create and edit own drafts, but cannot publish directly.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000002","role":"authenticated","is_anonymous":false,"app_metadata":{"athar_role":"owner"},"user_metadata":{}}';
DO $$
DECLARE changed integer;
BEGIN
  INSERT INTO public.athar_local_items(id,title,status,author_id)
  VALUES ('10000000-0000-4000-8000-000000000020','owner-created draft','draft','20000000-0000-4000-8000-000000000002');
  IF (SELECT count(*) FROM public.athar_local_items) <> 3 THEN
    RAISE EXCEPTION 'FAIL: owner should see published plus only own two drafts';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.athar_local_items
    WHERE id='10000000-0000-4000-8000-000000000003'
  ) THEN
    RAISE EXCEPTION 'FAIL: owner saw another author submitted item';
  END IF;
  UPDATE public.athar_local_items SET title='owner edited draft'
  WHERE id='10000000-0000-4000-8000-000000000002';
  IF NOT FOUND THEN
    RAISE EXCEPTION 'FAIL: owner could not edit own draft';
  END IF;
  BEGIN
    UPDATE public.athar_local_items
    SET author_id='20000000-0000-4000-8000-000000000099'
    WHERE id='10000000-0000-4000-8000-000000000002';
    RAISE EXCEPTION 'FAIL: owner reassigned draft ownership';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
  BEGIN
    UPDATE public.athar_local_items
    SET status='published', source_name='مصدر تجريبي', reference_text='مرجع تجريبي',
        approved_by=auth.uid(), approved_at=now()
    WHERE id='10000000-0000-4000-8000-000000000002';
    RAISE EXCEPTION 'FAIL: owner directly published a draft';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
END $$;
RESET ROLE;

-- An anonymous Auth session must not gain owner privileges, even if a test JWT
-- contains an owner-looking app_metadata claim.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000012","role":"authenticated","is_anonymous":true,"app_metadata":{"athar_role":"owner"},"user_metadata":{}}';
DO $$
BEGIN
  BEGIN
    INSERT INTO public.athar_local_items(id,title,status,author_id)
    VALUES ('10000000-0000-4000-8000-000000000012','anonymous owner spoof','draft','20000000-0000-4000-8000-000000000012');
    RAISE EXCEPTION 'FAIL: anonymous session gained owner access';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
END $$;
RESET ROLE;

-- Reviewer can see another author's review queue, never their own material.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000020","role":"authenticated","is_anonymous":false,"app_metadata":{"athar_role":"reviewer"},"user_metadata":{}}';
DO $$
DECLARE
  visible_count integer;
  changed integer;
BEGIN
  SELECT count(*) INTO visible_count FROM public.athar_local_items;
  IF visible_count <> 2 THEN
    RAISE EXCEPTION 'FAIL: reviewer should see published plus one other-author submitted item, not own submission; saw %', visible_count;
  END IF;
  UPDATE public.athar_local_items
  SET status='published', source_name='مصدر تجريبي', reference_text='مرجع تجريبي',
      approved_by=auth.uid(), approved_at=now()
  WHERE id='10000000-0000-4000-8000-000000000003';
  GET DIAGNOSTICS changed = ROW_COUNT;
  IF changed <> 0 THEN
    RAISE EXCEPTION 'FAIL: reviewer directly published an item';
  END IF;
END $$;
RESET ROLE;

-- Direct client writes to the audit table are closed until an atomic,
-- server-controlled review operation is implemented and tested.
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claims = '{"sub":"20000000-0000-4000-8000-000000000020","role":"authenticated","is_anonymous":false,"app_metadata":{"athar_role":"reviewer"},"user_metadata":{}}';
DO $$
BEGIN
  BEGIN
    INSERT INTO public.athar_local_reviews(id,item_id,reviewer_id,decision)
    VALUES ('30000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000003',auth.uid(),'approve');
    RAISE EXCEPTION 'FAIL: direct audit insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN
    NULL;
  END;
  UPDATE public.athar_local_reviews SET decision='approve'
  WHERE id='30000000-0000-4000-8000-000000000099';
  IF FOUND THEN
    RAISE EXCEPTION 'FAIL: audit record was updated directly';
  END IF;
  DELETE FROM public.athar_local_reviews
  WHERE id='30000000-0000-4000-8000-000000000099';
  IF FOUND THEN
    RAISE EXCEPTION 'FAIL: audit record was deleted directly';
  END IF;
END $$;
RESET ROLE;

ROLLBACK;
