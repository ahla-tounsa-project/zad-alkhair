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
const normalize = window.zadNormalizeArabicSearch;
const matches = window.zadMatnMatchesSearch;
assert.equal(typeof normalize, 'function');
assert.equal(typeof matches, 'function');
assert.equal(normalize('الأُصُولُ الثَّلَاثَة'), 'الاصول الثلاثه');
assert.equal(normalize('القرآن'), 'القران');
const bayquniyyah = { name: 'البيقونية', category: 'الحديث', keywords: ['مصطلح الحديث', 'علوم الحديث'] };
const ibnAshir = { name: 'متن ابن عاشر', category: 'الفقه', keywords: ['فقه مالكي', 'المالكية'] };
assert.equal(matches(bayquniyyah, 'مصطلح الحديث'), true);
assert.equal(matches(bayquniyyah, 'الْحَدِيث'), true);
assert.equal(matches(ibnAshir, 'مالكي'), true);
assert.equal(matches(ibnAshir, 'مالكي', 'الفقه'), true);
assert.equal(matches(ibnAshir, 'مالكي', 'الحديث'), false);
assert.equal(matches(bayquniyyah, 'مالكي'), false);
assert.ok(source.includes('فهرس المخطوطات — المكتبة الوطنية التونسية'), 'Ibn Ashir must expose the Tunisian National Library manuscript record');
assert.ok(source.includes('طبعة تاريخية 1907/1908 — مكتبة بيت الحكمة'), 'Ibn Ashir must expose the historical Beit Al Hikma edition record');
assert.ok(source.includes('contentStatus:'), 'Ibn Ashir source limitations must be visible until a digital text is approved');
assert.ok(source.includes('(x.referenceLinks||[]).forEach'), 'catalogue must render additional institutional references');
assert.equal((source.match(/readingStatus:/g)||[]).length, 11, 'all 11 catalogue entries must declare their in-app reading availability');
assert.ok(source.includes('قارئ كامل داخل التطبيق متاح — 34 بيتاً.'), 'Bayquniyyah must be marked as available in the in-app reader');
assert.ok(source.includes('قارئ كامل داخل التطبيق متاح — 61 بيتاً.'), 'Tuhfat al-Atfal must be marked as available as a 61-couplet in-app reader');
assert.ok(source.includes('ضبط حسن الوراقي، مدرس القراءات وعلومها'), 'Tuhfat al-Atfal must identify the published text-control source');
assert.ok(source.includes('سجل طبعة صفاقس 2016 — المكتبة الوطنية التونسية'), 'Tuhfat al-Atfal must expose its Sfax National Library catalogue record');
assert.ok(source.includes("x.name==='البيقونية'||x.name==='تحفة الأطفال'"), 'both available matn readers must be reachable from the catalogue');

assert.ok(source.includes('المصدر الخارجي فقط — لم يُدرج النص الكامل داخل التطبيق بعد.'), 'other matn entries must not be presented as in-app full texts');
assert.ok(source.includes('x.readingStatus||x.contentStatus'), 'reading availability must be visible in each catalogue row');
assert.ok(source.includes('سجل طبعة تونس 1873 — المكتبة الوطنية التونسية'), 'Ajurrumiyya must include the Tunisian National Library edition record');
assert.ok(source.includes('روابط منشورة — يلزم فحص كل تسجيل'), 'audio source links must not be described as fully verified recordings');
assert.ok(!source.includes('مصادر منشورة موثقة'), 'audio catalogue must avoid overstating source verification');
assert.ok(source.includes('طبعة مصر 1343هـ موصوفة بالملكية العامة'), 'Ajurrumiyya source must identify the public-domain historical edition used as a reference');
assert.ok(source.includes('طبعة مصر 1324هـ بتصحيح أحمد الأمين الشنقيطي — ويكي مصدر'), 'Ajurrumiyya must expose the second historical edition for textual comparison');
assert.ok(source.includes('بينهما قبل إدراجه'), 'Ajurrumiyya must remain external until its historical editions are compared');

console.log('Arabic matn search checks passed: tashkeel/alef normalization, keyword search and category filtering.');
