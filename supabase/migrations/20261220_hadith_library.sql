-- Hadith Library v1
-- Only rows explicitly marked published are visible to public clients.
-- Inserts/updates/deletes are intentionally unavailable to anon/authenticated roles;
-- trusted moderation/import must use a protected server-side credential.

create table if not exists public.hadith_library (
  id uuid primary key default gen_random_uuid(),
  collection_reference text not null unique,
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

-- Initial research batch: indexed for specialist review only; never public until status='published'.
insert into public.hadith_library
  (collection_reference, hadith_text, narrator, source, reference, grade, category, status, reviewer_note)
values
  (
    'Riyad as-Salihin 2',
    'وعن أم المؤمنين أم عبد الله عائشة رضي الله عنها قالت: قال رسول الله صلى الله عليه وسلم: «يغزو جيش الكعبة فإذا كانوا ببيداء من الأرض يخسف بأولهم وآخرهم». قالت: قلت: يا رسول الله، كيف يخسف بأولهم وآخرهم وفيهم أسواقهم ومن ليس منهم؟ قال: «يخسف بأولهم وآخرهم، ثم يبعثون على نياتهم».',
    'أم المؤمنين عائشة رضي الله عنها',
    'رياض الصالحين',
    'رقم 2؛ كتاب المقدمات؛ باب الإخلاص وإحضار النية. أخرجه البخاري ومسلم؛ لفظ البخاري كما في المصدر.',
    'متفق عليه كما أورده رياض الصالحين؛ بانتظار مراجعة مختص',
    'general',
    'review',
    'سجل بحث وفهرسة أولي. النص والمراجع بحاجة إلى مراجعة بشرية مؤهلة قبل الاعتماد والنشر.'
  ),
  (
    'Riyad as-Salihin 1376',
    'وعن معاوية رضي الله عنه قال: قال رسول الله صلى الله عليه وسلم: «من يرد الله به خيرًا يفقهه في الدين».',
    'معاوية رضي الله عنه',
    'رياض الصالحين',
    'رقم 1376؛ كتاب العلم؛ باب فضل العلم تعلمًا وتعليمًا لله. صحيح البخاري رقم 71 وصحيح مسلم؛ تفاصيل موضع مسلم تحتاج استكمال التوثيق.',
    'متفق عليه كما أورده رياض الصالحين؛ بانتظار مراجعة مختص',
    'knowledge',
    'review',
    'سجل بحث وفهرسة أولي. لا يُعد معتمداً للنشر قبل مراجعة مختص.'
  ),
  (
    'Riyad as-Salihin 1377',
    'وعن ابن مسعود رضي الله عنه قال: قال رسول الله صلى الله عليه وسلم: «لا حسد إلا في اثنتين: رجل آتاه الله مالًا فسلطه على هلكته في الحق، ورجل آتاه الله الحكمة فهو يقضي بها ويعلمها».',
    'عبد الله بن مسعود رضي الله عنه',
    'رياض الصالحين',
    'رقم 1377؛ كتاب العلم؛ باب فضل العلم تعلمًا وتعليمًا لله. صحيح البخاري رقم 73 وصحيح مسلم رقم 816.',
    'متفق عليه كما أورده رياض الصالحين؛ بانتظار مراجعة مختص',
    'knowledge',
    'review',
    'سجل بحث وفهرسة أولي. لا يُعد معتمداً للنشر قبل مراجعة مختص.'
  ),
  (
    'Riyad as-Salihin 1378',
    'وعن أبي موسى رضي الله عنه قال: قال النبي صلى الله عليه وسلم: «مثل ما بعثني الله به من الهدى والعلم كمثل غيث أصاب أرضًا، فكانت منها طائفة طيبة قبلت الماء فأنبتت الكلأ والعشب الكثير، وكان منها أجادب أمسكت الماء، فنفع الله بها الناس، فشربوا منها وسقوا وزرعوا، وأصاب طائفة منها أخرى إنما هي قيعان لا تمسك ماء ولا تنبت كلأ، فذلك مثل من فقه في دين الله ونفعه ما بعثني الله به وعلم، ومثل من لم يرفع بذلك رأسًا ولم يقبل هدى الله الذي أرسلت به».',
    'أبو موسى الأشعري رضي الله عنه',
    'رياض الصالحين',
    'رقم 1378؛ كتاب العلم؛ باب فضل العلم تعلمًا وتعليمًا لله. صحيح البخاري رقم 79 وصحيح مسلم رقم 2282.',
    'متفق عليه كما أورده رياض الصالحين؛ بانتظار مراجعة مختص',
    'knowledge',
    'review',
    'سجل بحث وفهرسة أولي. توجد فروق لفظية بين الروايات؛ يلزم اعتماد نص الطبعة المحددة بعد مراجعة المختص.'
  ),
  (
    'Riyad as-Salihin 1379',
    'وعن سهل بن سعد رضي الله عنه أن النبي صلى الله عليه وسلم قال لعلي رضي الله عنه: «فوالله لأن يهدي الله بك رجلًا واحدًا خير لك من حمر النعم».',
    'سهل بن سعد رضي الله عنه',
    'رياض الصالحين',
    'رقم 1379؛ كتاب العلم؛ باب فضل العلم تعلمًا وتعليمًا لله. أخرجه البخاري ومسلم؛ أرقام التخريج التفصيلية تحتاج استكمال التوثيق.',
    'متفق عليه كما أورده رياض الصالحين؛ بانتظار مراجعة مختص',
    'knowledge',
    'review',
    'سجل بحث وفهرسة أولي. لا يُعد معتمداً للنشر قبل مراجعة مختص.'
  )
on conflict (collection_reference) do nothing;
