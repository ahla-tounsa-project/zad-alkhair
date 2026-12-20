import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const library = JSON.parse(readFileSync('data/hadith-library.v1.json', 'utf8'));
const schema = JSON.parse(readFileSync('data/hadith-library.schema.json', 'utf8'));
const app = readFileSync('index.html', 'utf8');

assert.equal(library.schema_version, schema.properties.schema_version.const);
assert.equal(library.collection.id, schema.properties.collection.properties.id.const);
assert.ok(['draft', 'reviewed', 'ready_for_app'].includes(library.collection.publication_state));
assert.ok(Array.isArray(library.items));

const ids = new Set();
for (const item of library.items) {
  assert.match(item.id, /^RYS-[0-9]{4}(-[A-Z0-9]+)?$/);
  assert.ok(!ids.has(item.id), `Duplicate hadith id: ${item.id}`);
  ids.add(item.id);
  assert.ok(item.arabic_text.trim(), `${item.id}: empty Arabic text`);
  assert.ok(item.narrator.trim(), `${item.id}: missing narrator`);
  assert.ok(Number.isInteger(item.riyad_reference.number) && item.riyad_reference.number > 0);
  assert.ok(item.riyad_reference.chapter.trim());
  assert.ok(Array.isArray(item.source_references));
  assert.ok(['research', 'initial_check', 'needs_specialist', 'approved', 'excluded'].includes(item.editorial.status));
  assert.ok(['research_assistant', 'qualified_hadith_reviewer', 'editorial_team', 'none'].includes(item.editorial.reviewer_role));
  assert.equal(typeof item.editorial.notification_eligible, 'boolean');

  if (item.editorial.status === 'approved') {
    assert.equal(item.editorial.reviewer_role, 'qualified_hadith_reviewer', `${item.id}: approval requires qualified reviewer`);
    assert.ok(item.editorial.reviewed_on, `${item.id}: approved item needs review date`);
    assert.ok(['reviewed', 'ready_for_app'].includes(library.collection.publication_state), 'Approved records require a reviewed collection state');
  } else {
    assert.equal(item.editorial.notification_eligible, false, `${item.id}: unapproved record cannot be notification eligible`);
  }
  if (item.editorial.notification_eligible) {
    assert.equal(item.editorial.status, 'approved', `${item.id}: notification requires approval`);
    assert.equal(item.editorial.reviewer_role, 'qualified_hadith_reviewer');
    assert.ok(item.editorial.reviewed_on);
  }
}

assert.ok(app.includes("item?.editorial?.status==='approved'"));
assert.ok(app.includes("item.editorial.reviewer_role==='qualified_hadith_reviewer'"));
assert.ok(app.includes("item.editorial.reviewed_on"));
assert.ok(app.includes("data?.collection?.publication_state"));

const athar = JSON.parse(readFileSync('data/athar-actions.v1.json', 'utf8'));
assert.equal(athar.content_type, 'general_practical_guidance');
assert.ok(Array.isArray(athar.items) && athar.items.length >= 1);
const atharIds = new Set();
for (const item of athar.items) {
  assert.ok(item.id && !atharIds.has(item.id), 'Athar IDs must exist and be unique');
  atharIds.add(item.id);
  assert.ok(item.category && item.title && Array.isArray(item.steps) && item.steps.length > 0);
  assert.equal(item.religious_text, false, 'General action cards must not be represented as religious texts');
  assert.equal(item.editorial_status, 'general_guidance');
}
assert.ok(app.includes('id="athar"'));
assert.ok(app.includes('id="athar-search"'));
assert.ok(app.includes('id="athar-category"'));
assert.ok(app.includes('id="athar-retry"'));
assert.ok(app.includes('retry.addEventListener(\'click\',loadCards)'));
assert.ok(app.includes("fetch('./data/athar-actions.v1.json'"));
assert.ok(app.includes("navigator.share"));
const navigationLogic = app.slice(app.indexOf('function show(id)'), app.indexOf('function show(id)') + 700);
for (const toolPage of ["id==='tasbeeh'", "id==='hadith-library'", "id==='athar'", "id==='athar-owner'"]) {
  assert.ok(navigationLogic.includes(toolPage), 'Tools navigation mapping is missing ' + toolPage);
}
assert.ok(navigationLogic.includes("?'tools':id"), 'Tool subpages must map to Tools navigation');
const serviceWorker = readFileSync('sw.js', 'utf8');
assert.ok(serviceWorker.includes("'./data/athar-actions.v1.json'"));
assert.ok(serviceWorker.includes('zad-alkhair-shell-v83'));

console.log(`Hadith safeguards passed; Athar cards checked: ${athar.items.length}; search, categories, sharing and offline precache present.`);


// Owner authentication must be isolated from the anonymous khatma session.
const ownerAuth = readFileSync('athar-owner-auth.js', 'utf8');
assert.ok(ownerAuth.includes("storageKey: 'zad-athar-owner-auth-v1'"));
assert.ok(ownerAuth.includes("signInWithPassword"));
assert.ok(ownerAuth.includes("user?.app_metadata?.athar_role"), 'Authorization must use trusted app_metadata role');
assert.ok(ownerAuth.includes("auth.auth.getSession()"), 'Check whether an admin session exists before validation');
assert.ok(ownerAuth.includes("auth.auth.getUser()"), 'Persisted sessions must be revalidated with Auth');
assert.ok(ownerAuth.includes("if (data.user) await acceptUser(data.user)"), 'Only the Auth-verified user may be authorized');
assert.ok(!ownerAuth.includes("acceptUser(sessionData.session.user)"), 'Never authorize from locally cached user data');
assert.ok(!ownerAuth.includes("user.user_metadata"));
assert.ok(!ownerAuth.includes("signUp("), 'Owner console must not expose public sign-up');
assert.ok(!ownerAuth.includes("service_role") && !ownerAuth.includes("sb_secret"), 'No privileged key may ship to the browser');
assert.ok(ownerAuth.includes("signOut"));
assert.ok(app.includes("id==='athar-owner'"), 'Owner console must remain under Tools navigation');
assert.ok(readFileSync('sw.js', 'utf8').includes("'./athar-owner-auth.js'"));
console.log('Owner authentication isolation safeguards checked.');
