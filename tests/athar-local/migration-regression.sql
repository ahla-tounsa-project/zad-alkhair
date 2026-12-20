-- Integration tests for the real Athar migration, executed only on local Supabase.
-- Never run against the production project.
begin;

insert into auth.users
  (id, aud, role, email, encrypted_password, email_confirmed_at,
   raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
values
  ('40000000-0000-4000-8000-000000000001','authenticated','authenticated','athar-owner-local@example.invalid','',now(),'{"athar_role":"owner"}','{}',now(),now()),
  ('40000000-0000-4000-8000-000000000002','authenticated','authenticated','athar-reviewer-local@example.invalid','',now(),'{"athar_role":"reviewer"}','{}',now(),now()),
  ('40000000-0000-4000-8000-000000000003','authenticated','authenticated','athar-user-local@example.invalid','',now(),'{}','{}',now(),now());

insert into public.athar_items
  (id,title,body,category,content_type,status,author_id,source_name,reference_text,approved_by,approved_at,published_at)
values
  ('41000000-0000-4000-8000-000000000001','Published fixture','A sufficiently long published test body.','general','benefit','published',
   '40000000-0000-4000-8000-000000000001','Test source','Test reference',
   '40000000-0000-4000-8000-000000000002',now(),now()),
  ('41000000-0000-4000-8000-000000000002','Owner draft','A sufficiently long draft test body.','general','benefit','draft',
   '40000000-0000-4000-8000-000000000001',null,null,null,null,null),
  ('41000000-0000-4000-8000-000000000003','Owner submission','A sufficiently long submitted test body.','general','benefit','submitted',
   '40000000-0000-4000-8000-000000000001','Test source','Test reference',null,null,null),
  ('41000000-0000-4000-8000-000000000004','Reviewers own item','A sufficiently long reviewer test body.','general','benefit','submitted',
   '40000000-0000-4000-8000-000000000002','Test source','Test reference',null,null,null);

-- Public visitors see published content only.
set local role anon;
set local request.jwt.claims = '{"role":"anon","is_anonymous":false}';
do $$
begin
  if (select count(*) from public.athar_items) <> 1 then
    raise exception 'FAIL: anon must see published items only';
  end if;
end $$;
reset role;

-- Ordinary permanent users cannot create content.
set local role authenticated;
set local request.jwt.claims = '{"sub":"40000000-0000-4000-8000-000000000003","role":"authenticated","is_anonymous":false,"app_metadata":{},"user_metadata":{}}';
do $$
begin
  begin
    insert into public.athar_items(title,body,category,content_type,author_id)
    values ('Unauthorized item','A sufficiently long unauthorized test body.','general','benefit',auth.uid());
    raise exception 'FAIL: ordinary user inserted content';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

-- A trusted owner can create and submit own draft, but cannot publish directly.
set local role authenticated;
set local request.jwt.claims = '{"sub":"40000000-0000-4000-8000-000000000001","role":"authenticated","is_anonymous":false,"app_metadata":{"athar_role":"owner"},"user_metadata":{}}';
do $$
begin
  insert into public.athar_items(title,body,category,content_type,author_id)
  values ('New owner draft','A sufficiently long owner-created test body.','general','benefit',auth.uid());

  update public.athar_items set status='submitted'
  where title='New owner draft' and author_id=auth.uid();
  if not found then raise exception 'FAIL: owner could not submit own draft'; end if;

  begin
    update public.athar_items
    set status='published',source_name='Test source',reference_text='Test reference',
        approved_by=auth.uid(),approved_at=now(),published_at=now()
    where id='41000000-0000-4000-8000-000000000002';
    raise exception 'FAIL: owner directly published content';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

-- An ordinary authenticated user must not invoke the SECURITY DEFINER review RPC.
set local role authenticated;
set local request.jwt.claims = '{"sub":"40000000-0000-4000-8000-000000000003","role":"authenticated","is_anonymous":false,"app_metadata":{},"user_metadata":{}}';
do $test$
begin
  begin
    perform public.athar_review_item('41000000-0000-4000-8000-000000000003','approve','ordinary user attempt');
    raise exception 'FAIL: ordinary user invoked reviewer RPC';
  exception when insufficient_privilege then null;
  end;
end
$test$;
reset role;

-- An anonymous Auth session cannot use an owner-looking app_metadata claim.
set local role authenticated;
set local request.jwt.claims = '{"sub":"40000000-0000-4000-8000-000000000003","role":"authenticated","is_anonymous":true,"app_metadata":{"athar_role":"owner"},"user_metadata":{}}';
do $$
begin
  begin
    insert into public.athar_items(title,body,category,content_type,author_id)
    values ('Anonymous spoof','A sufficiently long spoof test body.','general','benefit',auth.uid());
    raise exception 'FAIL: anonymous session gained owner access';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

-- Reviewer sees published content and both other-author submissions, not their own, and can approve only via RPC.
set local role authenticated;
set local request.jwt.claims = '{"sub":"40000000-0000-4000-8000-000000000002","role":"authenticated","is_anonymous":false,"app_metadata":{"athar_role":"reviewer"},"user_metadata":{}}';
do $$
declare visible_count integer;
begin
  select count(*) into visible_count from public.athar_items;
  if visible_count <> 3 then
    raise exception 'FAIL: reviewer should see published plus two other-author submissions; saw %',visible_count;
  end if;

  begin
    update public.athar_items set status='published'
    where id='41000000-0000-4000-8000-000000000003';
    if found then raise exception 'FAIL: reviewer directly published content'; end if;
  exception when insufficient_privilege then null;
  end;

  if public.athar_review_item('41000000-0000-4000-8000-000000000003','approve','Reviewed locally') <> 'published' then
    raise exception 'FAIL: reviewer RPC did not publish valid submission';
  end if;

  begin
    perform public.athar_review_item('41000000-0000-4000-8000-000000000004','approve','Self review');
    raise exception 'FAIL: reviewer approved own content';
  exception when insufficient_privilege then null;
  end;

  begin
    insert into public.athar_reviews(item_id,reviewer_id,decision)
    values ('41000000-0000-4000-8000-000000000003',auth.uid(),'approve');
    raise exception 'FAIL: direct review-log insert succeeded';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

-- Publication is now visible publicly and has an immutable review record.
set local role anon;
set local request.jwt.claims = '{"role":"anon","is_anonymous":false}';
do $$
begin
  if (select count(*) from public.athar_items) <> 2 then
    raise exception 'FAIL: approved item is not publicly visible';
  end if;
  begin
    perform count(*) from public.athar_reviews;
    raise exception 'FAIL: anon can read review audit records';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

rollback;
