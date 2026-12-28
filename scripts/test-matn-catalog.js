'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');

const catalogPath = 'audio-matn-library.js';
const source = fs.readFileSync(catalogPath, 'utf8');
const names = [...source.matchAll(/\{name:'([^']+)'/g)].map(match => match[1]);
const sourceUrls = [...source.matchAll(/sourceUrl:'https?:\/\//g)];
const sourceLabels = [...source.matchAll(/sourceLabel:'/g)];
const embeddedTexts = [...source.matchAll(/,text:`/g)];

assert.ok(names.length > 0, 'Matn catalog must contain entries');
assert.equal(new Set(names).size, names.length, 'Matn names must be unique');
assert.equal(sourceUrls.length, names.length, 'Every matn must have a source URL');
assert.equal(sourceLabels.length, names.length, 'Every matn must have a visible source label');
assert.ok(embeddedTexts.length >= 2, 'Keep the existing in-app matn readers');
assert.match(source, /المتون المتاحة للقراءة داخل التطبيق/);
assert.match(source, /النص الكامل متاح داخل التطبيق/);
assert.match(source, /النص الكامل غير مضمّن؛ افتح المصدر الأصلي/);
assert.match(source, /credit\.textContent\s*=\s*'المصدر: '\s*\+\s*\(x\.sourceLabel\s*\|\|/);
assert.doesNotMatch(source, /النص:\s*ويكي مصدر\s*[—-]\s*رخصة CC BY-SA/);

// The in-app audio library must not regress to social/video link lists.
assert.ok(source.includes("const ZAD_AUDIO_FEED='https://samirmoustafa.com/podcast.xml'"), 'Audio library must use the official RSS feed');
assert.doesNotMatch(source, /youtube\.com|youtu\.be|instagram\.com/i, 'Audio library must not add YouTube or Instagram destinations');

console.log('Matn catalog checks passed:', {
  entries: names.length,
  uniqueNames: new Set(names).size,
  sourcedEntries: sourceUrls.length,
  labeledEntries: sourceLabels.length,
  embeddedTexts: embeddedTexts.length
});
