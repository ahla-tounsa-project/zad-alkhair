(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'فهرس مستقل — المصدر الصوتي الرسمي متاح للاستماع الخارجي.',sourceUrl:'https://samirmoustafa.com/audio',sourceLabel:'صفحة الصوتيات الرسمية'},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'فهرس مستقل — القناة الرسمية متاحة للاستماع الخارجي.',sourceUrl:'https://www.youtube.com/@AlHuwayni',sourceLabel:'القناة الرسمية على YouTube'},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'يلزم تثبيت هوية الشيخ المقصود قبل نسبة أي تسجيل إليه.'},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'فهرس مستقل — لم يُعتمد مصدر رسمي بعد.'},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'فهرس مستقل — لم يُعتمد مصدر رسمي بعد.'},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'فهرس مستقل — لم يُعتمد مصدر رسمي بعد.'}
 ];
 const matnItems=[
  {name:'الأصول الثلاثة',category:'العقيدة'},
  {name:'القواعد الأربع',category:'العقيدة'},
  {name:'العقيدة الواسطية',category:'العقيدة'},
  {name:'الأربعون النووية',category:'الحديث'},
  {name:'البيقونية',category:'الحديث'},
  {name:'تحفة الأطفال',category:'التجويد'},
  {name:'المقدمة الجزرية',category:'التجويد'},
  {name:'الآجرومية',category:'اللغة'},
  {name:'ألفية ابن مالك',category:'اللغة'},
  {name:'متن ابن عاشر',category:'الفقه'},
  {name:'رسالة ابن أبي زيد القيرواني',category:'الفقه'}
 ];
 const audioGrid=$('zad-audio-scholars'),audioSearch=$('zad-audio-search'),audioNotice=$('zad-audio-notice'),audioDetail=$('zad-audio-detail');
 const matnList=$('zad-matn-list'),matnSearch=$('zad-matn-search'),matnFilter=$('zad-matn-filter');
 const savedKey='zad-library-bookmarks-v1';
 const readSaved=()=>{try{const value=JSON.parse(localStorage.getItem(savedKey)||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[]}catch(_){return []}};
 const writeSaved=x=>{try{localStorage.setItem(savedKey,JSON.stringify(x))}catch(_){}};
 function renderScholars(){
  if(!audioGrid)return;
  const q=(audioSearch?.value||'').trim().toLowerCase();
  audioGrid.replaceChildren();
  audioScholars.filter(x=>x.name.toLowerCase().includes(q)).forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sourceUrl?'مصدر رسمي متاح':'قيد التوثيق';
   card.append(title,note,status);card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>openScholar(x));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openScholar(x)}});audioGrid.append(card);
  });
  if(audioNotice)audioNotice.textContent='روابط الاستماع تفتح المصادر الرسمية خارج التطبيق. لا نستضيف التسجيلات ولا نعيد نشرها دون إذن واضح.';
 }
 function openScholar(scholar){
  if(!audioDetail)return;
  audioGrid.hidden=true;if(audioSearch)audioSearch.hidden=true;if(audioNotice)audioNotice.hidden=true;
  audioDetail.replaceChildren();audioDetail.hidden=false;
  const back=document.createElement('button');back.type='button';back.textContent='← رجوع إلى فهرس الشيوخ';back.addEventListener('click',()=>{audioDetail.hidden=true;audioGrid.hidden=false;if(audioSearch)audioSearch.hidden=false;if(audioNotice)audioNotice.hidden=false});
  const title=document.createElement('h3');title.textContent=scholar.name;
  const note=document.createElement('p');note.textContent=scholar.note;
  const status=document.createElement('p');status.className='zad-library-note';
  status.textContent=scholar.sourceUrl?'يمكنك فتح المصدر الرسمي للاستماع. التشغيل يتم على الموقع أو القناة الأصلية.':'لم نعتمد رابطاً لهذا الشيخ بعد؛ لن نضيف تسجيلات قبل التحقق من الهوية والمصدر وحقوق الاستعمال.';
  const section=document.createElement('div');section.className='zad-library-card';section.append(title,note,status);
  if(scholar.sourceUrl){
   const link=document.createElement('a');link.href=scholar.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='فتح '+scholar.sourceLabel;link.className='zad-library-source';
   section.append(link);
  }
  audioDetail.append(back,section);
 }
 function renderMatn(){
  if(!matnList)return;
  const q=(matnSearch?.value||'').trim().toLowerCase(),cat=matnFilter?.value||'الكل',saved=readSaved();
  matnList.replaceChildren();
  matnItems.filter(x=>(x.name.toLowerCase().includes(q)||x.category.includes(q))&&(cat==='الكل'||x.category===cat)).forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   info.append(title,category);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);writeSaved(next);renderMatn()});
   row.append(info,button);matnList.append(row);
  });
 }
 audioSearch?.addEventListener('input',renderScholars);
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);
 renderScholars();renderMatn();
})();