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

assert.deepEqual(Array.from(window.zadAudioScholarIds), [
  'samir-mustafa',
  'abu-ishaq-al-huwaini',
  'mahmoud-shaaban',
  'abdulaziz-al-turaifi',
  'khalid-al-fulaij',
  'abbas-battawi'
], 'audio catalogue must contain exactly the six requested scholars');

const matches = window.zadAudioScholarMatchesSearch;
assert.equal(typeof matches, 'function', 'Arabic scholar search helper must be exposed');
assert.equal(matches({ name: 'الشيخ أبو إسحاق الحويني' }, 'ابو اسحاق'), true);
assert.equal(matches({ name: 'الشيخ عبد العزيز الطريفي' }, 'الطُّرَيْفِي'), true);
assert.equal(matches({ name: 'الشيخ سمير مصطفى' }, 'سمير'), true);
assert.equal(matches({ name: 'الشيخ عباس بتاوي رحمه الله' }, 'عباس بتاوي'), true);
assert.equal(matches({ name: 'الشيخ خالد الفليج' }, 'محمود'), false);
assert.equal(matches({ name: 'الشيخ سمير مصطفى' }, ''), true);

assert.ok(source.includes('https://samirmoustafa.com/audio'), 'Samir Mustafa official MP3 library must remain linked');
assert.ok(source.includes('https://www.youtube.com/@Dr.Mahmoud_Shaban'), 'Mahmoud Shaaban verified channel must be linked');
assert.ok(source.includes('https://audio.islamweb.org/audio/lectures/2102/'), 'Al-Turaifi audio archive must be linked');
assert.ok(source.includes('https://www.al-eman.com/'), 'Abbas Battawi catalogue record must be linked');
assert.ok(source.includes('لم نثبت بعد توفر ملفات تشغيل مباشرة أو حقوق إعادة الاستضافة'), 'catalogue must not imply direct playback or republication rights without verification');

console.log('Audio library checks passed: six-scholar allowlist, Arabic-normalized search, and source/provenance safeguards.');
