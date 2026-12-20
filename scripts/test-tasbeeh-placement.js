const fs = require('node:fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('index.html', 'utf8');

function section(id) {
  const start = html.indexOf('id="' + id + '"');
  assert.notEqual(start, -1, 'Missing section or element: ' + id);
  return html.slice(start, html.indexOf('</section>', start) + '</section>'.length);
}

const home = section('home');
const tools = section('tools');
const tasbeeh = section('tasbeeh');
const placementCss = html.match(/<style id="tasbeeh-placement">([\s\S]*?)<\/style>/)?.[1] ?? '';

assert.match(html, /<button[^>]*data-page="tools"/, 'Main navigation must include Tools');
assert.doesNotMatch(html, /<button[^>]*data-page="tasbeeh"/, 'Tasbeeh must not have a permanent main navigation entry');
assert.doesNotMatch(home, /data-go="tasbeeh"/, 'Tasbeeh must not appear in home shortcuts');
assert.match(tools, /data-go="tasbeeh"/, 'Tools section must link to the tasbeeh page');
assert.match(tasbeeh, /id="add"/, 'Tasbeeh increment control must remain');
assert.match(tasbeeh, /id="minus"/, 'Tasbeeh decrement control must remain');
assert.match(tasbeeh, /id="reset"/, 'Tasbeeh reset control must remain');
assert.match(tasbeeh, /id="change"/, 'Tasbeeh dhikr selection control must remain');

for (const selector of [
  '#zad-home-widget .zad-widget-head',
  '#zad-widget-dhikr',
  '#zad-home-widget #zad-widget-count-row',
  '#zad-home-widget .zad-widget-progress',
  '#zad-home-widget .zad-widget-actions',
  '#zad-home-widget .zad-widget-note'
]) {
  assert.ok(placementCss.includes(selector), 'Home widget should hide: ' + selector);
}
assert.match(placementCss, /display:\s*none\s*!important/, 'Tasbeeh-only widget elements must be hidden');
assert.match(home, /id="zad-widget-prayer"/, 'Next prayer must remain in the home widget');
assert.match(home, /id="zad-widget-countdown"/, 'Prayer countdown must remain in the home widget');
const navigationLogic = html.slice(html.indexOf('function show(id)'), html.indexOf('function show(id)') + 700);
for (const toolPage of ["id==='tasbeeh'", "id==='hadith-library'", "id==='athar'", "id==='athar-owner'"]) {
  assert.ok(navigationLogic.includes(toolPage), 'Tools navigation mapping is missing ' + toolPage);
}
assert.ok(navigationLogic.includes("?'tools':id"), 'Tools navigation must stay active for all tool subpages');
assert.match(html, /\.home-shortcuts \[data-go\],#tools \[data-go\]/, 'Tools shortcut must support keyboard navigation');

console.log('Tasbeeh placement regression tests passed.');
