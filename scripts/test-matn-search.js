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
console.log('Arabic matn search checks passed: tashkeel/alef normalization, keyword search and category filtering.');
