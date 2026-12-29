(()=> {
 'use strict';
 const $=id=>document.getElementById(id);
 const audioScholars=[
  {id:'samir-mustafa',name:'الشيخ سمير مصطفى',note:'القناة الرسمية للشيخ تحيل إلى قنواتها المعتمدة. كما يوجد أرشيف مستقل غير رسمي يضم فهارس صوتية؛ لا يُنسب إلى الشيخ ولا يُضمّن مشغّله قبل التحقق من الإذن.',audioQuality:'لم تُقَس الجودة تقنياً بعد — لا نعتمد وصف «صوت واضح» قبل اختبار العينة.',collections:[{label:'قناة بودكاست تحمل اسم الشيخ سمير مصطفى — Apple Podcasts يعرض 257 حلقة واسم الشيخ ضمن بيانات المنشئ؛ فتح خارجي فقط دون ادعاء تحقق مستقل من الهوية',url:'https://podcasts.apple.com/ie/podcast/%D9%82%D9%86%D8%A7%D8%A9-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D8%B3%D9%85%D9%8A%D8%B1-%D9%85%D8%B5%D8%B7%D9%81%D9%8A/id1792869752'},{label:'أرشيف صوتي مستقل غير رسمي — يذكر 560 محاضرة في 23 سلسلة؛ فتح خارجي فقط',url:'https://samirmoustafa.com/audio'},{label:'قناة الصوتيات الرسمية على تيليغرام',url:'https://t.me/sotyaat_samir'},{label:'قناة صوتيات الشيخ سمير مصطفى — قناة تعرّف نفسها بأنها رسمية',url:'https://t.me/media_samir'},{label:'سلسلة عقائد البلاء — فهرس صوتي رسمي',url:'https://t.me/sotyaat_samir/44'},{label:'خطبة العقيدة الثانية — الله الغفور',url:'https://t.me/sotyaat_samir/49'},{label:'فهرس سلسلة صوتية موصى بها من القناة الرسمية',url:'https://t.me/sotyaat_samir/222'},{label:'السيرة النبوية',url:'https://samirmoustafa.com/audio/audio-seerah'},{label:'المعارك الكبرى — 32 محاضرة',url:'https://samirmoustafa.com/audio/audio-maarik'},{label:'موسوعة الخطب المنبرية — 134 محاضرة',url:'https://samirmoustafa.com/audio/audio-khutab'},{label:'شرح كتاب الفوائد — 41 محاضرة',url:'https://samirmoustafa.com/audio/audio-fawaid'},{label:'تزكية النفس — 47 محاضرة',url:'https://samirmoustafa.com/audio/audio-tazkiya'},{label:'العقيدة والتوحيد — 23 محاضرة',url:'https://samirmoustafa.com/audio/audio-aqeeda'}],tracks:[{title:'أسيد بن حضير وعلاقته بكتاب الله',series:'القناة الرسمية على SoundCloud — مشغّل مضمّن ومسموح من إعدادات المنصة',duration:'8 دقائق و39 ثانية',url:'https://soundcloud.com/shsamirmostafa/bpsiflycy4jn',mode:'external',soundcloudTrackId:'1074636370'},{title:'عينة صوتية منشورة بالقناة الرسمية',series:'منشور صوتي من القناة الرسمية على Telegram',duration:'المدة غير مثبتة في المعاينة',url:'https://t.me/sh_samirmostafa/17368',mode:'external',telegramPost:'sh_samirmostafa/17368'},{title:'السيرة النبوية (01- أهمية دراسة السيرة)',series:'أرشيف مستقل غير رسمي — السيرة النبوية',duration:'ساعة و24 دقيقة',url:'https://samirmoustafa.com/audio/5f932ead-bfbc-4832-b7d0-95a3409207c7',mode:'external'},{title:'مسجد الهداية (علاج الفتور)',series:'أرشيف مستقل غير رسمي — محاضرات مسجد الهداية',duration:'ساعة و35 دقيقة',url:'https://samirmoustafa.com/audio/c66a0106-8a98-47b6-93a3-e26a6b55693d',mode:'external'},{title:'شرح كتاب الفوائد (الافتقار إلى الله)',series:'أرشيف مستقل غير رسمي — شرح كتاب الفوائد',duration:'ساعة و26 دقيقة',url:'https://samirmoustafa.com/audio/5804b958-2801-4570-bff9-6a7cec390347',mode:'external'},{title:'شرح كتاب الفوائد (الغفلة)',series:'شرح كتاب الفوائد',duration:'ساعة و29 دقيقة',url:'https://samirmoustafa.com/audio/2de44df4-cbf7-49ff-8986-b8720b817857',mode:'external'},{title:'شرح كتاب الفوائد (محاسبة النفس 1)',series:'شرح كتاب الفوائد',duration:'ساعة و13 دقيقة',url:'https://samirmoustafa.com/audio/6fe43f10-4ff4-4ac8-9ecb-3df65a5be758',mode:'external'},{title:'مسجد الهداية (أصول في المحن)',series:'محاضرات مسجد الهداية',duration:'ساعة و28 دقيقة',url:'https://samirmoustafa.com/audio/b8c05674-05f7-446d-8c04-99585ff7ecdd',mode:'external'},{title:'نهاوند (فتح الفتوح)',series:'أرشيف مستقل غير رسمي — المعارك الكبرى',duration:'56 دقيقة',url:'https://samirmoustafa.com/audio/9da49bc3-06c6-4fef-95fb-c675142d17bf',mode:'external'},{title:'حقيقة الرضا ومن أين ينشأ؟',series:'محاضرات منشورة على القناة الرسمية في YouTube',duration:'26 دقيقة و5 ثوانٍ',url:'https://www.youtube.com/watch?v=NynTjmmYIlg',youtubeId:'NynTjmmYIlg'},{title:'السيرة النبوية (01) — أهمية دراسة السيرة',series:'سلسلة السيرة النبوية — القناة الرسمية',duration:'ساعة و23 دقيقة و38 ثانية',url:'https://www.youtube.com/watch?v=C5x-iy8BcR0',youtubeId:'C5x-iy8BcR0'},{title:'تفسير سورة قريش',series:'تفسير السور القصار — القناة الرسمية',duration:'44 دقيقة و32 ثانية',url:'https://www.youtube.com/watch?v=k7qnc5U8Jos',youtubeId:'k7qnc5U8Jos'},{title:'مشاعر الموت',series:'محاضرات منشورة على القناة الرسمية',duration:'51 دقيقة و38 ثانية',url:'https://www.youtube.com/watch?v=pr-keWOH3yE',youtubeId:'pr-keWOH3yE'}],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@samirmoustafa'},{label:'أرشيف صوتي مستقل غير رسمي — 560 محاضرة بحسب الموقع',url:'https://samirmoustafa.com/audio'},{label:'تيليغرام الرسمي',url:'https://t.me/sh_samirmostafa'},{label:'عينة صوتية منشورة بالقناة الرسمية',url:'https://t.me/s/sh_samirmostafa/17377'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/shsamirmostafa'},{label:'قناة الصوتيات على تيليغرام',url:'https://t.me/sotyaat_samir'}],soundcloudTracks:[{title:'الجاهلية',url:'https://soundcloud.com/shsamirmostafa/4lboubavdd1s'},{title:'أسيد بن حضير وعلاقته بكتاب الله عز وجل',url:'https://soundcloud.com/shsamirmostafa/bpsiflycy4jn'},{title:'آخر أنفاس سعد بن معاذ',url:'https://soundcloud.com/shsamirmostafa/eigzkurbl5gj'},{title:'حقيقة الرضا ومن أين ينشأ؟',url:'https://soundcloud.com/shsamirmostafa/alreda_samir'}]},
  {id:'abu-ishaq-al-huwaini',name:'الشيخ أبو إسحاق الحويني',note:'قناة يوتيوب الرسمية (Official Artist Channel) تعرض محاضرات كاملة. أضيف رابط الإذاعة الرسمية من الموقع الذي يحتوي على مشغّل البث المباشر.',collections:[{label:'أرشيف الطريق إلى الله — صفحة المحاضر وسلاسل صوتية متعددة؛ فتح خارجي فقط لأن مشغّل الموقع لم يُختبر داخل زاد الخير',url:'https://way2allah.com/khotab-audio-17.htm'}],audioQuality:'المواد منشورة من القناة الرسمية؛ لم يُجرَ قياس فني لمعدل البت أو نقاء المصدر.',tracks:[{title:'إذاعة الشيخ الحويني — البث الإذاعي المستمر',series:'الموقع الرسمي للمؤسسة — مشغّل الإذاعة الأصلي',duration:'بث إذاعي متواصل',url:'https://www.alhuwayni.com/',mode:'external',liveRadio:true,externalLinkLabel:'فتح إذاعة الشيخ الحويني الرسمية خارج زاد الخير'},{title:'أسباب استجابة الدعاء',series:'القناة الرسمية على SoundCloud — مشغّل SoundCloud المضمّن',duration:'ساعة و3 دقائق و16 ثانية',url:'https://soundcloud.com/alhuwayni/sjmxlkjumuw6',mode:'external',soundcloudTrackId:'2233596467'},{title:'المسافة بين الرجل وامرأته',series:'محاضرات مختارة — القناة الرسمية',duration:'ساعتان و41 دقيقة و12 ثانية',url:'https://www.youtube.com/watch?v=2OzTojifo78',youtubeId:'2OzTojifo78'},{title:'الموعظة الشهيرة: محنة الدين والدنيا',series:'محاضرات مختارة — القناة الرسمية',duration:'31 دقيقة و34 ثانية',url:'https://www.youtube.com/watch?v=Iz1Eh7k-q94',youtubeId:'Iz1Eh7k-q94'},{title:'ليلة في بيت النبي ﷺ',series:'محاضرات مختارة — القناة الرسمية',duration:'ساعتان ودقيقتان وثانيتان',url:'https://www.youtube.com/watch?v=M7UfYdagATY',youtubeId:'M7UfYdagATY'},{title:'الحكمة في التعامل مع الناس',series:'محاضرات مختارة — القناة الرسمية',duration:'ساعة و7 ثوانٍ',url:'https://www.youtube.com/watch?v=ul1bG2whHuk',youtubeId:'ul1bG2whHuk'},{title:'ادفع بالتي هي أحسن',series:'محاضرات مختارة — القناة الرسمية',duration:'32 دقيقة و3 ثوانٍ',url:'https://www.youtube.com/watch?v=ogQFz4PkVaU',youtubeId:'ogQFz4PkVaU'},{title:'مقطع من القناة الرسمية — منشور 58862',series:'مقاطع قصيرة على تيليغرام',duration:'55 ثانية',url:'https://t.me/Alheweny/58862',mode:'external'},{title:'مقطع من القناة الرسمية — منشور 58863',series:'مقاطع قصيرة على تيليغرام',duration:'دقيقة وثانيتان',url:'https://t.me/Alheweny/58863',mode:'external'},{title:'كيف تعامل ابنك تارك الصلاة؟',series:'مقطع رسمي قصير على تيليغرام',duration:'46 ثانية',url:'https://t.me/Alheweny/58864',mode:'external'},{title:'كن كهؤلاء (سعد بن أبي وقاص)',series:'ملف صوتي منشور في القناة الرسمية على تيليغرام',duration:'المدة غير ظاهرة في صفحة النشر',url:'https://t.me/Alheweny/58872',mode:'external',telegramPost:'Alheweny/58872'}],sources:[{label:'قناة يوتيوب الرسمية — Official Artist Channel',url:'https://www.youtube.com/@AlHuwayni'},{label:'تيليغرام الرسمي',url:'https://t.me/s/Alheweny'},{label:'ساوند كلاود الرسمي',url:'https://soundcloud.com/alhuwayni'},{label:'الموقع الرسمي للمؤسسة',url:'https://www.alhuwayni.com'},{label:'أرشيف إسلام ويب الخارجي — 865 مادة؛ مشغّل الموقع الأصلي',url:'https://audio.islamweb.net/audio/lectures/452',externalOnly:true}]},
  {id:'mahmoud-shaaban',name:'الشيخ محمود شعبان',note:'قناة يوتيوب موثقة (Verified) تعرّف نفسها بأنها القناة الرسمية للدكتور محمود شعبان. المشغّل يعرض الفيديو من YouTube مباشرة دون تنزيل أو إعادة استضافة.',tracks:[{title:'رمضان يصنعك',series:'لقاء منشور على القناة الرسمية الموثقة',duration:'34 دقيقة و50 ثانية',url:'https://www.youtube.com/watch?v=ByT2Xa1TgRY',youtubeId:'ByT2Xa1TgRY'},{title:'حكم خدمة المرأة في بيت زوجها',series:'لقاء منشور على القناة الرسمية الموثقة',duration:'ساعة و18 دقيقة و31 ثانية',url:'https://www.youtube.com/watch?v=vekGK6HA048',youtubeId:'vekGK6HA048'}],sources:[{label:'قناة يوتيوب الرسمية الموثقة',url:'https://www.youtube.com/@Dr.Mahmoud_Shaban'}]},
  {id:'abdulaziz-al-turaifi',name:'الشيخ عبد العزيز الطريفي',note:'قناة تيليغرام تصرّح بأنها القناة الرسمية للشيخ، وتحتوي منشورات صوتية. جودة التسجيلات لم تُختبر بعد.',collections:[{label:'بودكاست مشروع المنار الهادي — Apple Podcasts يعرض 571 حلقة منسوبة للشيخ؛ أرشيف المشروع وليس قناة رسمية مؤكدة من الشيخ',url:'https://podcasts.apple.com/bo/podcast/%D8%A8%D9%88%D8%AF%D9%83%D8%A7%D8%B3%D8%AA-%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2-%D8%A7%D9%84%D8%B7%D8%B1%D9%8A%D9%81%D9%8A/id1642216668?l=en-GB'},{label:'صفحة الناشر على RedCircle — تعرض مشغّل الحلقات الأصلي؛ فتح خارجي فقط ولم نثبت تقدّم التشغيل داخل زاد الخير',url:'https://redcircle.com/shows/altarefe11'}],audioQuality:'لم تُقَس الجودة تقنياً بعد — يلزم فحص عينة قبل اعتمادها كتسجيل واضح.',tracks:[{title:'استعن بالله — تركيا',series:'بودكاست مشروع المنار الهادي على RedCircle — مشغّل الناشر الأصلي',duration:'38 دقيقة و34 ثانية',url:'https://redcircle.com/shows/altarefe11/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d',redcircleEmbedUrl:'https://redcircle.com/embedded-player/sh/2d1b47c8-4caa-443b-8e55-373c550df947/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d'},{title:'من أشراط الساعة: ظهور الزنا والتعري في النساء',series:'مقطع صوتي منشور بالقناة الرسمية',duration:'4 دقائق و56 ثانية',url:'https://t.me/abdulazizatarefe/12735',mode:'external',telegramPost:'abdulazizatarefe/12735'}],sources:[{label:'تيليغرام الرسمي',url:'https://t.me/abdulazizatarefe'},{label:'أرشيف المنشورات الصوتية الرسمية',url:'https://t.me/s/abdulazizatarefe'},{label:'أرشيف إسلام ويب الخارجي — 484 مادة؛ فتح على الموقع فقط',url:'https://audio.islamweb.net/audio/lectures/2102',externalOnly:true}]},
  {id:'khalid-al-fulaij',name:'الشيخ خالد الفليج',note:'قناة الشيخ وخدمة فتاوى الفليج الرسمية المعتمدة. أضيفت دروس محددة من قناة الشيخ نفسها، مع مشغّل YouTube الرسمي.',tracks:[{title:'أحكام الشتاء | لفضيلة الشيخ خالد الفليج',series:'خدمة فتاوى الفليج الرسمية المعتمدة — بث فقيه الأصلي',duration:'18 دقيقة و32 ثانية',url:'https://faqieh.com/ar/media/409021',pageEmbedUrl:'https://faqieh.com/ar/media/409021',audioUrl:'https://files.faqieh.com/ojsa665a56gzzht65sqodnqm9uny'},{title:'الدرس 26 | أنواع الشفاعة وشروطها وإخراج الموحدين من النار',series:'شرح سلم الوصول — القناة الرسمية',duration:'30 دقيقة و52 ثانية',url:'https://www.youtube.com/watch?v=OPlhZ-Ql0gM',youtubeId:'OPlhZ-Ql0gM'},{title:'الدرس 25 | الصراط وأوصافه والجنة والنار وحوض النبي ﷺ',series:'شرح سلم الوصول — القناة الرسمية',duration:'29 دقيقة و18 ثانية',url:'https://www.youtube.com/watch?v=ELJRGg7iJgg',youtubeId:'ELJRGg7iJgg'},{title:'الدرس 24 | أهوال يوم القيامة وتطاير الصحف والموازين',series:'شرح سلم الوصول — القناة الرسمية',duration:'25 دقيقة و47 ثانية',url:'https://www.youtube.com/watch?v=7kMwRhh9ivU',youtubeId:'7kMwRhh9ivU'},{title:'الدرس 1 | شرح رسالة مفيد المستفيد في كفر تارك التوحيد',series:'خدمة فتاوى الفليج الرسمية المعتمدة',duration:'51 دقيقة و13 ثانية',url:'https://www.youtube.com/watch?v=36wLvewVHtY',youtubeId:'36wLvewVHtY'}],sources:[{label:'يوتيوب الرسمي',url:'https://www.youtube.com/@SHKALED1'},{label:'خدمة فتاوى الفليج الرسمية المعتمدة',url:'https://t.me/SH_KALED'},{label:'قائمة شرح العقيدة الواسطية على قناة الشيخ الرسمية — 29 درساً مفهرساً',url:'https://www.youtube.com/playlist?list=PL61DFQ-pVwjrBBw0qR2dG0w1YRioEoddQ'}]},
  {id:'abbas-battawi',name:'الشيخ عباس بتاوي رحمه الله',note:'عُثر على مادتين صوتيتين باسمه في موقع نداء الإسلام، وصفحتا المصدر توفران تشغيلهما من الموقع الأصلي. لم يثبت إذن تضمين ملفات الصوت في تطبيق خارجي؛ لذلك نوجّه المستخدم إلى المصدر نفسه دون hotlink أو إعادة استضافة.',tracks:[{title:'وقفات مع مغسل الأموات',series:'مادة صوتية في أرشيف نداء الإسلام',duration:'ساعة و30 دقيقة و49 ثانية',url:'https://www.islam-call.com/lesson/3886/okft-maa-mghsl-lamot',audioUrl:'https://www.islam-call.com/audio/series/3886/alamwat-1.mp3',mode:'external'},{title:'قصص وعبر لبعض الموتى',series:'مادة صوتية في أرشيف نداء الإسلام',duration:'ساعة و7 دقائق و28 ثانية',url:'https://www.islam-call.com/lesson/4337/kss-o-aabr-lbaad-lmot',audioUrl:'https://www.islam-call.com/audio/series/4337/kasswaebrlbadalmwta.mp3',mode:'external'}],sources:[{label:'أرشيف نداء الإسلام — صفحة المحاضر',url:'https://www.islam-call.com/author/361/abas-bin-gamal-btawe'},{label:'أرشيف إسلام ويب الخارجي — 5 مواد؛ فتح على الموقع فقط',url:'https://audio.islamweb.net/audio/lectures/2321',externalOnly:true}]}
 ];
 const matnItems=[
  {name:'الأصول الثلاثة',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/2842662/',sourceLabel:'إسلام هاوس — نسخة عربية',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'القواعد الأربع',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/497019',sourceLabel:'إسلام هاوس — نسخة عربية',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'العقيدة الواسطية',category:'العقيدة',sourceUrl:'https://islamhouse.com/ar/books/1880/',sourceLabel:'إسلام هاوس — نسخة محققة',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'الأربعون النووية',category:'الحديث',sourceUrl:'https://islamhouse.com/ar/books/5271',sourceLabel:'إسلام هاوس — النص والملفات',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'البيقونية',category:'الحديث',sourceUrl:'https://ar.wikisource.org/wiki/البيقونية',sourceLabel:'ويكي مصدر — نص المنظومة',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'تحفة الأطفال',category:'التجويد',sourceUrl:'https://islamhouse.com/ar/books/2101',sourceLabel:'إسلام هاوس — نسخ محققة',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'المقدمة الجزرية',category:'التجويد',sourceUrl:'https://quranpedia.net/book/254',sourceLabel:'موسوعة قرآنية — النص ومقارنة المطبوع',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'الآجرومية',category:'اللغة',sourceUrl:'https://ar.wikisource.org/wiki/ملف:الآجرومية.pdf',sourceLabel:'ويكي مصدر — نص تراثي؛ حقوق الطبعة تحتاج تحقق',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'ألفية ابن مالك',category:'اللغة',sourceUrl:'https://islamhouse.com/ar/books/2794460/',sourceLabel:'إسلام هاوس — طبعات محققة',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'متن ابن عاشر',category:'الفقه',sourceUrl:'https://walidshawish.com/الفِقْه-المالكي/متن-ابن-عاشر/',sourceLabel:'مشروع إحياء المتون العملية',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'},
  {name:'رسالة ابن أبي زيد القيرواني',category:'الفقه',sourceUrl:'https://ar.wikisource.org/wiki/ملف:متن_الرسالة_لابن_أبي_زيد_القيرواني.pdf',sourceLabel:'ويكي مصدر — نص تراثي؛ حقوق الطبعة تحتاج تحقق',rightsStatus:'اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة هذه الطبعة'}
 ];
 const audioGrid=$('zad-audio-scholars'),audioSearch=$('zad-audio-search'),audioNotice=$('zad-audio-notice'),audioDetail=$('zad-audio-detail');
 const matnList=$('zad-matn-list'),matnSearch=$('zad-matn-search'),matnFilter=$('zad-matn-filter'),matnStorageStatus=$('zad-matn-storage-status'),matnResultStatus=$('zad-matn-result-status');
 const savedKey='zad-library-bookmarks-v1';
 let activeAudioNetworkListeners=[];
 const clearAudioNetworkListeners=()=>{activeAudioNetworkListeners.forEach(([type,handler])=>window.removeEventListener(type,handler));activeAudioNetworkListeners=[];};
 let memorySaved=[],memoryFallbackActive=false,storageAvailable=true;
 const readSaved=()=>{
  if(memoryFallbackActive)return [...memorySaved];
  try{
   const value=JSON.parse(localStorage.getItem(savedKey)||'[]');
   memorySaved=Array.isArray(value)?value.filter(x=>typeof x==='string'):[];
   storageAvailable=true;
   return [...memorySaved];
  }catch(_){
   storageAvailable=false;memoryFallbackActive=true;
   return [...memorySaved];
  }
 };
 const writeSaved=x=>{
  memorySaved=[...new Set(x.filter(value=>typeof value==='string'))];
  try{
   localStorage.setItem(savedKey,JSON.stringify(memorySaved));
   storageAvailable=true;memoryFallbackActive=false;
   return true;
  }catch(_){
   storageAvailable=false;memoryFallbackActive=true;
   return false;
  }
 };
 const normalizeSearchText=value=>String(value||'').normalize('NFKD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/ـ/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase().replace(/\s+/g,' ').trim();
 function safeSourceUrl(value){
  const parsed=new URL(value);
  if(parsed.protocol!=='https:'||parsed.username||parsed.password)throw new Error('رابط المصدر غير آمن أو غير مدعوم');
  return parsed.href;
 }
 function safeFaqiehPageUrl(value){
  const parsed=new URL(safeSourceUrl(value));
  if(parsed.hostname!=='faqieh.com'||!/^\/ar\/media\/\d+$/.test(parsed.pathname))throw new Error('صفحة مشغّل فقيه غير معتمدة');
  return parsed.href;
 }
 function safeRedCircleEmbedUrl(value){
  const parsed=new URL(safeSourceUrl(value));
  const uuid='[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}';
  if(parsed.hostname!=='redcircle.com'||!new RegExp('^/embedded-player/sh/'+uuid+'/ep/'+uuid+'
  const parsed=new URL(safeSourceUrl(value));
  const islamCall=parsed.hostname==='www.islam-call.com'&&/^\/audio\/series\/(?:3886|4337)\/[a-z0-9_-]+\.mp3$/i.test(parsed.pathname);
  const faqieh=parsed.hostname==='files.faqieh.com'&&parsed.pathname==='/ojsa665a56gzzht65sqodnqm9uny';
  if(!islamCall&&!faqieh)throw new Error('رابط البث الصوتي غير معتمد');
  return parsed.href;
 }
 function makeLink(label,url){
  const link=document.createElement('a');link.href=safeSourceUrl(url);link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;link.className='zad-library-source';return link;
 }
 function renderScholars(){
  if(!audioGrid)return;
  const q=normalizeSearchText(audioSearch?.value);
  audioGrid.replaceChildren();
  audioScholars.filter(x=>{
   const searchable=[x.name,x.note,x.audioQuality,...(x.collections||[]).map(item=>item.label+' '+item.url),...(x.tracks||[]).map(item=>item.title+' '+item.series),...(x.sources||[]).map(item=>item.label+' '+item.url)];
   return !q||searchable.some(value=>normalizeSearchText(value).includes(q));
  }).forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sources?'روابط مصادر متاحة — جودة التسجيلات قيد الفحص':'قيد التثبت — لا يوجد مصدر معتمد بعد';
   card.append(title,note,status);card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>openScholar(x));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openScholar(x)}});audioGrid.append(card);
  });
  if(audioNotice)audioNotice.textContent='نربط بالمصادر الأصلية للاستماع الخارجي. لا نستضيف التسجيلات ولا نعيد نشرها دون إذن واضح.';
 }
 function openScholar(scholar){
  if(!audioDetail)return;
  clearAudioNetworkListeners();
  audioGrid.hidden=true;if(audioSearch)audioSearch.hidden=true;if(audioNotice)audioNotice.hidden=true;
  audioDetail.replaceChildren();audioDetail.hidden=false;
  const back=document.createElement('button');back.type='button';back.textContent='← رجوع إلى فهرس الشيوخ';back.addEventListener('click',()=>{clearAudioNetworkListeners();audioDetail.hidden=true;audioGrid.hidden=false;if(audioSearch)audioSearch.hidden=false;if(audioNotice)audioNotice.hidden=false});
  const title=document.createElement('h3');title.textContent=scholar.name;
  const note=document.createElement('p');note.textContent=scholar.note;
  const section=document.createElement('div');section.className='zad-library-card';section.append(title,note);
  if(scholar.audioQuality){const quality=document.createElement('p');quality.className='zad-library-note';quality.textContent='حالة جودة الصوت: '+scholar.audioQuality;section.append(quality);}
  if(scholar.collections&&scholar.collections.length){
   const collectionHeading=document.createElement('h4');collectionHeading.textContent='المصادر والفهارس الصوتية';section.append(collectionHeading);
   const collectionLabels=document.createElement('div');collectionLabels.className='zad-library-links';
   scholar.collections.forEach(collection=>{const label=document.createElement('p');label.textContent=collection.label+' — فتح المصدر الأصلي خارج زاد الخير.';if(typeof collection.url==='string'&&collection.url.startsWith('https://'))label.append(makeLink('فتح الأرشيف الأصلي',collection.url));collectionLabels.append(label);});
   section.append(collectionLabels);
  }
  if(scholar.tracks&&scholar.tracks.length){
   const heading=document.createElement('h4');heading.textContent='مواد صوتية مفهرسة';section.append(heading);
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.tracks.forEach(track=>{
    const item=document.createElement('article');item.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=track.title;
    const meta=document.createElement('p');meta.textContent=track.series+' • '+track.duration;item.append(name,meta);
    if(track.redcircleEmbedUrl){
     const embedUrl=safeRedCircleEmbedUrl(track.redcircleEmbedUrl);
     const player=document.createElement('iframe');player.src=embedUrl;player.title='مشغّل RedCircle الأصلي: '+track.title;player.loading='lazy';player.referrerPolicy='strict-origin-when-cross-origin';player.setAttribute('width','100%');player.setAttribute('height','190');player.setAttribute('frameborder','0');player.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='تشغيل عبر مشغّل الناشر الأصلي RedCircle؛ التسجيل يبقى على خادم الناشر ولا ننزّله أو نعيد استضافته. يتطلب اتصالاً بالإنترنت، وقد يجمع المشغّل بيانات تقنية للاستماع وفق سياسة RedCircle.';
     const retry=document.createElement('button');retry.type='button';retry.textContent='إعادة تحميل مشغّل الصوت';retry.addEventListener('click',()=>{player.src='about:blank';player.src=embedUrl;hint.textContent='أُعيد تحميل مشغّل المصدر؛ انتظر ظهوره ثم اضغط تشغيل.';});
     const onOffline=()=>{hint.textContent='انقطع اتصال الإنترنت؛ مشغّل RedCircle يحتاج اتصالاً. أعد الاتصال ثم اضغط إعادة تحميل المشغّل.';};
     const onOnline=()=>{hint.textContent='عاد الاتصال بالإنترنت؛ اضغط إعادة تحميل المشغّل ثم تشغيل.';};
     window.addEventListener('offline',onOffline);window.addEventListener('online',onOnline);activeAudioNetworkListeners.push(['offline',onOffline],['online',onOnline]);if(typeof navigator!=='undefined'&&navigator.onLine===false)onOffline();
     player.addEventListener('error',()=>{hint.textContent='تعذر تحميل مشغّل RedCircle. تحقق من الاتصال ثم أعد المحاولة.';});
     item.append(player,hint,retry,makeLink('فتح صفحة الحلقة الأصلية على RedCircle',track.url));
    }else if(track.mode==='external'){
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='التشغيل داخل زاد الخير غير متاح لهذه المادة حالياً؛ يمكنك فتح صفحة المصدر الأصلي من الرابط أدناه. لن ننزّل التسجيل أو نعيد استضافته.';
     if(track.liveRadio===true){
      hint.textContent='هذا بث إذاعي مستمر من الموقع الرسمي. صفحة المؤسسة تحتوي مشغّل الصوت الأصلي، لكن لم نثبت تشغيل البث داخل زاد الخير؛ يمكنك فتح الإذاعة الأصلية عبر الرابط أدناه.';
     }else if(track.pageEmbedUrl){
      hint.textContent='لم نتحقق من رابط صوت مباشر مسموح بتضمينه داخل زاد الخير؛ يمكنك فتح صفحة المادة الأصلية عبر الرابط أدناه.';
     }else if(track.telegramPost&&track.telegramPost.split('/').length===2&&/^[A-Za-z0-9_]+$/.test(track.telegramPost.split('/')[0])&&Number.isSafeInteger(Number(track.telegramPost.split('/')[1]))&&Number(track.telegramPost.split('/')[1])>0){
      hint.textContent='المصدر الرسمي منشور على Telegram، لكن معاينة المنشور لا توفّر مشغّلاً صوتياً داخل زاد الخير؛ يمكنك فتح المنشور الأصلي عبر الرابط أدناه.';
     }else if(track.soundcloudTrackId&&/^\d+$/.test(String(track.soundcloudTrackId))){
      hint.textContent='التسجيل منشور على SoundCloud. شروط المنصة تمنع تجميع محتواها داخل خدمة صوتية مستقلة دون موافقة كتابية مسبقة؛ لذلك لا نضمّن المشغّل، ويبقى الرابط الخارجي الأصلي متاحاً أدناه.';
     }else{
      hint.textContent='لم نتحقق من بث مباشر يمكن تضمينه داخل زاد الخير مع حفظ حقوق المصدر؛ يمكنك فتح صفحة المصدر الأصلي عبر الرابط أدناه.';
     }
     item.append(hint);
     if(typeof track.url==='string'&&track.url.startsWith('https://')){
      const sourceLink=makeLink(track.externalLinkLabel||'فتح صفحة المصدر الأصلي خارج زاد الخير',track.url);
      item.append(sourceLink);
     }
    }else if(track.audioUrl && track.directPlaybackPermissionConfirmed === true){
     const player=document.createElement('audio');player.controls=true;player.preload='none';player.src=safeAudioUrl(track.audioUrl);player.setAttribute('aria-label','مشغّل الصوت: '+track.title);
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent=track.audioUrl.includes('files.faqieh.com')?'تشغيل مباشر من ملف الصوت الذي يقدمه مشغّل فقيه لخدمة فتاوى الفليج. لا تنزيل أو إعادة استضافة، وحقوق التسجيل محفوظة لأصحابها؛ لم نجد تصريحاً صريحاً بإعادة تضمينه في تطبيق آخر، لذلك يبقى الربط تجريبياً على هذا الفرع ولا يُنشر قبل تأكيد الإذن. يتطلب اتصالاً بالإنترنت.':'تشغيل مباشر من خادم أرشيف نداء الإسلام الأصلي؛ لا تنزيل أو تخزين داخل التطبيق. الموقع يعرض رابط تشغيل عاماً، لكن لم نعثر على تصريح مستقل لإعادة تضمينه في تطبيق آخر؛ لذلك يبقى الربط تجريبياً على هذا الفرع ولا يُنشر قبل حسم الإذن. يتطلب اتصالاً بالإنترنت.';
     const onOffline=()=>{hint.textContent='انقطع اتصال الإنترنت؛ أوقف أو أعد تشغيل المادة بعد عودة الاتصال.';};
     const onOnline=()=>{hint.textContent='عاد الاتصال بالإنترنت؛ اضغط تشغيل لمتابعة الاستماع من المصدر الأصلي.';};
     window.addEventListener('offline',onOffline);window.addEventListener('online',onOnline);activeAudioNetworkListeners.push(['offline',onOffline],['online',onOnline]);if(typeof navigator!=='undefined'&&navigator.onLine===false)onOffline();
     player.addEventListener('error',()=>{hint.textContent='تعذر تشغيل الصوت داخل زاد الخير. تحقق من الاتصال ثم أعد المحاولة.';});
     player.addEventListener('playing',()=>{hint.textContent='يعمل التسجيل مباشرة من خادم المصدر الأصلي.';});
     item.append(player,hint);
    }else if(track.audioUrl){
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='المصدر الأصلي يوفّر رابطاً صوتياً، لكن لم يثبت إذن تضمينه في تطبيق آخر. لذلك لا نشغّل الملف مباشرة ولا نعيد استضافته قبل الحصول على موافقة واضحة.';item.append(hint);
    }else if(track.youtubeId&&/^[A-Za-z0-9_-]{11}$/.test(track.youtubeId)){
     const player=document.createElement('iframe');player.src='https://www.youtube.com/embed/'+track.youtubeId+'?playsinline=1&rel=0';player.title='مشغّل YouTube الرسمي: '+track.title;player.loading='lazy';player.referrerPolicy='strict-origin-when-cross-origin';player.setAttribute('width','100%');player.setAttribute('height','220');player.setAttribute('frameborder','0');player.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');player.setAttribute('allowfullscreen','');
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='يتطلب اتصالاً بالإنترنت. التشغيل من مشغّل YouTube الرسمي؛ لا نقوم بتنزيل الفيديو أو إعادة استضافته. إذا تعذر التحميل، أعد المحاولة بعد التحقق من الاتصال.';
     const onOffline=()=>{hint.textContent='انقطع اتصال الإنترنت. لن يعمل مشغّل YouTube دون اتصال؛ أعد الاتصال ثم أعد تحميل المشغّل أو افتح صفحة التسجيل الأصلية.';};
     const onOnline=()=>{hint.textContent='عاد الاتصال بالإنترنت. اضغط تشغيل لإعادة المحاولة.';};
     window.addEventListener('offline',onOffline);window.addEventListener('online',onOnline);activeAudioNetworkListeners.push(['offline',onOffline],['online',onOnline]);if(typeof navigator!=='undefined'&&navigator.onLine===false)onOffline();
     player.addEventListener('error',()=>{hint.textContent='تعذر تحميل مشغّل التسجيل داخل التطبيق. تحقق من الاتصال ثم أعد المحاولة.';});item.append(player,hint);
    }else{
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='التشغيل داخل التطبيق غير متاح لهذه المادة حالياً؛ المصدر لا يوفّر لنا رابط ملف صوتي مباشر تم التحقق منه.';item.append(hint);
    }
    tracks.append(item);
   });
   section.append(tracks);
  }
  if(scholar.soundcloudTracks&&scholar.soundcloudTracks.length){
   const heading=document.createElement('h4');heading.textContent='تسجيلات الشيخ على ساوند كلاود';section.append(heading);
   const notice=document.createElement('p');notice.className='zad-library-note';notice.textContent='روابط المصدر الأصلي فقط حالياً. شروط SoundCloud تقيّد تجميع محتواه داخل خدمات صوتية مستقلة دون موافقة مكتوبة؛ لذلك لا نضمّن مشغّله داخل التطبيق قبل ثبوت الإذن.';section.append(notice);
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.soundcloudTracks.forEach(track=>{
    const parsed=new URL(track.url);
    const pathPrefix='/shsamirmostafa/';const trackSlug=parsed.pathname.startsWith(pathPrefix)?parsed.pathname.slice(pathPrefix.length):'';
    if(parsed.protocol!=='https:'||parsed.hostname!=='soundcloud.com'||! /^[a-z0-9_-]+$/i.test(trackSlug))throw new Error('رابط ساوند كلاود غير معتمد');
    const item=document.createElement('article');item.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=track.title;
    const note=document.createElement('p');note.className='zad-library-note';note.textContent='التشغيل داخل زاد الخير غير متاح لهذه المادة حالياً؛ افتح التسجيل على SoundCloud من المصدر الأصلي. لا نضمّن مشغّله دون موافقة مكتوبة.';item.append(name,note,makeLink('فتح التسجيل الأصلي على SoundCloud',track.url));tracks.append(item);
   });
   section.append(tracks);
  }
  if(scholar.sources&&scholar.sources.length){
   const list=document.createElement('div');list.className='zad-library-links';
   scholar.sources.forEach(source=>{const label=document.createElement('p');label.textContent='المصدر: '+source.label+' — فتح المصدر الأصلي خارج زاد الخير.';if(typeof source.url==='string'&&source.url.startsWith('https://'))label.append(makeLink('فتح المصدر',source.url));list.append(label);});
   if(scholar.sources.some(source=>source.externalOnly)){
    const rightsNote=document.createElement('p');rightsNote.className='zad-library-note';rightsNote.textContent='إسلام ويب يذكر أن المواد الصوتية المرفوعة لديه نُشرت بإذن منتجيها، لكن شروط الموقع تمنع نسخ محتواه أو إعادة نشره أو عرضه أو نقله لأغراض عامة دون موافقة كتابية مسبقة؛ لذلك نفتح مشغّل الموقع الأصلي فقط ولا نضمّن ملفاته داخل زاد الخير.';section.append(rightsNote);
   }
   section.append(list);
  }else{
   const status=document.createElement('p');status.className='zad-library-note';status.textContent='لن نضيف رابطاً أو تسجيلاً حتى نتحقق من هوية القناة ومصدر المادة وحقوق استعمالها.';section.append(status);
  }
  audioDetail.append(back,section);
 }
 function populateMatnCategories(){
  if(!matnFilter)return;
  const current=matnFilter.value||'الكل';
  const categories=[...new Set(matnItems.map(item=>item.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
  const values=['الكل',...categories,'saved'];
  const savedCount=readSaved().filter(name=>matnItems.some(item=>item.name===name)).length;
  const options=values.map(value=>{const option=document.createElement('option');option.value=value;option.textContent=value==='saved'?'المحفوظة ('+savedCount+')':value==='الكل'?'الكل ('+matnItems.length+')':value+' ('+matnItems.filter(item=>item.category===value).length+')';return option;});
  matnFilter.replaceChildren(...options);
  matnFilter.value=values.includes(current)?current:'الكل';
 }
 function renderMatn(){
  if(!matnList)return;
  const q=normalizeSearchText(matnSearch?.value),cat=matnFilter?.value||'الكل',saved=readSaved();
  if(matnStorageStatus)matnStorageStatus.textContent=storageAvailable?'':'تعذّر الحفظ الدائم على هذا الجهاز؛ ستبقى اختياراتك محفوظة مؤقتاً خلال هذه الجلسة فقط.';
  matnList.replaceChildren();
  const filteredMatn=matnItems.filter(x=>(!q||[x.name,x.category,x.sourceLabel,x.sourceUrl,x.rightsStatus].some(value=>normalizeSearchText(value).includes(q)))&&(cat==='الكل'||(cat==='saved'?saved.includes(x.name):x.category===cat)));
  if(matnResultStatus)matnResultStatus.textContent=filteredMatn.length?'عرض '+filteredMatn.length+' من أصل '+matnItems.length+' متن':'لا توجد نتائج مطابقة. جرّب اسماً أو مجالاً أو اسم المصدر.';
  if(!filteredMatn.length){const empty=document.createElement('p');empty.className='zad-library-note zad-matn-empty';empty.textContent='لم نعثر على متن يطابق البحث والتصنيف الحاليين.';empty.setAttribute('role','status');matnList.append(empty);return;}
  filteredMatn.forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),source=document.createElement('span'),actions=document.createElement('div'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   source.textContent=(x.sourceLabel?'المصدر: '+x.sourceLabel:'المصدر قيد التوثيق')+' • '+(x.rightsStatus||'حالة حقوق النسخة غير موثقة');source.className='zad-matn-source';
   info.append(title,category,source);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);const persisted=writeSaved(next);renderMatn();if(!persisted&&matnStorageStatus)matnStorageStatus.textContent='تعذّر الحفظ الدائم على هذا الجهاز؛ ستبقى اختياراتك محفوظة مؤقتاً خلال هذه الجلسة فقط.'});
   actions.className='zad-matn-actions';
   if(x.sourceUrl){
    const readerToggle=document.createElement('button');
    readerToggle.type='button';
    readerToggle.textContent='جرّب القراءة داخل التطبيق';
    readerToggle.setAttribute('aria-expanded','false');
    const readerPanel=document.createElement('section');
    readerPanel.className='zad-matn-reader';
    readerPanel.hidden=true;
    readerToggle.addEventListener('click',()=>{
     if(!readerPanel.hidden){
      readerPanel.hidden=true;
      readerToggle.textContent='جرّب القراءة داخل التطبيق';
      readerToggle.setAttribute('aria-expanded','false');
      return;
     }
     const frame=document.createElement('iframe');
     frame.loading='lazy';
     frame.title='مصدر قراءة '+x.name;
     frame.referrerPolicy='no-referrer';
     frame.setAttribute('sandbox','allow-scripts allow-forms');
     frame.src=safeSourceUrl(x.sourceUrl);
     const note=document.createElement('p');
     note.className='zad-library-note';
     note.textContent='هذه نافذة للمصدر الأصلي وليست نسخة مستضافة من المتن. قد يمنع المصدر العرض المضمّن؛ عندها استعمل رابط فتح المصدر أسفل النافذة.';
     readerPanel.replaceChildren(note,frame,makeLink('إذا لم تظهر القراءة، افتح المصدر الأصلي',x.sourceUrl));
     readerPanel.hidden=false;
     readerToggle.textContent='إغلاق نافذة القراءة';
     readerToggle.setAttribute('aria-expanded','true');
    });
    actions.append(button,readerToggle,makeLink('قراءة النص في المصدر',x.sourceUrl));
    row.append(info,actions,readerPanel);
   }else{
    actions.append(button);
    row.append(info,actions);
   }
   matnList.append(row);
  });
 }
 audioSearch?.addEventListener('input',renderScholars);
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);
 populateMatnCategories();
 renderScholars();renderMatn();
})();,'i').test(parsed.pathname)||parsed.search||parsed.hash)throw new Error('مشغّل RedCircle غير معتمد');
  return parsed.href;
 }
 function safeAudioUrl(value){
  const parsed=new URL(safeSourceUrl(value));
  const islamCall=parsed.hostname==='www.islam-call.com'&&/^\/audio\/series\/(?:3886|4337)\/[a-z0-9_-]+\.mp3$/i.test(parsed.pathname);
  const faqieh=parsed.hostname==='files.faqieh.com'&&parsed.pathname==='/ojsa665a56gzzht65sqodnqm9uny';
  if(!islamCall&&!faqieh)throw new Error('رابط البث الصوتي غير معتمد');
  return parsed.href;
 }
 function makeLink(label,url){
  const link=document.createElement('a');link.href=safeSourceUrl(url);link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;link.className='zad-library-source';return link;
 }
 function renderScholars(){
  if(!audioGrid)return;
  const q=normalizeSearchText(audioSearch?.value);
  audioGrid.replaceChildren();
  audioScholars.filter(x=>{
   const searchable=[x.name,x.note,x.audioQuality,...(x.collections||[]).map(item=>item.label+' '+item.url),...(x.tracks||[]).map(item=>item.title+' '+item.series),...(x.sources||[]).map(item=>item.label+' '+item.url)];
   return !q||searchable.some(value=>normalizeSearchText(value).includes(q));
  }).forEach(x=>{
   const card=document.createElement('article');card.className='zad-library-card';
   const title=document.createElement('h3');title.textContent=x.name;
   const note=document.createElement('p');note.textContent=x.note;
   const status=document.createElement('span');status.className='zad-library-status';status.textContent=x.sources?'روابط مصادر متاحة — جودة التسجيلات قيد الفحص':'قيد التثبت — لا يوجد مصدر معتمد بعد';
   card.append(title,note,status);card.tabIndex=0;card.setAttribute('role','button');card.addEventListener('click',()=>openScholar(x));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openScholar(x)}});audioGrid.append(card);
  });
  if(audioNotice)audioNotice.textContent='نربط بالمصادر الأصلية للاستماع الخارجي. لا نستضيف التسجيلات ولا نعيد نشرها دون إذن واضح.';
 }
 function openScholar(scholar){
  if(!audioDetail)return;
  clearAudioNetworkListeners();
  audioGrid.hidden=true;if(audioSearch)audioSearch.hidden=true;if(audioNotice)audioNotice.hidden=true;
  audioDetail.replaceChildren();audioDetail.hidden=false;
  const back=document.createElement('button');back.type='button';back.textContent='← رجوع إلى فهرس الشيوخ';back.addEventListener('click',()=>{clearAudioNetworkListeners();audioDetail.hidden=true;audioGrid.hidden=false;if(audioSearch)audioSearch.hidden=false;if(audioNotice)audioNotice.hidden=false});
  const title=document.createElement('h3');title.textContent=scholar.name;
  const note=document.createElement('p');note.textContent=scholar.note;
  const section=document.createElement('div');section.className='zad-library-card';section.append(title,note);
  if(scholar.audioQuality){const quality=document.createElement('p');quality.className='zad-library-note';quality.textContent='حالة جودة الصوت: '+scholar.audioQuality;section.append(quality);}
  if(scholar.collections&&scholar.collections.length){
   const collectionHeading=document.createElement('h4');collectionHeading.textContent='المصادر والفهارس الصوتية';section.append(collectionHeading);
   const collectionLabels=document.createElement('div');collectionLabels.className='zad-library-links';
   scholar.collections.forEach(collection=>{const label=document.createElement('p');label.textContent=collection.label+' — فتح المصدر الأصلي خارج زاد الخير.';if(typeof collection.url==='string'&&collection.url.startsWith('https://'))label.append(makeLink('فتح الأرشيف الأصلي',collection.url));collectionLabels.append(label);});
   section.append(collectionLabels);
  }
  if(scholar.tracks&&scholar.tracks.length){
   const heading=document.createElement('h4');heading.textContent='مواد صوتية مفهرسة';section.append(heading);
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.tracks.forEach(track=>{
    const item=document.createElement('article');item.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=track.title;
    const meta=document.createElement('p');meta.textContent=track.series+' • '+track.duration;item.append(name,meta);
    if(track.mode==='external'){
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='التشغيل داخل زاد الخير غير متاح لهذه المادة حالياً؛ يمكنك فتح صفحة المصدر الأصلي من الرابط أدناه. لن ننزّل التسجيل أو نعيد استضافته.';
     if(track.liveRadio===true){
      hint.textContent='هذا بث إذاعي مستمر من الموقع الرسمي. صفحة المؤسسة تحتوي مشغّل الصوت الأصلي، لكن لم نثبت تشغيل البث داخل زاد الخير؛ يمكنك فتح الإذاعة الأصلية عبر الرابط أدناه.';
     }else if(track.pageEmbedUrl){
      hint.textContent='لم نتحقق من رابط صوت مباشر مسموح بتضمينه داخل زاد الخير؛ يمكنك فتح صفحة المادة الأصلية عبر الرابط أدناه.';
     }else if(track.telegramPost&&track.telegramPost.split('/').length===2&&/^[A-Za-z0-9_]+$/.test(track.telegramPost.split('/')[0])&&Number.isSafeInteger(Number(track.telegramPost.split('/')[1]))&&Number(track.telegramPost.split('/')[1])>0){
      hint.textContent='المصدر الرسمي منشور على Telegram، لكن معاينة المنشور لا توفّر مشغّلاً صوتياً داخل زاد الخير؛ يمكنك فتح المنشور الأصلي عبر الرابط أدناه.';
     }else if(track.soundcloudTrackId&&/^\d+$/.test(String(track.soundcloudTrackId))){
      hint.textContent='التسجيل منشور على SoundCloud. شروط المنصة تمنع تجميع محتواها داخل خدمة صوتية مستقلة دون موافقة كتابية مسبقة؛ لذلك لا نضمّن المشغّل، ويبقى الرابط الخارجي الأصلي متاحاً أدناه.';
     }else{
      hint.textContent='لم نتحقق من بث مباشر يمكن تضمينه داخل زاد الخير مع حفظ حقوق المصدر؛ يمكنك فتح صفحة المصدر الأصلي عبر الرابط أدناه.';
     }
     item.append(hint);
     if(typeof track.url==='string'&&track.url.startsWith('https://')){
      const sourceLink=makeLink(track.externalLinkLabel||'فتح صفحة المصدر الأصلي خارج زاد الخير',track.url);
      item.append(sourceLink);
     }
    }else if(track.audioUrl && track.directPlaybackPermissionConfirmed === true){
     const player=document.createElement('audio');player.controls=true;player.preload='none';player.src=safeAudioUrl(track.audioUrl);player.setAttribute('aria-label','مشغّل الصوت: '+track.title);
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent=track.audioUrl.includes('files.faqieh.com')?'تشغيل مباشر من ملف الصوت الذي يقدمه مشغّل فقيه لخدمة فتاوى الفليج. لا تنزيل أو إعادة استضافة، وحقوق التسجيل محفوظة لأصحابها؛ لم نجد تصريحاً صريحاً بإعادة تضمينه في تطبيق آخر، لذلك يبقى الربط تجريبياً على هذا الفرع ولا يُنشر قبل تأكيد الإذن. يتطلب اتصالاً بالإنترنت.':'تشغيل مباشر من خادم أرشيف نداء الإسلام الأصلي؛ لا تنزيل أو تخزين داخل التطبيق. الموقع يعرض رابط تشغيل عاماً، لكن لم نعثر على تصريح مستقل لإعادة تضمينه في تطبيق آخر؛ لذلك يبقى الربط تجريبياً على هذا الفرع ولا يُنشر قبل حسم الإذن. يتطلب اتصالاً بالإنترنت.';
     const onOffline=()=>{hint.textContent='انقطع اتصال الإنترنت؛ أوقف أو أعد تشغيل المادة بعد عودة الاتصال.';};
     const onOnline=()=>{hint.textContent='عاد الاتصال بالإنترنت؛ اضغط تشغيل لمتابعة الاستماع من المصدر الأصلي.';};
     window.addEventListener('offline',onOffline);window.addEventListener('online',onOnline);activeAudioNetworkListeners.push(['offline',onOffline],['online',onOnline]);if(typeof navigator!=='undefined'&&navigator.onLine===false)onOffline();
     player.addEventListener('error',()=>{hint.textContent='تعذر تشغيل الصوت داخل زاد الخير. تحقق من الاتصال ثم أعد المحاولة.';});
     player.addEventListener('playing',()=>{hint.textContent='يعمل التسجيل مباشرة من خادم المصدر الأصلي.';});
     item.append(player,hint);
    }else if(track.audioUrl){
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='المصدر الأصلي يوفّر رابطاً صوتياً، لكن لم يثبت إذن تضمينه في تطبيق آخر. لذلك لا نشغّل الملف مباشرة ولا نعيد استضافته قبل الحصول على موافقة واضحة.';item.append(hint);
    }else if(track.youtubeId&&/^[A-Za-z0-9_-]{11}$/.test(track.youtubeId)){
     const player=document.createElement('iframe');player.src='https://www.youtube.com/embed/'+track.youtubeId+'?playsinline=1&rel=0';player.title='مشغّل YouTube الرسمي: '+track.title;player.loading='lazy';player.referrerPolicy='strict-origin-when-cross-origin';player.setAttribute('width','100%');player.setAttribute('height','220');player.setAttribute('frameborder','0');player.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');player.setAttribute('allowfullscreen','');
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='يتطلب اتصالاً بالإنترنت. التشغيل من مشغّل YouTube الرسمي؛ لا نقوم بتنزيل الفيديو أو إعادة استضافته. إذا تعذر التحميل، أعد المحاولة بعد التحقق من الاتصال.';
     const onOffline=()=>{hint.textContent='انقطع اتصال الإنترنت. لن يعمل مشغّل YouTube دون اتصال؛ أعد الاتصال ثم أعد تحميل المشغّل أو افتح صفحة التسجيل الأصلية.';};
     const onOnline=()=>{hint.textContent='عاد الاتصال بالإنترنت. اضغط تشغيل لإعادة المحاولة.';};
     window.addEventListener('offline',onOffline);window.addEventListener('online',onOnline);activeAudioNetworkListeners.push(['offline',onOffline],['online',onOnline]);if(typeof navigator!=='undefined'&&navigator.onLine===false)onOffline();
     player.addEventListener('error',()=>{hint.textContent='تعذر تحميل مشغّل التسجيل داخل التطبيق. تحقق من الاتصال ثم أعد المحاولة.';});item.append(player,hint);
    }else{
     const hint=document.createElement('p');hint.className='zad-library-note';hint.textContent='التشغيل داخل التطبيق غير متاح لهذه المادة حالياً؛ المصدر لا يوفّر لنا رابط ملف صوتي مباشر تم التحقق منه.';item.append(hint);
    }
    tracks.append(item);
   });
   section.append(tracks);
  }
  if(scholar.soundcloudTracks&&scholar.soundcloudTracks.length){
   const heading=document.createElement('h4');heading.textContent='تسجيلات الشيخ على ساوند كلاود';section.append(heading);
   const notice=document.createElement('p');notice.className='zad-library-note';notice.textContent='روابط المصدر الأصلي فقط حالياً. شروط SoundCloud تقيّد تجميع محتواه داخل خدمات صوتية مستقلة دون موافقة مكتوبة؛ لذلك لا نضمّن مشغّله داخل التطبيق قبل ثبوت الإذن.';section.append(notice);
   const tracks=document.createElement('div');tracks.className='zad-library-links';
   scholar.soundcloudTracks.forEach(track=>{
    const parsed=new URL(track.url);
    const pathPrefix='/shsamirmostafa/';const trackSlug=parsed.pathname.startsWith(pathPrefix)?parsed.pathname.slice(pathPrefix.length):'';
    if(parsed.protocol!=='https:'||parsed.hostname!=='soundcloud.com'||! /^[a-z0-9_-]+$/i.test(trackSlug))throw new Error('رابط ساوند كلاود غير معتمد');
    const item=document.createElement('article');item.className='zad-library-card';
    const name=document.createElement('strong');name.textContent=track.title;
    const note=document.createElement('p');note.className='zad-library-note';note.textContent='التشغيل داخل زاد الخير غير متاح لهذه المادة حالياً؛ افتح التسجيل على SoundCloud من المصدر الأصلي. لا نضمّن مشغّله دون موافقة مكتوبة.';item.append(name,note,makeLink('فتح التسجيل الأصلي على SoundCloud',track.url));tracks.append(item);
   });
   section.append(tracks);
  }
  if(scholar.sources&&scholar.sources.length){
   const list=document.createElement('div');list.className='zad-library-links';
   scholar.sources.forEach(source=>{const label=document.createElement('p');label.textContent='المصدر: '+source.label+' — فتح المصدر الأصلي خارج زاد الخير.';if(typeof source.url==='string'&&source.url.startsWith('https://'))label.append(makeLink('فتح المصدر',source.url));list.append(label);});
   if(scholar.sources.some(source=>source.externalOnly)){
    const rightsNote=document.createElement('p');rightsNote.className='zad-library-note';rightsNote.textContent='إسلام ويب يذكر أن المواد الصوتية المرفوعة لديه نُشرت بإذن منتجيها، لكن شروط الموقع تمنع نسخ محتواه أو إعادة نشره أو عرضه أو نقله لأغراض عامة دون موافقة كتابية مسبقة؛ لذلك نفتح مشغّل الموقع الأصلي فقط ولا نضمّن ملفاته داخل زاد الخير.';section.append(rightsNote);
   }
   section.append(list);
  }else{
   const status=document.createElement('p');status.className='zad-library-note';status.textContent='لن نضيف رابطاً أو تسجيلاً حتى نتحقق من هوية القناة ومصدر المادة وحقوق استعمالها.';section.append(status);
  }
  audioDetail.append(back,section);
 }
 function populateMatnCategories(){
  if(!matnFilter)return;
  const current=matnFilter.value||'الكل';
  const categories=[...new Set(matnItems.map(item=>item.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
  const values=['الكل',...categories,'saved'];
  const savedCount=readSaved().filter(name=>matnItems.some(item=>item.name===name)).length;
  const options=values.map(value=>{const option=document.createElement('option');option.value=value;option.textContent=value==='saved'?'المحفوظة ('+savedCount+')':value==='الكل'?'الكل ('+matnItems.length+')':value+' ('+matnItems.filter(item=>item.category===value).length+')';return option;});
  matnFilter.replaceChildren(...options);
  matnFilter.value=values.includes(current)?current:'الكل';
 }
 function renderMatn(){
  if(!matnList)return;
  const q=normalizeSearchText(matnSearch?.value),cat=matnFilter?.value||'الكل',saved=readSaved();
  if(matnStorageStatus)matnStorageStatus.textContent=storageAvailable?'':'تعذّر الحفظ الدائم على هذا الجهاز؛ ستبقى اختياراتك محفوظة مؤقتاً خلال هذه الجلسة فقط.';
  matnList.replaceChildren();
  const filteredMatn=matnItems.filter(x=>(!q||[x.name,x.category,x.sourceLabel,x.sourceUrl,x.rightsStatus].some(value=>normalizeSearchText(value).includes(q)))&&(cat==='الكل'||(cat==='saved'?saved.includes(x.name):x.category===cat)));
  if(matnResultStatus)matnResultStatus.textContent=filteredMatn.length?'عرض '+filteredMatn.length+' من أصل '+matnItems.length+' متن':'لا توجد نتائج مطابقة. جرّب اسماً أو مجالاً أو اسم المصدر.';
  if(!filteredMatn.length){const empty=document.createElement('p');empty.className='zad-library-note zad-matn-empty';empty.textContent='لم نعثر على متن يطابق البحث والتصنيف الحاليين.';empty.setAttribute('role','status');matnList.append(empty);return;}
  filteredMatn.forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),source=document.createElement('span'),actions=document.createElement('div'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   source.textContent=(x.sourceLabel?'المصدر: '+x.sourceLabel:'المصدر قيد التوثيق')+' • '+(x.rightsStatus||'حالة حقوق النسخة غير موثقة');source.className='zad-matn-source';
   info.append(title,category,source);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);const persisted=writeSaved(next);renderMatn();if(!persisted&&matnStorageStatus)matnStorageStatus.textContent='تعذّر الحفظ الدائم على هذا الجهاز؛ ستبقى اختياراتك محفوظة مؤقتاً خلال هذه الجلسة فقط.'});
   actions.className='zad-matn-actions';
   if(x.sourceUrl){
    const readerToggle=document.createElement('button');
    readerToggle.type='button';
    readerToggle.textContent='جرّب القراءة داخل التطبيق';
    readerToggle.setAttribute('aria-expanded','false');
    const readerPanel=document.createElement('section');
    readerPanel.className='zad-matn-reader';
    readerPanel.hidden=true;
    readerToggle.addEventListener('click',()=>{
     if(!readerPanel.hidden){
      readerPanel.hidden=true;
      readerToggle.textContent='جرّب القراءة داخل التطبيق';
      readerToggle.setAttribute('aria-expanded','false');
      return;
     }
     const frame=document.createElement('iframe');
     frame.loading='lazy';
     frame.title='مصدر قراءة '+x.name;
     frame.referrerPolicy='no-referrer';
     frame.setAttribute('sandbox','allow-scripts allow-forms');
     frame.src=safeSourceUrl(x.sourceUrl);
     const note=document.createElement('p');
     note.className='zad-library-note';
     note.textContent='هذه نافذة للمصدر الأصلي وليست نسخة مستضافة من المتن. قد يمنع المصدر العرض المضمّن؛ عندها استعمل رابط فتح المصدر أسفل النافذة.';
     readerPanel.replaceChildren(note,frame,makeLink('إذا لم تظهر القراءة، افتح المصدر الأصلي',x.sourceUrl));
     readerPanel.hidden=false;
     readerToggle.textContent='إغلاق نافذة القراءة';
     readerToggle.setAttribute('aria-expanded','true');
    });
    actions.append(button,readerToggle,makeLink('قراءة النص في المصدر',x.sourceUrl));
    row.append(info,actions,readerPanel);
   }else{
    actions.append(button);
    row.append(info,actions);
   }
   matnList.append(row);
  });
 }
 audioSearch?.addEventListener('input',renderScholars);
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);
 populateMatnCategories();
 renderScholars();renderMatn();
})();