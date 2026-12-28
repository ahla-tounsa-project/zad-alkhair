'use strict';
const fs = require('node:fs');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const urls = [...source.matchAll(/url:'(https:\/\/lecture-h9afefaff7fjc2h3.z01.azurefd.net\/[^']+\.mp3)'/g)].map(match => match[1]);
if (urls.length !== 12) {
  console.error('Expected 12 indexed Huwaini MP3 URLs, found', urls.length);
  process.exit(1);
}
(async () => {
  let failures = 0;
  for (const url of urls) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: { Range: 'bytes=0-0' },
        signal: controller.signal,
        redirect: 'follow'
      });
      const type = response.headers.get('content-type') || '';
      const validStatus = response.status === 200 || response.status === 206;
      const validType = /audio\/(mpeg|mp3)|application\/octet-stream/i.test(type);
      console.log((validStatus && validType ? 'OK ' : 'FAIL ') + response.status + ' ' + type + ' ' + url);
      if (!validStatus || !validType) failures++;
      if (response.body) await response.body.cancel();
    } catch (error) {
      console.log('FAIL ' + error.name + ' ' + url + ' — ' + error.message);
      failures++;
    } finally {
      clearTimeout(timer);
    }
  }
  console.log('Verified ' + (urls.length - failures) + '/' + urls.length + ' remote MP3 endpoints over HTTPS.');
  if (failures) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
