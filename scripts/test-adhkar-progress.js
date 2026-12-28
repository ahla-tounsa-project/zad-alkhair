const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const audioLibrary = fs.readFileSync('audio-matn-library.js', 'utf8');
const serviceWorker = fs.readFileSync('sw.js', 'utf8');
const stableIdLine = audioLibrary.split('\n').find(line => line.trim().startsWith('const zadAudioStableId='));
assert.ok(stableIdLine, 'audio library stable ID helper exists');
const zadAudioStableId = vm.runInNewContext(stableIdLine + '\n zadAudioStableId', { Math });
const audioUrlA = 'https://example.org/audio/lecture-a.mp3';
assert.equal(zadAudioStableId(audioUrlA), zadAudioStableId(audioUrlA), 'same audio URL keeps the same offline ID');
assert.notEqual(zadAudioStableId(audioUrlA), zadAudioStableId('https://example.org/audio/lecture-b.mp3'), 'different audio URLs receive different IDs');
assert.match(zadAudioStableId(audioUrlA), /^audio-[a-f0-9]+$/, 'offline ID is safe for a local filename');
 
// Audio library guardrails: keep playback and downloads inside the app,
// preserve offline storage on both Android and web, and avoid social redirects.
assert.match(audioLibrary, /const ZAD_AUDIO_FEED='https:\/\/samirmoustafa\.com\/podcast\.xml'/, 'audio library uses its configured official RSS feed');
assert.match(audioLibrary, /FileTransfer\.downloadFile/, 'Android audio downloads use native file transfer');
assert.match(audioLibrary, /indexedDB\.open\(ZAD_AUDIO_DB/, 'web audio downloads use IndexedDB');
assert.match(audioLibrary, /Capacitor\.convertFileSrc\(saved\.uri\)/, 'Android saved audio plays from local app storage');
assert.match(audioLibrary, /URL\.createObjectURL\(saved\.blob\)/, 'web saved audio plays from local blob storage');
assert.match(audioLibrary, /player\.src=item\.url/, 'stream playback uses the in-app audio player');
assert.doesNotMatch(audioLibrary, /youtube\.com|youtu\.be|instagram\.com/i, 'audio library does not redirect to YouTube or Instagram');
assert.match(serviceWorker, /const CACHE='zad-alkhair-shell-v91'/, 'service worker cache version is bumped for the offline audio shell');
assert.match(serviceWorker, /'\.\/audio-matn-library\.js'/, 'audio library bundle is precached for first-launch offline startup');


const start = html.indexOf('function createDailyDhikrProgress(');
const end = html.indexOf('\nfunction setupDhikr(', start);
assert.notEqual(start, -1, 'daily progress helper exists');
assert.notEqual(end, -1, 'daily progress helper ends before setupDhikr');
const createDailyDhikrProgress = vm.runInNewContext(
  html.slice(start, end) + '\ncreateDailyDhikrProgress',
  { Math, Date, JSON, Number, String }
);

const titleStart = html.indexOf('function getDhikrTitle(');
const titleEnd = html.indexOf('\nfunction setupDhikr(', titleStart);
assert.notEqual(titleStart, -1, 'stable dhikr title helper exists');
assert.notEqual(titleEnd, -1, 'stable dhikr title helper ends before setupDhikr');
const getDhikrTitle = vm.runInNewContext(
  html.slice(titleStart, titleEnd) + '\ngetDhikrTitle',
  { String }
);
const titleAfterBadge = getDhikrTitle({
  querySelector(selector) {
    assert.equal(selector, ':scope > p.muted');
    return { textContent: 'آية الكرسي' };
  }
});
assert.equal(titleAfterBadge, 'آية الكرسي', 'order badge does not alter the dhikr identity key');

const normalizeStart = html.indexOf('function normalizeDhikrSequence(');
const normalizeEnd = html.indexOf('\nfunction setupDhikr(', normalizeStart);
assert.notEqual(normalizeStart, -1, 'sequence recovery helper exists');
assert.notEqual(normalizeEnd, -1, 'sequence recovery helper ends before setupDhikr');
const normalizeDhikrSequence = vm.runInNewContext(
  html.slice(normalizeStart, normalizeEnd) + '\nnormalizeDhikrSequence',
  { Math }
);

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
    has(key) { return data.has(key); },
    raw(key) { return data.get(key); }
  };
}

let today = new Date(2026, 10, 23, 8, 0, 0);
const now = () => new Date(today);
const storage = memoryStorage();
const morning = createDailyDhikrProgress('morning', storage, now);
const item1 = 'آية الكرسي|نص الآية';
const item19 = 'سبحان الله وبحمده|النص';
const day1Key = morning.getStorageKey();

assert.equal(day1Key, 'zad-morning-counts-v9-2026-11-23');
assert.equal(morning.get(item1), 0);
morning.set(item1, 1, 1);
morning.set(item19, 100, 100);
assert.equal(morning.get(item1), 1);
assert.equal(morning.get(item19), 100);

// The new storage version must not trust potentially stale v8 progress.
const legacy = memoryStorage({
  'zad-morning-counts-v8-2026-11-23': JSON.stringify({ [item1]: 1, [item19]: 100 })
});
const cleanVersion = createDailyDhikrProgress('morning', legacy, now);
assert.equal(cleanVersion.getStorageKey(), day1Key);
assert.equal(cleanVersion.get(item1), 0);
assert.equal(cleanVersion.get(item19), 0);
assert.equal(legacy.has('zad-morning-counts-v8-2026-11-23'), true, 'legacy data is retained, not deleted');

// Closing and reopening on the same day must preserve that day's progress.
const reopened = createDailyDhikrProgress('morning', storage, now);
assert.equal(reopened.get(item1), 1);
assert.equal(reopened.get(item19), 100);
const items = Array.from({ length: 25 }, (_, i) => i === 0 ? item1 : i === 18 ? item19 : 'dhikr-' + (i + 1));
const firstIncomplete = items.findIndex((key, i) => reopened.get(key) < (i === 18 ? 100 : 1));
assert.equal(firstIncomplete, 1, 'same-day resume continues at item 2, not a later stale item');

// A new local calendar day must start with zero progress and leave yesterday intact.
today = new Date(2026, 10, 24, 0, 1, 0);
assert.equal(reopened.ensureCurrentDay(), true);
assert.equal(reopened.getStorageKey(), 'zad-morning-counts-v9-2026-11-24');
assert.equal(reopened.get(item1), 0);
assert.equal(reopened.get(item19), 0);
assert.equal(storage.has(day1Key), true, 'yesterday data is retained, not overwritten');
reopened.set(item1, 1, 1);
assert.equal(reopened.get(item1), 1);

// Morning and evening progress are isolated from each other.
const evening = createDailyDhikrProgress('evening', storage, now);
assert.equal(evening.get(item1), 0);
evening.set(item1, 3, 3);
assert.equal(reopened.get(item1), 1);
assert.equal(evening.get(item1), 3);

// Values are clamped to the repetition target and reset only today's key.
evening.set(item19, 999, 100);
assert.equal(evening.get(item19), 100);
const eveningKey = evening.getStorageKey();
evening.reset();
assert.equal(evening.get(item1), 0);
assert.equal(storage.has(eveningKey), false);

// Invalid and array-shaped saved data are ignored safely.
const malformed = memoryStorage({ 'zad-morning-counts-v9-2026-11-24': '{bad json' });
assert.equal(createDailyDhikrProgress('morning', malformed, now).get(item1), 0);
const arrayData = memoryStorage({ 'zad-morning-counts-v9-2026-11-24': '[]' });
assert.equal(createDailyDhikrProgress('morning', arrayData, now).get(item1), 0);

// A stale later item must be cleared until every earlier item is complete.
const sequenceKeys = ['ayat', 'ikhlas', 'falaq', 'nas'];
const sequenceCounts = new Map([['ayat', 1], ['ikhlas', 0], ['falaq', 2], ['nas', 1]]);
const sequenceProgress = {
  get(key) { return sequenceCounts.get(key) || 0; },
  set(key, value, maximum) { sequenceCounts.set(key, Math.min(maximum, Math.max(0, Number(value) || 0))); }
};
const keyOf = item => item;
const required = [1, 3, 3, 3];
assert.equal(normalizeDhikrSequence(sequenceKeys, required, sequenceProgress, keyOf), 1);
assert.deepEqual(sequenceKeys.map(key => sequenceProgress.get(key)), [1, 0, 0, 0]);
assert.equal(normalizeDhikrSequence(sequenceKeys, required, sequenceProgress, keyOf), 1, 'recovery is idempotent');

sequenceProgress.set('ikhlas', 3, 3);
sequenceProgress.set('falaq', 2, 3);
sequenceProgress.set('nas', 1, 3);
assert.equal(normalizeDhikrSequence(sequenceKeys, required, sequenceProgress, keyOf), 2);
assert.deepEqual(sequenceKeys.map(key => sequenceProgress.get(key)), [1, 3, 2, 0]);

sequenceProgress.set('falaq', 3, 3);
sequenceProgress.set('nas', 1, 3);
assert.equal(normalizeDhikrSequence(sequenceKeys, required, sequenceProgress, keyOf), 3);
assert.deepEqual(sequenceKeys.map(key => sequenceProgress.get(key)), [1, 3, 3, 1]);
sequenceProgress.set('nas', 3, 3);
assert.equal(normalizeDhikrSequence(sequenceKeys, required, sequenceProgress, keyOf), -1, 'fully completed sequence remains completed');


const feedCacheStart = audioLibrary.indexOf('function zadAudioReadFeedCache()');
const feedCacheEnd = audioLibrary.indexOf('\n function zadAudioFormatDuration', feedCacheStart);
assert.notEqual(feedCacheStart, -1, 'offline audio feed cache reader exists');
assert.notEqual(feedCacheEnd, -1, 'offline audio feed cache helpers have a stable boundary');
const feedStorage = memoryStorage();
const cacheContext = {
  localStorage: feedStorage,
  ZAD_AUDIO_FEED_CACHE: 'zad-audio-feed-cache-v1',
  zadAudioStableId: url => 'audio-' + String(url.length),
  zadAudioSafeEnclosureUrl: (() => {
    const match = audioLibrary.match(/function zadAudioSafeEnclosureUrl\(value\)\{[\s\S]*?\n \}/);
    assert.ok(match, 'audio cache must use the shared enclosure URL validator');
    return vm.runInNewContext('(' + match[0] + ')', {URL});
  })(),
  zadAudioIsAudioEnclosure: (url, type) => /^audio\//i.test(type) || /\.(mp3|m4a|aac|ogg|wav|flac)(?:$|[?#])/i.test(url)
};
const feedCache = vm.runInNewContext(
  audioLibrary.slice(feedCacheStart, feedCacheEnd) + '\n({ zadAudioReadFeedCache, zadAudioWriteFeedCache })',
  cacheContext
);
assert.deepEqual(Array.from(feedCache.zadAudioReadFeedCache()), [], 'empty or missing cache safely returns no items');
feedStorage.setItem('zad-audio-feed-cache-v1', '{bad json');
assert.deepEqual(Array.from(feedCache.zadAudioReadFeedCache()), [], 'corrupt feed cache safely falls back to network');
feedCache.zadAudioWriteFeedCache([
  { title: 'محاضرة صحيحة', url: 'https://example.org/lecture.mp3', mimeType: 'audio/mpeg', category: 'علم' },
  { title: 'رابط غير آمن', url: 'http://example.org/lecture.mp3', mimeType: 'audio/mpeg' },
  { title: 'ملف غير صوتي', url: 'https://example.org/page.html', mimeType: 'text/html' },
  { title: 'بيانات دخول مرفوضة', url: 'https://user:pass@example.org/lecture.mp3', mimeType: 'audio/mpeg' },
  { title: 'عنوان محلي مرفوض', url: 'https://localhost/lecture.mp3', mimeType: 'audio/mpeg' }
]);
const restoredFeed = feedCache.zadAudioReadFeedCache();
assert.equal(restoredFeed.length, 1, 'cache stores only valid HTTPS audio records');
assert.equal(restoredFeed[0].title, 'محاضرة صحيحة');
assert.match(restoredFeed[0].id, /^audio-/);
feedCache.zadAudioWriteFeedCache(Array.from({ length: 350 }, (_, i) => ({
  title: 'تسجيل ' + i, url: 'https://example.org/audio-' + i + '.mp3', mimeType: 'audio/mpeg'
})));
assert.equal(feedCache.zadAudioReadFeedCache().length, 300, 'feed cache is bounded to 300 records');
assert.match(audioLibrary, /نعرض '\+cachedItems\.length\+' تسجيلاً من آخر فهرس محفوظ/, 'cached feed is rendered before the network refresh');
assert.match(audioLibrary, /zadAudioWriteFeedCache\(zadAudioItems\)/, 'successful feed refresh persists the parsed catalog');
assert.match(audioLibrary, /نواصل عرض آخر قائمة محفوظة/, 'network failure keeps the last cached catalog available');

console.log('PASS: storage versioning, daily reset, same-day resume, sequence recovery, morning/evening isolation, clamping, reset, and corrupt-storage handling');
