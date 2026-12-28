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
assert.ok(source.includes('https://samirmoustafa.com/audio'));
assert.ok(source.includes('https://samirmoustafa.com/podcast.xml'));
assert.ok(source.includes('https://www.youtube.com/@Dr.Mahmoud_Shaban'));
assert.ok(source.includes('https://audio.islamweb.org/audio/lectures/2102/'));
assert.ok(source.includes('https://www.al-eman.com/'));
assert.ok(source.includes('مصادر منشورة — يلزم فحص التسجيلات'));
assert.ok(source.includes('لم نثبت بعد توفر ملفات تشغيل مباشرة أو حقوق إعادة الاستضافة'));
console.log('Audio library tests passed: exact scholar list, Arabic search normalization, source links and cautious verification labels.');
