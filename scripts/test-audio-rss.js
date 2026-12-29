const assert = require('node:assert/strict');
const { parseRss, verifyAudioUrl, fetchFeedWithRetry } = require('./import-audio-rss');
const xml = [
'<?xml version="1.0"?>',
'<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>',
'<item><title><![CDATA[محاضرة تجريبية]]></title><link>https://example.org/episode</link><guid>episode-1</guid><itunes:duration>00:12:30</itunes:duration><enclosure url="https://cdn.example.org/audio.mp3?x=1&amp;y=2" length="1000" type="audio/mpeg"/></item>',
'<item><title>بدون ملف صوت</title><link>https://example.org/no-audio</link></item>',
'<item><title>رابط غير آمن</title><enclosure url="http://example.org/file.mp3" type="audio/mpeg"/></item>',
'<item><title>نوع غير صوتي</title><enclosure url="https://example.org/file.pdf" type="application/pdf"/></item>',
'</channel></rss>'
].join('\n');
const tracks = parseRss(xml);
assert.equal(tracks.length, 1);
assert.equal(tracks[0].title, 'محاضرة تجريبية');
assert.equal(tracks[0].audioUrl, 'https://cdn.example.org/audio.mp3?x=1&y=2');
assert.equal(tracks[0].duration, '00:12:30');
assert.equal(tracks[0].guid, 'episode-1');
(async () => {
  let dnsAttempts = 0, dnsWaits = 0;
  let dnsError;
  try {
    await fetchFeedWithRetry(async () => {
      dnsAttempts += 1;
      const cause = Object.assign(new Error('getaddrinfo ENOTFOUND samirmoustafa.com'), { code: 'ENOTFOUND' });
      throw Object.assign(new TypeError('fetch failed'), { cause });
    }, async () => { dnsWaits += 1; });
  } catch (error) { dnsError = error; }
  assert.equal(dnsAttempts, 1, 'permanent DNS NXDOMAIN/ENOTFOUND failures stop immediately instead of repeating three futile fetches');
  assert.equal(dnsWaits, 0, 'permanent DNS failures do not consume retry delays');
  assert.equal(dnsError.attempts, 1, 'the diagnostic retains the actual number of attempts');

  let transientAttempts = 0, transientWaits = 0;
  const recoveredFeed = await fetchFeedWithRetry(async () => {
    transientAttempts += 1;
    if (transientAttempts < 3) throw Object.assign(new Error('temporary connection reset'), { code: 'ECONNRESET' });
    return { ok: true, text: async () => '<rss></rss>' };
  }, async () => { transientWaits += 1; });
  assert.equal(recoveredFeed, '<rss></rss>', 'transient network errors retain the retry-and-recover path');
  assert.equal(transientAttempts, 3);
  assert.equal(transientWaits, 2);

  const verified = await verifyAudioUrl(tracks[0], async (_url, options) => {
    assert.equal(options.headers.Range, 'bytes=0-0');
    return { status: 206, headers: { get: name => name.toLowerCase() === 'content-type' ? 'audio/mpeg' : null },
      body: { cancel: async () => {} } };
  });
  assert.equal(verified.verified, true);
  const rejected = await verifyAudioUrl(tracks[0], async () => ({
    status: 403, headers: { get: () => 'text/html' }, body: { cancel: async () => {} }
  }));
  assert.equal(rejected.verified, false);
  console.log('PASS: RSS enclosure parsing, HTTPS-only filtering, duration, GUID, and audio response validation');
})().catch(error => { console.error(error); process.exitCode = 1; });
