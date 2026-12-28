'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('matn-reader.js', 'utf8');
const match = source.match(/const verses = (\[[\s\S]*?\n \]);/);
assert.ok(match, 'verse data must exist');
const verses = vm.runInNewContext(match[1]);
assert.equal(verses.length, 34, 'the poem must contain 34 couplets');
const tuhfaMatch = source.match(/const tuhfaVerses = (\[[\s\S]*?\n\]);/);
assert.ok(tuhfaMatch, 'Tuhfat al-Atfal verse data must exist');
const tuhfaVerses = vm.runInNewContext(tuhfaMatch[1]);
assert.equal(tuhfaVerses.length, 61, 'Tuhfat al-Atfal must contain 61 couplets');
assert.equal(new Set(tuhfaVerses).size, 61, 'Tuhfat al-Atfal couplets must not be duplicated');
assert.ok(tuhfaVerses.every(v => typeof v === 'string' && v.split('\n').length === 2 && v.split('\n').every(x => x.trim())), 'every Tuhfat al-Atfal couplet must contain two non-empty hemistichs');
assert.ok(tuhfaVerses[0].includes('سُلَيْمَانُ هُوَ الْجَمْزُورِي'), 'Tuhfat al-Atfal opening must identify its author');
assert.ok(tuhfaVerses[60].includes('وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ'), 'Tuhfat al-Atfal closing couplet must be present');
assert.ok(source.includes("name!=='تحفة الأطفال'"), 'reader must accept both catalogue text names');
assert.ok(source.includes('zad-tuhfat-alatfal-progress-v1'), 'Tuhfat al-Atfal reading position must be saved separately');
assert.ok(source.includes('activeVerses.length-1'), 'navigation bounds must follow the selected poem');

const window = {};
const helperStart = source.indexOf(' const normalizeSearch=');
const helperEnd = source.indexOf(' const root=document', helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, 'reader search helpers must exist');
const searchHelpers = source.slice(helperStart, helperEnd);
assert.ok(searchHelpers.includes('window.zadFilterMatnVerses=filterMatnVerses'), 'reader filter helper must be exposed');
vm.runInNewContext(searchHelpers, { window });
assert.deepEqual(
  Array.from(window.zadFilterMatnVerses(tuhfaVerses, 'الإخفاء'), x => x.index),
  [12, 13, 19],
  'Arabic search must find Tuhfat al-Atfal couplets while ignoring diacritics'
);
assert.equal(typeof window.zadFilterMatnVerses, 'function', 'reader search helper must be exposed for testing');
assert.deepEqual(
  Array.from(window.zadFilterMatnVerses(verses, 'المرفوع'), x => x.index),
  [6],
  'Arabic search must find the relevant couplet'
);
assert.deepEqual(
  Array.from(window.zadFilterMatnVerses(verses, 'الْحَدِيثِ'), x => x.index),
  [1, 25],
  'Arabic search must ignore tashkeel'
);
assert.equal(window.zadFilterMatnVerses(verses, 'عبارة غير موجودة').length, 0, 'empty results must be handled');
assert.equal(new Set(verses).size, 34, 'no couplet may be duplicated');
assert.ok(verses.every(v => typeof v === 'string' && v.split('\n').length === 2 && v.split('\n').every(x => x.trim())), 'every couplet must contain two non-empty hemistichs');
assert.equal(verses[14], 'وَمَا أَضَفْتَهُ إِلَى الأَصْحَابِ مِنْ\nقَوْلٍ وَفِعْلٍ فَهْوَ مَوْقُوفٌ زُكِنْ', 'verse 15 order must match the checked source');
assert.equal(verses[30], 'مَتْرُوكُهُ مَا وَاحِدٌ بِهِ انْفَرَدْ\nوَأَجْمَعُوا لِضَعْفِهِ فَهْوَ يُرَدْ', 'verse 31 ending must match the checked source');
assert.ok(source.includes('zad-matn-search'), 'reader must provide an in-reader search control');
assert.ok(source.includes('const visibleVerseIndexes=new Set(filtered.map(item=>item.index))'), 'initial render must derive visible verses from the active search');
assert.ok(source.includes('item.hidden=!visibleVerseIndexes.has(index)'), 'rerendering after selecting a verse must keep non-matching verses hidden');
assert.ok(source.includes('const found=filterMatnVerses(activeVerses,searchQuery)'), 'live search must use the same normalized verse filter');
assert.ok(source.includes('نتائج البحث'), 'reader must display search result counts');
assert.ok(source.includes('zad-matn-progress-v1'), 'reading progress key must remain stable');
assert.ok(source.includes('maqraah.net/corpus/library/28'), 'reader must link to the cited checked edition');
assert.ok(source.includes('localStorage.setItem(storageKey'), 'reader must persist progress');
assert.ok(source.includes('Math.max(18,fontSize-2)') && source.includes('Math.min(36,fontSize+2)'), 'font size controls must remain bounded');
console.log('Matn integrity checks passed: 34 unique couplets, two hemistichs each, checked variants, source link and progress controls.');
