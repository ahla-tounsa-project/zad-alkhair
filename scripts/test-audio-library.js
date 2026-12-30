const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.listeners = {};
    this.attributes = {};
    this.value = '';
    this.hidden = false;
    this.textContent = '';
    this.className = '';
  }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = [...nodes]; }
  addEventListener(type, callback) { this.listeners[type] = callback; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  click() { this.listeners.click?.({ key: 'Enter', preventDefault() {} }); }
  querySelector() { return null; }
}

const ids = [
  'zad-audio-scholars', 'zad-audio-search', 'zad-audio-notice',
  'zad-audio-detail', 'zad-matn-list', 'zad-matn-search', 'zad-matn-filter', 'zad-matn-storage-status', 'zad-matn-result-status'
];
const elements = Object.fromEntries(ids.map(id => [id, new Element('div')]));
elements['zad-matn-filter'].value = 'الكل';

const storage = new Map();
let failStorageWrite = false, failStorageRead = false;
const document = {
  getElementById(id) { return elements[id] || null; },
  createElement(tag) { return new Element(tag); }
};

const windowListeners = new Map();
const window = {
  addEventListener(type, callback) {
    if (!windowListeners.has(type)) windowListeners.set(type, new Set());
    windowListeners.get(type).add(callback);
  },
  removeEventListener(type, callback) { windowListeners.get(type)?.delete(callback); },
  dispatchEvent(type) { for (const callback of [...(windowListeners.get(type) || [])]) callback({ type }); },
  listenerCount(type) { return windowListeners.get(type)?.size || 0; }
};
const navigator = { onLine: true };

const localStorage = {
  getItem(key) { if (failStorageRead) throw new Error('storage read blocked'); return storage.has(key) ? storage.get(key) : null; },
  setItem(key, value) { if (failStorageWrite) throw new Error('storage quota exceeded'); storage.set(key, String(value)); }
};

const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const androidInstaller = fs.readFileSync('scripts/install-android-adhan.py', 'utf8');
const matnSourceUrls = [...source.matchAll(/sourceUrl:'([^']+)'/g)].map(match => match[1]);
assert.equal(matnSourceUrls.length, 11, 'all eleven matn entries declare a source URL');
assert.equal([...source.matchAll(/rightsStatus:'([^']+)'/g)].length, 11,
  'every matn entry explicitly states its reuse-rights status');
assert.ok(!source.includes('نسخة ملكية عامة'),
  'the catalogue does not overstate public-domain status for a specific edition');
assert.match(source, /اطلاع عبر المصدر الأصلي فقط؛ لم يثبت إذن نسخ أو إعادة استضافة/,
  'the interface distinguishes source access from permission to reproduce content');
assert.equal(new Set(matnSourceUrls).size, 11, 'matn source URLs are unique');
assert.ok(matnSourceUrls.every(url => url.startsWith('https://')),
  'all indexed matn sources use HTTPS');
const allSourceUrls = [...source.matchAll(/(?:sourceUrl|audioUrl|url):'([^']+)'/g)].map(match => match[1]);
assert.ok(allSourceUrls.length >= matnSourceUrls.length, 'all external catalogue links are included in source validation');
assert.ok(allSourceUrls.every(value => {
  try { const parsed = new URL(value); return parsed.protocol === 'https:' && !parsed.username && !parsed.password; }
  catch (_) { return false; }
}), 'every indexed audio and matn source is HTTPS and contains no embedded credentials');
assert.match(source, /function safeSourceUrl\(value\)[\s\S]*parsed\.protocol!=='https:'/,
  'runtime source links reject insecure protocols');
assert.match(source, /link\.rel='noopener noreferrer'/,
  'external tabs are isolated from the app window');
const html = fs.readFileSync('index.html', 'utf8');
assert.match(html, /<meta name="referrer" content="strict-origin-when-cross-origin">/, 'the app sends the minimum origin referrer required by embedded YouTube playback');
assert.match(html, /<option value="saved">المحفوظة<\/option>/,
  'saved-only filter is present in the actual library controls');
assert.match(html, /\.zad-matn-item\{display:flex;flex-wrap:wrap;/,
  'matn row wraps the embedded reader below its metadata and actions');

vm.runInNewContext(source, { document, localStorage, console, URL, window, navigator });

const cards = elements['zad-audio-scholars'].children;
assert.equal(cards.length, 7, 'all seven indexed scholar cards render');
assert.match(source, /قناة الصوتيات الرسمية على تيليغرام/,'Samir Mustafa official audio channel is indexed as a separate route from the unavailable RSS feed');
assert.match(source,/أرشيف صوتي مستقل غير رسمي/,'the 560-item Samir audio archive is correctly identified as independent and unofficial, not attributed to the Sheikh');
assert.match(source,/لا يُنسب إلى الشيخ ولا يُضمّن مشغّله قبل التحقق من الإذن/,'the app explains that the unofficial archive is external-only pending permission');
assert.match(source,/audio\/5f932ead-bfbc-4832-b7d0-95a3409207c7/,'a sample item page discovered in the 560-item archive is recorded only as an external source');
assert.match(source, /t\.me\/media_samir/,'the separately identified Samir Mustafa audio channel is available as a source link, without claiming in-app playback');
assert.ok(!source.includes('podcast.xml'),'the known unavailable RSS endpoint is not exposed as a playable or browsable app source');
assert.match(source, /t\.me\/sotyaat_samir\/44/,'the official source-linked Aqaaid al-Balaa audio series index is present');
assert.match(source, /t\.me\/sotyaat_samir\/49/,'the official source-linked Aqeedah lecture index is present');
assert.match(source, /t\.me\/s\/Alheweny/,'Abu Ishaq al-Huwaini official Telegram audio archive is indexed');
assert.match(source, /t\.me\/Alheweny\/58862/,'a specific official Huwaini media post with a displayed duration is indexed');
assert.match(source, /t\.me\/Alheweny\/58863/,'a second specific official Huwaini media post is indexed');
assert.match(source, /t\.me\/Alheweny\/58864/,'the identified official Huwaini clip is indexed with its subject');
assert.match(source, /www\.youtube\.com\/embed\//,'official YouTube lectures use the privacy-enhanced embedded player');
assert.match(source, /youtubeId:'2OzTojifo78'/,'a full-length lecture is indexed from the official Huwaini Artist Channel');
assert.match(source, /youtubeId:'Iz1Eh7k-q94'/,'a second full-length Huwaini lecture is indexed from the official channel');
assert.match(source, /t\.me\/s\/abdulazizatarefe/,'Abdulaziz al-Turaifi official audio posts are indexed');
assert.match(source, /t\.me\/abdulazizatarefe\/12735/,'a specific official Turaifi audio post with a 4:56 duration is indexed');
assert.match(source,/Apple Podcasts يعرض 571 حلقة/,'the Turaifi podcast is attributed to the Al-Manar Al-Hadi project rather than claimed as a verified official Sheikh channel');
assert.ok(source.includes('https://redcircle.com/shows/altarefe11'),'the Turaifi RedCircle publisher page is indexed as an external-only original player');
assert.ok(source.includes('https://redcircle.com/embedded-player/sh/2d1b47c8-4caa-443b-8e55-373c550df947/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d'),'the exact RedCircle publisher-issued embed endpoint is indexed for the Turaifi episode');
assert.match(source,/function safeRedCircleEmbedUrl\(value\)[\s\S]*parsed\.hostname!=='redcircle\.com'[\s\S]*parts\[1\]!=='embedded-player'[\s\S]*parts\[5\]/,'RedCircle iframe URLs are restricted to the publisher embed path and UUID format');
assert.ok(source.includes('https://way2allah.com/khotab-audio-17.htm'),'the separate Way2Allah Huwaini archive is indexed as an external-only collection');
assert.match(source, /ظهور الزنا والتعري في النساء/,'the official Turaifi audio post is indexed with its published title');
assert.ok(source.includes('https://www.youtube.com/@Dr.Mahmoud_Shaban'),'Mahmoud Shaaban verified official YouTube channel is indexed instead of the known unofficial Telegram channel');
assert.match(source, /youtubeId:'NynTjmmYIlg'/,'a specific Samir Mustafa recording is indexed from the official YouTube channel');
assert.match(source, /youtubeId:'C5x-iy8BcR0'/,'a full-length Samir Mustafa Seerah lecture is indexed from the official channel');
assert.match(source, /youtubeId:'k7qnc5U8Jos'/,'a Samir Mustafa tafsir lecture is indexed from the official channel');
assert.match(source, /youtubeId:'pr-keWOH3yE'/,'a second long Samir Mustafa lecture is indexed from the official channel');
assert.match(source, /youtube\.com\/watch\?v=ByT2Xa1TgRY/,'a specific lecture from Mahmoud Shaaban verified channel is indexed');
assert.match(source, /youtube\.com\/watch\?v=vekGK6HA048/,'a second specific lecture from Mahmoud Shaaban verified channel is indexed');
assert.match(source, /أرشيف نداء الإسلام — صفحة المحاضر/,'Abbas Battawi source archive is clearly attributed to Islam Call rather than an official channel');
assert.match(source, /lesson\/3886\/okft-maa-mghsl-lamot/,'Abbas Battawi first specific audio page is indexed with source provenance');
assert.match(source, /lesson\/4337\/kss-o-aabr-lbaad-lmot/,'Abbas Battawi second specific audio page is indexed with source provenance');
assert.equal([...source.matchAll(/audioUrl:'([^']+)'/g)].length,3,'two Abbas Battawi source URLs and one official Khalid Al-Fulaij stream are indexed');
assert.match(source,/audioUrl:'https:\/\/www\.islam-call\.com\/audio\/series\/3886\/alamwat-1\.mp3'/,'first Abbas stream points to the original Islam Call MP3 endpoint');
assert.match(source,/audioUrl:'https:\/\/www\.islam-call\.com\/audio\/series\/4337\/kasswaebrlbadalmwta\.mp3'/,'second Abbas stream points to the original Islam Call MP3 endpoint');
assert.match(source,/function safeAudioUrl\(value\)[\s\S]*files\.faqieh\.com[\s\S]*ojsa665a56gzzht65sqodnqm9uny/,'direct audio streaming is restricted to exact reviewed Islam Call and Faqieh endpoints');
assert.equal([...source.matchAll(/externalOnly:true/g)].length,3,'three identity-matched Islamweb archives are linked externally only; no uncertain author match is included');
assert.doesNotMatch(source,/audio\/lectures\/1074/,'a different speaker named Samir Mustafa Faraj is not misattributed to Sheikh Samir Mustafa');
assert.match(source,/audio\/lectures\/452/,'Abu Ishaq Al-Huwaini archive is linked as an external-only source');
assert.match(source,/audio\/lectures\/2102/,'Abdulaziz Al-Turaifi archive is linked as an external-only source');
assert.match(source,/audio\/lectures\/2321/,'Abbas Battawi archive is linked as an external-only source');
assert.match(source, /youtubeId:'OPlhZ-Ql0gM'/,'Khalid Al-Fulaij latest lecture from his official YouTube channel is indexed for in-app playback');
assert.match(source, /youtubeId:'ELJRGg7iJgg'/,'Khalid Al-Fulaij second verified lecture is indexed');
assert.match(source, /youtubeId:'7kMwRhh9ivU'/,'Khalid Al-Fulaij third verified lecture is indexed');
assert.match(source,/youtube\.com\/playlist\?list=PL61DFQ-pVwjrBBw0qR2dG0w1YRioEoddQ/,'Khalid official channel playlist for Al-Wasitiyyah lessons is available as an external collection');
assert.equal(elements['zad-matn-list'].children.length, 11, 'all eleven matn records render');
assert.deepEqual(elements['zad-matn-filter'].children.map(option=>option.value),
  ['الكل','التجويد','الحديث','العقيدة','الفقه','اللغة','saved'],
  'category options are generated from the catalogue and cannot drift from its taxonomy');
assert.deepEqual(elements['zad-matn-filter'].children.map(option=>option.textContent),
  ['الكل (11)','التجويد (2)','الحديث (2)','العقيدة (3)','الفقه (2)','اللغة (2)','المحفوظة (0)'],
  'category filters display accurate record counts and a saved count');

const audioSearch = elements['zad-audio-search'];
audioSearch.value = 'السيرة النبوية';
audioSearch.listeners.input();
assert.equal(elements['zad-audio-scholars'].children.length, 1,
  'audio search indexes official collection names');
assert.equal(elements['zad-audio-scholars'].children[0].children[0].textContent, 'الشيخ سمير مصطفى',
  'collection search returns the scholar who owns the collection');
audioSearch.value = 'soundcloud';
audioSearch.listeners.input();
assert.equal(elements['zad-audio-scholars'].children.length, 2,
  'audio search also indexes source URLs');
audioSearch.value = '';
audioSearch.listeners.input();

const matnSearch = elements['zad-matn-search'];
matnSearch.value = '  الأُصُول   ';
matnSearch.listeners.input();
assert.equal(elements['zad-matn-list'].children.length, 1,
  'Arabic diacritics and repeated whitespace do not block search');
matnSearch.value = 'الاجرومية';
matnSearch.listeners.input();
assert.equal(elements['zad-matn-list'].children.length, 1,
  'Arabic search ignores alef hamza variants');
assert.equal(elements['zad-matn-list'].children[0].children[0].children[0].textContent, 'الآجرومية',
  'normalized search returns the correct matn');
matnSearch.value = 'ويكي مصدر';
matnSearch.listeners.input();
assert.equal(elements['zad-matn-list'].children.length, 3,
  'source labels are searchable across the matn index');
matnSearch.value = 'quranpedia.net';
matnSearch.listeners.input();
assert.equal(elements['zad-matn-list'].children.length, 1,
  'source URLs and domains are searchable, not only their display labels');
assert.equal(elements['zad-matn-list'].children[0].children[0].children[0].textContent, 'المقدمة الجزرية',
  'domain search resolves to the correct source entry');
matnSearch.value = 'لا يوجد متن بهذا الاسم';
matnSearch.listeners.input();
assert.equal(elements['zad-matn-list'].children.length, 1,
  'empty searches render an explanatory state instead of a blank panel');
assert.match(elements['zad-matn-result-status'].textContent, /لا توجد نتائج مطابقة/,
  'the live result status explains that no records match');
assert.match(elements['zad-matn-list'].children[0].textContent, /لم نعثر على متن/,
  'the empty state gives a useful next step');
matnSearch.value = '';
matnSearch.listeners.input();
assert.match(elements['zad-matn-result-status'].textContent, /عرض 11 من أصل 11 متن/,
  'the catalogue reports the visible result count after clearing search');
assert.match(elements['zad-matn-list'].children[0].children[0].children[2].textContent, /^المصدر:/,
  'matn cards show source provenance');
assert.equal(elements['zad-matn-list'].children[0].children[1].children[2].textContent, 'قراءة النص في المصدر',
  'matn source action is clearly labelled as reading');
const firstMatnRow = elements['zad-matn-list'].children[0];
const readerToggle = firstMatnRow.children[1].children[1];
readerToggle.click();
const readerPanel = firstMatnRow.children[2];
assert.equal(readerPanel.hidden, false, 'embedded reader opens on explicit user action');
const readerFrame = readerPanel.children[1];
assert.equal(readerFrame.tagName, 'IFRAME', 'reader uses an embedded original source, not copied text');
assert.equal(readerFrame.src, 'https://islamhouse.com/ar/books/2842662/', 'reader uses the indexed official source URL');
assert.equal(readerFrame.attributes.sandbox, 'allow-scripts allow-forms', 'external content is sandboxed without top-navigation permission');
assert.equal(readerFrame.loading, 'lazy', 'external reader loads only after user action');
assert.equal(readerFrame.referrerPolicy, 'no-referrer', 'reader does not send the app page URL as referrer');
assert.equal(readerToggle.attributes['aria-expanded'], 'true', 'reader toggle exposes expanded state accessibly');
readerToggle.click();
assert.equal(readerPanel.hidden, true, 'reader can be closed without losing bookmarks');

elements['zad-matn-filter'].value = 'اللغة';
elements['zad-matn-filter'].listeners.change();
assert.equal(elements['zad-matn-list'].children.length, 2,
  'category filtering remains functional after normalized search');
elements['zad-matn-filter'].value = 'الكل';
elements['zad-matn-filter'].listeners.change();
const bookmarkButton = elements['zad-matn-list'].children[0].children[1].children[0];
bookmarkButton.click();
assert.equal(elements['zad-matn-list'].children[0].children[1].children[0].textContent, '★ محفوظ',
  'matn bookmark state updates and persists through rerender');
elements['zad-matn-filter'].value = 'saved';
elements['zad-matn-filter'].listeners.change();
assert.equal(elements['zad-matn-list'].children.length, 1,
  'saved-only filter shows bookmarked matn');
elements['zad-matn-filter'].value = 'الكل';
elements['zad-matn-filter'].listeners.change();
assert.match(elements['zad-audio-notice'].textContent, /لا نستضيف التسجيلات/, 'source and hosting limitation is visible');

cards[0].click();
const detail = elements['zad-audio-detail'];
assert.equal(detail.hidden, false, 'scholar detail opens');
const all = [];
function walk(node) {
  all.push(node);
  for (const child of node.children || []) walk(child);
}
walk(detail);
const soundCloudPlayers=all.filter(node => node.tagName === 'IFRAME'&&node.src.startsWith('https://w.soundcloud.com/player/'));
assert.equal(soundCloudPlayers.length, 4, 'four distinct Samir recordings render through SoundCloud official widget players');
assert.ok(soundCloudPlayers.every(node=>node.loading==='lazy'&&node.referrerPolicy==='strict-origin-when-cross-origin'),'SoundCloud widgets are lazy-loaded and send only the origin referrer');
assert.ok(soundCloudPlayers.every(node=>node.src.startsWith('https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fshsamirmostafa%2F')),'Samir SoundCloud players use only the official widget endpoint and validated original track URLs');
assert.match(source,/function safeSoundCloudEmbedUrl\(value\)[\s\S]*parsed\.hostname!=='soundcloud\.com'/,'SoundCloud widget creation validates the original SoundCloud hostname');
assert.ok(all.some(node => /التشغيل عبر مشغّل SoundCloud الرسمي/.test(node.textContent)), 'the app identifies the platform-provided SoundCloud player and preserves original hosting');
const samirYoutubePlayers=all.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://www.youtube.com/embed/'));
assert.equal(samirYoutubePlayers.length,4,'four verified Samir Mustafa official YouTube videos render with the official in-app player');
assert.ok(samirYoutubePlayers.every(node=>node.loading==='lazy'),'Samir YouTube players are lazy-loaded');
assert.ok(samirYoutubePlayers.every(node=>node.referrerPolicy==='strict-origin-when-cross-origin'),'YouTube embeds send a restricted origin-only referrer to satisfy player identity without exposing page paths');
assert.equal(all.filter(node=>node.tagName==='SCRIPT'&&node.src==='https://telegram.org/js/telegram-widget.js?22').length,0,'Telegram posts that only link to audio files are not embedded as if they were in-app players');
assert.doesNotMatch(source,/telegram-widget\\.js/,'the audio library does not load a Telegram widget that redirects audio clicks outside the app');
assert.match(source,/المصدر الرسمي منشور على Telegram، لكن معاينة المنشور لا توفّر مشغّلاً صوتياً داخل زاد الخير؛ يمكنك فتح المنشور الأصلي عبر الرابط أدناه/,'Telegram posts clearly explain that in-app playback is unavailable and preserve the original source link');
const samirSoundCloudLink=all.find(node=>node.tagName==='A'&&node.href==='https://soundcloud.com/shsamirmostafa/bpsiflycy4jn');
assert.ok(samirSoundCloudLink,'the official Samir SoundCloud recording has a user-initiated external source link');
assert.equal(samirSoundCloudLink.target,'_blank','the original SoundCloud source opens outside the app only after user action');
assert.equal(samirSoundCloudLink.rel,'noopener noreferrer','external source link is isolated from the app window');
assert.ok(all.some(node => node.tagName==='A'&&node.href==='https://soundcloud.com/shsamirmostafa/bpsiflycy4jn'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the original SoundCloud recording remains available as a safe source link beside its widget');
const samirRetry=all.find(node=>node.tagName==='BUTTON'&&node.textContent==='إعادة تحميل مشغّل SoundCloud');
assert.ok(samirRetry,'SoundCloud embeds expose a user-initiated retry button');
const samirWidgetHint=all.find(node=>node.tagName==='P'&&/التشغيل عبر مشغّل SoundCloud الرسمي/.test(node.textContent));
assert.ok(samirWidgetHint,'SoundCloud player load state is communicated without claiming audio playback');
assert.equal(typeof soundCloudPlayers[0].listeners.load,'function','SoundCloud widget has a load-state handler');
soundCloudPlayers[0].listeners.load();
assert.match(samirWidgetHint.textContent,/واجهة مشغّل SoundCloud جاهزة/,'widget load is reported as interface readiness, not proof of audio playback');
window.dispatchEvent('offline');
assert.match(samirWidgetHint.textContent,/انقطع اتصال الإنترنت/,'SoundCloud widget reports loss of connectivity');
window.dispatchEvent('online');
assert.match(samirWidgetHint.textContent,/عاد الاتصال بالإنترنت/,'SoundCloud widget reports restored connectivity');
assert.equal(typeof soundCloudPlayers[0].listeners.error,'function','SoundCloud widget has a load-error handler');
soundCloudPlayers[0].listeners.error();
assert.match(samirWidgetHint.textContent,/تعذر تحميل مشغّل SoundCloud/,'SoundCloud widget errors produce a retry message');
samirRetry.click();
assert.ok(soundCloudPlayers[0].src.startsWith('https://w.soundcloud.com/player/'),'SoundCloud retry restores the official widget endpoint');
const samirSoundCloudLinks=all.filter(node=>node.tagName==='A'&&node.href.startsWith('https://soundcloud.com/shsamirmostafa/'));
assert.equal(samirSoundCloudLinks.length,5,'the featured SoundCloud track and four collection entries have external links');
assert.equal(new Set(samirSoundCloudLinks.map(node=>node.href)).size,4,'the four distinct SoundCloud recordings are all reachable despite one featured track appearing in both sections');
assert.ok(all.some(node=>node.tagName==='A'&&node.href==='https://podcasts.apple.com/ie/podcast/%D9%82%D9%86%D8%A7%D8%A9-%D8%A7%D9%84%D8%B4%D9%8A%D8%AE-%D8%B3%D9%85%D9%8A%D8%B1-%D9%85%D8%B5%D8%B7%D9%81%D9%8A/id1792869752'),'the newly discovered 257-episode Apple Podcasts listing opens externally with creator attribution qualified');
assert.match(source,/Apple Podcasts يعرض 257 حلقة/,'the Apple Podcasts catalogue count is presented as platform metadata, not verified in-app playable recordings');
assert.ok(all.every(node => !/لن نفتح موقعاً خارجياً|لن نفتح Telegram|لن نفتح رابطاً أو موقعاً خارج التطبيق/.test(node.textContent)),
  'external-only notices do not contradict the source links rendered below them');
assert.equal(all.filter(node => node.tagName === 'AUDIO').length, 0,
  'no HTML5 audio element is shown for tracks without a verified direct audio URL');

cards[1].click();
const huwayniDetail=elements['zad-audio-detail'];
const huwayniNodes=[];
function walkHuwayni(node){huwayniNodes.push(node);for(const child of node.children||[])walkHuwayni(child);}
walkHuwayni(huwayniDetail);
const huwayniPlayers=huwayniNodes.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://www.youtube.com/embed/'));
assert.equal(huwayniPlayers.length,5,'five full lectures from the official Huwaini YouTube channel render in-app players');
assert.ok(huwayniPlayers.every(node=>node.loading==='lazy'),'YouTube embeds are lazy-loaded to limit network use');
assert.ok(huwayniPlayers.every(node=>node.src.includes('?playsinline=1&rel=0')),'YouTube embeds use inline playback and disable unrelated recommendations');
assert.equal(huwayniNodes.filter(node=>node.tagName==='SCRIPT'&&node.src==='https://telegram.org/js/telegram-widget.js?22').length,0,'Telegram audio documents are not treated as playable inline audio');
assert.equal(huwayniNodes.filter(node=>node.tagName==='SCRIPT'&&node.src==='https://telegram.org/js/telegram-widget.js?22').length,0,'Huwaini Telegram audio does not trigger external navigation');
const huwayniSoundCloudPlayer=huwayniNodes.find(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://w.soundcloud.com/player/'));
assert.ok(huwayniSoundCloudPlayer, 'the official Huwaini SoundCloud track renders through the official widget player');
assert.ok(huwayniSoundCloudPlayer.src.includes('soundcloud.com%2Falhuwayni%2Fsjmxlkjumuw6'),'Huwaini player is bound to the verified original recording');
assert.ok(huwayniNodes.some(node=>node.tagName==='A'&&node.href==='https://soundcloud.com/alhuwayni/sjmxlkjumuw6'),'Huwaini original SoundCloud page is reachable as an external link');
assert.ok(huwayniNodes.some(node=>node.tagName==='A'&&node.href==='https://www.alhuwayni.com/'&&node.textContent==='فتح إذاعة الشيخ الحويني الرسمية خارج زاد الخير'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the official Al-Huwaini live radio opens through a safe external link to its own site player');
assert.ok(huwayniNodes.some(node=>node.tagName==='A'&&node.href==='https://www.alhuwayni.com/alminshawi/'&&node.textContent==='فتح إذاعة الشيخ المنشاوي الرسمية خارج زاد الخير'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the independently announced Minshawi radio opens safely on the official institution website');
assert.ok(huwayniNodes.some(node=>node.tagName==='P'&&/صفحة المؤسسة تحتوي مشغّل الصوت الأصلي، لكن لم نثبت تشغيل البث داخل زاد الخير/.test(node.textContent)),'the radio entry distinguishes the official site player from unverified in-app playback');
assert.ok(huwayniNodes.some(node=>node.tagName==='A'&&node.href==='https://audio.islamweb.net/audio/lectures/452'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'Huwaini Islamweb archive opens the publisher original audio player externally');
assert.ok(huwayniNodes.some(node => /مشغّل SoundCloud الرسمي/.test(node.textContent)), 'Huwaini playback uses the platform original player without downloading or rehosting');
assert.equal(huwayniNodes.filter(node=>node.tagName==='AUDIO').length,0,'no Telegram media is hotlinked as a direct audio file');
const huwayniPlayerHint=huwayniNodes.find(node=>node.tagName==='P'&&node.textContent.includes('مشغّل YouTube الرسمي'));
assert.ok(huwayniPlayerHint,'YouTube playback clearly states that an internet connection is required');
assert.equal(typeof huwayniPlayers[0].listeners.error,'function','YouTube iframe has an error handler for failed player loads');
huwayniPlayers[0].listeners.error();
assert.match(huwayniPlayerHint.textContent,/تعذر تحميل مشغّل التسجيل داخل التطبيق/,'YouTube player load errors display an in-app retry message instead of an external link');
window.dispatchEvent('offline');
assert.match(huwayniPlayerHint.textContent,/انقطع اتصال الإنترنت/,'active YouTube players explain that playback cannot continue offline');
window.dispatchEvent('online');
assert.match(huwayniPlayerHint.textContent,/عاد الاتصال بالإنترنت/,'active YouTube players report reconnection and explain recovery');
assert.equal(window.listenerCount('offline'),6,'five YouTube players and the SoundCloud widget register offline listeners');
cards[2].click();
assert.equal(window.listenerCount('offline'),2,'opening another scholar removes all previous listeners and registers only the two new active players');

cards[2].click();
const mahmoudDetail=elements['zad-audio-detail'];
const mahmoudNodes=[];
function walkMahmoud(node){mahmoudNodes.push(node);for(const child of node.children||[])walkMahmoud(child);}
walkMahmoud(mahmoudDetail);
assert.equal(mahmoudNodes.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://www.youtube.com/embed/')).length,2,'both verified Mahmoud Shaaban videos render in-app players');
assert.ok(mahmoudNodes.some(node=>node.tagName==='A'&&node.href==='https://www.mahmoudshaaban.com/ar/media'&&node.textContent==='فتح الأرشيف الأصلي'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'Mahmoud Shaaban official media catalogue is available as a safe external source link');

cards[3].click();
const turaifiNodes=[];
function walkTuraifi(node){turaifiNodes.push(node);for(const child of node.children||[])walkTuraifi(child);}
walkTuraifi(elements['zad-audio-detail']);
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://altarefe.com/ar/'&&node.textContent==='فتح الأرشيف الأصلي'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the independent Turaifi preservation archive is labelled external-only and opens safely');
assert.equal(turaifiNodes.filter(node=>node.tagName==='SCRIPT'&&node.src==='https://telegram.org/js/telegram-widget.js?22').length,0,'Turaifi Telegram media that is marked unsupported is not embedded as a playable track');
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://t.me/abdulazizatarefe/12735'&&node.rel==='noopener noreferrer'),'Turaifi official Telegram audio is available through a safe external source link');
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://t.me/abdulazizatarefe/919'&&node.rel==='noopener noreferrer'),'the additional Turaifi audio post discovered in the official Telegram archive is exposed as an external-only link');
const turaifiYoutube=turaifiNodes.find(node=>node.tagName==='IFRAME'&&node.src==='https://www.youtube.com/embed/u-2VjDyrlgI?playsinline=1&rel=0');
assert.ok(turaifiYoutube,'the YouTube recording linked from the official Turaifi Telegram channel renders in the original YouTube player');
assert.equal(turaifiYoutube.loading,'lazy','the newly indexed Turaifi YouTube player is lazy-loaded');
assert.equal(turaifiYoutube.referrerPolicy,'strict-origin-when-cross-origin','the Turaifi YouTube player receives only the origin referrer');
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://www.youtube.com/watch?v=u-2VjDyrlgI'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the Turaifi YouTube recording always has a direct external fallback link');
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://audio.islamweb.net/audio/lectures/2102'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'Turaifi Islamweb archive opens the publisher original audio player externally');
const redCirclePlayer=turaifiNodes.find(node=>node.tagName==='IFRAME'&&node.src==='https://redcircle.com/embedded-player/sh/2d1b47c8-4caa-443b-8e55-373c550df947/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d');
assert.ok(redCirclePlayer,'the publisher-issued RedCircle episode player renders inside the app detail view');
assert.equal(redCirclePlayer.loading,'lazy','RedCircle embed loads only when the scholar detail is opened');
assert.equal(redCirclePlayer.referrerPolicy,'strict-origin-when-cross-origin','RedCircle receives only the origin referrer');
assert.ok(turaifiNodes.some(node=>node.tagName==='A'&&node.href==='https://redcircle.com/shows/altarefe11/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'the exact original RedCircle episode page remains reachable beside its embedded player');
const redCircleHint=turaifiNodes.find(node=>node.tagName==='P'&&node.textContent.includes('مشغّل الناشر الأصلي RedCircle'));
assert.ok(redCircleHint,'the UI explains original-source playback and the no-download/no-rehosting boundary');
assert.equal(typeof redCirclePlayer.listeners.error,'function','RedCircle embed has a player load error handler');
redCirclePlayer.listeners.error();
assert.match(redCircleHint.textContent,/تعذر تحميل مشغّل RedCircle/,'RedCircle load failures produce a clear retry message');
window.dispatchEvent('offline');
assert.match(redCircleHint.textContent,/انقطع اتصال الإنترنت/,'RedCircle playback reports offline status');
window.dispatchEvent('online');
assert.match(redCircleHint.textContent,/عاد الاتصال بالإنترنت/,'RedCircle playback reports restored connectivity');
const redCircleRetry=turaifiNodes.find(node=>node.tagName==='BUTTON'&&node.textContent==='إعادة تحميل مشغّل الصوت');
assert.ok(redCircleRetry,'RedCircle player exposes a user-initiated retry button');
redCircleRetry.click();
assert.equal(redCirclePlayer.src,'https://redcircle.com/embedded-player/sh/2d1b47c8-4caa-443b-8e55-373c550df947/ep/03c1634e-b077-4fce-8193-3c2c58f2a14d','retry restores the exact publisher-issued player endpoint');
assert.equal(window.listenerCount('offline'),2,'the active Turaifi detail registers one YouTube and one RedCircle offline handler');
assert.equal(window.listenerCount('online'),2,'the active Turaifi detail registers one YouTube and one RedCircle reconnection handler');

cards[4].click();
const khalidDetail=elements['zad-audio-detail'];
const khalidNodes=[];
function walkKhalid(node){khalidNodes.push(node);for(const child of node.children||[])walkKhalid(child);}
walkKhalid(khalidDetail);
assert.equal(khalidNodes.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://www.youtube.com/embed/')).length,4,'four verified Khalid Al-Fulaij YouTube lessons render in-app players');
assert.equal(khalidNodes.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://faqieh.com/')).length,0,'the full Faqieh webpage is not embedded as a substitute for a native audio player');
const khalidDirectAudio=khalidNodes.filter(node=>node.tagName==='AUDIO');
assert.equal(khalidDirectAudio.length,0,'the Faqieh stream is not rendered as HTML5 audio before explicit embedding permission');
assert.ok(khalidNodes.some(node=>/صفحة فقيه الرسمية تحتوي مشغّل صوت HTML5 ويعمل على الموقع الأصلي/.test(node.textContent)),'the app accurately distinguishes verified playback on Faqieh from unverified permission to embed its page or audio file');
assert.ok(khalidNodes.some(node=>/خدمة فتاوى الفليج الرسمية/.test(node.textContent)),'the original Faqieh source remains attributed');
assert.equal(window.listenerCount('offline'),4,'only the four permitted YouTube players register offline handlers');
assert.equal(window.listenerCount('online'),4,'only the four permitted YouTube players register reconnection handlers');

cards[5].click();
const abbasDetail = elements['zad-audio-detail'];
const abbasNodes=[];
function walkAbbas(node){abbasNodes.push(node);for(const child of node.children||[])walkAbbas(child);}
walkAbbas(abbasDetail);
const abbasPlayers=abbasNodes.filter(node=>node.tagName==='IFRAME'&&node.src.startsWith('https://www.youtube.com/embed/'));
assert.equal(abbasPlayers.length,2,'two Abbas Battawi recordings render inside Zad Al-Khair through the official YouTube embed player');
assert.ok(abbasPlayers.some(node=>node.src==='https://www.youtube.com/embed/Pht1-2aFGC8?playsinline=1&rel=0'),'the Abbas lecture from the Daei uploader is embedded with its exact YouTube ID');
assert.ok(abbasPlayers.some(node=>node.src==='https://www.youtube.com/embed/AoOrZwWpVAI?playsinline=1&rel=0'),'the Abbas lecture from the Umm Al-Mumineen Aisha Mosque uploader is embedded with its exact YouTube ID');
assert.ok(abbasNodes.some(node=>node.tagName==='P'&&/جهة الرفع غير موثقة رسمياً/.test(node.textContent)),'the catalogue transparently identifies that the YouTube uploaders are not verified as official');
assert.equal(abbasNodes.filter(node=>node.tagName==='AUDIO').length,0,'Abbas original MP3 URLs are not hotlinked into the app');
assert.equal(window.listenerCount('offline'),2,'the two in-app YouTube players register offline handlers');
assert.equal(window.listenerCount('online'),2,'the two in-app YouTube players register reconnection handlers');
assert.equal(abbasNodes.filter(node=>node.tagName==='A').length,8,'Abbas original YouTube watch links, lesson pages, author archive and Islamweb archive remain available as safe source links');
assert.ok(abbasNodes.filter(node=>node.tagName==='A').every(node=>node.target==='_blank'&&node.rel==='noopener noreferrer'),'Abbas external links are opened safely in a separate browser context');
assert.ok(abbasNodes.some(node=>node.tagName==='A'&&node.href==='https://audio.islamweb.net/audio/lectures/2321'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'Abbas Islamweb archive opens its own original player page through a safe external link');
assert.ok(abbasNodes.some(node=>node.tagName==='A'&&node.href==='https://www.youtube.com/watch?v=Pht1-2aFGC8'),'the original YouTube watch page remains available beside its embedded player');
assert.ok(abbasNodes.some(node=>node.tagName==='A'&&node.href==='https://www.youtube.com/watch?v=AoOrZwWpVAI'),'the second original YouTube watch page remains available beside its embedded player');

cards[6].click();
const yassinNodes=[];
function walkYassin(node){yassinNodes.push(node);for(const child of node.children||[])walkYassin(child);}
walkYassin(elements['zad-audio-detail']);
assert.ok(yassinNodes.some(node=>node.tagName==='A'&&node.href==='https://el-amri.com/audios'&&node.target==='_blank'&&node.rel==='noopener noreferrer'),'Yassine El Amri official audio library is exposed as a safe external catalogue link');
const yassinPlayer=yassinNodes.find(node=>node.tagName==='IFRAME'&&node.src==='https://www.youtube.com/embed/OKuzkP_43fA?playsinline=1&rel=0');
assert.ok(yassinPlayer,'the official-site-referenced Yassine El Amri lecture renders through the original YouTube player');
assert.ok(yassinNodes.some(node=>node.tagName==='P'&&/لا نقوم بتنزيل الفيديو أو إعادة استضافته/.test(node.textContent)),'Yassine El Amri source clearly states original-player-only use without rehosting');
assert.equal(yassinPlayer.loading,'lazy','Yassine El Amri YouTube player loads only after opening the scholar detail');
assert.equal(yassinPlayer.referrerPolicy,'strict-origin-when-cross-origin','Yassine El Amri embed sends only the origin referrer');
assert.equal(typeof yassinPlayer.listeners.error,'function','Yassine El Amri YouTube player has a recoverable load-error handler');
assert.equal(typeof yassinPlayer.listeners.load,'function','YouTube iframe load is distinguished from actual audio playback');
const yassinRetry=yassinNodes.find(node=>node.tagName==='BUTTON'&&node.textContent==='إعادة تحميل مشغّل YouTube');
assert.ok(yassinRetry,'YouTube player exposes an explicit retry control');
const originalYassinSrc=yassinPlayer.src;
yassinRetry.click();
assert.equal(yassinPlayer.src,originalYassinSrc,'YouTube retry reloads only the existing official player URL');
const yassinRetryHint=yassinNodes.find(node=>node.tagName==='P'&&node.textContent.includes('أُعيد طلب تحميل مشغّل YouTube'));
assert.ok(yassinRetryHint,'retry updates the YouTube player status message');
assert.match(yassinRetryHint.textContent,/أُعيد طلب تحميل/,'retry gives truthful feedback without claiming playback');
assert.equal(window.listenerCount('offline'),1,'the active Yassine El Amri player registers one offline handler');
assert.equal(window.listenerCount('online'),1,'the active Yassine El Amri player registers one reconnection handler');

failStorageWrite = true;
const secondBookmark = elements['zad-matn-list'].children[1].children[1].children[0];
secondBookmark.click();
assert.equal(elements['zad-matn-storage-status'].textContent.includes('مؤقتاً'), true,
  'storage write failures are disclosed instead of silently claiming persistent saving');
assert.equal(elements['zad-matn-list'].children.filter(row => row.children[1].children[0].textContent === '★ محفوظ').length, 2,
  'bookmarks remain available in memory for the current session after a storage failure');
failStorageWrite = false;
const thirdBookmark = elements['zad-matn-list'].children[2].children[1].children[0];
thirdBookmark.click();
assert.equal(elements['zad-matn-storage-status'].textContent, '',
  'successful persistence clears the storage warning');
assert.equal(JSON.parse(storage.get('zad-library-bookmarks-v1')).length, 3,
  'the in-memory fallback is written back when storage becomes available');

failStorageRead = true;
elements['zad-matn-filter'].value = 'saved';
elements['zad-matn-filter'].listeners.change();
assert.equal(elements['zad-matn-list'].children.length, 3,
  'bookmarks remain visible from memory when storage reads fail');
assert.equal(elements['zad-matn-storage-status'].textContent.includes('مؤقتاً'), true,
  'storage read failures are disclosed to the user');
failStorageRead = false;
elements['zad-matn-list'].children[0].children[1].children[0].click();
assert.equal(elements['zad-matn-storage-status'].textContent, '',
  'a successful write restores persistent bookmark storage after a read failure');
assert.equal(JSON.parse(storage.get('zad-library-bookmarks-v1')).length, 2,
  'recovered storage preserves the remaining bookmarks');


const indexedYouTubeIds = [...source.matchAll(/youtubeId:'([A-Za-z0-9_-]{11})'/g)].map(match => match[1]);
assert.equal(indexedYouTubeIds.length, 19, 'the current in-app catalogue contains exactly nineteen YouTube-backed recordings');
assert.equal(new Set(indexedYouTubeIds).size, 19, 'every embedded recording has a unique YouTube ID');
for (const id of indexedYouTubeIds) {
  assert.ok(source.includes('https://www.youtube.com/watch?v=' + id),
    'each embedded YouTube ID has a matching original watch-page URL: ' + id);
}
assert.doesNotMatch(source, /item\.append\(makeLink\('فتح التسجيل في المصدر الأصلي'/,
  'audio track cards do not create outbound links that leave the app');
assert.match(source, /player\.addEventListener\('error'/,
  'the embedded player exposes a recoverable iframe-load failure message');

// Back navigation must destroy embedded players, not merely hide their container.
const yassinBack = elements['zad-audio-detail'].children[0];
assert.equal(yassinBack.textContent, '← رجوع إلى فهرس الشيوخ', 'the active scholar detail exposes its back control');
yassinBack.click();
assert.equal(elements['zad-audio-detail'].children.length, 0, 'back navigation removes embedded players so hidden audio cannot continue');
assert.equal(elements['zad-audio-detail'].hidden, true, 'the empty detail view is hidden after returning to the index');
assert.equal(window.listenerCount('offline'), 0, 'back navigation removes active offline listeners');
assert.equal(window.listenerCount('online'), 0, 'back navigation removes active online listeners');

// Search must include the dedicated SoundCloud catalogue, not only the featured track list.
elements['zad-audio-search'].value = 'الجاهلية';
elements['zad-audio-search'].listeners.input();
assert.equal(elements['zad-audio-scholars'].children.length, 1, 'search finds scholars by titles in their dedicated SoundCloud track list');
assert.equal(elements['zad-audio-scholars'].children[0].children[0].textContent, 'الشيخ سمير مصطفى', 'the SoundCloud title search returns the correct scholar');

console.log('PASS: scholar index, matn index, source reader, persistent bookmarks, and storage-failure recovery');
