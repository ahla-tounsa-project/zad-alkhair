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
  {name:'البيقونية',category:'الحديث',sourceUrl:'https://ar.wikisource.org/wiki/البيقونية',sourceLabel:'ويكي مصدر — منظومة البيقوني؛ CC BY-SA 4.0',licenseName:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',licenseNotice:'نُقل النص من ويكي مصدر وأُعيد تنسيقه داخل التطبيق؛ المصدر يصنّف النص مجهول المصدر، ولم تتم مقابلته على طبعة مطبوعة. هذا النص المعاد تنسيقه متاح كذلك بموجب CC BY-SA 4.0.',text:`أَبْـدَأُ بِالحَمْـدِ مُصَلِّيَـاً عَـلَـى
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
  {name:'تحفة الأطفال',category:'التجويد',sourceUrl:'https://ar.wikisource.org/wiki/تحفة_الأطفال',sourceLabel:'ويكي مصدر — نظم سليمان الجمزوري؛ CC BY-SA 4.0',licenseName:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',licenseNotice:'نُقل النص من ويكي مصدر وأُعيد تنسيقه داخل التطبيق؛ لم تتم مقابلته على طبعة مطبوعة. هذا النص المعاد تنسيقه متاح كذلك بموجب CC BY-SA 4.0.',text:`يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ
دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي

الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى
مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا

وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ
فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ

سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ
عَنْ شَيْخِنَا الْمِيهِيِّ ذِي الْكَمَالِ

أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا
وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا

لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ
أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي

فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ
لِلْحَلْقِ سِتٍّ رُتِّبَتْ فَلْتَعْرِفِ

هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ
مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ

وَالثَّانِي إِدْغَامٌ بِسِتَّةٍ أَتَتْ
فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ

لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا
فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا

إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا
تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٍ تَلَا

وَالثَّانِي إِدْغَامٌ بِغَيْرِ غُنَّةْ
فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ

وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ
مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ

وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ
مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ

فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا
فِي كِلْمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا

صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا
دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا

وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا
وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا

وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا
لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا

أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ
إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ

فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ
وَسَمِّهِ الشَّفَوِيَّ لِلْقُرَّاءِ

وَالثَّانِي إِدْغَامٌ بِمِثْلِهَا أَتَى
وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى

وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّةْ
مِنْ أَحْرُفٍ وَسَمِّهَا شَفْوِيَّهْ

وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي
لِقُرْبِهَا وَلِاتِّحَادِ فَاعْرِفِ

لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ
أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ

قَبْلَ أَرْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ
مِنَ ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ

ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعٍ
وَعَشْرَةٍ أَيْضًا وَرَمْزُهَا فَعِ

طِبْ ثُمَّ صِلْ رُحْمًا تَفُزْ ضِفْ ذَا نِعَمْ
دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ

وَاللَّامَ الْأُولَى سَمِّهَا قَمَرِيَّهْ
وَاللَّامَ الْأُخْرَى سَمِّهَا شَمْسِيَّهْ

وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقًا
فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى

إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ
حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقْ

وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا
وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا

مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا
فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا

بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ
أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ

أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ
كُلٌّ كَبِيرٌ وَافْهَمَنَّهُ بِالْمُثُلْ

وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ
وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُوَ

مَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ
وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ

بَلْ أَيُّ حَرْفٍ غَيْرِ هَمْزٍ أَوْ سُكُونْ
جَا بَعْدَ مَدٍّ فَالطَّبِيعِيُّ يَكُونْ

وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى
سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا

حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا
مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا

وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ
شَرْطٌ وَفَتْحٌ قَبْلَ أَلِفٍ يُلْتَزَمْ

وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سَكَنَا
إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا

لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ
وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ

فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ
فِي كِلْمَةٍ وَذَا بِمُتَّصِلٍ يُعَدْ

وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ
كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ

وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ
وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ

أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا
بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا

وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا
وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا

أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَةْ
وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ

كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ
فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ

فَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ
مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ

أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا
وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا

كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا
مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا

وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ
وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ

يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ
وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصْ

وَمَا سِوَى الْحَرْفِ الثُّلَاثِي لَا أَلِفْ
فَمُدَّهُ مَدًّا طَبِيعِيًّا أُلِفْ

وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ
فِي لَفْظِ حَيٍّ طَاهِرٍ قَدِ انْحَصَرْ

وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ
صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ

وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ
عَلَى تَمَامِهِ بِلَا تَنَاهِي

أَبْيَاتُهُ نَدٌّ بَدَا لِذِي النُّهَى
تَارِيخُهُ بُشْرَى لِمَنْ يُتْقِنُهَا

ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا
عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا

وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ
وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ`},
  {name:'المقدمة الجزرية',category:'التجويد',sourceUrl:'https://quranpedia.net/book/254',sourceLabel:'موسوعة قرآنية — النص ومقارنة المطبوع'},
  {name:'الآجرومية',category:'اللغة',sourceUrl:'https://ar.wikisource.org/wiki/ملف:الآجرومية.pdf',sourceLabel:'ويكي مصدر — طبعة مصر 1343، ملكية عامة؛ تفريغ نصي يحتاج مقابلة ومراجعة',text:`بسم الله الرحمن الرحيم

أنواع الكلام

الكلام: هو اللفظ المركب، المفيد بالوضع.
وأقسامه ثلاثة: اسم، وفعل، وحرف جاء بمعنى.
فالاسم يعرف بالخفض، والتنوين، ودخول الألف واللام عليه، وحروف الخفض وهي: من، وإلى، وعن، وعلى، وفي، ورب، والباء، والكاف، واللام. وحروف القسم وهي: الواو، والباء، والتاء.
والفعل يعرف بقد، والسين، وسوف، وتاء التأنيث الساكنة.
والحرف ما لا يصلح معه دليل الاسم ولا دليل الفعل.

الإعراب

الإعراب: هو تغيير أواخر الكلم لاختلاف العوامل الداخلة عليها لفظاً أو تقديراً.
وأقسامه أربعة: رفع، ونصب، وخفض، وجزم.
فللأسماء من ذلك الرفع، والنصب، والخفض، ولا جزم فيها.
وللأفعال من ذلك الرفع، والنصب، والجزم، ولا خفض فيها.

معرفة علامات الإعراب: الرفع

للرفع أربع علامات: الضمة، والواو، والألف، والنون.
أما الضمة فتكون علامة للرفع في أربعة مواضع: في الاسم المفرد، وجمع التكسير، وجمع المؤنث السالم، والفعل المضارع الذي لم يتصل بآخره شيء.
وأما الواو فتكون علامة الرفع في موضعين: في جمع المذكر السالم وفي الأسماء الخمسة، وهي: أبوك، وأخوك، وحموك، وفوك، وذو مال.
وأما الألف فتكون علامة للرفع في تثنية الأسماء خاصة.
وأما النون فتكون علامة للرفع في الفعل المضارع إذا اتصل به ضمير تثنية، أو ضمير جمع، أو ضمير المؤنثة المخاطبة.

معرفة علامات الإعراب: النصب

للنصب خمس علامات: الفتحة، والألف، والكسرة، والياء، وحذف النون.
فأما الفتحة فتكون علامة للنصب في ثلاثة مواضع: في الاسم المفرد، وجمع التكسير، والفعل المضارع إذا دخل عليه ناصب ولم يتصل بآخره شيء.
وأما الألف فتكون علامة للنصب في الأسماء الخمسة، نحو: رأيت أباك وأخاك.
وأما الكسرة فتكون علامة للنصب في جمع المؤنث السالم.
وأما الياء فتكون علامة للنصب في التثنية والجمع.
وأما حذف النون فيكون علامة للنصب في الأفعال الخمسة التي رفعها ثبات النون.

معرفة علامات الإعراب: الخفض

وللخفض ثلاث علامات: الكسرة، والياء، والفتحة.
فأما الكسرة فتكون علامة للخفض في ثلاثة مواضع: في الاسم المفرد المنصرف، وجمع التكسير المنصرف، وفي جمع المؤنث السالم.
وأما الياء فتكون علامة للخفض في ثلاثة مواضع: في الأسماء الخمسة، وفي التثنية، والجمع.
وأما الفتحة فتكون علامة للخفض في الاسم الذي لا ينصرف.

معرفة علامات الإعراب: الجزم

للجزم علامتان: السكون، والحذف.
فأما السكون فيكون علامة للجزم في الفعل المضارع الصحيح الآخر.
وأما الحذف فيكون علامة للجزم في الفعل المضارع المعتل الآخر، وفي الأفعال الخمسة التي رفعها ثبات النون.

المعربات

المعربات قسمان: قسم يعرب بالحركات، وقسم يعرب بالحروف.

المعربات بالحركات

الذي يعرب بالحركات أربعة أشياء: الاسم المفرد، وجمع التكسير، وجمع المؤنث السالم، والفعل المضارع الذي لم يتصل بآخره شيء.
وكلها ترفع بالضمة، وتنصب بالفتحة، وتخفض بالكسرة، وتجزم بالسكون.
وخرج عن ذلك ثلاثة أشياء: جمع المؤنث السالم ينصب بالكسرة، والاسم الذي لا ينصرف يخفض بالفتحة، والفعل المضارع المعتل الآخر يجزم بحذف آخره.

المعربات بالحروف

الذي يعرب بالحروف أربعة أنواع: التثنية، وجمع المذكر السالم، والأسماء الخمسة، والأفعال الخمسة، وهي: يفعلان، وتفعلان، ويفعلون، وتفعلون، وتفعلين.
أما التثنية فترفع بالألف، وتنصب وتخفض بالياء.
وأما جمع المذكر السالم فيرفع بالواو، وينصب ويخفض بالياء.
وأما الأسماء الخمسة فترفع بالواو، وتنصب بالألف، وتخفض بالياء.
وأما الأفعال الخمسة فترفع بالنون، وتنصب وتجزم بحذفها.

الأفعال

الأفعال ثلاثة: ماض، ومضارع، وأمره، نحو: ضرب، ويضرب، واضرب.
فالماضي مفتوح الآخر أبداً.
والأمر مجزوم أبداً.
والمضارع ما كان في أوله إحدى الزوائد الأربع التي يجمعها قولك «أنيت»، وهو مرفوع أبداً حتى يدخل عليه ناصب أو جازم.
فالنواصب عشرة، وهي: أن، ولن، وإذن، وكي، ولام كي، ولام الجحود، وحتى، والجواب بالفاء والواو، وأو.
والجوازم ثمانية عشر، وهي: لم، ولما، وألم، وألما، ولام الأمر والدعاء، ولا في النهي والدعاء، وإن، وما، ومهما، وإذ ما، وأي، ومتى، وأين، وأيان، وأنى، وحيثما، وكيفما، وإذا في الشعر خاصة.

مرفوعات الأسماء

المرفوعات سبعة، وهي: الفاعل، والمفعول الذي لم يسم فاعله، والمبتدأ، وخبره، واسم كان وأخواتها، وخبر إن وأخواتها، والتابع للمرفوع، وهو أربعة أشياء: النعت، والعطف، والتوكيد، والبدل.

الفاعل

الفاعل هو الاسم المرفوع المذكور قبله فعله.
وهو على قسمين: ظاهر، ومضمر.
فالظاهر نحو قولك: قام زيد، ويقوم الزيدان، وقام الزيدون، ويقوم الزيدون، وقام الرجال، ويقوم الرجال، وقامت هند، وتقوم الهندات، وقامت الهندان، وتقوم الهندات، وتقوم هند، وقام أخوك، ويقوم أخوك، وقام غلامي، ويقوم غلامي، وما أشبه ذلك.
والمضمر اثنا عشر، نحو: ضربت، وضربنا، وضربت، وضربتما، وضربتم، وضربتن، وضرب، وضربت، وضربا، وضربوا، وضربن.

المفعول الذي لم يسم فاعله

هو الاسم المرفوع الذي لم يذكر معه فاعله.
فإن كان الفعل ماضياً ضم أوله وكسر ما قبل آخره.
وإن كان مضارعاً ضم أوله وفتح ما قبل آخره.
وهو على قسمين: ظاهر ومضمر؛ فالظاهر نحو قولك: ضرب زيد، ويضرب زيد، وأكرم عمرو، ويكرم عمرو. والمضمر اثنا عشر، نحو: ضربت، وضربنا، وضربت، وضربتما، وضربتم، وضربتن، وضرب، وضربت، وضربا، وضربوا، وضربن.

المبتدأ والخبر

المبتدأ هو الاسم المرفوع العاري عن العوامل اللفظية.
والخبر هو الاسم المرفوع المسند إليه، نحو قولك: زيد قائم، والزيدان قائمان، والزيدون قائمون.
والمبتدأ قسمان: ظاهر ومضمر.
فالظاهر ما تقدم ذكره.
والمضمر اثنا عشر، وهي: أنا، ونحن، وأنت، وأنت، وأنتما، وأنتم، وأنتن، وهو، وهي، وهما، وهم، وهن، نحو قولك: أنا قائم، ونحن قائمون، وما أشبه ذلك.
والخبر قسمان: مفرد وغير مفرد.
فالمفرد نحو قولك: زيد قائم، وزيدان قائمان، والزيدون قائمون.
وغير المفرد أربعة أشياء: الجار والمجرور، والظرف، والفعل مع فاعله، والمبتدأ مع خبره، نحو قولك: زيد في الدار، وزيد عندك، وزيد قام أبوه، وزيد جارية داره.

العوامل الداخلة على المبتدأ والخبر

هي ثلاثة أشياء: كان وأخواتها، وإن وأخواتها، وظننت وأخواتها.
فأما كان وأخواتها فإنها ترفع الاسم وتنصب الخبر، وهي: كان، وأمسى، وأصبح، وأضحى، وظل، وبات، وصار، وليس، وما زال، وما انفك، وما فتئ، وما برح، وما دام، وما أشبه ذلك. تقول: كان زيد قائماً، وليس عمرو شاخصاً، وما أشبه ذلك.
وأما إن وأخواتها فإنها تنصب الاسم وترفع الخبر، وهي: إن، وأن، ولكن، وكأن، وليت، ولعل. تقول: إن زيداً قائم، وليت عمراً شاخص. ومعنى إن وأن للتوكيد، ولكن للاستدراك، وكأن للتشبيه، وليت للتمني، ولعل للترجي والتوقع.
وأما ظننت وأخواتها فتنصب المبتدأ والخبر على أنهما مفعولان لها، وهي: ظننت، وحسبت، وخلت، وزعمت، ورأيت، وعلمت، ووجدت، واتخذت، وجعلت، وسمعت. تقول: ظننت زيداً قائماً، ورأيت عمراً شاخصاً، وما أشبه ذلك.

النعت

النعت تابع للمنعوت في رفعه ونصبه وخفضه وتعريفه وتنكيره. تقول: قام زيد العاقل، ورأيت زيداً العاقل، ومررت بزيد العاقل.
والمعرفة خمسة أشياء: الاسم المضمر نحو أنا وأنت، والاسم العلم نحو زيد ومكة، والاسم المبهم نحو هذا وهذه وهؤلاء، والاسم الذي فيه الألف واللام نحو الرجل والغلام، وما أضيف إلى واحد من هذه الأربعة.
والنكرة كل اسم شائع في جنسه لا يختص به واحد دون آخر، وتقريبه كل ما صلح دخول الألف واللام عليه، نحو الرجل والفرس.

العطف

وحروف العطف عشرة، وهي: الواو، والفاء، وثم، وأو، وأم، وإما، وبل، ولا، ولكن، وحتى. وحتى في بعض المواضع.
فإن عطفت بها على مرفوع رفعت، أو على منصوب نصبت، أو على مخفوض خفضت، أو على مجزوم جزمت، تقول: قام زيد وعمرو، ورأيت زيداً وعمراً، ومررت بزيد وعمرو، وزيد لم يقم ولم يقعد.

التوكيد

التوكيد تابع للمؤكد في رفعه ونصبه وخفضه وتعريفه وتنكيره.
ويكون بألفاظ معلومة، وهي: النفس، والعين، وكل، وأجمع، وتوابع أجمع، وهي: أكتع، وأبتع، وأبصع. تقول: قام زيد نفسه، ورأيت القوم كلهم، ومررت بالقوم أجمعين.

البدل

إذا أبدل اسم من اسم أو فعل من فعل تبعه في جميع إعرابه.
وهو على أربعة أقسام: بدل الشيء من الشيء، وبدل البعض من الكل، وبدل الاشتمال، وبدل الغلط. نحو قولك: قام زيد أخوك، وأكلت الرغيف ثلثه، ونفعني زيد علمه، ورأيت زيداً الفرس، أردت أن تقول رأيت الفرس فغلطت فأبدلت زيداً منه.

منصوبات الأسماء

المنصوبات خمسة عشر، وهي: المفعول به، والمصدر، وظرف الزمان، وظرف المكان، والحال، والتمييز، والمستثنى، واسم لا، والمنادى، والمفعول من أجله، والمفعول معه، وخبر كان وأخواتها، واسم إن وأخواتها، والتابع للمنصوب، وهو أربعة أشياء: النعت، والعطف، والتوكيد، والبدل.

المفعول به

وهو الاسم المنصوب الذي يقع عليه الفعل، نحو قولك: ضربت زيداً، وركبت الفرس.
وهو قسمان: ظاهر ومضمر.
فالظاهر ما تقدم ذكره.
والمضمر قسمان: متصل ومنفصل.
فالمتصل اثنا عشر، نحو قولك: ضربني، وضربنا، وضربك، وضربكما، وضربكم، وضربكن، وضربه، وضربها، وضربهما، وضربهم، وضربهن.
والمنفصل اثنا عشر، نحو قولك: إياي، وإيانا، وإياك، وإياكما، وإياكم، وإياكن، وإياه، وإياها، وإياهما، وإياهم، وإياهن.

المصدر

المصدر هو الاسم المنصوب الذي يجيء ثالثاً في تصريف الفعل، نحو: ضرب، يضرب، ضرباً.
والمفعول المطلق قسمان: لفظي ومعنوي؛ فإن وافق لفظه لفظ فعله فهو لفظي، نحو: قتلته قتلاً.
وإن وافق معنى فعله دون لفظه فهو معنوي، نحو: جلست قعوداً، وقمت وقوفاً، وما أشبه ذلك.

ظرف الزمان وظرف المكان

ظرف الزمان هو اسم الزمان المنصوب بتقدير «في»، نحو: اليوم، والليلة، وغدوة، وبكرة، وسحراً، وغداً، وعتمة، وصباحاً، ومساءً، وأبداً، وأمداً، وحيناً، ووقتاً، وما أشبه ذلك.
وظرف المكان هو اسم المكان المنصوب بتقدير «في»، نحو: أمام، وخلف، وقدام، ووراء، وفوق، وتحت، وعند، وإزاء، وحذاء، وتلقاء، وثم، وهنا، وما أشبه ذلك.

الحال

الحال هو الاسم المنصوب المفسر لما انبهم من الهيئات، نحو: جاء زيد راكباً، وركبت الفرس مسرجاً، ولقيت عبد الله راكباً، وما أشبه ذلك.
ولا يكون الحال إلا نكرة، ولا يكون إلا بعد تمام الكلام، ولا يكون صاحبها إلا معرفة.

التمييز

التمييز هو الاسم المنصوب المفسر لما انبهم من الذوات، نحو قولك: تصبب زيد عرقاً، وتفقأ بكر شحماً، وطاب محمد نفساً، واشتريت عشرين كتاباً، وملكت تسعين نعجة، وزيد أكرم منك أباً، وأجمل منك وجهاً.
ولا يكون إلا نكرة، ولا يكون إلا بعد تمام الكلام.

الاستثناء

حروف الاستثناء ثمانية، وهي: إلا، وغير، وسوى، وسوى، وخلا، وعدا، وحاشا.
فالمستثنى بإلا ينصب إذا كان الكلام تاماً موجباً، نحو: قام القوم إلا زيداً، وخرج الناس إلا عمراً. وإن كان الكلام منفياً تاماً جاز فيه البدل والنصب على الاستثناء، نحو: ما قام القوم إلا زيدٌ، وإلا زيداً. وإن كان الكلام ناقصاً كان على حسب العوامل، نحو: ما قام إلا زيد، وما ضربت إلا زيداً، وما مررت إلا بزيد.
والمستثنى بغير وسوى مجرور لا غير.
والمستثنى بخلا وعدا وحاشا يجوز نصبه وجره، نحو: قام القوم خلا زيداً وزيد، وعدا عمراً وعمرو، وحاشا بكراً وبكر.

لا

اعلم أن لا تنصب النكرات بغير تنوين إذا باشرت النكرة ولم تتكرر لا، نحو: لا رجل في الدار.
فإن لم تباشر وجب الرفع ووجب تكرار لا، نحو: لا في الدار رجل ولا امرأة.
فإن تكررت لا جاز إعمالها وإلغاؤها، فإن شئت قلت: لا رجل في الدار ولا امرأة، وإن شئت قلت: لا رجل في الدار ولا امرأة.

المنادى

المنادى خمسة أنواع: المفرد العلم، والنكرة المقصود، والنكرة غير المقصود، والمضاف، والشبيه بالمضاف.
فأما المفرد العلم والنكرة المقصود فيبنيان على الضم من غير تنوين، نحو: يا زيد، ويا رجل.
والثلاثة الباقية منصوبة لا غير.

المفعول من أجله

وهو الاسم المنصوب الذي يذكر بياناً لسبب وقوع الفعل، نحو قولك: قام زيد إجلالاً لعمرو، وقصدتك ابتغاء معروفك.

المفعول معه

وهو الاسم المنصوب الذي يذكر لبيان من فعل معه الفعل، نحو قولك: جاء الأمير والجيش، واستوى الماء والخشبة.
وأما خبر كان وأخواتها، واسم إن وأخواتها، فقد تقدم ذكرهما في المرفوعات، وكذلك التوابع فقد تقدمت هناك.

المخفوضات من الأسماء

المخفوضات ثلاثة أنواع: مخفوض بالحرف، ومخفوض بالإضافة، وتابع للمخفوض.
فأما المخفوض بالحرف فهو ما يخفض بمن، وإلى، وعن، وعلى، وفي، ورب، والباء، والكاف، واللام، وبحرف القسم وهي الواو، والباء، والتاء، أو بواو رب، ومذ، ومنذ.
وأما ما يخفض بالإضافة فنحو قولك: غلام زيد، وهو على قسمين: ما يقدر باللام، وما يقدر بمن؛ فالذي يقدر باللام نحو غلام زيد، والذي يقدر بمن نحو ثوب خز، وباب ساج، وخاتم حديد، وما أشبه ذلك.

تم المتن بحمد الله`},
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
 const zadAudioSave=async item=>{if(ZAD_NATIVE_AUDIO){const extension=zadAudioExtension(item);const path='zad-audio/'+item.id+'.'+extension;try{await Filesystem.mkdir({directory:Directory.Data,path:'zad-audio',recursive:true})}catch(_){}const target=await Filesystem.getUri({directory:Directory.Data,path});await FileTransfer.downloadFile({url:item.url,path:target.uri,progress:false});const record={id:item.id,title:item.title,url:item.url,category:item.category||'محاضرات',duration:item.duration||'',mimeType:item.mimeType||'',path,uri:target.uri,savedAt:Date.now()};const all=zadAudioNativeSaved().filter(x=>x.url!==item.url);all.push(record);zadAudioWriteNativeSaved(all);return record}const response=await fetch(item.url);if(!response.ok)throw new Error('تعذّر تنزيل الملف من المصدر');const blob=await response.blob();if(!blob.size)throw new Error('الملف الصوتي فارغ');const db=await zadAudioDb();await new Promise((resolve,reject)=>{const q=db.transaction(ZAD_AUDIO_STORE,'readwrite').objectStore(ZAD_AUDIO_STORE).put({url:item.url,id:item.id,title:item.title,category:item.category||'محاضرات',duration:item.duration||'',mimeType:item.mimeType||'',blob,savedAt:Date.now()});q.onsuccess=resolve;q.onerror=()=>reject(q.error)});return blob};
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
  const availability=document.createElement('p');
  availability.className='zad-library-note';
  const embeddedCount=matnItems.filter(item=>typeof item.text==='string'&&item.text.trim()).length;
  availability.textContent='المتون المتاحة للقراءة داخل التطبيق: '+embeddedCount+' من '+matnItems.length+'؛ وبقية المتون تفتح مصادرها الأصلية للمراجعة.';
  matnList.append(availability);
  matnItems.filter(x=>(x.name.toLowerCase().includes(q)||x.category.includes(q))&&(cat==='الكل'||x.category===cat)).forEach(x=>{
   const row=document.createElement('article');row.className='zad-matn-item';
   const info=document.createElement('div'),title=document.createElement('strong'),category=document.createElement('span'),availabilityLabel=document.createElement('small'),actions=document.createElement('div'),button=document.createElement('button');
   title.textContent=x.name;category.textContent=x.category;category.className='zad-matn-category';
   availabilityLabel.className='zad-library-note';
   availabilityLabel.textContent=x.text?'النص الكامل متاح داخل التطبيق':'النص الكامل غير مضمّن؛ افتح المصدر الأصلي';
   info.append(title,category,availabilityLabel);button.type='button';button.textContent=saved.includes(x.name)?'★ محفوظ':'☆ احفظ';
   button.setAttribute('aria-pressed',saved.includes(x.name)?'true':'false');
   button.addEventListener('click',()=>{const next=readSaved();const i=next.indexOf(x.name);if(i>=0)next.splice(i,1);else next.push(x.name);writeSaved(next);renderMatn()});
   actions.className='zad-matn-actions';actions.append(button);
   if(x.text){const reader=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('p'),credit=document.createElement('small');reader.className='zad-matn-reader';summary.textContent='قراءة المتن داخل التطبيق';body.textContent=x.text;body.style.whiteSpace='pre-line';body.style.lineHeight='2.1';credit.textContent='المصدر: '+(x.sourceLabel||'راجع رابط المصدر')+'؛ افتح المصدر لمراجعة النسخة الأصلية.';reader.append(summary,body,credit);if(x.licenseUrl){const license=document.createElement('small'),licenseLink=document.createElement('a');license.className='zad-library-note';license.textContent=(x.licenseNotice||'')+' الرخصة: '+(x.licenseName||'رخصة المصدر')+' — ';licenseLink.href=x.licenseUrl;licenseLink.target='_blank';licenseLink.rel='noopener noreferrer';licenseLink.textContent='قراءة شروط الرخصة';license.append(licenseLink);reader.append(license)}actions.append(reader)}
   if(x.sourceUrl)actions.append(makeLink('فتح المصدر',x.sourceUrl));
   row.append(info,actions);matnList.append(row);
  });
 }
 matnSearch?.addEventListener('input',renderMatn);
 matnFilter?.addEventListener('change',renderMatn);

 renderScholars();renderMatn();
})();