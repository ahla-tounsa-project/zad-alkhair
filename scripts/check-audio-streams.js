'use strict';
const fs = require('node:fs');
const source = fs.readFileSync('audio-matn-library.js', 'utf8');
const recordings = [...source.matchAll(/\{title:'([^']+)',pageUrl:'([^']+)'\}/g)]
  .map(match => ({ title: match[1], pageUrl: match[2] }));
if (recordings.length !== 46) {
  console.error('Expected 46 individually indexed listening pages across six scholars, found', recordings.length);
  process.exit(1);
}
const uniqueUrls = new Set(recordings.map(recording => recording.pageUrl));
if (uniqueUrls.size !== recordings.length) {
  console.error('Duplicate listening page URLs detected:', recordings.length - uniqueUrls.size);
  process.exit(1);
}
(async () => {
  let failures = 0;
  let skipped = 0;
  for (const recording of recordings) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(recording.pageUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' },
        signal: controller.signal,
        redirect: 'follow'
      });
      const finalUrl = new URL(response.url || recording.pageUrl);
      const finalHost = finalUrl.hostname.toLowerCase();
      const allowedFinalHost = finalHost === 'youtube.com' || finalHost.endsWith('.youtube.com') ||
        finalHost === 'islamweb.net' || finalHost.endsWith('.islamweb.net') ||
        finalHost === 'way2allah.com' || finalHost.endsWith('.way2allah.com') ||
        finalHost === 'islam-call.com' || finalHost.endsWith('.islam-call.com');
      if (finalUrl.protocol !== 'https:' || finalUrl.username || finalUrl.password || !allowedFinalHost) {
        console.log('FAIL redirected to an unapproved or insecure destination (' + finalUrl.origin + '): ' + recording.title);
        failures++;
        continue;
      }
      const type = response.headers.get('content-type') || '';
      const html = type.includes('text/html') ? await response.text() : '';
      const isIslamweb = recording.pageUrl.includes('audio.islamweb.net');
      const isIslamCall = recording.pageUrl.includes('islam-call.com');
      const isSamirOfficial = recording.pageUrl.includes('samirmoustafa.com/audio/');
      if (response.status === 403 && isIslamweb) {
        console.log('SKIP 403 Islamweb restricts automated GitHub runner; source page requires browser-side review: ' + recording.title);
        skipped++;
        continue;
      }
      const isSalafRoad = recording.pageUrl.includes('salafroad.com');
      const isWay2Allah = recording.pageUrl.includes('way2allah.com');
      const isBaheth = recording.pageUrl.includes('baheth.ieasybooks.com');
      const isKhalidYouTube = recording.pageUrl.includes('youtube.com/watch?v=Qa1U_830xvk');
      const hasEmbeddedMp3 = /data-file="https:\/\/[^\"]+\.mp3"/.test(html);
      const hasSamirOfficialMp3 = isSamirOfficial && /(?:\.mp3|<audio\b)/i.test(html);
      const hasIslamCallMp3 = /audio\/series\/[^" ]+\.mp3/.test(html);
      const hasSalafRoadSeries = html.includes('kashf-01.mp3') && html.includes('kashf-05.mp3');
      const hasWay2AllahAudio = /khotab-mirror-[^\"']+\.htm/i.test(html) && /رابط صوت|MP3/i.test(html);
      const hasBahethMedia = isBaheth && html.includes('خالد الفليج') && /audio|media|youtube|mp3/i.test(html);
      const hasKhalidYouTube = isKhalidYouTube && html.includes('قناة الشيخ خالد الفليج');
      const expectedAuthor = isSamirOfficial ? 'سمير مصطفى'
        : isIslamCall ? 'عباس بن جمال بتاوي'
        : isSalafRoad ? 'خالد الفليج'
        : isWay2Allah ? 'محمود شعبان'
        : (isBaheth || isKhalidYouTube) ? 'خالد الفليج'
        : /\/info\/(318347|318348|318349|664231|664230|664176|664175|485629|485628)\//.test(recording.pageUrl) ? 'سمير مصطفى فرج'
        : /\/info\/(467352|467375|415042|415043|415044|415058|415059)\//.test(recording.pageUrl) ? 'عبد العزيز بن مرزوق الطريفي'
        : 'أبو إسحاق الحويني';
      const hasAttribution = html.includes(expectedAuthor);
      const validPlayer = (isSamirOfficial && hasSamirOfficialMp3) || (isIslamweb && hasEmbeddedMp3) || (isIslamCall && hasIslamCallMp3) || (isSalafRoad && hasSalafRoadSeries) || (isWay2Allah && hasWay2AllahAudio) || (isBaheth && hasBahethMedia) || (isKhalidYouTube && hasKhalidYouTube);
      if (response.status === 200 && validPlayer && hasAttribution) {
        console.log('OK ' + response.status + ' verified source and attribution (' + expectedAuthor + '): ' + recording.title);
      } else {
        console.log('FAIL ' + response.status + ' ' + type + ' source page missing audio or author attribution (' + expectedAuthor + '): ' + recording.title);
        failures++;
      }
    } catch (error) {
      console.log('FAIL ' + error.name + ' ' + recording.title + ' — ' + error.message);
      failures++;
    } finally {
      clearTimeout(timer);
    }
  }
  console.log('Verified ' + (recordings.length - failures - skipped) + '/' + recordings.length + ' verified unique listening pages; skipped ' + skipped + ' Islamweb pages blocked to GitHub automation (403).');
  if (failures) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
