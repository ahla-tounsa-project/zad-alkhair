'use strict';
const fs = require('node:fs');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const recordings = [...source.matchAll(/\{title:'([^']+)',url:'(https:\/\/lecture-h9afefaff7fjc2h3\.z01\.azurefd\.net\/[^']+\.mp3)',pageUrl:'([^']+)'\}/g)]
  .map(match => ({ title: match[1], url: match[2], pageUrl: match[3] }));
if (recordings.length !== 12) {
  console.error('Expected 12 indexed Huwaini MP3 URLs, found', recordings.length);
  process.exit(1);
}
(async () => {
  let failures = 0;
  for (const recording of recordings) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(recording.url, {
        method: 'GET',
        headers: {
          Range: 'bytes=0-1',
          Accept: 'audio/mpeg, audio/*;q=0.9, */*;q=0.5',
          Referer: recording.pageUrl,
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'
        },
        signal: controller.signal,
        redirect: 'follow'
      });
      const type = response.headers.get('content-type') || '';
      const validStatus = response.status === 200 || response.status === 206;
      const validType = /audio\/(mpeg|mp3)|application\/octet-stream/i.test(type);
      if (validStatus && validType) {
        console.log('OK ' + response.status + ' ' + type + ' ' + recording.title);
      } else {
        const body = type.includes('text/html') ? (await response.text()).slice(0, 300).replace(/\s+/g, ' ') : '';
        console.log('FAIL ' + response.status + ' ' + type + ' ' + recording.title + ' ' + body);
        failures++;
      }
    } catch (error) {
      console.log('FAIL ' + error.name + ' ' + recording.title + ' — ' + error.message);
      failures++;
    } finally {
      clearTimeout(timer);
    }
  }
  console.log('Verified ' + (recordings.length - failures) + '/' + recordings.length + ' remote MP3 endpoints over HTTPS.');
  if (failures) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
