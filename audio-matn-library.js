import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { FileTransfer } from '@capacitor/file-transfer';
// Android uses native HTTP/file transfer; the web version keeps downloads in IndexedDB.
(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const matnItems=[
  {name:'الأصول الثلاثة',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/2842662/',sourceLabel:'إسلام هاوس — نسخة عربية'},
  {name:'القواعد الأربع',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/497019',sourceLabel:'إسلام هاوس — نسخة عربية'},
  {name:'العقيدة الواسطية',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/1880/',sourceLabel:'إسلام هاوس — نسخة محققة'},
  {name:'الأربعون النووية',category:'الحديث',sourceUrl:'https://islamhouse.com/ar/books/5271',sourceLabel:'إسلام هاوس — النص والملفات'},
  {name:'البيقونية',category:'الحديث',sourceUrl:'https://ar.wikisource.org/wiki/البيقونية',sourceLabel:'ويكي مصدر — نص منشور برخصة CC BY-SA',text:`أَبْـدَأُ بِالحَمْـدِ مُصَلِّيَـاً عَـلَـى
مُحَمَّـدٍ خَـيْـرِ نَـبِـيٍّ أُرْسِــلا

وَذِي من أقْسَـامِ الحَديـثِ عِـدَّهْ
وَكُـلُّ واحِــدٍ أَتَــى وَحَـدَّه

أَوَّلُهَا الصَّحيحُ وَهْوَ مَـا اتَّصـل
إسْنَـادُهُ وَلَـمْ يَشُـذَّ أَوْ يُعَـلْ

يَرْويهِ عَدْلٌ ضابِـطٌ عَـنْ مِثْلِـه
مُعْتَمَـدٌ في ضَبْطِـهِ وَنَقْـلِـه

وَالحَسَنُ المَعْروفُ طُرْقاً وَغَـدَتْ
رِجالُـهُ لا كَالصَّحيحِ اشْتَهَـرَتْ

وَكُلُّ ما عَنْ رُتْبَةِ الحُسْـنِ قَصُرْ
فَهْوَ الضَّعيفُ وَهْوَ أَقْساماً كَثُرْ

وَمَـا أُضيفَ لِلنَّبِـيِّ المَرْفـوعُ
وَمَــا لِتابِـعٍ هُوَ المَقْطـوعُ

وَالمُسْنَـدُ المُتَّـصِـلُ الإسْـنَـاد
مِنْ راوِيهِ حَتَّى المُصْطَفى وَلَمْ يَبِنْ

وَمَـا بِسَمْـعِ كُـلِّ راوٍ يَتَّصِـل
إسْنَـادُهُ لِلْمُصْطَفَـى فَالمُتَّـصِل

مُسَلْسَلٌ قُلْ ما عَلى وَصْـفٍ أَتَـى
مِثْـلُ أَما وَاللهِ أَنْبَأَنِـي الفَتَـى

كَـذاكَ قَـدْ حَدَّثَنِـيـهِ قائِـماً
أَوْ بَعْـدَ أَنْ حَدَّثَـنِـي تَبَسَّـما

عَزيزُ مَـرْوِيُّ اثْنَيْـنِ أَوْ ثَلاثَـهْ
مَشْهورُ مَرْوِيٌّ فـوْقَ ما ثَلاثَـهْ

مُعَنْعَنٌ كَعَـنْ سَعيـدٍ عَـنْ كَـرَمْ
وَمُبْهَمٌ مَـا فيـهِ راوٍ لَـمْ يُسَـمْ

وَكُـلُّ مَـا قَلَّـتْ رِجالُـهُ عَـلا
وَضِـدُّهُ ذاكَ الَّـذي قَـدْ نَــزَلا

وَما أَضَفْتَهُ إِلَى الأَصْحابِ مِـنْ
قَوْلٍ وَفِعْلٍ فَهْـوَ مَوْقـوفٌ زُكِـنْ

وَمُرْسَلٌ مِنْـهُ الصِّحابِـيُّ سَقَـطْ
وَقُلْ غَريـبٌ ما رَوى راوٍ فَقَـطْ

وَكُـلُّ مَـا لَـمْ يَتَّصِـلْ بِـحَـال
إسْنَـادُهُ مُنْقَـطِـعُ الأَوْصَــال

وَالمُعْضَلُ الساقِـطُ مِنـهُ اثنـانِ
وَمـا أَتـى مُدَلَّـسـاً نـوعـانِ

الأَوَّلُ الإِسْـقـاطُ لِلشَّـيْـخِ وَأَنْ
يَنْقُـلَ عَمَّـنْ فَوْقَـهُ بِعَـنْ وَأَنْ

وَالثّاني لا يُسْقِطُـهُ لَكِـنْ يَصِـفْ
أَوْصافَـهُ بِمَـا بِـهِ لا يَنْعَـرِفْ

وَمَـا يُخالِـفْ ثِقَـةٌ بِـهِ المَـلا
فَالشّاذُّ وَالمَقْلـوبُ قِسْمـانِ تَـلا

إبْـدالُ راوٍ مَـا بِــراوٍ قِـسْـمُ
وَقَلْـبُ إسْنَـادٍ لِمَـتْـنٍ قِـسْـمُ

وَالفَـرْدُ مَــا قَيَّـدْتَـهُ بِثِـقـةِ
أَوْ جَمْعٍ أَوْ قَصْـرٍ عَلَـى رِوايَـةِ

وَمَـا بِعِلَّـةٍ غُمـوضٍ أَوْ خَفَـا
مُعَلَّـلٌ عِنْدَهُـمُ قَــدْ عُـرِفـا

وَذو اخْتِـلافِ سَنَـدٍ أَوْ مَـتْـنِ
مُضْطَـرِبٌ عِنْدَ أُهَيْـلِ الفَـنِّ

وَالمُدْرَجاتُ في الحَديثِ ما أَتَـتْ
مِنْ بَعْضِ أَلْفاظِ الرُّواةِ اتَّصَلَـتْ

وَما رَوى كُلُّ قَريـنٍ عَـنْ أَخِـهْ
مُدَبَّـجٌ فَاعْرِفْـهُ حَقّـاً وَانْتَخِـهْ

مُتَّفِـقٌ لَفْظـاً وَخَطّـاً مُتَّـفِـقْ
وَضِـدُّهُ فيمَـا ذَكَرْنا المُفْتَـرِقْ

مُؤْتَلِـفٌ مُتَّفِـقُ الخَـطِّ فَـقَـطْ
وَضِدُّهُ مُخْتَلِـفٌ فَاخْـشَ الغَلَـطْ

وَالمُنْكَـرُ الفَـرْدُ بِـهِ راوٍ غَـدا
تَعْديلُـهُ لا يَحْـمِـلُ التَّـفَـرُّدا

مَتْروكُهُ ما واحِـدٌ بِـهِ انْفَـرَدْ
وَأَجْمَعـوا لِضَعْفِـهِ فَهْـوَ كَـرَدْ

وَالكَـذِبُ المُخْتَلَـقُ المَصْـنـوعُ
عَلَـى النَّبِـيِّ فَذلِـكَ المَوْضـوعُ

وَقَـدْ أَتَـتْ كَالجَوْهَـرِ المَكْنـونِ
سَمَّيْتُها مَنْظومَـةَ البَيْقـونِـي

فَـوْقَ الثَّلاثيـنَ بِأَرْبَـعٍ أَتَـتْ
أَقْسامُها تَمَّتْ بِخَيْـرٍ خُتِمَـتْ`},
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
 // مشغّل داخلي للمكتبة الصوتية — مصدر RSS الرسمي للشيخ سمير مصطفى.
 const ZAD_AUDIO_FEED='https://samirmoustafa.com/podcast.xml';
 const ZAD_AUDIO_DB='zad-audio-offline-v1', ZAD_AUDIO_STORE='tracks';
 const ZAD_NATIVE_AUDIO=Capacitor.isNativePlatform();
 const ZAD_NATIVE_SAVED_KEY='zad-audio-native-saved-v1';
 let zadAudioItems=[], zadAudioCurrent=null, zadAudioObjectUrl=null;
 const zadAudioNativeSaved=()=>{try{const v=JSON.parse(localStorage.getItem(ZAD_NATIVE_SAVED_KEY)||'[]');return Array.isArray(v)?v:[]}catch(_){return []}};
 const zadAudioWriteNativeSaved=v=>{try{localStorage.setItem(ZAD_NATIVE_SAVED_KEY,JSON.stringify(v))}catch(_){}};
 const zadAudioDb=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open(ZAD_AUDIO_DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(ZAD_AUDIO_STORE))req.result.createObjectStore(ZAD_AUDIO_STORE,{keyPath:'url'})};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 const zadAudioAllSaved=async()=>{if(ZAD_NATIVE_AUDIO)return zadAudioNativeSaved();try{const db=await zadAudioDb();return await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE).objectStore(ZAD_AUDIO_STORE).getAll();q.onsuccess=()=>resolve(q.result||[]);q.onerror=()=>reject(q.error)})}catch(_){return []}};
 const zadAudioExtension=item=>{const mime=(item.mimeType||'').toLowerCase().split(';')[0];const byMime={'audio/mpeg':'mp3','audio/mp3':'mp3','audio/mp4':'m4a','audio/x-m4a':'m4a','audio/aac':'aac','audio/ogg':'ogg','audio/wav':'wav','audio/x-wav':'wav','audio/flac':'flac'};if(byMime[mime])return byMime[mime];try{const ext=new URL(item.url).pathname.split('.').pop().toLowerCase();if(['mp3','m4a','aac','ogg','wav','flac'].includes(ext))return ext}catch(_){}return 'mp3'};
 const zadAudioSaved=async url=>{if(ZAD_NATIVE_AUDIO)return zadAudioNativeSaved().find(x=>x.url===url)||null;try{const db=await zadAudioDb();return await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE).objectStore(ZAD_AUDIO_STORE).get(url);q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>reject(q.error)})}catch(_){return null}};
 const zadAudioSave=async item=>{if(ZAD_NATIVE_AUDIO){const extension=zadAudioExtension(item);const path='zad-audio/'+item.id+'.'+extension;try{await Filesystem.mkdir({directory:Directory.Data,path:'zad-audio',recursive:true})}catch(_){}const target=await Filesystem.getUri({directory:Directory.Data,path});await FileTransfer.downloadFile({url:item.url,path:target.uri,progress:false});const record={id:item.id,title:item.title,url:item.url,category:item.category||'محاضرات',duration:item.duration||'',mimeType:item.mimeType||'',path,uri:target.uri,savedAt:Date.now()};const all=zadAudioNativeSaved().filter(x=>x.url!==item.url);all.push(record);zadAudioWriteNativeSaved(all);return record}const response=await fetch(item.url);if(!response.ok)throw new Error('تعذّر تنزيل الملف من المصدر');const blob=await response.blob();if(!blob.size)throw new Error('الملف الصوتي فارغ');const db=await zadAudioDb();await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE,'readwrite').objectStore(ZAD_AUDIO_STORE).put({url:item.url,title:item.title,blob,savedAt:Date.now()});q.onsuccess=resolve;q.onerror=()=>reject(q.error)});return blob};
 const zadAudioDelete=async item=>{const saved=await zadAudioSaved(item.url);if(!saved)return;if(ZAD_NATIVE_AUDIO){await Filesystem.deleteFile({directory:Directory.Data,path:saved.path});zadAudioWriteNativeSaved(zadAudioNativeSaved().filter(x=>x.url!==item.url));return}const db=await zadAudioDb();await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE,'readwrite').objectStore(ZAD_AUDIO_STORE).delete(item.url);q.onsuccess=resolve;q.onerror=()=>reject(q.error)})};
 const zadAudioXmlText=(node,selector)=>node.querySelector(selector)?.textContent?.trim()||'';
 const zadAudioStableId=url=>{let hash=2166136261;for(let i=0;i<url.length;i++){hash^=url.charCodeAt(i);hash=Math.imul(hash,16777619)}return 'audio-'+(hash>>>0).toString(16)};
 function zadAudioParse(xml){
  const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw new Error('صيغة قائمة الصوتيات غير صالحة');
  return [...doc.querySelectorAll('item')].map((node,index)=>{
   const enc=node.querySelector('enclosure'),url=enc?.getAttribute('url')||node.querySelector('link[rel="enclosure"]')?.getAttribute('href');
   return url&&/^https:\/\//i.test(url)?{id:zadAudioStableId(url),title:zadAudioXmlText(node,'title')||'محاضرة صوتية',url,mimeType:enc?.getAttribute('type')||'',duration:(node.getElementsByTagName('itunes:duration')[0]?.textContent||zadAudioXmlText(node,'duration')),category:zadAudioXmlText(node,'category')||'محاضرات'}:null;
  }).filter(Boolean);
 }
 function zadAudioFormatDuration(value){
  if(!value)return '';const parts=value.split(':').map(Number);if(parts.some(Number.isNaN))return value;
  if(parts.length===3)return parts[0]+' س '+parts[1]+' د';if(parts.length===2)return parts[0]+' د';return value+' ث';
 }
 async function zadAudioPlay(item,player,status){
  const saved=await zadAudioSaved(item.url);
  if(zadAudioObjectUrl){URL.revokeObjectURL(zadAudioObjectUrl);zadAudioObjectUrl=null}
  if(saved?.uri){player.src=Capacitor.convertFileSrc(saved.uri);status.textContent='تشغيل من ملفات التطبيق دون إنترنت'}
  else if(saved?.blob){zadAudioObjectUrl=URL.createObjectURL(saved.blob);player.src=zadAudioObjectUrl;status.textContent='تشغيل من الهاتف دون إنترنت'}
  else{player.src=item.url;status.textContent='تشغيل مباشر — يلزم الإنترنت'}
  zadAudioCurrent=item;try{await player.play()}catch(_){status.textContent='اضغط تشغيل من مشغّل الصوت لبدء الاستماع'}
 }
 function renderScholars(){
  if(!audioGrid)return;
  audioGrid.replaceChildren();audioGrid.hidden=false;
  if(audioSearch)audioSearch.hidden=true;
  if(audioDetail){audioDetail.hidden=true;audioDetail.replaceChildren()}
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
    download.addEventListener('click',async()=>{download.disabled=true;download.textContent='جارٍ التنزيل…';try{await zadAudioSave(item);await renderSaved();download.textContent='✓ محفوظ على الهاتف';playing.textContent='تم حفظ التسجيل للاستماع دون إنترنت'}catch(error){download.textContent='تعذّر التنزيل';playing.textContent='لم يسمح مصدر الملف بالتنزيل داخل التطبيق. يلزم تفعيل الوصول المباشر للملفات من المصدر.'}finally{download.disabled=false}});
    actions.append(play,download);row.append(name,meta,actions);list.append(row);
   });
  };
  const renderSaved=async()=>{
   savedList.replaceChildren();
   const records=await zadAudioAllSaved();
   for(const saved of records){
    const item={id:saved.id||'saved',url:saved.url,title:saved.title||'تسجيل محفوظ',category:saved.category||'تسجيل محفوظ',duration:saved.duration||''};
    const row=document.createElement('div');row.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=item.title;
    const play=document.createElement('button');play.type='button';play.textContent='▶ تشغيل دون إنترنت';play.addEventListener('click',()=>zadAudioPlay(item,player,playing));
    const remove=document.createElement('button');remove.type='button';remove.textContent='حذف التنزيل';
    remove.addEventListener('click',async()=>{await zadAudioDelete(item);renderSaved()});
    row.append(name,play,remove);savedList.append(row);
   }
   if(!savedList.children.length){const empty=document.createElement('p');empty.className='zad-library-note';empty.textContent='ما ثماش تسجيلات محمّلة إلى حدّ الآن.';savedList.append(empty)}
  };
  search.addEventListener('input',renderList);
  renderSaved();
  fetch(ZAD_AUDIO_FEED,{mode:'cors',cache:'no-cache'}).then(response=>{if(!response.ok)throw new Error('تعذّر الوصول إلى الفهرس الصوتي');return response.text()}).then(xml=>{
   zadAudioItems=zadAudioParse(xml);if(!zadAudioItems.length)throw new Error('لم نعثر على ملفات صوتية في الفهرس');
   status.textContent='تم العثور على '+zadAudioItems.length+' تسجيلاً صوتياً من الفهرس الرسمي.';
   renderList();renderSaved();
  }).catch(()=>{status.textContent='تعذّر تحميل فهرس التسجيلات حالياً. لن نعرض روابط خارجية بديلة؛ أعد المحاولة عند توفر الاتصال.';const retry=document.createElement('button');retry.type='button';retry.textContent='إعادة المحاولة';retry.addEventListener('click',renderScholars);wrap.append(retry)});
  if(audioNotice)audioNotice.hidden=true;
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
   if(x.text){const reader=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('p'),credit=document.createElement('small');reader.className='zad-matn-reader';summary.textContent='قراءة المتن داخل التطبيق';body.textContent=x.text;body.style.whiteSpace='pre-line';body.style.lineHeight='2.1';credit.textContent='النص: ويكي مصدر — رخصة CC BY-SA؛ افتح المصدر لمراجعة النسخة الأصلية.';reader.append(summary,body,credit);actions.append(reader)}
   if(x.sourceUrl)actions.append(makeLink('فتح المصدر',x.sourceUrl));
   row.append(info,actions);matnList.append(row);
  });
 }
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);

 renderScholars();renderMatn();
})();