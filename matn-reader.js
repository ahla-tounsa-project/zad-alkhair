(()=> {
 'use strict';
 const verses = [
  "أَبْدَأُ بِالحَمْدِ مُصَلِّيًا عَلَى\nمُحَمَّدٍ خَيْرِ نَبِيٍّ أُرْسِلَا",
  "وَذِي مِنَ اقْسَامِ الحَدِيثِ عِدَّهْ\nوَكُلُّ وَاحِدٍ أَتَى وَحَدَّهْ",
  "أَوَّلُهَا الصَّحِيحُ وَهْوَ مَا اتَّصَلْ\nإِسْنَادُهُ وَلَمْ يَشِذَّ أَوْ يُعَلْ",
  "يَرْوِيهِ عَدْلٌ ضَابِطٌ عَنْ مِثْلِهِ\nمُعْتَمَدٌ فِي ضَبْطِهِ وَنَقْلِهِ",
  "وَالحَسَنُ المَعْرُوفُ طُرْقًا وَغَدَتْ\nرِجَالُهُ لَا كَالصَّحِيحِ اشْتَهَرَتْ",
  "وَكُلُّ مَا عَنْ رُتْبَةِ الحُسْنِ قَصُرْ\nفَهْوَ الضَّعِيفُ وَهْوَ أَقْسَامًا كَثُرْ",
  "وَمَا أُضِيفَ لِلنَّبِي المَرْفُوعُ\nوَمَا لِتَابِعٍ هُوَ المَقْطُوعُ",
  "وَالمُسْنَدُ المُتَّصِلُ الإِسْنَادِ مِنْ\nرَاوِيهِ حَتَّى المُصْطَفَى وَلَمْ يَبِنْ",
  "وَمَا بِسَمْعِ كُلِّ رَاوٍ يَتَّصِلْ\nإِسْنَادُهُ لِلْمُصْطَفَى فَالمُتَّصِلْ",
  "مُسَلْسَلٌ قُلْ مَا عَلَى وَصْفٍ أَتَى\nمِثْلُ أَمَا وَاللَّهُ أَنْبَانِي الفَتَى",
  "كَذَاكَ قَدْ حَدَّثَنِيهِ قَائِمَا\nأَوْ بَعْدَ أَنْ حَدَّثَنِي تَبَسَّمَا",
  "عَزِيزُ مَرْوِي اثْنَيْنِ أَوْ ثَلَاثَهْ\nمَشْهُورُ مَرْوِي فَوْقَ مَا ثَلَاثَهْ",
  "مُعَنْعَنٌ كَعَنْ سَعِيدٍ عَنْ كَرَمْ\nوَمُبْهَمٌ مَا فِيهِ رَاوٍ لَمْ يُسَمّْ",
  "وَكُلُّ مَا قَلَّتْ رِجَالُهُ عَلَا\nوَضِدُّهُ ذَاكَ الَّذِي قَدْ نَزَلَا",
  "وَمَا أَضَفْتَهُ إِلَى الأَصْحَابِ مِنْ\nقَوْلٍ وَفِعْلٍ فَهْوَ مَوْقُوفٌ زُكِنْ",
  "وَمُرْسَلٌ مِنْهُ الصَّحَابِيُّ سَقَطْ\nوَقُلْ غَرِيبٌ مَا رَوَى رَاوٍ فَقَطْ",
  "وَكُلُّ مَا لَمْ يَتَّصِلْ بِحَالِ\nإِسْنَادُهُ مُنْقَطِعُ الأَوْصَالِ",
  "وَالمُعْضَلُ السَّاقِطُ مِنْهُ اثْنَانِ\nوَمَا أَتَى مُدَلَّسًا نَوْعَانِ",
  "الأَوَّلُ الإِسْقَاطُ لِلشَّيْخِ وَأَنْ\nيَنْقُلَ عَمَّنْ فَوْقَهُ بِعَنْ وَأَنْ",
  "وَالثَّانِ لَا يُسْقِطُهُ لَكِنْ يَصِفْ\nأَوْصَافَهُ بِمَا بِهِ لَا يَنْعَرِفْ",
  "وَمَا يُخَالِفْ ثِقَةٌ فِيهِ المَلَا\nفَالشَّاذُ وَالمَقْلُوبُ قِسْمَانِ تَلَا",
  "إِبْدَالُ رَاوٍ مَا بِرَاوٍ قِسْمُ\nوَقَلْبُ إِسْنَادٍ لِمَتْنٍ قِسْمُ",
  "وَالفَرْدُ مَا قَيَّدْتَهُ بِثِقَةِ\nأَوْ جَمْعٍ أَوْ قَصْرٍ عَلَى رِوَايَةِ",
  "وَمَا بِعِلَّةٍ غُمُوضٍ أَوْ خَفَا\nمُعَلَّلٌ عِنْدَهُمُ قَدْ عُرِفَا",
  "وَذُو اخْتِلَافِ سَنَدٍ أَوْ مَتْنِ\nمُضْطَرِبٌ عِنْدَ أُهَيْلِ الفَنِّ",
  "وَالمُدْرَجَاتُ فِي الحَدِيثِ مَا أَتَتْ\nمِنْ بَعْضِ أَلْفَاظِ الرُّوَاةِ اتَّصَلَتْ",
  "وَمَا رَوَى كُلُّ قَرِينٍ عَنْ أَخِهْ\nمُدَبَّجٌ فَاعْرِفْهُ حَقًّا وَانْتَخِهْ",
  "مُتَّفِقٌ لَفْظًا وَخَطًّا مُتَّفِقْ\nوَضِدُّهُ فِيمَا ذَكَرْنَا المُفْتَرِقْ",
  "مُؤْتَلِفٌ مُتَّفِقُ الخَطِّ فَقَطْ\nوَضِدُّهُ مُخْتَلِفٌ فَاخْشَ الغَلَطْ",
  "وَالمُنْكَرُ الفَرْدُ بِهِ رَاوٍ غَدَا\nتَعْدِيلُهُ لَا يَحْمِلُ التَّفَرُّدَا",
  "مَتْرُوكُهُ مَا وَاحِدٌ بِهِ انْفَرَدْ\nوَأَجْمَعُوا لِضَعْفِهِ فَهْوَ يُرَدْ",
  "وَالكَذِبُ المُخْتَلَقُ المَصْنُوعُ\nعَلَى النَّبِي فَذَلِكَ المَوْضُوعُ",
  "وَقَدْ أَتَتْ كَالجَوْهَرِ المَكْنُونِ\nسَمَّيْتُهَا مَنْظُومَةَ البَيْقُونِي",
  "فَوْقَ الثَّلَاثِينَ بِأَرْبَعٍ أَتَتْ\nأَبْيَاتُهَا ثُمَّ بِخَيْرٍ خُتِمَتْ"
 ];
 const normalizeSearch=value=>window.zadNormalizeArabicSearch?window.zadNormalizeArabicSearch(value):String(value||'').normalize('NFKC').replace(/[\\u064B-\\u065F\\u0670\\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
 const filterMatnVerses=(items,query)=>{const q=normalizeSearch(query);return items.map((text,index)=>({text,index})).filter(item=>!q||normalizeSearch(item.text).includes(q));};
 window.zadFilterMatnVerses=filterMatnVerses;
 const root=document.getElementById('zad-matn-reader');
 if(!root)return;
 const style=document.createElement('style');
 style.textContent=`
  .zad-matn-reader-panel{margin-top:18px;padding:16px;background:#17140e;border:1px solid #8a6b35;border-radius:16px;color:#f4ead2}
  .zad-matn-reader-head,.zad-matn-reader-controls,.zad-matn-reader-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .zad-matn-reader-head h3{margin:0;color:#f0d58b;font-size:21px}
  .zad-matn-reader-meta,.zad-matn-reader-source,.zad-matn-progress{color:#d4c7aa;font-size:13px}
  .zad-matn-reader-source{margin:12px 0}
  .zad-matn-reader-controls{justify-content:flex-start;margin:12px 0}
  .zad-matn-search{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #8a6b35;border-radius:10px;background:#211c13;color:#f5ecd9;font:inherit}
  .zad-matn-search-count{margin:7px 2px;color:#d4c7aa;font-size:13px}
  .zad-matn-reader-controls button,.zad-matn-reader-nav button,.zad-matn-close{padding:9px 14px;border:1px solid #9c7a3b;border-radius:10px;background:#302514;color:#f6e5b7}
  .zad-matn-reader-nav button:disabled{opacity:.45}
  .zad-matn-verses{display:grid;gap:8px;max-height:65vh;overflow:auto;padding:3px}
  .zad-matn-verse{white-space:pre-line;text-align:center;line-height:2.05;padding:14px 10px;border:1px solid #574526;border-radius:12px;background:#211c13;color:#f5ecd9;font-family:serif}
  .zad-matn-verse.is-current{border-color:#e3bd67;background:#342817;box-shadow:0 0 0 1px #e3bd67}
  .zad-matn-reader-link{display:inline-block;margin-top:12px;color:#f0d58b}
  @media(max-width:480px){.zad-matn-reader-panel{padding:11px}.zad-matn-verse{line-height:1.9;padding:12px 7px}}
 `;
 document.head.append(style);
 const storageKey='zad-matn-progress-v1';
 const readPosition=()=>{try{const n=Number(localStorage.getItem(storageKey));return Number.isInteger(n)&&n>=0&&n<verses.length?n:0}catch(_){return 0}};
 let current=readPosition(),fontSize=25,searchQuery='';
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
 function render(){
  root.replaceChildren();
  const panel=make('section','zad-matn-reader-panel');
  const head=make('div','zad-matn-reader-head');
  const heading=make('div','');heading.append(make('h3','', 'المنظومة البيقونية'),make('p','zad-matn-reader-meta','عمر بن محمد البيقوني • مصطلح الحديث • ٣٤ بيتاً'));
  const close=make('button','zad-matn-close','إغلاق القارئ');close.type='button';close.addEventListener('click',()=>{root.hidden=true;});
  head.append(heading,close);
  const notice=make('p','zad-matn-reader-source','نصّ المنظومة من نسخة منشورة حققها د. عبد المحسن القاسم على 16 نسخة خطية. أُدرج المتن دون الشروح والحواشي؛ وتبقى مراجعة الإدراج داخل التطبيق مطلوبة.');
  const controls=make('div','zad-matn-reader-controls');
  const smaller=make('button','','A−'),larger=make('button','','A+');
  smaller.type=larger.type='button';smaller.setAttribute('aria-label','تصغير الخط');larger.setAttribute('aria-label','تكبير الخط');
  smaller.addEventListener('click',()=>{fontSize=Math.max(18,fontSize-2);render()});
  larger.addEventListener('click',()=>{fontSize=Math.min(36,fontSize+2);render()});
  controls.append(smaller,larger);
  const search=make('input','zad-matn-search');search.type='search';search.placeholder='ابحث داخل أبيات المنظومة…';search.setAttribute('aria-label','البحث داخل أبيات البيقونية');search.value=searchQuery;
  const searchCount=make('p','zad-matn-search-count','');
  const list=make('div','zad-matn-verses');
  const filtered=filterMatnVerses(verses,searchQuery);
  searchCount.textContent='نتائج البحث: '+filtered.length+' من '+verses.length;
  search.addEventListener('input',()=>{searchQuery=search.value;const found=filterMatnVerses(verses,searchQuery);searchCount.textContent='نتائج البحث: '+found.length+' من '+verses.length;const visible=new Set(found.map(x=>x.index));Array.from(list.children).forEach((node,index)=>{node.hidden=!visible.has(index)});});
  verses.forEach((verse,index)=>{
   const item=make('button','zad-matn-verse',verse);
   item.type='button';item.style.fontSize=fontSize+'px';item.setAttribute('aria-label','البيت '+(index+1));
   if(index===current){item.classList.add('is-current');item.setAttribute('aria-current','true')}
   item.addEventListener('click',()=>{current=index;try{localStorage.setItem(storageKey,String(current))}catch(_){}render()});
   list.append(item);
  });
  const progress=make('p','zad-matn-progress','موضع القراءة المحفوظ: البيت '+(current+1)+' من '+verses.length);
  const nav=make('div','zad-matn-reader-nav');
  const previous=make('button','','السابق'),next=make('button','','التالي');
  previous.type=next.type='button';previous.disabled=current===0;next.disabled=current===verses.length-1;
  previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  nav.append(previous,next);
  const source=make('a','zad-matn-reader-link','مراجعة النص وبيانات التحقيق في المقرأة');source.href='https://maqraah.net/corpus/library/28/?lang=ar';source.target='_blank';source.rel='noopener noreferrer';
  panel.append(head,notice,controls,search,searchCount,list,progress,nav,source);root.append(panel);root.hidden=false;
  list.children[current]?.scrollIntoView({block:'center',behavior:'smooth'});
 }
 function move(delta){current=Math.max(0,Math.min(verses.length-1,current+delta));try{localStorage.setItem(storageKey,String(current))}catch(_){}render()}
 window.zadOpenMatnReader=(name)=>{if(name!=='البيقونية')return;current=readPosition();render()};
})();