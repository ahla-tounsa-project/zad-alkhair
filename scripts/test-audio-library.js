'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const window = {};
vm.runInNewContext(source, {
  document: { getElementById: () => null },
  window,
  localStorage: { getItem: () => '[]', setItem: () => {} }
});
assert.equal(window.zadAudioRecordingCounts.find(x=>x.id==='abu-ishaq-al-huwaini').count, 18, 'Huwaini player must contain eighteen individually indexed recordings');
assert.equal(window.zadAudioRecordingCounts.find(x=>x.id==='samir-mustafa').count, 19, 'Samir Mustafa must have nineteen individually indexed listening pages');
assert.equal(window.zadAudioRecordingCounts.reduce((sum,x)=>sum+x.count,0), 56, 'audio catalogue must include 56 individually indexed listening pages');
assert.equal(window.zadAudioRecordingCounts.find(x=>x.id==='mahmoud-shaaban').count, 9, 'Mahmoud Shaban must have nine individually indexed listening pages');
assert.equal(window.zadAudioRecordingPageUrls.length, 56, 'all 56 indexed listening pages must be exposed to regression checks');
assert.equal(new Set(window.zadAudioRecordingPageUrls).size, 56, 'every indexed listening page URL must be unique; duplicates are forbidden');
const canonicalAudioPageKeys = window.zadAudioRecordingPageUrls.map(url => url.replace(/^https?:\/\/(?:old\.|www\.)?way2allah\.com/i, 'https://way2allah.com').replace(/\/+$/, ''));
assert.equal(new Set(canonicalAudioPageKeys).size, 56, 'the same Way2Allah lecture must not be duplicated under old/www host aliases');
assert.equal(window.zadAudioRecordingCounts.filter(x=>x.count>0).length, 6, 'all six scholars must have individually indexed listening pages');
assert.deepEqual(Array.from(window.zadAudioScholarIds), [
  'samir-mustafa', 'abu-ishaq-al-huwaini', 'mahmoud-shaaban',
  'abdulaziz-al-turaifi', 'khalid-al-fulaij', 'abbas-battawi'
], 'catalogue must contain exactly the six requested scholars');
const matches = window.zadAudioScholarMatchesSearch;
assert.equal(typeof matches, 'function');
assert.equal(matches({name:'الشيخ أبو إسحاق الحويني'}, 'ابو اسحاق'), true);
assert.equal(matches({name:'الشيخ عبد العزيز الطريفي'}, 'الطُّرَيْفِي'), true);
assert.equal(matches({name:'الشيخ سمير مصطفى'}, 'سمير'), true);
assert.equal(matches({name:'الشيخ عباس بتاوي رحمه الله'}, 'عباس بتاوي'), true);
assert.equal(matches({name:'الشيخ خالد الفليج'}, 'محمود'), false);
assert.equal(matches({name:'الشيخ سمير مصطفى'}, ''), true);
assert.ok(source.includes("عدد الشيوخ المطابقين: '+matches.length+' من '+audioScholars.length"), 'audio catalogue must announce the live result count');
assert.ok(source.includes("ما لقيناش شيخ بالاسم هذا"), 'audio search must show a helpful empty state');
assert.ok(source.includes("matches.forEach(x=>{"), 'audio scholar cards must render only the filtered matches');
assert.ok(source.includes("x.recordings?.length?'صفحات استماع مفهرسة: '+x.recordings.length"), 'scholar cards must show the number of indexed listening pages');
assert.ok(source.includes("card.setAttribute('aria-controls','zad-audio-detail')"), 'scholar cards must expose their detail region to assistive technology');
assert.ok(source.includes("card.setAttribute('aria-expanded','false')"), 'scholar cards must expose collapsed state');
assert.ok(source.includes("triggerCard.setAttribute('aria-expanded','true')"), 'opening a scholar must update expanded state');
assert.ok(source.includes("triggerCard?.focus()"), 'returning to scholar list must restore keyboard focus');
assert.ok(source.includes("const sourceHeading=document.createElement('h4')"), 'source links must be grouped under a count heading');
assert.ok(source.includes("link.setAttribute('aria-label',label+' — يفتح في تبويب جديد')"), 'external source links must announce new-tab behavior');
assert.ok(source.includes('https://samirmoustafa.com/audio'));
assert.ok(source.includes('https://samirmoustafa.com/podcast.xml'));
assert.ok(source.includes('https://www.youtube.com/@Dr.Mahmoud_Shaban'));
assert.ok(source.includes('https://open.spotify.com/show/5V73ri9sP9t4UH92jvpjm7'), 'Mahmoud Shaban independent audio podcast must be listed separately from his channel');
assert.ok(source.includes('https://audio.islamweb.net/audio/lectures/452'), 'Huwaini archive catalogue must remain available as a distinct non-official source');
assert.ok(source.includes("recordings:[") && source.includes("كيف تصلي") && source.includes("حياة القلب"), 'Huwaini catalogue must include all eighteen indexed Islamweb recordings');
assert.ok(source.includes('https://audio.islamweb.net/audio/info/87465/كيف-تصلي'), 'Huwaini recordings must link to the exact Islamweb listening pages');
assert.ok(source.includes("recordingsTitle.textContent='تسجيلات متاحة للاستماع ('+scholar.recordings.length+')'"), 'Huwaini detail must show the indexed recording count');
assert.ok(source.includes("makeLink((index+1)+'. '+recording.title,recording.pageUrl)"), 'each recording must open its exact source page for listening');


assert.ok(source.includes('زاد الخير لا ينسخ الملفات ولا يعيد استضافتها'), 'source links must disclose that recordings remain hosted externally');
assert.ok(!source.includes("document.createElement('audio')"), 'do not ship an internal player until direct media streams are verified');
assert.ok(source.includes('فهرس 865 مادة صوتية (أرشيف مستقل)'), 'Huwaini archive must be labelled with its source type and catalogue count');
assert.ok(source.includes('https://audio.islamweb.net/audio/lectures/2102'));
assert.ok(source.includes('https://www.al-eman.com/'));
assert.ok(source.includes('https://audio.islamweb.net/audio/info/318347/'));
assert.ok(source.includes('https://audio.islamweb.net/audio/info/467352/'));
assert.ok(source.includes('https://audio.islamweb.net/audio/info/415042/'), 'Turaifi first lecture in the five-part verified series must be indexed');
assert.ok(source.includes('https://audio.islamweb.net/audio/info/415059/'), 'Turaifi fifth lecture in the five-part verified series must be indexed');
assert.equal(window.zadAudioRecordingCounts.find(x=>x.id==='khalid-al-fulaij').count, 1, 'Khalid Al-Fulaij must have one individually verified individual listening page');
assert.equal(window.zadAudioRecordingCounts.find(x=>x.id==='abdulaziz-al-turaifi').count, 7, 'Turaifi must have seven individually indexed listening pages');
assert.ok(source.includes('https://islam-call.com/lesson/3886/'));
assert.ok(source.includes('https://salafroad.com/شرح-كشف-الشبهات-للشيخ-خالد-الفليج/'));
assert.ok(fs.readFileSync('scripts/check-audio-streams.js', 'utf8').includes('hasAttribution'), 'automated source check must validate lecturer attribution as well as audio availability');
assert.ok(fs.readFileSync('scripts/check-audio-streams.js', 'utf8').includes('SKIP 403 Islamweb restricts automated GitHub runner'), 'anti-bot 403 must be reported as a skipped automated check, not a broken recording');
assert.ok(fs.readFileSync('scripts/check-audio-streams.js', 'utf8').includes('let skipped = 0;'), 'source verifier must report pages blocked to CI separately from verified pages');
assert.ok(source.includes('307 مواد صوتية'));
assert.ok(source.includes('484 مادة صوتية'));
assert.ok(source.includes('صفحة السلسلة — خمسة دروس'), 'Khalid Al-Fulaij five-lesson listening series must be included');
assert.ok(source.includes('https://baheth.ieasybooks.com/en/speakers/'), 'Khalid Al-Fulaij speaker archive must be available as a collection source');
assert.ok(source.includes('https://baheth.ieasybooks.com/en/playlists/'), 'Baheth audio playlists must be exposed as external collection sources, not counted as individual recordings');
assert.ok(source.includes('https://www.way2allah.com/khotab-item-71984.htm'), 'Mahmoud Shaban first exact listening page must be indexed');
assert.ok(source.includes('https://old.way2allah.com/khotab-item-74229.htm'), 'Mahmoud Shaban second exact listening page must be indexed');
assert.ok(source.includes('https://old.way2allah.com/khotab-item-74234.htm'), 'Mahmoud Shaban third exact listening page must be indexed');
assert.ok(source.includes('https://way2allah.com/khotab-item-69846.htm'), 'Mahmoud Shaban fourth exact listening page must be indexed');
assert.ok(source.includes('مصادر منشورة — يلزم فحص التسجيلات'));
assert.ok(source.includes('جودة كل ملف وحقوق إعادة نشره لم تُحسم؛ الروابط للتشغيل من المصدر فقط.'));
console.log('Audio library tests passed: six scholars, 56 verified unique listening pages, exact source links, Arabic search normalization and cautious verification labels.');

assert.ok(source.includes('https://www.way2allah.com/khotab-item-74233.htm'), 'Mahmoud Shaban page 74233 must be indexed');
assert.ok(source.includes('https://www.way2allah.com/khotab-item-74231.htm'), 'Mahmoud Shaban page 74231 must be indexed');
assert.ok(source.includes('https://www.way2allah.com/khotab-item-73668.htm'), 'Mahmoud Shaban page 73668 must be indexed');
assert.ok(source.includes('https://www.way2allah.com/khotab-item-74864.htm'), 'Mahmoud Shaban page 74864 must be indexed');
assert.ok(source.includes('https://www.way2allah.com/khotab-item-74187.htm'), 'Mahmoud Shaban distinct Surah An-Nur lesson 74187 must be indexed');
assert.ok(source.includes('Qa1U_830xvk'), 'Khalid Al-Fulaij lesson 1 must have an individual source link');

assert.ok(source.includes('https://samirmoustafa.com/audio/c3aec1f5-895e-48d0-a1c8-d035eeb410ad'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — الشرك ج1');
assert.ok(source.includes('https://samirmoustafa.com/audio/75934968-6672-4fee-85bc-fd533f179040'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — مشاهد من يوم القيامة');
assert.ok(source.includes('https://samirmoustafa.com/audio/5804b958-2801-4570-bff9-6a7cec390347'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — الافتقار إلى الله');
assert.ok(source.includes('https://samirmoustafa.com/audio/2ee187fd-11e1-4360-9388-98ca2bc75d37'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — قصة همة');
assert.ok(source.includes('https://samirmoustafa.com/audio/fd8fdfe2-c4ea-4722-856b-f23b7a75e4e2'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — الرجولة');
assert.ok(source.includes('https://samirmoustafa.com/audio/6fe43f10-4ff4-4ac8-9ecb-3df65a5be758'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — محاسبة النفس 1');
assert.ok(source.includes('https://samirmoustafa.com/audio/22180e3c-3160-403c-b449-191f4ad34237'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — دقات غالية');
assert.ok(source.includes('https://samirmoustafa.com/audio/d4cc6097-71fb-453a-aff2-a715f9a32bee'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — التوبة');
assert.ok(source.includes('https://samirmoustafa.com/audio/a8437983-9b4a-4e25-af99-b47b5259ecca'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — الثبات عند الملمات');
assert.ok(source.includes('https://samirmoustafa.com/audio/07cabdbc-fb0d-47b7-8e19-fc8cc5093e25'), 'Samir Mustafa official audio page must be indexed: شرح كتاب الفوائد — علاج الكبر');