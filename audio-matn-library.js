(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'الموقع الرسمي يعرض فهرساً صوتياً كبيراً، وإسلام ويب يفهرس 307 مواد باسمه. أضفنا 19 صفحة استماع محددة: 9 من أرشيف إسلام ويب و10 من موقعه الرسمي، من السيرة النبوية والعقيدة والحديث؛ كل رابط يفتح صفحة المادة الأصلية.',audioQuality:'لم تُقَس الجودة تقنياً بعد — لا نعتمد وصف «صوت واضح» قبل اختبار العينة.',recordings:[{title:'السيرة النبوية — الدرس الأول',pageUrl:'https://audio.islamweb.net/audio/info/318347/الدرس-الأول?tab=lecture&lg=1527'},{title:'السيرة النبوية — الدرس الثاني',pageUrl:'https://audio.islamweb.net/audio/info/318348/الدرس-الثاني?tab=lecture&lg=1527'},{title:'السيرة النبوية — الدرس الثالث',pageUrl:'https://audio.islamweb.net/audio/info/318349/الدرس-الثالث?tab=lecture&lg=1527'},{title:'ركن القدر الثاني: الكتابة',pageUrl:'https://audio.islamweb.net/audio/info/664231/ركن-القدر-الثاني-الكتابة?tab=lecture&lg=0'},{title:'ركن القدر الأول: العلم',pageUrl:'https://audio.islamweb.net/audio/info/664230/ركن-القدر-الأول-العلم?tab=lecture&lg=0'},{title:'حقائق البلاء',pageUrl:'https://audio.islamweb.net/audio/info/664176/حقائق-البلاء?tab=lecture&lg=0'},{title:'مقدمة السلسلة',pageUrl:'https://audio.islamweb.net/audio/info/664175/مقدمة-السلسلة-2?tab=lecture&lg=0'},{title:'فاتبعوني يحببكم الله',pageUrl:'https://audio.islamweb.net/audio/info/485629/فاتبعوني-يحببكم-الله?tab=lecture&lg=0'},{title:'وصف جسد رسول الله',pageUrl:'https://audio.islamweb.net/audio/info/485628/وصف-جسد-رسول-الله?tab=lecture&lg=0'},{title:'شرح كتاب الفوائد — الشرك ج1',pageUrl:'https://samirmoustafa.com/audio/c3aec1f5-895e-48d0-a1c8-d035eeb410ad'},{title:'شرح كتاب الفوائد — مشاهد من يوم القيامة',pageUrl:'https://samirmoustafa.com/audio/75934968-6672-4fee-85bc-fd533f179040'},{title:'شرح كتاب الفوائد — الافتقار إلى الله',pageUrl:'https://samirmoustafa.com/audio/5804b958-2801-4570-bff9-6a7cec390347'},{title:'شرح كتاب الفوائد — قصة همة',pageUrl:'https://samirmoustafa.com/audio/2ee187fd-11e1-4360-9388-98ca2bc75d37'},{title:'شرح كتاب الفوائد — الرجولة',pageUrl:'https://samirmoustafa.com/audio/fd8fdfe2-c4ea-4722-856b-f23b7a75e4e2'},{title:'شرح كتاب الفوائد — محاسبة النفس 1',pageUrl:'https://samirmoustafa.com/audio/6fe43f10-4ff4-4ac8-9ecb-3df65a5be758'},{title:'شرح كتاب الفوائد — دقات غالية',pageUrl:'https://samirmoustafa.com/audio/22180e3c-3160-403c-b449-191f4ad34237'},{title:'شرح كتاب الفوائد — التوبة',pageUrl:'https://samirmoustafa.com/audio/d4cc6097-71fb-453a-aff2-a715f9a32bee'},{title:'شرح كتاب الفوائد — الثبات عند الملمات',pageUrl:'https://samirmoustafa.com/audio/a8437983-9b4a-4e25-af99-b47b5259ecca'},{title:'شرح كتاب الفوائد — علاج الكبر',pageUrl:'https://samirmoustafa.com/audio/07cabdbc-fb0d-47b7-8e19-fc8cc5093e25'}],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@samirmoustafa'},{label:'المكتبة الصوتية الرسمية — 560 محاضرة MP3',url:'https://samirmoustafa.com/audio'},{label:'خلاصة البودكاست الرسمية',url:'https://samirmoustafa.com/podcast.xml'},{label:'تيليغرام الرسمي',url:'https://t.me/sh_samirmostafa'},{label:'عينة صوتية منشورة بالقناة الرسمية',url:'https://t.me/s/sh_samirmostafa/17377'},{label:'أرشيف إسلام ويب — 307 مواد صوتية',url:'https://audio.islamweb.net/audio/lectures/1074/سمير-مصطفى-فرج'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/shsamirmostafa'},{label:'قناة الصوتيات على تيليغرام',url:'https://t.me/sotyaat_samir'}]},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'الموقع والقنوات الرسمية للشيخ رحمه الله. فهرس إسلام ويب المستقل يضم 865 مادة؛ أضفنا 18 صفحة استماع بعناوينها، وكل صفحة تفتح مشغّل المصدر الأصلي.',audioQuality:'جودة كل ملف وحقوق إعادة نشره لم تُحسم؛ الروابط للتشغيل من المصدر فقط.',recordings:[
   {title:'كيف تصلي',pageUrl:'https://audio.islamweb.net/audio/info/87465/كيف-تصلي'},
   {title:'أيها العاصي أقبل',pageUrl:'https://audio.islamweb.net/audio/info/103724/أيها-العاصي-أقبل'},
   {title:'حياة القلب',pageUrl:'https://audio.islamweb.net/audio/info/490196/حياة-القلب'},
   {title:'كيف تطيل عمرك',pageUrl:'https://audio.islamweb.net/audio/info/489887/كيف-تطيل-عمرك'},
   {title:'الهدي النبوي',pageUrl:'https://audio.islamweb.net/audio/info/484353/الهدي-النبوي'},
   {title:'صيحة نذير 2016',pageUrl:'https://audio.islamweb.net/audio/info/480082/صيحة-نذير-2016'},
   {title:'أيهما آمن من صاحبه',pageUrl:'https://audio.islamweb.net/audio/info/456594/أيهما-آمن-من-صاحبه'},
   {title:'كيف يقبل عملك',pageUrl:'https://audio.islamweb.net/audio/info/456295/كيف-يقبل-عملك'},
   {title:'كيف يطول عمرك في الطاعة',pageUrl:'https://audio.islamweb.net/audio/info/456294/كيف-يطول-عمرك-فى-الطاعة'},
   {title:'كيف تحافظ على حسناتك',pageUrl:'https://audio.islamweb.net/audio/info/456292/كيف-تحافظ-على-حسناتك'},
   {title:'أسباب فتور الهمة',pageUrl:'https://audio.islamweb.net/audio/info/456285/اسباب-فتور-الهمة'},
   {title:'تعظيم النبي بين الحقيقة والادعاء',pageUrl:'https://audio.islamweb.net/audio/info/456284/تعظيم-النبي-بين-الحقيقة-والادعاء'},{title:'ثمن الجنة',pageUrl:'https://audio.islamweb.net/audio/info/456283/ثمن-الجنة?tab=lecture&lg=0'},{title:'شرح خواتيم سورة المؤمنون — الدرس الثالث',pageUrl:'https://audio.islamweb.net/audio/info/456281/شرح-خواتيم-سورة-المؤمنون-الدرس-الثالث?tab=lecture&lg=0'},{title:'شرح خواتيم سورة المؤمنون — الدرس الثاني',pageUrl:'https://audio.islamweb.net/audio/info/456280/شرح-خواتيم-سورة-المؤمنون-الدرس-الثاني?tab=lecture&lg=0'},{title:'شرح خواتيم سورة المؤمنون — الدرس الأول',pageUrl:'https://audio.islamweb.net/audio/info/456279/شرح-خواتيم-سورة-المؤمنون-الدرس-الأول?tab=lecture&lg=0'},{title:'مدرسة الحياة — رضا النبي',pageUrl:'https://audio.islamweb.net/audio/info/425941/مدرسة-الحياة-رضا-النبي?tab=lecture&lg=0'},{title:'انتبه أيها السالك',pageUrl:'https://audio.islamweb.net/audio/info/424705/انتبه-أيها-السالك?tab=lecture&lg=0'}
  ],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@AlHuwayni'},{label:'إسلام ويب — فهرس 865 مادة صوتية (أرشيف مستقل)',url:'https://audio.islamweb.net/audio/lectures/452'},{label:'تيليغرام الرسمي',url:'https://t.me/Alheweny'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/alhuwayni'},{label:'الموقع الرسمي',url:'https://alhuwayni.com'}]},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'أضفنا تسع صفحات مواد صوتية منشورة في أرشيف الطريق إلى الله، وتعرض صفحاتها اسم الشيخ ورابط استماع MP3. صفحة لقاء آداب الخلاف لا تنسب المادة إليه منفرداً، لذلك لم ندرجها ضمن تسجيلاته.',recordings:[{title:'لقاء مع د. محمود شعبان — من الجاني (22-2-2013)',pageUrl:'https://www.way2allah.com/khotab-item-71984.htm'},{title:'اتقوا الله في مصر — قصة الشريعة (28-1-2013)',pageUrl:'https://old.way2allah.com/khotab-item-74229.htm'},{title:'سورة النور — قصة الشريعة (8-4-2013)',pageUrl:'https://old.way2allah.com/khotab-item-74234.htm'},{title:'قفل قناة الحافظ لماذا؟ — شواهد الحق (15-1-2013)',pageUrl:'https://way2allah.com/khotab-item-69846.htm'},{title:'غربة الإسلام في دياره وبين أبنائه وأتباعه وحملة لوائه (18-2-2013)',pageUrl:'https://www.way2allah.com/khotab-item-74233.htm'},{title:'آيات الاستخلاف والتمكين (21-1-2013)',pageUrl:'https://www.way2allah.com/khotab-item-74231.htm'},{title:'الفارق بين الاستخلاف والتمكين — الجزء الثاني (25-3-2013)',pageUrl:'https://www.way2allah.com/khotab-item-73668.htm'},{title:'العدل الغائب والظلم المستشري (6-5-2013)',pageUrl:'https://www.way2allah.com/khotab-item-74864.htm'},{title:'سورة النور — الجزء الثاني (15-4-2013)',pageUrl:'https://www.way2allah.com/khotab-item-74187.htm'}],sources:[{label:'قناة الدكتور محمود شعبان على يوتيوب',url:'https://www.youtube.com/@Dr.Mahmoud_Shaban'},{label:'بودكاست مستقل — صوتيات الشيخ محمود شعبان',url:'https://open.spotify.com/show/5V73ri9sP9t4UH92jvpjm7'},{label:'أرشيف الطريق إلى الله — مواد الشيخ',url:'https://old.way2allah.com/khotab-video-590.htm'}]},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'أرشيف إسلام ويب يفهرس 484 مادة باسم الشيخ. أضفنا 7 صفحات استماع مفحوصة يدوياً من أرشيفه وسلسلة عقيدة أهل السنة، وتظهر نسبة كل مادة داخل صفحة المصدر الأصلية.',recordings:[{title:'الرؤى والأحلام',pageUrl:'https://audio.islamweb.net/audio/info/467352/الرؤى-والأحلام?tab=lecture&lg=7418'},{title:'النصيرية العلوية — نشأة وعقيدة',pageUrl:'https://audio.islamweb.net/audio/info/467375/النصيرية-العلوية--نشأة-وعقيدة?tab=lecture&lg=7418'},{title:'شرح عقيدة أهل السنة للكرماني — 1',pageUrl:'https://audio.islamweb.net/audio/info/415042/شرح-عقيدة-أهل-السنة-لحرب-بن-إسماعيل-الكرماني-رحمه-الله-1?tab=lecture&lg=2045'},{title:'شرح عقيدة أهل السنة للكرماني — 2',pageUrl:'https://audio.islamweb.net/audio/info/415043/شرح-عقيدة-أهل-السنة-لحرب-بن-إسماعيل-الكرماني-رحمه-الله-2?tab=lecture&lg=2045'},{title:'شرح عقيدة أهل السنة للكرماني — 3',pageUrl:'https://audio.islamweb.net/audio/info/415044/شرح-عقيدة-أهل-السنة-لحرب-بن-إسماعيل-الكرماني-رحمه-الله-3?tab=lecture&lg=2045'},{title:'شرح عقيدة أهل السنة للكرماني — 4',pageUrl:'https://audio.islamweb.net/audio/info/415058/شرح-عقيدة-أهل-السنة-لحرب-بن-إسماعيل-الكرماني-رحمه-الله-4?tab=lecture&lg=2045'},{title:'شرح عقيدة أهل السنة للكرماني — 5',pageUrl:'https://audio.islamweb.net/audio/info/415059/شرح-عقيدة-أهل-السنة-لحرب-بن-إسماعيل-الكرماني-رحمه-الله-5?tab=lecture&lg=2045'}],sources:[{label:'أرشيف حفظ تراث الشيخ',url:'https://altarefe.com/ar/'},{label:'مكتبة إسلام ويب — 484 مادة صوتية',url:'https://audio.islamweb.net/audio/lectures/2102'}]},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'القناة الرسمية متاحة، وأُبقي رابط الدرس الأول فقط بعد اجتيازه فحص المصدر. صفحة سلسلة «شرح كشف الشبهات» تُعرض كمصدر تجميعي، لا كتسجيلات فردية، لأن صفحات الدروس 2–5 أعادت صفحة عامة ولم تثبت وجود مشغّل.',recordings:[{title:'شرح كشف الشبهات — الدرس الأول',pageUrl:'https://www.youtube.com/watch?v=Qa1U_830xvk'},],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@SHKALED1'},{label:'صفحة السلسلة — خمسة دروس',url:'https://salafroad.com/شرح-كشف-الشبهات-للشيخ-خالد-الفليج/'},{label:'فهرس خالد الفليج على باحث — سلاسل ودروس متعددة',url:'https://baheth.ieasybooks.com/en/speakers/%D8%AE%D8%A7%D9%84%D8%AF-%D8%A7%D9%84%D9%81%D9%84%D9%8A%D8%AC'},{label:'برنامج يفتيكم — المجموعة الأولى (25 مادة)',url:'https://baheth.ieasybooks.com/en/playlists/%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC-%D9%8A%D9%81%D8%AA%D9%8A%D9%83%D9%85-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D8%AE%D8%A7%D9%84%D8%AF-%D8%A7%D9%84%D9%81%D9%84%D9%8A%D8%AC-%D8%A7%D9%84%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89'},{label:'يفتيكم — المجموعة الثانية (26 مادة)',url:'https://baheth.ieasybooks.com/en/playlists/%D9%8A%D9%81%D8%AA%D9%8A%D9%83%D9%85-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D8%AE%D8%A7%D9%84%D8%AF-%D8%A7%D9%84%D9%81%D9%84%D9%8A%D8%AC-%D8%A7%D9%84%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9'},{label:'فوائد صوتية متعلقة بموسم الشتاء — 8 مواد',url:'https://baheth.ieasybooks.com/en/playlists/%D8%B3%D9%84%D8%B3%D9%84%D8%A9-%D9%81%D9%88%D8%A7%D8%A6%D8%AF-%D8%B5%D9%88%D8%AA%D9%8A%D8%A9-%D9%85%D8%AA%D8%B9%D9%84%D9%82%D8%A9-%D8%A8%D9%85%D9%88%D8%B3%D9%85-%D8%A7%D9%84%D8%B4%D8%AA%D8%A7%D8%A1'}]},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'تحقّقنا من صفحته في مكتبة إسلام كول: فيها مادتان صوتيتان منسوبتان إليه، ولكل واحدة صفحة استماع ومشغّل من المصدر الأصلي.',recordings:[{title:'وقفات مع مغسل الأموات — 1:30:49',pageUrl:'https://islam-call.com/lesson/3886/okft-maa-mghsl-lamot'},{title:'قصص وعبر لبعض الموتى — 1:07:28',pageUrl:'https://islam-call.com/lesson/4337/kss-o-aabr-lbaad-lmot'}],sources:[{label:'فهرس عباس بتاوي وصفحاته الصوتية — إسلام كول',url:'https://islam-call.com/author/361/abas-bin-gamal-btawe'},{label:'فهرس المحاضر — مكتبة نداء الإيمان',url:'https://www.al-eman.com/المحاضرون/عباس%20بن%20جمال%20بتاوي/i5733%26fsi%26p13'}]}
 ];
 const matnItems=[
  {name:'الأصول الثلاثة',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/2842662/',sourceLabel:'إسلام هاوس — نسخة عربية'},
  {name:'القواعد الأربع',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/497019',sourceLabel:'إسلام هاوس — نسخة عربية'},
  {name:'العقيدة الواسطية',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/1880/',sourceLabel:'إسلام هاوس — نسخة محققة'},
  {name:'الأربعون النووية',category:'الحديث',sourceUrl:'https://islamhouse.com/ar/books/5271',sourceLabel:'إسلام هاوس — النص والملفات'},
  {name:'البيقونية',category:'الحديث',sourceUrl:'https://ar.wikisource.org/wiki/البيقونية',sourceLabel:'ويكي مصدر — نص المنظومة'},
  {name:'تحفة الأطفال',category:'التجويد',sourceUrl:'https://islamhouse.com/ar/books/2101',sourceLabel:'إسلام هاوس — نسخ محققة'},
  {name:'المقدمة الجزرية',category:'التجويد',sourceUrl:'https://quranpedia.net/book/254',sourceLabel:'موسوعة قرآنية — النص ومقارنة المطبوع'},
  {name:'الآجرومية',category:'اللغة',sourceUrl:'https://ar.wikisource.org/wiki/ملف:الآجرومية.pdf',sourceLabel:'ويكي مصدر — نسخة ملكية عامة'},
  {name:'ألفية ابن مالك',category:'اللغة',sourceUrl:'https://islamhouse.com/ar/books/2794460/',sourceLabel:'إسلام هاوس — طبعات محققة'},
  {name:'متن ابن عاشر',category:'الفقه',sourceUrl:'https://walidshawish.com/الفِقْه-المالكي/متن-ابن-عاشر/',sourceLabel:'مشروع إحياء المتون العملية'},
  {name:'رسالة ابن أبي زيد القيرواني',category:'الفقه',sourceUrl:'https://ar.wikisource.org/wiki/ملف:متن_الرسالة_لابن_أبي_زيد_القيرواني.pdf',sourceLabel:'ويكي مصدر — نسخة ملكية عامة'}
 ];
 const normalizeArabic=value=>String(value||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
 const matchesScholarSearch=(scholar,query)=>!query||normalizeArabic(scholar.name).includes(normalizeArabic(query));
 window.zadNormalizeArabicSearch=normalizeArabic;
 window.zadAudioScholarMatchesSearch=matchesScholarSearch;
 window.zadAudioScholarIds=audioScholars.map(scholar=>scholar.id);
 window.zadAudioRecordingCounts=audioScholars.map(scholar=>({id:scholar.id,count:(scholar.recordings||[]).length}));
 window.zadAudioRecordingPageUrls=audioScholars.flatMap(scholar=>(scholar.recordings||[]).map(recording=>recording.pageUrl));
 const audioGrid=$('zad-audio-scholars'),audioSearch=$('zad-audio-search'),audioNotice=$('zad-audio-notice'),audioDetail=$('zad-audio-detail');
 const matnList=$('zad-matn-list'),matnSearch=$('zad-matn-search'),matnFilter=$('zad-matn-filter');
 const savedKey='zad-library-bookmarks-v1';
 const readSaved=()=>{try{const value=JSON.parse(localStorage.getItem(savedKey)||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[]}catch(_){return []}};
 const writeSaved=x=>{try{localStorage.setItem(savedKey,JSON.stringify(x))}catch(_){}};
 function makeLink(label,url){
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;link.className='zad-library-source';link.title='يفتح المصدر الخارجي في تبويب جديد';link.setAttribute('aria-label',label+' — يفتح في تبويب جديد');return link;
 }
 function renderScholars(){
  if(!audioGrid)return;
  const q=(audioSearch?.value||'').trim();
  audioGrid.replaceChildren();
  const matches=audioScholars.filter(x=>matchesScholarSearch(x,q));
  if(audioNotice)audioNotice.textContent='عدد الشيوخ المطابقين: '+matches.length+' من '+audioScholars.length+'. نربط بالمصادر الأصلية للاستماع الخارجي، ولا نستضيف التسجيلات دون إذن واضح.';
  if(!matches.length){
   const empty=document.createElement('p');empty.className='zad-library-note';empty.setAttribute('role','status');empty.textContent='ما لقيناش شيخ بالاسم هذا. جرّب كتابة الاسم من غير تشكيل أو اختصار الاسم.';
   audioGrid.append(empty);return;
  }
  matches.forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.recordings?.length?'صفحات استماع مفهرسة: '+x.recordings.length:(x.sources?'مصادر منشورة — يلزم فحص التسجيلات':'قيد التثبت');
   card.append(title,note,status);card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-controls','zad-audio-detail');card.setAttribute('aria-expanded','false');card.setAttribute('aria-label','عرض مصادر '+x.name);card.addEventListener('click',()=>openScholar(x,card));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openScholar(x,card)}});audioGrid.append(card);
  });
 }
 function openScholar(scholar,triggerCard){
  if(!audioDetail)return;
  if(triggerCard)triggerCard.setAttribute('aria-expanded','true');
  audioGrid.hidden=true;if(audioSearch)audioSearch.hidden=true;if(audioNotice)audioNotice.hidden=true;
  audioDetail.replaceChildren();audioDetail.hidden=false;
  const back=document.createElement('button');back.type='button';back.textContent='← رجوع إلى فهرس الشيوخ';back.addEventListener('click',()=>{audioDetail.hidden=true;audioGrid.hidden=false;if(triggerCard)triggerCard.setAttribute('aria-expanded','false');if(audioSearch)audioSearch.hidden=false;if(audioNotice)audioNotice.hidden=false;triggerCard?.focus()});
  const title=document.createElement('h3');title.textContent=scholar.name;
  const note=document.createElement('p');note.textContent=scholar.note;
  const section=document.createElement('div');section.className='zad-library-card';section.append(title,note);
  if(scholar.audioQuality){const quality=document.createElement('p');quality.className='zad-library-note';quality.textContent='حالة جودة الصوت: '+scholar.audioQuality;section.append(quality);}
  if(scholar.sources&&scholar.sources.length){
   const sourceHeading=document.createElement('h4');sourceHeading.textContent='المصادر المتاحة ('+scholar.sources.length+')';section.append(sourceHeading);
   const list=document.createElement('div');list.className='zad-library-links';list.setAttribute('aria-label','روابط مصادر '+scholar.name);
   scholar.sources.forEach(source=>list.append(makeLink('فتح '+source.label,source.url)));
   section.append(list);
  }else{
   const status=document.createElement('p');status.className='zad-library-note';status.textContent='لن نضيف رابطاً أو تسجيلاً حتى نتحقق من هوية القناة ومصدر المادة وحقوق استعمالها.';section.append(status);
  }
  if(scholar.recordings&&scholar.recordings.length){
   const recordingsSection=document.createElement('section');recordingsSection.className='zad-library-card';recordingsSection.setAttribute('aria-label','قائمة التسجيلات الصوتية');
   const recordingsTitle=document.createElement('h4');recordingsTitle.textContent='تسجيلات متاحة للاستماع ('+scholar.recordings.length+')';
   const recordingsNote=document.createElement('p');recordingsNote.className='zad-library-note';recordingsNote.textContent='افتح صفحة المادة للاستماع عبر مشغّل المصدر الأصلي. لا نعرض مشغّلاً داخلياً إلا بعد اختبار رابط الصوت المباشر.';
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.recordings.forEach((recording,index)=>{
    const row=document.createElement('div');row.className='zad-library-track';
    row.append(makeLink((index+1)+'. '+recording.title,recording.pageUrl));
    tracks.append(row);
   });
   const sourceNote=document.createElement('p');sourceNote.className='zad-library-note';sourceNote.textContent='التسجيلات تبقى مستضافة لدى المصدر الأصلي؛ زاد الخير لا ينسخ الملفات ولا يعيد استضافتها.';
   recordingsSection.append(recordingsTitle,recordingsNote,tracks,sourceNote);
   audioDetail.append(back,section,recordingsSection);
  }else{
   audioDetail.append(back,section);
  }
 }
 function renderMatn(){
  if(!matnList)return;
  const q=(matnSearch?.value||'').trim().toLowerCase(),cat=matnFilter?.value||'الكل',saved=readSaved();
  matnList.replaceChildren();
  matnItems.filter(x=>(x.name.toLowerCase().includes(q)||x.category.includes(q))&&(cat==='الكل'||x.category===cat)).forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),actions=document.createElement('div'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   info.append(title,category);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);writeSaved(next);renderMatn()});
   actions.className='zad-matn-actions';actions.append(button);
   if(x.sourceUrl)actions.append(makeLink('فتح المصدر',x.sourceUrl));
   row.append(info,actions);matnList.append(row);
  });
 }
 audioSearch?.addEventListener('input',renderScholars);
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);
 renderScholars();renderMatn();
})();