'use strict';
const fs = require('node:fs');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const recordings = [...source.matchAll(/\{title:'([^']+)',pageUrl:'([^']+)'\}/g)]
  .map(match => ({ title: match[1], pageUrl: match[2] }));
if (recordings.length !== 20) {
  console.error('Expected 20 indexed listening pages across five scholars, found', recordings.length);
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
      const isIslamweb = recording.pageUrl.includes('audio.islamweb.net');
      const isIslamCall = recording.pageUrl.includes('islam-call.com');
      const isSalafRoad = recording.pageUrl.includes('salafroad.com');
      const hasEmbeddedMp3 = /data-file="https:\/\/[^\"]+\.mp3"/.test(html);
      const hasIslamCallMp3 = /audio\/series\/[^" ]+\.mp3/.test(html);
      const hasSalafRoadSeries = html.includes('kashf-01.mp3') && html.includes('kashf-05.mp3');
      const validPlayer = (isIslamweb && hasEmbeddedMp3) || (isIslamCall && hasIslamCallMp3) || (isSalafRoad && hasSalafRoadSeries);
      if (response.status === 200 && validPlayer) {
        console.log('OK ' + response.status + ' verified listening source: ' + recording.title);
      } else {
        console.log('FAIL ' + response.status + ' ' + type + ' source page missing expected audio controls: ' + recording.title);
        failures++;
      }
    } catch (error) {
      console.log('FAIL ' + error.name + ' ' + recording.title + ' — ' + error.message);
      failures++;
    } finally {
      clearTimeout(timer);
    }
  }
  console.log('Verified ' + (recordings.length - failures) + '/' + recordings.length + ' listening pages across Islamweb, Islam Call and SalafRoad.');
  if (failures) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
