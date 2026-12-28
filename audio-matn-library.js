(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'مصادر رسمية مرتبطة بحسابات الشيخ. توجد منشورات صوتية فعلية بالقناة الرسمية؛ جودة كل تسجيل تحتاج فحصاً مستقلاً قبل وصفه بالنقي أو العالي.',audioQuality:'لم تُقَس الجودة تقنياً بعد — لا نعتمد وصف «صوت واضح» قبل اختبار العينة.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@samirmoustafa'},{label:'المكتبة الصوتية الرسمية — 560 محاضرة MP3',url:'https://samirmoustafa.com/audio'},{label:'خلاصة البودكاست الرسمية',url:'https://samirmoustafa.com/podcast.xml'},{label:'تيليغرام الرسمي',url:'https://t.me/sh_samirmostafa'},{label:'عينة صوتية منشورة بالقناة الرسمية',url:'https://t.me/s/sh_samirmostafa/17377'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/shsamirmostafa'},{label:'قناة الصوتيات على تيليغرام',url:'https://t.me/sotyaat_samir'}]},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'الموقع والقنوات الرسمية للشيخ رحمه الله. أضفنا فهرس إسلام ويب، وقائمة من 12 تسجيلاً MP3 بروابط مباشرة مستخرجة من صفحات المواد على إسلام ويب. المشغّل يستعمل المصدر البعيد ولا ينزّل الملفات أو يعيد استضافتها.',audioQuality:'جودة كل ملف وحقوق إعادة نشره لم تُحسم؛ الروابط للتشغيل من المصدر فقط.',recordings:[
   {title:'كيف تصلي',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/64/64.mp3',pageUrl:'https://audio.islamweb.net/audio/info/87465/كيف-تصلي'},
   {title:'أيها العاصي أقبل',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/92/92.mp3',pageUrl:'https://audio.islamweb.net/audio/info/103724/أيها-العاصي-أقبل'},
   {title:'حياة القلب',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/490196.mp3',pageUrl:'https://audio.islamweb.net/audio/info/490196/حياة-القلب'},
   {title:'كيف تطيل عمرك',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/489887.mp3',pageUrl:'https://audio.islamweb.net/audio/info/489887/كيف-تطيل-عمرك'},
   {title:'الهدي النبوي',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/484353.mp3',pageUrl:'https://audio.islamweb.net/audio/info/484353/الهدي-النبوي'},
   {title:'صيحة نذير 2016',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/480082.mp3',pageUrl:'https://audio.islamweb.net/audio/info/480082/صيحة-نذير-2016'},
   {title:'أيهما آمن من صاحبه',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456594.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456594/أيهما-آمن-من-صاحبه'},
   {title:'كيف يقبل عملك',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456295.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456295/كيف-يقبل-عملك'},
   {title:'كيف يطول عمرك في الطاعة',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456294.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456294/كيف-يطول-عمرك-فى-الطاعة'},
   {title:'كيف تحافظ على حسناتك',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456292.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456292/كيف-تحافظ-على-حسناتك'},
   {title:'أسباب فتور الهمة',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456285.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456285/اسباب-فتور-الهمة'},
   {title:'تعظيم النبي بين الحقيقة والادعاء',url:'https://lecture-h9afefaff7fjc2h3.z01.azurefd.net/audio/lecturs/AboEshaq/456284.mp3',pageUrl:'https://audio.islamweb.net/audio/info/456284/تعظيم-النبي-بين-الحقيقة-والادعاء'}
  ],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@AlHuwayni'},{label:'Apple Podcasts — فهرس الحلقات وروابط MP3',url:'https://podcasts.apple.com/us/podcast/%D8%A7%D9%84%D9%85%D8%AD%D8%AF%D8%AB-%D8%A3%D8%A8%D9%88-%D8%A7%D8%B3%D8%AD%D8%A7%D9%82-%D8%A7%D9%84%D8%AD%D9%88%D9%8A%D9%86%D9%8A/id423183883?l=ar'},{label:'إسلام ويب — فهرس 865 مادة صوتية (أرشيف مستقل)',url:'https://audio.islamweb.net/audio/index.php/audio/index.php?page=lecview&sid=452'},{label:'تيليغرام الرسمي',url:'https://t.me/Alheweny'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/alhuwayni'},{label:'الموقع الرسمي',url:'https://alhuwayni.com'}]},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'توجد قناة يوتيوب موثّقة باسم الدكتور محمود شعبان، وتصف نفسها بأنها القناة الرسمية. نعتمدها كمصدر نشر، مع بقاء فحص كل تسجيل على حدة.',sources:[{label:'قناة يوتيوب موثّقة',url:'https://www.youtube.com/@Dr.Mahmoud_Shaban'}]},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'أرشيف لحفظ تراث الشيخ، وفهرس صوتيات مستقل يضم مواد كثيرة باسمه. المصدر مؤسسي/أرشيفي وليس قناة شخصية؛ تُراجع نسبة كل مادة قبل اعتمادها.',sources:[{label:'أرشيف حفظ تراث الشيخ',url:'https://altarefe.com/ar/'},{label:'مكتبة إسلام ويب — 484 مادة صوتية',url:'https://audio.islamweb.org/audio/lectures/2102/%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2-%D8%A8%D9%86-%D9%85%D8%B1%D8%B2%D9%88%D9%82-%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%81%D9%8A'}]},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'قناة يوتيوب تصرّح بأنها القناة الرسمية للشيخ. أضفنا عينة مفهرسة على منصة باحث كمصدر مستقل، ولا نخلط بينها وبين القناة الرسمية.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@SHKALED1'},{label:'منصة باحث — عينة صوتية مفهرسة (موعظة مؤثرة)',url:'https://baheth.ieasybooks.com/en/media/%D9%85%D9%88%D8%B9%D8%B8%D8%A9-%D9%85%D8%A4%D8%AB%D8%B1%D8%A9-%D9%84%D9%84%D8%B4%D9%8A%D8%AE-%D8%AE%D8%A7%D9%84%D8%AF-%D8%A8%D9%86-%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85-%D8%A7%D9%84%D9%81%D9%84%D9%8A%D8%AC-%D8%AD%D9%81%D8%B8%D9%87-%D8%A7%D9%84%D9%84%D9%87/download_transcription_in_pdf#page=1'}]},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'توجد صفحة فهرسة باسمه في مكتبة نداء الإيمان، وبها عناوين محاضرات؛ لم نثبت بعد توفر ملفات تشغيل مباشرة أو حقوق إعادة الاستضافة.',sources:[{label:'فهرس المحاضر — مكتبة نداء الإيمان',url:'https://www.al-eman.com/المحاضرون/عباس%20بن%20جمال%20بتاوي/i5733%26fsi%26p13'}]}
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
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sources?'مصادر منشورة — يلزم فحص التسجيلات':'قيد التثبت';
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
   const playerSection=document.createElement('section');playerSection.className='zad-library-card';playerSection.setAttribute('aria-label','مشغّل التسجيلات الصوتية');
   const playerTitle=document.createElement('h4');playerTitle.textContent='استمع إلى تسجيلات متاحة من المصدر';
   const currentTitle=document.createElement('p');currentTitle.className='zad-library-note';currentTitle.textContent='اختر تسجيلاً لبدء التشغيل. لا يبدأ الصوت تلقائياً.';
   const player=document.createElement('audio');player.controls=true;player.preload='none';player.setAttribute('controlsList','nodownload');player.setAttribute('aria-label','مشغّل تسجيلات الشيخ '+scholar.name);
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.recordings.forEach((recording,index)=>{
    const row=document.createElement('div');row.className='zad-library-track';
    const item=document.createElement('button');item.type='button';item.className='zad-library-source';item.textContent=(index+1)+'. '+recording.title;
    item.addEventListener('click',()=>{
     currentTitle.textContent='التسجيل الحالي: '+recording.title;
     if(player.src!==recording.url){player.src=recording.url;player.load();}
     const attempt=player.play();if(attempt&&typeof attempt.catch==='function')attempt.catch(()=>{currentTitle.textContent='تعذّر تشغيل التسجيل من المصدر. جرّب فتح رابط المصدر الخارجي.';});
    });
    const sourceLink=makeLink('صفحة المادة',recording.pageUrl);row.append(item,sourceLink);tracks.append(row);
   });
   const sourceNote=document.createElement('p');sourceNote.className='zad-library-note';sourceNote.textContent='التسجيلات مستضافة لدى المصدر الخارجي؛ لا يتم نسخها إلى خوادم زاد الخير. قد يختلف توفر التشغيل حسب اتصال المصدر.';
   playerSection.append(playerTitle,currentTitle,player,tracks,sourceNote);
   audioDetail.append(back,section,playerSection);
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