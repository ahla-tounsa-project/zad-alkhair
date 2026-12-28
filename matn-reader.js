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
 const tuhfaVerses = [
  "يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ\nدَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي",
  "الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى\nمُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا",
  "وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ\nفِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ",
  "سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ\nعَنْ شَيْخِنَا الْمِيهِيِّ ذِي الْكَمَالِ",
  "أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا\nوَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا",
  "لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ\nأَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي",
  "فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ\nلِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ",
  "هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ\nمُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ",
  "وَالثَّانِ إِدْغَامٌ بِسِتَّةٍ أَتَتْ\nفِي يَرْمُلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ",
  "لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا\nفِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا",
  "إِلَّا إِذَا كَانَا بِكَلِمَةٍ فَلَا\nتُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا",
  "وَالثَّانِي إِدْغَامٌ بِغَيْرِ غُنَّةٍ فِي\nاللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ",
  "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ\nمِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ",
  "وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ\nمِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ",
  "فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا\nفِي كَلِمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا",
  "صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا\nدُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا",
  "وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا\nوَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا",
  "وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا\nلَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا",
  "أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ\nإِخْفَاءٌ إِدْغَامٌ إِظْهَارٌ فَقَطْ",
  "فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ\nوَسَمِّهِ الشَّفَوِيَّ لِلْقُرَّاءِ",
  "وَالثَّانِي إِدْغَامٌ بِمِثْلِهَا أَتَى\nوَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى",
  "وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّةِ\nمِنْ أَحْرُفٍ وَسَمِّهَا شَفَوِيَّةْ",
  "وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي\nلِقُرْبِهَا وَالِاتِّحَادِ فَاعْرِفِ",
  "لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ\nأُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ",
  "قَبْلَ أَرْبَعٍ مَعَ عَشْرَةٍ خُذْ عِلْمَهُ\nمِنْ أَبْغِ حَجَّكَ وَخَفْ عَقِيمَهْ",
  "ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعٍ\nوَعَشْرَةٍ أَيْضًا وَرَمْزُهَا فَغْ",
  "طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ\nدَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ",
  "وَاللَّامُ الْأُولَى سَمِّهَا قَمَرِيَّةً\nوَاللَّامُ الْأُخْرَى سَمِّهَا شَمْسِيَّةً",
  "وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقًا\nفِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالتَّقَى",
  "إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ\nحَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقُّ",
  "وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا\nوَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا",
  "مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا\nفِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا",
  "بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ\nأَوَّلُ كُلٍّ فَالصَّغِيرُ سَمِّينْ",
  "أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ\nكُلٌّ كَبِيرٌ وَافْهَمَنَّهُ بِالْمِثْلِ",
  "وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ\nوَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُوَ",
  "مَا لَا تَوَقُّفَ لَهُ عَلَى سَبَبْ\nوَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ",
  "بَلْ أَيُّ حَرْفٍ غَيْرُ هَمْزٍ أَوْ سُكُونْ\nجَا بَعْدَ مَدٍّ فَالطَّبِيعِيُّ يَكُونْ",
  "وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى\nسَبَبٍ كَهَمْزٍ أَوْ سُكُونٍ مُسَجَّلَا",
  "حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا مِنْ\nلَفْظِ وَايٍ وَهِيَ فِي نُوحِيهَا",
  "وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ\nشَرْطٌ وَفَتْحٌ قَبْلَ أَلِفٍ يَلْتَزِمْ",
  "وَاللَّيْنُ مِنْهَا الْيَا وَوَاوٌ سَكَنَا\nإِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا",
  "لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومُ وَهِيَ\nالْوُجُوبُ وَالْجَوَازُ وَاللُّزُومُ",
  "فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدٍّ\nفِي كَلِمَةٍ وَذَا مُتَّصِلٌ يُعَدُّ",
  "وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ\nكُلٌّ بِكَلِمَةٍ وَهَذَا الْمُنْفَصِلُ",
  "وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ\nوَقْفًا كَتَعْلَمُونَ نَسْتَعِينْ",
  "أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا\nبَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا",
  "وَلَازِمٌ إِنِ السُّكُونُ أَصْلَا\nوَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُولَا",
  "أَقْسَامُ لَازِمْ لَدَيْهِمْ أَرْبَعَةْ\nوَتِلْكَ كَلْمِيٌّ وَحَرْفِيٌّ مَعَهْ",
  "كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ\nفَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ",
  "فَإِنْ بِكَلِمَةٍ سُكُونٌ اجْتَمَعْ\nمَعْ حَرْفِ مَدٍّ فَهْوَ كَلْمِيٌّ وَقَعْ",
  "أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا\nوَالْمَدُّ وَسْطَهُ فَحَرْفِيٌّ بَدَا",
  "كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا\nمُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا",
  "وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ\nوُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ",
  "يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ\nوَعَيْنٌ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصُّ",
  "وَمَا سِوَى الْحَرْفِ الثُّلَاثِيِّ لَا أَلِفْ\nفَمَدُّهُ مَدًّا طَبِيعِيًّا أَلِفْ",
  "وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ\nفِي لَفْظِ حَيٍّ طَاهِرٍ قَدِ انْحَصَرْ",
  "وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعَ عَشَرْ\nصِلَةٌ سَحِيرًا مِنْ قَطْعَكَ ذَا اشْتَهَرْ",
  "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ\nعَلَى تَمَامِهِ بِلَا تَنَاهِي",
  "أَبْيَاتُهُ نَدٌّ بَدَا الَّذِي انْتَهَى\nتَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا",
  "ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا\nعَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا",
  "وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ\nوَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ"
];
 const normalizeSearch=value=>window.zadNormalizeArabicSearch?window.zadNormalizeArabicSearch(value):String(value||'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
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
 let storageKey='zad-matn-progress-v1',activeVerses=verses,activeName='البيقونية';
 const readPosition=()=>{try{const n=Number(localStorage.getItem(storageKey));return Number.isInteger(n)&&n>=0&&n<activeVerses.length?n:0}catch(_){return 0}};
 let current=readPosition(),fontSize=25,searchQuery='';
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
 function render(){
  root.replaceChildren();
  const panel=make('section','zad-matn-reader-panel');
  const head=make('div','zad-matn-reader-head');
  const heading=make('div','');heading.append(make('h3','',activeName==='البيقونية'?'المنظومة البيقونية':'تحفة الأطفال والغلمان'),make('p','zad-matn-reader-meta',activeName==='البيقونية'?'عمر بن محمد البيقوني • مصطلح الحديث • ٣٤ بيتاً':'سليمان الجمزوري • أحكام التجويد • ٦١ بيتاً'));
  const close=make('button','zad-matn-close','إغلاق القارئ');close.type='button';close.addEventListener('click',()=>{root.hidden=true;});
  head.append(heading,close);
  const notice=make('p','zad-matn-reader-source',activeName==='البيقونية'?'نصّ المنظومة من نسخة منشورة حققها د. عبد المحسن القاسم على 16 نسخة خطية. أُدرج المتن دون الشروح والحواشي؛ وتبقى مراجعة الإدراج داخل التطبيق مطلوبة.':'أُدرجت أبيات المنظومة اعتماداً على ضبط منشور بإشراف مختص في القراءات وعلومها. حُذفت الحواشي، وتبقى مقابلة النص داخل التطبيق ومراجعته علمياً مطلوبة قبل اعتباره نسخة معتمدة.');
  const controls=make('div','zad-matn-reader-controls');
  const smaller=make('button','','A−'),larger=make('button','','A+');
  smaller.type=larger.type='button';smaller.setAttribute('aria-label','تصغير الخط');larger.setAttribute('aria-label','تكبير الخط');
  smaller.addEventListener('click',()=>{fontSize=Math.max(18,fontSize-2);render()});
  larger.addEventListener('click',()=>{fontSize=Math.min(36,fontSize+2);render()});
  controls.append(smaller,larger);
  const search=make('input','zad-matn-search');search.type='search';search.placeholder='ابحث داخل أبيات المنظومة…';search.setAttribute('aria-label','البحث داخل أبيات '+activeName);search.value=searchQuery;
  const searchCount=make('p','zad-matn-search-count','');
  const list=make('div','zad-matn-verses');
  const filtered=filterMatnVerses(activeVerses,searchQuery);
  const visibleVerseIndexes=new Set(filtered.map(item=>item.index));
  searchCount.textContent='نتائج البحث: '+filtered.length+' من '+activeVerses.length;
  search.addEventListener('input',()=>{searchQuery=search.value;const found=filterMatnVerses(activeVerses,searchQuery);searchCount.textContent='نتائج البحث: '+found.length+' من '+activeVerses.length;const visible=new Set(found.map(x=>x.index));Array.from(list.children).forEach((node,index)=>{node.hidden=!visible.has(index)});});
  activeVerses.forEach((verse,index)=>{
   const item=make('button','zad-matn-verse',verse);
   item.hidden=!visibleVerseIndexes.has(index);
   item.type='button';item.style.fontSize=fontSize+'px';item.setAttribute('aria-label','البيت '+(index+1));
   if(index===current){item.classList.add('is-current');item.setAttribute('aria-current','true')}
   item.addEventListener('click',()=>{current=index;try{localStorage.setItem(storageKey,String(current))}catch(_){}render()});
   list.append(item);
  });
  const progress=make('p','zad-matn-progress','موضع القراءة المحفوظ: البيت '+(current+1)+' من '+activeVerses.length);
  const nav=make('div','zad-matn-reader-nav');
  const previous=make('button','','السابق'),next=make('button','','التالي');
  previous.type=next.type='button';previous.disabled=current===0;next.disabled=current===activeVerses.length-1;
  previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  nav.append(previous,next);
  const source=make('a','zad-matn-reader-link',activeName==='البيقونية'?'مراجعة النص وبيانات التحقيق في المقرأة':'مراجعة ضبط تحفة الأطفال ومصدر النص');source.href=activeName==='البيقونية'?'https://maqraah.net/corpus/library/28/?lang=ar':'https://d1.islamhouse.com/data/ar/ih_books/single_01/ar_Tuhfat_Alatfal1.pdf';source.target='_blank';source.rel='noopener noreferrer';
  panel.append(head,notice,controls,search,searchCount,list,progress,nav,source);root.append(panel);root.hidden=false;
  list.children[current]?.scrollIntoView({block:'center',behavior:'smooth'});
 }
 function move(delta){current=Math.max(0,Math.min(activeVerses.length-1,current+delta));try{localStorage.setItem(storageKey,String(current))}catch(_){}render()}
 window.zadOpenMatnReader=(name)=>{if(name!=='البيقونية'&&name!=='تحفة الأطفال')return;activeName=name;activeVerses=name==='البيقونية'?verses:tuhfaVerses;storageKey=name==='البيقونية'?'zad-matn-progress-v1':'zad-tuhfat-alatfal-progress-v1';current=readPosition();searchQuery='';render()};
})();