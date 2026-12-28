(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'مصادر رسمية مرتبطة بحسابات الشيخ. توجد منشورات صوتية فعلية بالقناة الرسمية؛ جودة كل تسجيل تحتاج فحصاً مستقلاً قبل وصفه بالنقي أو العالي.',audioQuality:'لم تُقَس الجودة تقنياً بعد — لا نعتمد وصف «صوت واضح» قبل اختبار العينة.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@samirmoustafa'},{label:'المكتبة الصوتية الرسمية — 560 محاضرة MP3',url:'https://samirmoustafa.com/audio'},{label:'تيليغرام الرسمي',url:'https://t.me/sh_samirmostafa'},{label:'عينة صوتية منشورة بالقناة الرسمية',url:'https://t.me/s/sh_samirmostafa/17377'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/shsamirmostafa'},{label:'قناة الصوتيات على تيليغرام',url:'https://t.me/sotyaat_samir'}]},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'الموقع والقنوات الرسمية للشيخ رحمه الله. لم نثبت بعد جودة عينات صوتية بعينها.',audioQuality:'لم تُقَس الجودة تقنياً بعد — يلزم فحص عينة قبل اعتمادها كتسجيل واضح.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@AlHuwayni'},{label:'تيليغرام الرسمي',url:'https://t.me/Alheweny'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/alhuwayni'},{label:'الموقع الرسمي',url:'https://alhuwayni.com'}]},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'توجد قناة يوتيوب موثّقة باسم الدكتور محمود شعبان، وتصف نفسها بأنها القناة الرسمية. نعتمدها كمصدر نشر، مع بقاء فحص كل تسجيل على حدة.',sources:[{label:'قناة يوتيوب موثّقة',url:'https://www.youtube.com/@Dr.Mahmoud_Shaban'}]},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'أرشيف لحفظ تراث الشيخ، وفهرس صوتيات مستقل يضم مواد كثيرة باسمه. المصدر مؤسسي/أرشيفي وليس قناة شخصية؛ تُراجع نسبة كل مادة قبل اعتمادها.',sources:[{label:'أرشيف حفظ تراث الشيخ',url:'https://altarefe.com/ar/'},{label:'مكتبة إسلام ويب — 484 مادة صوتية',url:'https://audio.islamweb.org/audio/lectures/2102/%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2-%D8%A8%D9%86-%D9%85%D8%B1%D8%B2%D9%88%D9%82-%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%81%D9%8A'}]},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'قناة يوتيوب تصرّح بأنها القناة الرسمية للشيخ.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@SHKALED1'}]},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'توجد صفحة فهرسة باسمه في مكتبة نداء الإيمان، وبها عناوين محاضرات؛ لم نثبت بعد توفر ملفات تشغيل مباشرة أو حقوق إعادة الاستضافة.',sources:[{label:'فهرس المحاضر — مكتبة نداء الإيمان',url:'https://www.al-eman.com/المحاضرون/عباس%20بن%20جمال%20بتاوي/i5733%26fsi%26p13'}]}
 ];
 const matnItems=[
  {name:'الأصول الثلاثة',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/2842662/',sourceLabel:'إسلام هاوس — نسخة عربية',keywords:["التوحيد","العقيدة","أصول الدين"]},
  {name:'القواعد الأربع',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/497019',sourceLabel:'إسلام هاوس — نسخة عربية',keywords:["التوحيد","الشرك","العقيدة"]},
  {name:'العقيدة الواسطية',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/1880/',sourceLabel:'إسلام هاوس — نسخة محققة',keywords:["أسماء الله وصفاته","السلف","العقيدة"]},
  {name:'الأربعون النووية',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'الحديث',sourceUrl:'https://islamhouse.com/ar/books/5271',sourceLabel:'إسلام هاوس — النص والملفات',keywords:["حديث","أحاديث","النووي","الأربعين"]},
  {name:'البيقونية',readingStatus:'قارئ كامل داخل التطبيق متاح — 34 بيتاً.',category:'الحديث',sourceUrl:'https://ar.wikisource.org/wiki/البيقونية',sourceLabel:'ويكي مصدر — نص المنظومة',keywords:["مصطلح الحديث","علوم الحديث","الصحيح","الحسن","الضعيف"]},
  {name:'تحفة الأطفال',readingStatus:'قارئ كامل داخل التطبيق متاح — 61 بيتاً. أُدرج النص من ضبط منشور، وتبقى المقابلة والمراجعة العلمية داخل التطبيق مطلوبة.',category:'التجويد',sourceUrl:'https://d1.islamhouse.com/data/ar/ih_books/single_01/ar_Tuhfat_Alatfal1.pdf',sourceLabel:'إسلام هاوس — ضبط حسن الوراقي، مدرس القراءات وعلومها',keywords:["التجويد","النون الساكنة","التنوين","الميم الساكنة"],referenceLinks:[{label:'سجل طبعة صفاقس 2016 — المكتبة الوطنية التونسية',url:'https://www.bibliotheque.nat.tn/KHNU/doc/SYRACUSE/1615752/%D9%85%D8%AA%D9%86-%D8%AA%D8%AD%D9%81%D8%A9-%D8%A7%D9%84%D8%A7%D8%B7%D9%81%D8%A7%D9%84-%D9%88%D8%A7%D9%84%D8%BA%D9%84%D9%85%D8%A7%D9%86?_lg=ar-TN'}]},
  {name:'المقدمة الجزرية',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'التجويد',sourceUrl:'https://quranpedia.net/book/254',sourceLabel:'موسوعة قرآنية — النص ومقارنة المطبوع',keywords:["التجويد","مخارج الحروف","صفات الحروف","ابن الجزري"]},
  {name:'الآجرومية',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد. توجد طبعتان تاريخيتان موصوفتان بالملكية العامة (مصر 1324هـ و1343هـ)، وتبقى مقابلة النص الرقمي بينهما قبل إدراجه.',category:'اللغة',sourceUrl:'https://ar.wikisource.org/wiki/ملف:الآجرومية.pdf',sourceLabel:'ويكي مصدر — طبعة مصر 1343هـ موصوفة بالملكية العامة',keywords:["النحو","اللغة العربية","الإعراب","ابن آجروم"],referenceLinks:[{label:'طبعة مصر 1324هـ بتصحيح أحمد الأمين الشنقيطي — ويكي مصدر',url:'https://ar.wikisource.org/wiki/ملف:الآجرومية_في_علم_العربية.pdf'},{label:'سجل طبعة تونس 1873 — المكتبة الوطنية التونسية',url:'https://www.bibliotheque.nat.tn/BNT/detailstatic.aspx?RSC_BASE=SYRACUSE&RSC_DOCID=1346634&TITLE=&_lg=en-US'}]},
  {name:'ألفية ابن مالك',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'اللغة',sourceUrl:'https://islamhouse.com/ar/books/2794460/',sourceLabel:'إسلام هاوس — طبعات محققة',keywords:["النحو","الصرف","اللغة العربية","ابن مالك"]},
  {name:'متن ابن عاشر',readingStatus:'المصدر الخارجي فقط — لم يُعتمد النص الرقمي الكامل بعد، وحقوق النسخة الرقمية قيد التثبت.',category:'الفقه',sourceUrl:'https://walidshawish.com/الفِقْه-المالكي/متن-ابن-عاشر/',sourceLabel:'مشروع إحياء المتون العملية',keywords:["فقه مالكي","المالكية","العبادات","ابن عاشر"],referenceLinks:[{label:'فهرس المخطوطات — المكتبة الوطنية التونسية',url:'https://www.bibliotheque.nat.tn/BNT/doc/SYRACUSE/5539144'},{label:'طبعة تاريخية 1907/1908 — مكتبة بيت الحكمة',url:'https://www.bibliotheque.beitalhikma.tn/books/متن-ابن-عاشر-المسمى-بالمرشد-المعين-على/'}],contentStatus:'المؤلف متوفى سنة 1040هـ؛ توجد سجلات مخطوطات وطبعة تاريخية، لكن لم يُعتمد بعد نص رقمي كامل داخل التطبيق أو تُحسم شروط إعادة استخدام النسخة الرقمية.'},
  {name:'رسالة ابن أبي زيد القيرواني',readingStatus:'المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.',category:'الفقه',sourceUrl:'https://ar.wikisource.org/wiki/ملف:متن_الرسالة_لابن_أبي_زيد_القيرواني.pdf',sourceLabel:'ويكي مصدر — نسخة ملكية عامة',keywords:["فقه مالكي","المالكية","العبادات","القيرواني"]}
 ];
 const normalizeArabic=value=>String(value||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
 const matchesMatnSearch=(item,query,category='الكل')=>{
  const haystack=[item.name,item.category,...(item.keywords||[])].join(' ');
  return (!query||normalizeArabic(haystack).includes(normalizeArabic(query)))&&(category==='الكل'||item.category===category);
 };
 window.zadNormalizeArabicSearch=normalizeArabic;
 window.zadMatnMatchesSearch=matchesMatnSearch;
 const matchesScholarSearch=(scholar,query)=>!query||normalizeArabic(scholar.name).includes(normalizeArabic(query));
 window.zadAudioScholarMatchesSearch=matchesScholarSearch;
 window.zadAudioScholarIds=audioScholars.map(scholar=>scholar.id);
 const audioGrid=$('zad-audio-scholars'),audioSearch=$('zad-audio-search'),audioNotice=$('zad-audio-notice'),audioDetail=$('zad-audio-detail');
 const matnList=$('zad-matn-list'),matnSearch=$('zad-matn-search'),matnFilter=$('zad-matn-filter');
 const savedKey='zad-library-bookmarks-v1';
 const readSaved=()=>{try{const value=JSON.parse(localStorage.getItem(savedKey)||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[]}catch(_){return []}};
 const writeSaved=x=>{try{localStorage.setItem(savedKey,JSON.stringify(x))}catch(_){}};
 function makeLink(label,url){
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;link.className='zad-library-source';return link;
 }
 function renderScholars(){
  if(!audioGrid)return;
  const q=(audioSearch?.value||'').trim().toLowerCase();
  audioGrid.replaceChildren();
  audioScholars.filter(x=>matchesScholarSearch(x,q)).forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sources?'روابط منشورة — يلزم فحص كل تسجيل':'قيد التثبت';
   card.append(title,note,status);card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>openScholar(x));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openScholar(x)}});audioGrid.append(card);
  });
  if(audioNotice)audioNotice.textContent='نربط بالمصادر الأصلية للاستماع الخارجي. لا نستضيف التسجيلات ولا نعيد نشرها دون إذن واضح.';
 }
 function openScholar(scholar){
  if(!audioDetail)return;
  audioGrid.hidden=true;if(audioSearch)audioSearch.hidden=true;if(audioNotice)audioNotice.hidden=true;
  audioDetail.replaceChildren();audioDetail.hidden=false;
  const back=document.createElement('button');back.type='button';back.textContent='← رجوع إلى فهرس الشيوخ';back.addEventListener('click',()=>{audioDetail.hidden=true;audioGrid.hidden=false;if(audioSearch)audioSearch.hidden=false;if(audioNotice)audioNotice.hidden=false});
  const title=document.createElement('h3');title.textContent=scholar.name;
  const note=document.createElement('p');note.textContent=scholar.note;
  const section=document.createElement('div');section.className='zad-library-card';section.append(title,note);
  if(scholar.audioQuality){const quality=document.createElement('p');quality.className='zad-library-note';quality.textContent='حالة جودة الصوت: '+scholar.audioQuality;section.append(quality);}
  if(scholar.sources&&scholar.sources.length){
   const list=document.createElement('div');list.className='zad-library-links';
   scholar.sources.forEach(source=>list.append(makeLink('فتح '+source.label,source.url)));
   section.append(list);
  }else{
   const status=document.createElement('p');status.className='zad-library-note';status.textContent='لن نضيف رابطاً أو تسجيلاً حتى نتحقق من هوية القناة ومصدر المادة وحقوق استعمالها.';section.append(status);
  }
  audioDetail.append(back,section);
 }
 function renderMatn(){
  if(!matnList)return;
  const q=(matnSearch?.value||'').trim().toLowerCase(),cat=matnFilter?.value||'الكل',saved=readSaved();
  matnList.replaceChildren();
  matnItems.filter(x=>matchesMatnSearch(x,q,cat)).forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),actions=document.createElement('div'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   info.append(title,category);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);writeSaved(next);renderMatn()});
   actions.className='zad-matn-actions';actions.append(button);
   if(x.name==='البيقونية'||x.name==='تحفة الأطفال'){
    const readButton=document.createElement('button');readButton.type='button';readButton.textContent='اقرأ داخل التطبيق';
    readButton.addEventListener('click',()=>window.zadOpenMatnReader?.(x.name));actions.append(readButton);
   }
   if(x.sourceUrl)actions.append(makeLink('فتح المصدر',x.sourceUrl));
   (x.referenceLinks||[]).forEach(reference=>actions.append(makeLink(reference.label,reference.url)));
   if(x.readingStatus||x.contentStatus){const note=document.createElement('p');note.className='zad-library-note';note.textContent=[x.readingStatus,x.contentStatus].filter(Boolean).join(' ');info.append(note);}
   row.append(info,actions);matnList.append(row);
  });
 }
 audioSearch?.addEventListener('input',renderScholars);
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);
 renderScholars();renderMatn();
})();