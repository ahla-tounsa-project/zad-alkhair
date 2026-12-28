(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'مصادر رسمية مرتبطة بحسابات الشيخ. توجد منشورات صوتية فعلية بالقناة الرسمية؛ جودة كل تسجيل تحتاج فحصاً مستقلاً قبل وصفه بالنقي أو العالي.',audioQuality:'لم تُقَس الجودة تقنياً بعد — لا نعتمد وصف «صوت واضح» قبل اختبار العينة.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@samirmoustafa'},{label:'المكتبة الصوتية الرسمية — 560 محاضرة MP3',url:'https://samirmoustafa.com/audio'},{label:'تيليغرام الرسمي',url:'https://t.me/sh_samirmostafa'},{label:'عينة صوتية منشورة بالقناة الرسمية',url:'https://t.me/s/sh_samirmostafa/17377'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/shsamirmostafa'},{label:'قناة الصوتيات على تيليغرام',url:'https://t.me/sotyaat_samir'}]},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'الموقع والقنوات الرسمية للشيخ رحمه الله. لم نثبت بعد جودة عينات صوتية بعينها.',audioQuality:'لم تُقَس الجودة تقنياً بعد — يلزم فحص عينة قبل اعتمادها كتسجيل واضح.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@AlHuwayni'},{label:'تيليغرام الرسمي',url:'https://t.me/Alheweny'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/alhuwayni'},{label:'الموقع الرسمي',url:'https://alhuwayni.com'}]},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'وجدنا قناة تيليغرام تنشر مقاطع باسمه، لكنها تصرّح بأنها غير رسمية؛ لذلك لم نعتمدها ولم ننسب محتواها إليه.'},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'قناة تيليغرام تصرّح بأنها القناة الرسمية للشيخ، وتحتوي منشورات صوتية. جودة التسجيلات لم تُختبر بعد.',audioQuality:'لم تُقَس الجودة تقنياً بعد — يلزم فحص عينة قبل اعتمادها كتسجيل واضح.',sources:[{label:'تيليغرام الرسمي',url:'https://t.me/abdulazizatarefe'},{label:'منشورات صوتية بالقناة الرسمية',url:'https://t.me/s/abdulazizatarefe'}]},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'قناة يوتيوب تصرّح بأنها القناة الرسمية للشيخ.',sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@SHKALED1'}]},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'لم نعثر بعد على قناة رسمية أو مصدر موثوق يمكن اعتماده؛ نواصل البحث دون اعتماد قنوات إعادة النشر.'}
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
  audioScholars.filter(x=>x.name.toLowerCase().includes(q)).forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sources?'مصادر منشورة موثقة':'قيد التثبت';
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

 // مشغّل داخلي للمكتبة الصوتية — مصدر RSS الرسمي للشيخ سمير مصطفى.
 const ZAD_AUDIO_FEED='https://samirmoustafa.com/podcast.xml';
 const ZAD_AUDIO_DB='zad-audio-offline-v1', ZAD_AUDIO_STORE='tracks';
 let zadAudioItems=[], zadAudioCurrent=null, zadAudioObjectUrl=null;
 const zadAudioDb=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open(ZAD_AUDIO_DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(ZAD_AUDIO_STORE))req.result.createObjectStore(ZAD_AUDIO_STORE,{keyPath:'url'})};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 const zadAudioSaved=async url=>{try{const db=await zadAudioDb();return await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE).objectStore(ZAD_AUDIO_STORE).get(url);q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>reject(q.error)})}catch(_){return null}};
 const zadAudioSave=async item=>{const response=await fetch(item.url,{mode:'cors'});if(!response.ok)throw new Error('تعذّر تنزيل الملف من المصدر');const blob=await response.blob();if(!blob.size)throw new Error('الملف الصوتي فارغ');const db=await zadAudioDb();await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE,'readwrite').objectStore(ZAD_AUDIO_STORE).put({url:item.url,title:item.title,blob,savedAt:Date.now()});q.onsuccess=resolve;q.onerror=()=>reject(q.error)});return blob};
 const zadAudioXmlText=(node,selector)=>node.querySelector(selector)?.textContent?.trim()||'';
 function zadAudioParse(xml){
  const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw new Error('صيغة قائمة الصوتيات غير صالحة');
  return [...doc.querySelectorAll('item')].map((node,index)=>{
   const enc=node.querySelector('enclosure'),url=enc?.getAttribute('url')||node.querySelector('link[rel="enclosure"]')?.getAttribute('href');
   return url&&/^https:\/\//i.test(url)?{id:String(index),title:zadAudioXmlText(node,'title')||'محاضرة صوتية',url,duration:zadAudioXmlText(node,'itunes\\:duration, duration'),category:zadAudioXmlText(node,'category')||'محاضرات'}:null;
  }).filter(Boolean);
 }
 function zadAudioFormatDuration(value){
  if(!value)return '';const parts=value.split(':').map(Number);if(parts.some(Number.isNaN))return value;
  if(parts.length===3)return parts[0]+' س '+parts[1]+' د';if(parts.length===2)return parts[0]+' د';return value+' ث';
 }
 async function zadAudioPlay(item,player,status){
  const saved=await zadAudioSaved(item.url);
  if(zadAudioObjectUrl){URL.revokeObjectURL(zadAudioObjectUrl);zadAudioObjectUrl=null}
  if(saved?.blob){zadAudioObjectUrl=URL.createObjectURL(saved.blob);player.src=zadAudioObjectUrl;status.textContent='تشغيل من الهاتف دون إنترنت'}
  else{player.src=item.url;status.textContent='تشغيل مباشر — يلزم الإنترنت'}
  zadAudioCurrent=item;try{await player.play()}catch(_){status.textContent='اضغط تشغيل من مشغّل الصوت لبدء الاستماع'}
 }
 function renderScholars(){
  if(!audioGrid)return;
  audioGrid.replaceChildren();audioGrid.hidden=false;
  if(audioSearch)audioSearch.hidden=true;
  if(audioDetail){audioDetail.hidden=false;audioDetail.replaceChildren()}
  const wrap=document.createElement('section');wrap.className='zad-library-card';
  const title=document.createElement('h3');title.textContent='المكتبة الصوتية — الشيخ سمير مصطفى';
  const intro=document.createElement('p');intro.textContent='تسجيلات مرتّبة من خلاصة الصوتيات الرسمية. استمع من داخل زاد الخير، ونزّل ما تريد للاحتفاظ به والاستماع دون إنترنت.';
  const status=document.createElement('p');status.className='zad-library-note';status.textContent='جارٍ تحميل فهرس التسجيلات…';
  const search=document.createElement('input');search.type='search';search.placeholder='ابحث في عناوين المحاضرات';search.setAttribute('aria-label','ابحث في عناوين المحاضرات');
  search.style.cssText='width:100%;padding:12px;border-radius:12px;margin:10px 0';
  const player=document.createElement('audio');player.controls=true;player.preload='none';player.style.cssText='width:100%;margin:12px 0';
  const playing=document.createElement('p');playing.className='zad-library-note';playing.textContent='اختر تسجيلاً للاستماع';
  const list=document.createElement('div');list.className='zad-library-links';
  const savedTitle=document.createElement('h3');savedTitle.textContent='التسجيلات المحفوظة على الهاتف';
  const savedList=document.createElement('div');savedList.className='zad-library-links';
  wrap.append(title,intro,status,search,player,playing,list,savedTitle,savedList);audioGrid.append(wrap);
  const renderList=()=>{
   list.replaceChildren();const q=search.value.trim().toLocaleLowerCase('ar');
   zadAudioItems.filter(x=>x.title.toLocaleLowerCase('ar').includes(q)).forEach(item=>{
    const row=document.createElement('div');row.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=item.title;
    const meta=document.createElement('p');meta.className='zad-library-note';meta.textContent=[item.category,zadAudioFormatDuration(item.duration)].filter(Boolean).join(' • ');
    const actions=document.createElement('div');actions.className='zad-library-links';
    const play=document.createElement('button');play.type='button';play.textContent='▶ استمع داخل التطبيق';play.addEventListener('click',()=>zadAudioPlay(item,player,playing));
    const download=document.createElement('button');download.type='button';download.textContent='↓ تنزيل للاستماع دون إنترنت';
    download.addEventListener('click',async()=>{download.disabled=true;download.textContent='جارٍ التنزيل…';try{await zadAudioSave(item);download.textContent='✓ محفوظ على الهاتف';playing.textContent='تم حفظ التسجيل للاستماع دون إنترنت'}catch(error){download.textContent='تعذّر التنزيل';playing.textContent='لم يسمح مصدر الملف بالتنزيل داخل التطبيق. يلزم تفعيل الوصول المباشر للملفات من المصدر.'}finally{download.disabled=false}});
    actions.append(play,download);row.append(name,meta,actions);list.append(row);
   });
  };
  const renderSaved=async()=>{
   savedList.replaceChildren();
   for(const item of zadAudioItems){const saved=await zadAudioSaved(item.url);if(!saved)continue;
    const row=document.createElement('div');row.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=saved.title;
    const play=document.createElement('button');play.type='button';play.textContent='▶ تشغيل دون إنترنت';play.addEventListener('click',()=>zadAudioPlay(item,player,playing));
    const remove=document.createElement('button');remove.type='button';remove.textContent='حذف التنزيل';
    remove.addEventListener('click',async()=>{const db=await zadAudioDb();await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE,'readwrite').objectStore(ZAD_AUDIO_STORE).delete(item.url);q.onsuccess=resolve;q.onerror=()=>reject(q.error)});renderSaved()});
    row.append(name,play,remove);savedList.append(row);
   }
   if(!savedList.children.length){const empty=document.createElement('p');empty.className='zad-library-note';empty.textContent='ما ثماش تسجيلات محمّلة إلى حدّ الآن.';savedList.append(empty)}
  };
  search.addEventListener('input',renderList);
  fetch(ZAD_AUDIO_FEED,{mode:'cors',cache:'no-cache'}).then(response=>{if(!response.ok)throw new Error('تعذّر الوصول إلى الفهرس الصوتي');return response.text()}).then(xml=>{
   zadAudioItems=zadAudioParse(xml);if(!zadAudioItems.length)throw new Error('لم نعثر على ملفات صوتية في الفهرس');
   status.textContent='تم العثور على '+zadAudioItems.length+' تسجيلاً صوتياً من الفهرس الرسمي.';
   renderList();renderSaved();
  }).catch(()=>{status.textContent='تعذّر تحميل فهرس التسجيلات حالياً. لن نعرض روابط خارجية بديلة؛ أعد المحاولة عند توفر الاتصال.'});
  if(audioNotice)audioNotice.hidden=true;
 }

 renderScholars();renderMatn();
})();