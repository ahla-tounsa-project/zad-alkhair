'use strict';
const fs = require('node:fs');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const recordings = [...source.matchAll(/\{title:'([^']+)',pageUrl:'([^']+)'\}/g)]
  .map(match => ({ title: match[1], pageUrl: match[2] }));
if (recordings.length !== 12) {
  console.error('Expected 12 indexed Huwaini listening pages, found', recordings.length);
  process.exit(1);
}
(async () => {
  let failures = 0;
  for (const recording of recordings) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(recording.pageUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' },
        signal: controller.signal,
        redirect: 'follow'
      });
      const type = response.headers.get('content-type') || '';
      const html = type.includes('text/html') ? await response.text() : '';
      const hasEmbeddedMp3 = /data-file="https:\/\/[^\"]+\.mp3"/.test(html);
      if (response.status === 200 && hasEmbeddedMp3) {
        console.log('OK ' + response.status + ' source page contains MP3 player: ' + recording.title);
      } else {
        console.log('FAIL ' + response.status + ' ' + type + ' source page missing embedded MP3: ' + recording.title);
        failures++;
      }
    } catch (error) {
      console.log('FAIL ' + error.name + ' ' + recording.title + ' — ' + error.message);
      failures++;
    } finally {
      clearTimeout(timer);
    }
  }
  console.log('Verified ' + (recordings.length - failures) + '/' + recordings.length + ' Islamweb source pages with embedded audio.');
  if (failures) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
