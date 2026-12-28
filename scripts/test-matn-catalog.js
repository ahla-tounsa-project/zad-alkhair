'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const catalogPath = 'audio-matn-library.js';
const source = fs.readFileSync(catalogPath, 'utf8');
const app = fs.readFileSync('index.html', 'utf8');
const serviceWorker = fs.readFileSync('sw.js', 'utf8');
assert.match(serviceWorker, /const CACHE='zad-alkhair-shell-v91'/, 'Bump the PWA shell cache when bundled app assets change');
assert.match(serviceWorker, /'\.\/audio-matn-library\.js'/, 'Keep the audio and matn library in the precached app shell');
assert.match(serviceWorker, /!\[CACHE,QURAN_TEXT,QURAN_AUDIO,'zad-quran-audio-v1'\]\.includes\(key\)/, 'Updating the shell cache must preserve downloaded Quran text and audio caches');
const names = [...source.matchAll(/\{name:'([^']+)'/g)].map(match => match[1]);
const sourceUrls = [...source.matchAll(/sourceUrl:'https?:\/\//g)];
const sourceLabels = [...source.matchAll(/sourceLabel:'/g)];
const embeddedTexts = [...source.matchAll(/,text:`/g)];

assert.ok(names.length > 0, 'Matn catalog must contain entries');
assert.equal(new Set(names).size, names.length, 'Matn names must be unique');
assert.equal(sourceUrls.length, names.length, 'Every matn must have a source URL');
assert.equal(sourceLabels.length, names.length, 'Every matn must have a visible source label');
assert.ok(embeddedTexts.length >= 3, 'Keep at least three in-app matn readers');
const catalogEntries = [...source.matchAll(/\{name:'([^']+)'/g)].map((match, index, all) => source.slice(match.index, all[index + 1]?.index ?? source.length));
for (const entry of catalogEntries.filter(item => /,text:`/.test(item))) {
  assert.match(entry, /sourceLabel:'[^']+'/,'Every embedded matn must retain visible source attribution');
  assert.ok(/licenseName:'[^']+'|licenseNotice:'[^']+'/.test(entry), 'Every embedded matn must disclose a reuse-rights status, including when the status is unknown');
}
assert.ok(source.includes("name:'القواعد الأربع'") && source.includes("### القاعدة الأولى") && source.includes("### القاعدة الرابعة"), 'Qawaid must include all four rules');
const qawaidMatch = source.match(/name:'القواعد الأربع'[\s\S]*?text:`([\s\S]*?)`\},/);
assert.ok(qawaidMatch && qawaidMatch[1].length > 3500, 'Qawaid in-app text must include its complete main body');
assert.ok(qawaidMatch[1].includes('رواه الترمذي') && qawaidMatch[1].includes('إِذَا هُمْ يُشْرِكُونَ'), 'Qawaid transcription must include the hadith and final evidence');
assert.ok(source.includes("name:'الأصول الثلاثة'") && source.includes("licenseName:'CC BY-SA 4.0'"), 'Al-Usul al-Thalatha must declare its source license');
assert.ok(source.includes("### الأصل الأول") && source.includes("### الأصل الثاني") && source.includes("### الأصل الثالث"), 'Al-Usul must include all three sections');
const usulMatch = source.match(/name:'الأصول الثلاثة'[\s\S]*?text:`([\s\S]*?)`\},/);
assert.ok(usulMatch && usulMatch[1].length > 9000, 'Al-Usul in-app text must be a substantial full transcription');
assert.match(usulMatch[1], /والله أعلم\. وصلى الله على محمد وآله وصحبه وسلم\.$/, 'Al-Usul transcription must include its closing text');
assert.ok(source.includes("النص المعاد تنسيقه متاح كذلك بموجب CC BY-SA 4.0"), 'Al-Usul derivative must carry ShareAlike notice');
const wasitiyyahStart = source.indexOf("name:'العقيدة الواسطية'");
const wasitiyyahEnd = source.indexOf("\n  {name:'الأربعون النووية'", wasitiyyahStart);
const wasitiyyahEntry = source.slice(wasitiyyahStart, wasitiyyahEnd);
assert.ok(wasitiyyahEntry.includes('text:`') && wasitiyyahEntry.length > 20000, 'Al-Wasitiyyah must include its complete in-app transcription');
assert.ok(wasitiyyahEntry.includes('وصلى الله على محمد وآله وصحبه وسلم تسليماً كثيراً'), 'Al-Wasitiyyah transcription must include its closing text');
assert.ok(source.includes("name:'العقيدة الواسطية'") && source.includes("sourceUrl:'https://ar.wikisource.org/wiki/الواسطية'") && source.includes("licenseName:'CC BY-SA 4.0'"), 'Al-Wasitiyyah must cite Wikisource and its CC BY-SA license');
const jazariyyahStart = source.indexOf("name:'المقدمة الجزرية'");
const jazariyyahEnd = source.indexOf("\n  {name:'ألفية ابن مالك'", jazariyyahStart);
const jazariyyahEntry = source.slice(jazariyyahStart, jazariyyahEnd);
assert.ok(jazariyyahEntry.includes('text:`') && jazariyyahEntry.length > 5500, 'Al-Jazariyyah must include its complete in-app transcription');
assert.ok(jazariyyahEntry.includes('## باب مخارج الحروف') && jazariyyahEntry.includes('## باب المد والقصر') && jazariyyahEntry.includes('## خاتمة'), 'Al-Jazariyyah must include its main sections and conclusion');
assert.ok(jazariyyahEntry.includes("sourceUrl:'https://ar.wikisource.org/wiki/الجزرية'") && jazariyyahEntry.includes("licenseName:'GNU Free Documentation License'"), 'Al-Jazariyyah must preserve Wikisource attribution and its stated license');
assert.ok(jazariyyahEntry.includes('نص مصنّف مجهول المصدر') && jazariyyahEntry.includes('لم تتم مقابلته'), 'Al-Jazariyyah must disclose its source and unreviewed status');
const nawawiStart = source.indexOf("name:'الأربعون النووية'");
const nawawiEnd = source.indexOf("\n  {name:'البيقونية'", nawawiStart);
const nawawiEntry = source.slice(nawawiStart, nawawiEnd);
assert.ok(nawawiEntry.includes("sourceUrl:'https://ar.wikisource.org/wiki/الأربعون_النووية'"), 'Nawawi must cite the Wikisource text transcription');
assert.ok(nawawiEntry.includes("licenseName:'CC BY-SA 4.0'") && nawawiEntry.includes("https://creativecommons.org/licenses/by-sa/4.0/"), 'Nawawi transcription must carry the Wikisource CC BY-SA 4.0 license');
const nawawiTextMatch = nawawiEntry.match(/,text:`([\s\S]*?)`},/);
assert.ok(nawawiTextMatch, 'Nawawi must contain an in-app transcription');
const nawawiText = nawawiTextMatch[1];
const nawawiHadithHeadings = [...nawawiText.matchAll(/^الحديث (?:الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر|الحادي عشر|الثاني عشر|الثالث عشر|الرابع عشر|الخامس عشر|السادس عشر|السابع عشر|الثامن عشر|التاسع عشر|العشرون|الحادي والعشرون|الثاني والعشرون|الثالث والعشرون|الرابع والعشرون|الخامس والعشرون|السادس والعشرون|السابع والعشرون|الثامن والعشرون|التاسع والعشرون|الثلاثون|الحادي والثلاثون|الثاني والثلاثون|الثالث والثلاثون|الرابع والثلاثون|الخامس والثلاثون|السادس والثلاثون|السابع والثلاثون|الثامن والثلاثون|التاسع والثلاثون|الأربعون|الحادي والأربعون|الثاني والأربعون) —/gm)];
assert.equal(nawawiHadithHeadings.length, 42, 'Nawawi must include all 42 hadith headings');
assert.ok(nawawiText.length > 11000, 'Nawawi must contain the complete substantial in-app hadith text');
assert.ok(nawawiText.includes('الحديث الأول — الأعمال بالنيات') && nawawiText.includes('الحديث الثاني والأربعون — سعة مغفرة الله'), 'Nawawi transcription must include its first and final hadith');
assert.ok(nawawiText.includes('لا ضرر ولا ضرار') && nawawiText.includes('من بطأ به عمله لم يسرع به نسبه'), 'Nawawi transcription must retain key middle hadith text');
assert.ok(nawawiText.includes('رواه البخاري ومسلم') && nawawiText.includes('حديث حسن صحيح'), 'Nawawi transcription must retain source and grading notes from the selected edition');
assert.ok(nawawiEntry.includes('لم تتم مراجعته بعد من مختص في الحديث'), 'Nawawi must not claim specialist review before it occurs');
assert.ok(source.includes("name:'البيقونية'") && source.includes("licenseName:'CC BY-SA 4.0'"), 'Bayquniyyah must declare its source license');
assert.ok(source.includes("name:'تحفة الأطفال'") && source.includes("licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'"), 'Tuhfat al-Atfal must link its exact license');
assert.match(source, /if\(x\.licenseUrl\|\|x\.licenseName\|\|x\.licenseNotice\)\{const license=document\.createElement\('small'\)/, 'Reader must display rights status even when no license URL is available');
assert.match(source, /link\.rel='noopener noreferrer'/, 'All validated external source and license links must use safe rel attributes');
assert.match(source, /function zadMatnSafeExternalUrl\(value\)/, 'Matn source and license links must pass through a strict URL validator');
assert.match(source, /const safeUrl=zadMatnSafeExternalUrl\(url\);if\(!safeUrl\)return null/, 'Invalid external URLs must not produce clickable links');
assert.match(source, /const licenseLink=makeLink\(' قراءة شروط الرخصة',x\.licenseUrl\);if\(licenseLink\)license\.append\(licenseLink\)/, 'License links must use the same URL validation as source links');
assert.match(source, /const sourceLink=makeLink\('فتح المصدر',x\.sourceUrl\);if\(sourceLink\)actions\.append\(sourceLink\)/, 'Source links must be omitted when their URL is invalid');
const safeUrlMatch = source.match(/function zadMatnSafeExternalUrl\(value\)\{[\s\S]*?\n \}/);
assert.ok(safeUrlMatch, 'External URL validator must be extractable for behavior tests');
const safeExternalUrl = vm.runInNewContext('(' + safeUrlMatch[0] + ')', { URL });
assert.equal(safeExternalUrl('https://example.org/path'), 'https://example.org/path', 'Valid HTTPS source URLs must be retained');
assert.equal(safeExternalUrl('http://example.org/path'), '', 'Plain HTTP source URLs must be rejected');
assert.equal(safeExternalUrl('javascript:alert(1)'), '', 'JavaScript URLs must be rejected');
assert.equal(safeExternalUrl('data:text/html,hello'), '', 'Data URLs must be rejected');
assert.equal(safeExternalUrl('https://user:pass@example.org/path'), '', 'URLs containing embedded credentials must be rejected');
assert.equal(safeExternalUrl('not a URL'), '', 'Malformed URLs must be rejected');
assert.equal(safeExternalUrl(null), '', 'Missing URLs must be rejected safely');
assert.match(source, /أُعيد تنسيقه داخل التطبيق/);
assert.equal((source.match(/هذا النص المعاد تنسيقه متاح كذلك بموجب CC BY-SA 4.0\./g)||[]).length, 2, 'Both adapted texts must be explicitly marked ShareAlike');
for (const title of ['ألفية ابن مالك','متن ابن عاشر','رسالة ابن أبي زيد القيرواني']) {
  const start = source.indexOf("name:'" + title + "'");
  const end = source.indexOf("\n  {name:'", start);
  const entry = source.slice(start, end < 0 ? start + 1800 : end);
  assert.ok(entry.includes("licenseName:'") && entry.includes('النص الكامل غير مضمّن داخل التطبيق'), title + ' must disclose that the digital transcription rights are not verified');
}
assert.match(source, /if\(!x\.text&&x\.sourceLabel\)\{sourceInfo\.className='zad-library-note'/, 'Catalog entries without embedded text must show their source label');
assert.match(source, /if\(!x\.text&&\(x\.licenseName\|\|x\.licenseNotice\)\)\{rightsInfo\.className='zad-library-note'/, 'Catalog entries without embedded text must show their rights status');
assert.ok(source.includes("name:'الآجرومية'") && source.includes("sourceLabel:'ويكي مصدر — طبعة مصر 1343؛ التفريغ النصي يحتاج مقابلة ومراجعة'") && source.includes("licenseName:'حقوق التفريغ الرقمي غير محددة'") && source.includes('لم نتحقق مستقلاً من شروط إعادة استخدام هذا التفريغ الرقمي'), 'Ajurrumiyya must distinguish the historical edition status from unverified digital-transcription rights');
assert.match(source, /تم المتن بحمد الله`\},/);

const qayrawaniStart = source.indexOf("name:'رسالة ابن أبي زيد القيرواني'");
const qayrawaniEnd = source.indexOf("\\n  {name:'", qayrawaniStart);
const qayrawani = source.slice(qayrawaniStart, qayrawaniEnd < 0 ? qayrawaniStart + 30000 : qayrawaniEnd);
assert.match(qayrawani, /chapters:\[/, 'Qayrawani Risala must expose its chapter index');
assert.equal((qayrawani.match(/\"title\":/g)||[]).length, 44, 'Qayrawani Risala must list all 44 chapter headings');
assert.match(qayrawani, /\"text\":/, 'The first Qayrawani chapter must be embedded as an initial readable text');
assert.match(qayrawani, /من ذلك الإيمان بالقلب والنطق باللسان/, 'The first Qayrawani chapter must begin with its source text');
assert.match(qayrawani, /الأصل القديم: ملكية عامة/, 'Qayrawani source must distinguish the public-domain historical edition');
assert.match(qayrawani, /نص أولي|نصاً أولياً|تحت المراجعة|يحتاج مقابلة/, 'Qayrawani transcription must not be represented as a fully verified edition');
assert.match(source, /item\.chapters\|\|\[\]\)\.map\(chapter=>chapter\.title\+' '\+\(chapter\.text\|\|''\)\)/, 'Qayrawani chapter titles and text must be searchable');
assert.match(source, /فهرس الرسالة — '\+x\.chapters\.length\+' باباً'/, 'The app must render the Qayrawani chapter index in its matn card');
assert.match(source, /متن جزئي: '\+x\.chapters\.filter\(chapter=>chapter\.text\)\.length\+' من '\+x\.chapters\.length\+' باب متاح داخل التطبيق'/, 'The app must label a partial transcription accurately');

assert.match(source, /نصوص كاملة: '\+embeddedCount\+' من '\+matnItems\.length\+'؛ متون جزئية: '\+partialCount/);
assert.match(source, /النص الكامل متاح داخل التطبيق/);
assert.match(source, /النص الكامل غير مضمّن؛ افتح المصدر الأصلي/);
assert.match(source, /reviewLabel\.textContent='حالة المراجعة العلمية: '\+\(x\.reviewStatus\|\|'لم تتم مراجعته من مختص'\)/, 'Every matn must show a clear default scholarly-review status');
assert.match(source, /if\(!filteredItems\.length\)\{[\s\S]*?ما لقيناش متن يطابق البحث أو التصنيف المختار\.[\s\S]*?إظهار جميع المتون[\s\S]*?matnSearch\.value='';if\(matnFilter\)matnFilter\.value='الكل'/, 'Empty matn searches must explain the result and provide an accessible reset action');
assert.ok(source.includes('function normalizeMatnSearch(value){') && source.includes(".replace(/[\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي')"), 'Matn search must ignore Arabic diacritics, tatweel and common alef/yaa variants');
const normalizerMatch = source.match(/function normalizeMatnSearch\(value\)\{[^}]+\}/);
assert.ok(normalizerMatch, 'Arabic search normalizer must be extractable for behavior tests');
const normalizeMatnSearch = vm.runInNewContext('(' + normalizerMatch[0] + ')');
assert.equal(normalizeMatnSearch('إِبْنُ الْقَيِّمِ'), 'ابن القيم', 'Search must match Arabic words regardless of tashkeel and hamza form');
assert.equal(normalizeMatnSearch('مُحَمَّــــد'), 'محمد', 'Search must ignore diacritics and tatweel');
assert.equal(normalizeMatnSearch('الهدى'), 'الهدي', 'Search must normalize alif maqsurah to yaa');
assert.equal(normalizeMatnSearch('  آدابُ  '), 'اداب', 'Search must normalize alef variants and trim surrounding spaces');
assert.equal(normalizeMatnSearch(null), '', 'Search normalizer must safely handle empty values');

const fontReadMatch = source.match(/function zadMatnReadFontSize\(name\)\{[\s\S]*?\n \}/);
const fontWriteMatch = source.match(/function zadMatnWriteFontSize\(name,size\)\{[\s\S]*?\n \}/);
assert.ok(fontReadMatch && fontWriteMatch, 'Matn font preference helpers must exist');
const fontStorage = new Map();
const fontContext = {
  matnFontSizeKey: 'zad-matn-font-size-v1',
  localStorage: {
    getItem: key => fontStorage.has(key) ? fontStorage.get(key) : null,
    setItem: (key, value) => fontStorage.set(key, value)
  }
};
const fontHelpers = vm.runInNewContext('(' + fontReadMatch[0] + ')', fontContext);
const fontWriter = vm.runInNewContext('(' + fontWriteMatch[0] + ')', fontContext);
assert.equal(fontHelpers('الأصول الثلاثة'), 18, 'Matn font size defaults to 18px');
fontWriter('الأصول الثلاثة', 24);
assert.equal(fontHelpers('الأصول الثلاثة'), 24, 'Matn font size persists per title');
fontWriter('الآجرومية', 30);
assert.equal(fontHelpers('الأصول الثلاثة'), 24, 'Changing one matn does not overwrite another matn preference');
assert.equal(fontHelpers('الآجرومية'), 30, 'Each matn keeps its own font size');
fontWriter('الأصول الثلاثة', 99);
assert.equal(fontHelpers('الأصول الثلاثة'), 30, 'Stored font size is clamped to the maximum');
fontWriter('الأصول الثلاثة', 1);
assert.equal(fontHelpers('الأصول الثلاثة'), 14, 'Stored font size is clamped to the minimum');
fontStorage.set('zad-matn-font-size-v1', '{bad json');
assert.equal(fontHelpers('الأصول الثلاثة'), 18, 'Corrupt font preference storage falls back safely');
assert.match(source, /let fontSize=zadMatnReadFontSize\(x\.name\)/, 'Matn reader restores its saved font size');
assert.match(source, /zadMatnWriteFontSize\(x\.name,fontSize\)/, 'Matn reader persists font changes');
assert.match(source, /smaller\.disabled=fontSize<=14/, 'Disable decrease control at the minimum font size');
assert.match(source, /larger\.disabled=fontSize>=30/, 'Disable increase control at the maximum font size');
assert.match(source, /resetSize\.disabled=fontSize===18/, 'Disable reset control when default font size is active');

const audioFilterExpression = source.match(/const filteredAudioItems=zadAudioItems\.filter\(x=>normalizeMatnSearch\(x\.title\)\.includes\(q\)\)/);
assert.ok(audioFilterExpression, 'Audio title filtering must use the shared Arabic search normalizer');
const filterAudioItems = new Function('zadAudioItems','q','normalizeMatnSearch','return zadAudioItems.filter(x=>normalizeMatnSearch(x.title).includes(q));');
const audioFixtures = [{title:'إِبْنُ الْقَيِّمِ'}, {title:'مُحَمَّــــد'}, {title:'شرح الآجرومية'}];
assert.deepEqual(filterAudioItems(audioFixtures,normalizeMatnSearch('ابن القيم'),normalizeMatnSearch).map(x=>x.title),['إِبْنُ الْقَيِّمِ'], 'Audio search must ignore Arabic diacritics and normalize alef variants');
assert.deepEqual(filterAudioItems(audioFixtures,normalizeMatnSearch('محمد'),normalizeMatnSearch).map(x=>x.title),['مُحَمَّــــد'], 'Audio search must ignore Arabic diacritics and tatweel');
assert.deepEqual(filterAudioItems(audioFixtures,normalizeMatnSearch('الاجرومية'),normalizeMatnSearch).map(x=>x.title),['شرح الآجرومية'], 'Audio search must normalize Arabic spelling variants in titles');
assert.match(source, /const filteredAudioItems=zadAudioItems\.filter[\s\S]*?ما لقيناش تسجيل يطابق البحث\.[\s\S]*?إظهار جميع التسجيلات[\s\S]*?search\.value='';renderList\(\)/, 'Audio searches with no matches must offer an accessible reset action');
assert.match(source, /function buildMatnSearchIndex\(items\)\{return items\.map\(item=>\(\{item,searchText:normalizeMatnSearch\(\[item\.name,item\.category,item\.sourceLabel,item\.text,\(item\.chapters\|\|\[\]\)\.map\(chapter=>chapter\.title\+' '\+\(chapter\.text\|\|''\)\)\.join\(' '\)\]\.filter\(Boolean\)\.join\(' '\)\)\}\)\)\}/, 'Matn search index must normalize catalog metadata, embedded text and chapter text once when built');
assert.match(source, /const matnSearchIndex=buildMatnSearchIndex\(matnItems\)/, 'The normalized matn index must be built once from the catalog');
assert.match(app, /id="zad-matn-search"[^>]*placeholder="ابحث في اسم المتن أو مصدره أو نصه\.\.\."/, 'Search placeholder must explain that titles, sources and full text are searchable');
assert.match(app, /id="zad-matn-clear-search" type="button" hidden>مسح البحث<\/button>/, 'Matn library must expose a hidden-until-needed clear-search control');
assert.match(source, /if\(matnClearSearch\)matnClearSearch\.hidden=!q/, 'Clear-search control must only appear while a query is active');
assert.match(source, /matnClearSearch\?\.addEventListener\('click',\(\)=>\{if\(matnSearch\)matnSearch\.value='';renderMatn\(\);matnSearch\?\.focus\(\)\}\)/, 'Clearing matn search must reset the query, rerender and return focus to the search field');
const indexBuilderMatch = source.match(/function buildMatnSearchIndex\(items\)\{[\s\S]*?\}\n const matnSearchIndex=/);
assert.ok(indexBuilderMatch, 'Matn search-index builder must be extractable for behavior tests');
const indexBuilderSource = indexBuilderMatch[0].replace(/\n const matnSearchIndex=$/, '');
const buildMatnSearchIndex = new Function('normalizeMatnSearch','return (' + indexBuilderSource + ')')(normalizeMatnSearch);
const filterExpression = source.match(/const filteredItems=matnSearchIndex\.filter\(entry=>([\s\S]*?)\)\.map\(entry=>entry\.item\);/);
assert.ok(filterExpression, 'Indexed matn filtering expression must be extractable for behavior tests');
const filterMatnItems = new Function('matnSearchIndex','q','cat','return matnSearchIndex.filter(entry=>' + filterExpression[1] + ').map(entry=>entry.item);');
const searchFixtures = [
  {name:'الأصول الثلاثة',category:'عقيدة',sourceLabel:'مكتبة العقيدة',text:'اعلم رحمك الله'},
  {name:'الآجرومية',category:'لغة',sourceLabel:'مكتبة النحو',text:'الكلام هو اللفظ المركب'},
  {name:'متن تجريبي',category:'لغة',sourceLabel:'مصدر الفهرسة',text:'باب المبتدأ والخبر'}
];
const indexedFixtures = buildMatnSearchIndex(searchFixtures);
const chapterFixtures = {name:'رسالة تجريبية',chapters:[
  {title:'باب الطهارة',text:'الماء الطهور يرفع الحدث'},
  {title:'باب الصلاة',text:'شروط الصلاة وأركانها'},
  {title:'باب الزكاة',text:''}
]};
const chapterMatcherLine = source.split('\n').find(line => line.includes('function findMatchingMatnChapters(item,query)'));
assert.ok(chapterMatcherLine, 'Chapter matching must be isolated for direct behavior tests');
const chapterMatcherBody = chapterMatcherLine.slice(chapterMatcherLine.indexOf('{') + 1, chapterMatcherLine.lastIndexOf('}'));
const findMatchingMatnChapters = new Function('normalizeMatnSearch','return function(item,query){' + chapterMatcherBody + '}')(normalizeMatnSearch);
assert.deepEqual(findMatchingMatnChapters(chapterFixtures,'الطهارة').map(x=>x.title),['باب الطهارة'],'Chapter search must match normalized chapter titles');
assert.deepEqual(findMatchingMatnChapters(chapterFixtures,'يرفع الحدث').map(x=>x.title),['باب الطهارة'],'Chapter search must match embedded chapter text');
assert.deepEqual(findMatchingMatnChapters(chapterFixtures,'باب الصلاة').map(x=>x.title),['باب الصلاة'],'Chapter search must return only matching chapters');
assert.deepEqual(findMatchingMatnChapters(chapterFixtures,'غير موجود'),[],'Chapter search must return no false matches');
assert.deepEqual(findMatchingMatnChapters(chapterFixtures,''),[],'An empty query must not mark every chapter as a search match');

assert.equal(indexedFixtures.length, searchFixtures.length, 'Each catalog item must receive one precomputed search entry');
assert.equal(indexedFixtures[0].searchText, 'الاصول الثلاثة عقيدة مكتبة العقيدة اعلم رحمك الله', 'Search index must store normalized searchable fields');
assert.deepEqual(filterMatnItems(indexedFixtures,'مكتبة العقيدة','الكل').map(x=>x.name),['الأصول الثلاثة'], 'Search must find a matn by its source label');
assert.deepEqual(filterMatnItems(indexedFixtures,'المبتدا والخبر','الكل').map(x=>x.name),['متن تجريبي'], 'Search must find text inside the embedded matn');
assert.deepEqual(filterMatnItems(indexedFixtures,'اللفظ المركب','لغة').map(x=>x.name),['الآجرومية'], 'Full-text search must continue to respect the selected category');
assert.deepEqual(filterMatnItems(indexedFixtures,'لا يوجد','الكل'),[], 'No-match searches must return an empty result set');
assert.match(source, /info\.append\(title,category,availabilityLabel,reviewLabel\)/, 'Scholarly-review status must be visible in each matn card');
assert.match(source, /credit\.textContent\s*=\s*'المصدر: '\s*\+\s*\(x\.sourceLabel\s*\|\|/);
assert.doesNotMatch(source, /النص:\s*ويكي مصدر\s*[—-]\s*رخصة CC BY-SA/);

// The in-app audio library must not regress to social/video link lists.
assert.ok(source.includes("const ZAD_AUDIO_FEED='https://samirmoustafa.com/podcast.xml'"), 'Audio library must use the official RSS feed');
const feedResponseHelper = source.match(/function zadAudioIsSafeFeedResponse\(response\)\{[\s\S]*?\n \}/);
assert.ok(feedResponseHelper, 'RSS response validator must reject unsafe redirects and error documents');
const isSafeFeedResponse = vm.runInNewContext('(' + feedResponseHelper[0] + ')', {URL,ZAD_AUDIO_FEED:'https://samirmoustafa.com/podcast.xml'});
const feedResponse = (url, type, ok=true) => ({ok, url, headers:{get:()=>type}});
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','application/rss+xml')), true, 'Valid HTTPS RSS responses must be accepted');
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','text/xml; charset=utf-8')), true, 'XML content types with charset must be accepted');
assert.equal(isSafeFeedResponse(feedResponse('https://cdn.example.test/podcast.xml','application/rss+xml')), false, 'RSS redirects to an untrusted hostname must be rejected');
assert.equal(isSafeFeedResponse(feedResponse('https://user:pass@samirmoustafa.com/podcast.xml','application/rss+xml')), false, 'Credential-bearing RSS redirect URLs must be rejected');
assert.equal(isSafeFeedResponse(feedResponse('http://samirmoustafa.com/podcast.xml','application/rss+xml')), false, 'Insecure HTTP redirects must be rejected');
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','text/html')), false, 'HTML error pages must not be parsed as RSS');
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','application/json')), false, 'JSON error responses must not be parsed as RSS');
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','',false)), false, 'Non-success HTTP responses must be rejected');
assert.equal(isSafeFeedResponse(feedResponse('https://samirmoustafa.com/podcast.xml','')), true, 'Valid HTTPS feeds without a declared content type remain compatible');
const enclosureUrlHelper = source.match(/function zadAudioSafeEnclosureUrl\(value\)\{[\s\S]*?\n \}/);
assert.ok(enclosureUrlHelper, 'RSS enclosure URLs must use a strict HTTPS URL validator');
const safeEnclosureUrl = vm.runInNewContext('(' + enclosureUrlHelper[0] + ')', {URL});
assert.equal(safeEnclosureUrl('https://cdn.example.test/lesson.mp3'), 'https://cdn.example.test/lesson.mp3', 'Valid HTTPS enclosure URLs must be accepted');
assert.equal(safeEnclosureUrl('http://cdn.example.test/lesson.mp3'), '', 'HTTP enclosure URLs must be rejected');
assert.equal(safeEnclosureUrl('https://user:pass@cdn.example.test/lesson.mp3'), '', 'Credential-bearing enclosure URLs must be rejected');
assert.equal(safeEnclosureUrl('https://localhost/lesson.mp3'), '', 'Localhost enclosure URLs must be rejected');
assert.equal(safeEnclosureUrl('not a URL'), '', 'Malformed enclosure URLs must be rejected');
const audioTypeHelper = source.match(/function zadAudioIsAudioEnclosure\(url,mimeType\)\{[\s\S]*?\n \}/);
assert.ok(audioTypeHelper, 'Audio RSS parser must include a reusable enclosure-type validator');
const isAudioEnclosure = vm.runInNewContext('(' + audioTypeHelper[0] + ')');
assert.equal(isAudioEnclosure('https://cdn.example.test/lesson.mp3', ''), true, 'Known audio extensions must be accepted when RSS omits MIME type');
assert.equal(isAudioEnclosure('https://cdn.example.test/lesson.mp3', 'audio/mpeg'), true, 'Audio MIME types must be accepted');
assert.equal(isAudioEnclosure('https://cdn.example.test/lesson.mp3', 'application/octet-stream'), true, 'Generic binary MIME types must allow known audio extensions');
assert.equal(isAudioEnclosure('https://cdn.example.test/lesson.mp3', 'binary/octet-stream'), true, 'Binary MIME types must allow known audio extensions');
assert.equal(isAudioEnclosure('https://cdn.example.test/lesson.mp3', 'text/html'), false, 'Declared non-audio MIME types must be rejected even when the URL ends in .mp3');
assert.equal(isAudioEnclosure('https://cdn.example.test/document.pdf', ''), false, 'Unknown non-audio extensions must be rejected when MIME type is absent');
assert.match(source, /zadAudioIsAudioEnclosure\(url,mimeType\)/, 'RSS parsing must apply the enclosure-type validator before adding a track');
assert.match(source, /status\.setAttribute\('role','status'\);status\.setAttribute\('aria-live','polite'\)/, 'Audio feed loading and error status must be announced to assistive technology');
assert.match(source, /playing\.setAttribute\('role','status'\);playing\.setAttribute\('aria-live','polite'\)/, 'Audio playback and download status changes must be announced to assistive technology');
assert.match(source, /const feedController=new AbortController\(\);const feedTimeout=setTimeout\(\(\)=>feedController\.abort\(\),15000\)/, 'Audio feed requests must have a bounded timeout');
assert.match(source, /fetch\(ZAD_AUDIO_FEED,\{mode:'cors',cache:'no-cache',signal:feedController\.signal\}\)/, 'Audio feed fetch must use the timeout abort signal');
assert.ok(source.includes('const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),30000);let response,contentType,blob;try{response=await fetch(item.url,{signal:controller.signal})') && source.includes('blob=await response.blob()}finally{clearTimeout(timeout)}'), 'Web audio file download timeout must cover the response body, not only response headers');
assert.match(source, /error\?\.name==='AbortError'\?'تأخّر تنزيل التسجيل أكثر من 30 ثانية/, 'Audio download timeout must show a specific retry hint');
assert.match(source, /\.finally\(\(\)=>clearTimeout\(feedTimeout\)\)/, 'Audio feed timeout must be cleared after completion');
assert.match(source, /catch\(error=>\{status\.textContent=error\?\.name==='AbortError'\?/, 'Audio feed timeout must show a specific retry hint');
assert.doesNotMatch(source, /youtube\.com|youtu\.be|instagram\.com/i, 'Audio library must not add YouTube or Instagram destinations');

// Protect the approved primary navigation and the removed home shortcuts.
const navStart = app.indexOf('<nav class="nav" aria-label="أقسام الموقع">');
const navEnd = app.indexOf('</nav>', navStart);
assert.ok(navStart >= 0 && navEnd > navStart, 'Primary navigation must exist');
const nav = app.slice(navStart, navEnd);
const orderedNav = ['data-page="home"', 'data-page="morning"', 'data-page="evening"', 'data-page="audio-library"', 'data-page="matn-library"', 'data-page="settings"'];
const navPositions = orderedNav.map(item => nav.indexOf(item));
assert.ok(navPositions.every(position => position >= 0), 'All six primary navigation items must remain');
assert.deepEqual(navPositions, [...navPositions].sort((a, b) => a - b), 'Primary navigation order must remain approved');
assert.match(nav, /data-page="prayer-times"/);
assert.match(nav, /data-page="quran"/);
assert.doesNotMatch(nav, /data-page="tasbeeh"/);
const homeStart = app.indexOf('<section class="view active" id="home">');
const homeEnd = app.indexOf('</section>', homeStart);
const home = app.slice(homeStart, homeEnd);
assert.ok(homeStart >= 0 && homeEnd > homeStart, 'Home view must exist');
assert.doesNotMatch(home, /وردك اليوم|data-go="tasbeeh"|data-page="tasbeeh"/, 'Removed daily wird and tasbeeh shortcuts must stay absent');

// Offline audio records must retain enough metadata to render saved tracks consistently on web and Android.
assert.match(source, /put\(\{url:item\.url,id:item\.id,title:item\.title,category:item\.category\|\|'محاضرات',duration:item\.duration\|\|'',mimeType:item\.mimeType\|\|contentType\|\|'',blob,savedAt:Date\.now\(\)\}\)/, 'Web offline records must preserve the supplied or detected MIME type');
assert.match(source, /if\(saved\?\.uri\).*تشغيل من ملفات التطبيق دون إنترنت/s);
assert.match(source, /async function zadAudioPlay[\s\S]*?const info=await Filesystem\.stat\(\{directory:Directory\.Data,path:saved\.path\}\)/, 'Android playback must verify that a saved file still exists');
assert.match(source, /zadAudioWriteNativeSaved\(zadAudioNativeSaved\(\)\.filter\(x=>x\.url!==item\.url\)\);player\.src=item\.url/, 'Missing Android offline files must clear stale metadata and fall back to streaming');
assert.match(source, /else if\(saved\?\.blob\)\{if\(saved\.blob\.size\)/, 'Web playback must reject empty saved audio blobs');
assert.match(source, /player\.pause\(\);player\.removeAttribute\('src'\);player\.load\(\)/, 'Playback must stop and release the previous track before switching sources');
assert.match(source, /const request=\+\+zadAudioPlayRequest[\s\S]*?if\(request!==zadAudioPlayRequest\)return/, 'Rapid track changes must ignore stale asynchronous playback requests');
assert.match(source, /zadAudioPlayRequest=0/, 'Playback request sequence must be initialized');
assert.match(source, /let zadAudioErrorHandler=null/, 'Playback errors must be tracked per active audio request');
assert.match(source, /player\.removeEventListener\('error',zadAudioErrorHandler\)/, 'Switching tracks must detach the previous playback error handler');
assert.match(source, /zadAudioErrorHandler=\(\)=>\{if\(request===zadAudioPlayRequest&&zadAudioCurrent===item\)/, 'A delayed media error must not overwrite the status of a newer track');
assert.match(source, /zadAudioErrorHandler=\(\)=>\{if\(request===zadAudioPlayRequest&&zadAudioCurrent===item\)status\.textContent='تعذّر تحميل التسجيل؛ تثبّت من الاتصال أو أعد تنزيله للاستماع دون إنترنت\.'\}/, 'The active playback request must report media loading failures without allowing stale requests to overwrite current status');
assert.match(source, /await Filesystem\.deleteFile\(\{directory:Directory\.Data,path:saved\.path\}\)/, 'Stale native offline files must be removed when validation fails');
assert.match(source, /await zadAudioDelete\(item\)\.catch\(\(\)=>\{\}\)/, 'Empty web offline records must be removed instead of retained indefinitely');
assert.match(source, /else if\(saved\?\.blob\).*تشغيل من الهاتف دون إنترنت/s);
assert.match(source, /const ZAD_AUDIO_DB='zad-audio-offline-v1'/);
assert.match(source, /const info=await Filesystem\.stat\(\{directory:Directory\.Data,path\}\);if\(!info\.size\)throw new Error\('الملف الصوتي فارغ'\)/, 'Android downloads must verify that a non-empty file was saved');
assert.match(source, /FileTransfer\.downloadFile\(\{url:item\.url,path:target\.uri,progress:false,connectTimeout:30000,readTimeout:30000\}\)/, 'Android audio downloads must bound connection and stalled-read waits');
assert.match(source, /catch\(error\)\{try\{await Filesystem\.deleteFile\(\{directory:Directory\.Data,path\}\)\}catch\(_\)\{\}throw error\}/, 'Failed Android downloads must clean up partial files');
assert.ok(source.includes("contentType=(response.headers.get('content-type')||'').toLowerCase()"), 'Web downloads must inspect the response content type');
assert.match(source, /contentType\.startsWith\('text\/'\)\|\|contentType\.includes\('application\/json'\)\|\|contentType\.includes\('application\/xml'\)/, 'Web downloads must reject HTML, JSON and XML error pages');

assert.match(source, /zad-matn-reader-controls/, 'Matn reader must expose scoped text-size controls');

assert.match(source, /const partialCount=matnItems\.filter\(item=>!item\.text&&item\.chapters\?\.some\(chapter=>chapter\.text\)\)\.length/, 'Catalog must count partial chapter texts separately from complete texts');
assert.match(source, /const matchingChapters=findMatchingMatnChapters\(x,q\)/, 'Matn search results must use the shared chapter matcher');
assert.match(source, /نتيجة البحث داخل: '\+matchingChapters\.map\(chapter=>chapter\.title\)\.join\('، '\)/, 'The reader list must show the chapter titles matching a search');
assert.match(source, /chapterList\.open=matchingChapters\.length>0/, 'A chapter search result must expand its chapter index automatically');
assert.match(source, /reader\.open=matchingChapters\.includes\(chapter\)/, 'A chapter matching the search must open automatically for reading');
assert.match(source, /نصوص كاملة: '\+embeddedCount\+' من '\+matnItems\.length\+'؛ متون جزئية: '\+partialCount/, 'Catalog availability summary must distinguish complete and partial works');
assert.match(source, /zadMatnReadFontSize\(x\.name\+' — '\+chapter\.title\)/, 'Each embedded chapter must restore its own saved reader font size');
assert.match(source, /zadMatnWriteFontSize\(x\.name\+' — '\+chapter\.title,fontSize\)/, 'Each embedded chapter must persist its own reader font size');
assert.match(source, /تصغير خط '\+chapter\.title/, 'Chapter reader must provide accessible decrease-font control');
assert.match(source, /تكبير خط '\+chapter\.title/, 'Chapter reader must provide accessible increase-font control');
assert.match(source, /resetSize\.addEventListener\('click',\(\)=>\{fontSize=18;updateChapterFontSize\(\)\}\)/, 'Chapter reader must restore the default font size');

assert.match(source, /fontSize=Math\.max\(14,fontSize-2\)/, 'Matn font size must have a readable lower bound');
assert.match(source, /fontSize=Math\.min\(30,fontSize\+2\)/, 'Matn font size must have an upper bound');
assert.match(source, /resetSize\.addEventListener\('click',\(\)=>\{fontSize=18;updateFontSize\(\)\}\)/, 'Matn reader must restore its default font size');
assert.match(source, /sizeLabel\.setAttribute\('aria-live','polite'\)/, 'Font-size changes must be announced accessibly');
assert.match(app, /\.zad-matn-reader-controls\{display:flex;align-items:center;flex-wrap:wrap;gap:8px/, 'Reader controls must wrap cleanly on narrow screens');
assert.match(app, /\.zad-matn-reader-controls button\{min-height:42px/, 'Reader controls must have touch-friendly button targets');
assert.match(app, /\.zad-matn-reader-controls button:focus-visible/, 'Reader controls must expose a visible keyboard focus state');
// External source and license URLs are restricted to credential-free HTTPS.
console.log('Matn catalog checks passed:', {
  entries: names.length,
  uniqueNames: new Set(names).size,
  sourcedEntries: sourceUrls.length,
  labeledEntries: sourceLabels.length,
  embeddedTexts: embeddedTexts.length
});
