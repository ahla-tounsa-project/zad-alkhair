const assert = require('node:assert/strict');
const fs = require('node:fs');

const migration = fs.readFileSync('supabase/migrations/20261220_hadith_library.sql', 'utf8');
const reader = fs.readFileSync('hadith-library.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

for (const ref of [
  'Riyad as-Salihin 2',
  'Riyad as-Salihin 1376',
  'Riyad as-Salihin 1377',
  'Riyad as-Salihin 1378',
  'Riyad as-Salihin 1379'
]) assert.ok(migration.includes(ref), 'missing indexed record: ' + ref);

assert.equal((migration.match(/\n    'review',\n    '/g) || []).length, 5,
  'all five initial records must remain in specialist-review status');
assert.match(migration, /using \(status = 'published'\)/,
  'public read policy must expose published rows only');
assert.match(migration, /revoke all on table public\.hadith_library from anon, authenticated/i);
assert.match(migration, /grant select on table public\.hadith_library to anon, authenticated/i);
assert.match(reader, /\.eq\('status','published'\)/,
  'public reader must request published rows only');
assert.match(reader, /loadSupabaseLibrary\(\)/,
  'reader must load the Supabase client before querying');
assert.match(html, /data-page="hadith"/);
assert.match(html, /id="hadith"/);

console.log('Hadith library safeguards: OK (5 private review records; published-only reader).');
