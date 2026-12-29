#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const FEED_URL = 'https://samirmoustafa.com/podcast.xml';
const OUTPUT = path.resolve(process.cwd(), 'audio-rss-catalog.json');
const MAX_FEED_BYTES = 10 * 1024 * 1024;

function decodeXml(value) {
  return String(value || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code) => {
      const n = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : parseInt(code, 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : _;
    })
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim();
}
function tagValue(xml, tag) {
  const escaped = tag.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
  const pattern = '<(?:[\\w.-]+:)?' + escaped + '\\b[^>]*>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?' + escaped + '\\s*>';
  const match = xml.match(new RegExp(pattern, 'i'));
  return match ? decodeXml(decodeXml(match[1]).replace(/<[^>]+>/g, '')) : '';
}
function parseAttributes(source) {
  const attrs = {};
  source.replace(/([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g, (_, key, _q, doubleValue, singleValue) => {
    attrs[key.toLowerCase()] = decodeXml(doubleValue ?? singleValue ?? '');
    return _;
  });
  return attrs;
}
function parseRss(xml) {
  if (typeof xml !== 'string' || !/<(?:rss|feed)\b/i.test(xml)) throw new Error('The response is not an RSS or Atom feed.');
  const items = [];
  const itemMatches = xml.match(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)\s*>/gi) || [];
  for (const item of itemMatches) {
    const title = tagValue(item, 'title');
    const pageUrl = tagValue(item, 'link');
    const enclosureMatch = item.match(/<enclosure\b([^>]*)\/?>/i) || item.match(/<link\b([^>]*)\/?>/i);
    const attrs = enclosureMatch ? parseAttributes(enclosureMatch[1]) : {};
    const audioUrl = attrs.url || (attrs.rel === 'enclosure' ? attrs.href : '');
    const mimeType = attrs.type || '';
    const duration = tagValue(item, 'duration') || tagValue(item, 'itunes:duration');
    if (!title || !audioUrl) continue;
    let parsedUrl;
    try { parsedUrl = new URL(audioUrl); } catch (_) { continue; }
    if (parsedUrl.protocol !== 'https:') continue;
    if (mimeType && !/^audio\//i.test(mimeType) && mimeType !== 'application/octet-stream') continue;
    items.push({ title, audioUrl: parsedUrl.href, mimeType, duration,
      pageUrl: /^https:\/\//i.test(pageUrl) ? pageUrl : '',
      guid: tagValue(item, 'guid') || tagValue(item, 'id') });
  }
  return items;
}
async function verifyAudioUrl(track, fetchImpl = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetchImpl(track.audioUrl, {
      method: 'GET', headers: { Range: 'bytes=0-0' }, redirect: 'follow', signal: controller.signal
    });
    const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const validStatus = response.status === 200 || response.status === 206;
    const validType = contentType.startsWith('audio/') || contentType === 'application/octet-stream';
    if (response.body && typeof response.body.cancel === 'function') await response.body.cancel();
    return { ...track, verified: validStatus && validType, httpStatus: response.status,
      responseType: contentType,
      verification: validStatus && validType ? 'range-response-and-audio-content-type' : 'response-or-content-type-not-audio' };
  } catch (error) {
    return { ...track, verified: false, verification: error.name === 'AbortError' ? 'timeout' : 'request-failed' };
  } finally { clearTimeout(timer); }
}
function isPermanentDnsFailure(error) {
  const code = error && ((error.cause && error.cause.code) || error.code);
  return ['ENOTFOUND', 'EAI_NONAME', 'ERR_NAME_NOT_RESOLVED'].includes(code);
}
async function fetchFeedWithRetry(fetchImpl = fetch, wait = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetchImpl(FEED_URL, {
        headers: { Accept: 'application/rss+xml, application/xml, text/xml' },
        signal: controller.signal
      });
      if (!response.ok) throw new Error('RSS request failed with HTTP ' + response.status);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (error && typeof error === 'object') error.attempts = attempt;
      if (isPermanentDnsFailure(error)) break;
      if (attempt < 3) await wait(attempt * 2000);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError || new Error('RSS fetch failed after three attempts.');
}
async function main() {
  let xml;
  try {
    xml = await fetchFeedWithRetry();
  } catch (error) {
    const diagnostic = {
      source: FEED_URL,
      checkedAt: new Date().toISOString(),
      status: 'source_unreachable',
      attempts: error.attempts || 3,
      error: error.name === 'AbortError' ? 'connection_timeout' : 'network_fetch_failed',
      message: String(error.message || error).slice(0, 240),
      cause: error.cause ? {
        name: String(error.cause.name || '').slice(0, 80),
        code: String(error.cause.code || '').slice(0, 80),
        syscall: String(error.cause.syscall || '').slice(0, 80),
        hostname: String(error.cause.hostname || '').slice(0, 160),
        message: String(error.cause.message || '').slice(0, 240)
      } : null,
      note: 'No claim is made about feed contents; no audio items were imported.'
    };
    fs.writeFileSync(path.resolve(process.cwd(), 'audio-rss-fetch-status.json'), JSON.stringify(diagnostic, null, 2) + '\n');
    const errorCode = error.cause && error.cause.code || error.code || 'network-error';
    console.error('SOURCE_UNREACHABLE: ' + errorCode + '; stopped after ' + (error.attempts || 3) + ' attempt(s); diagnostic report written.');
    process.exitCode = 2;
    return;
  }
    if (Buffer.byteLength(xml, 'utf8') > MAX_FEED_BYTES) throw new Error('RSS feed exceeds the 10 MiB safety limit.');
  const parsed = parseRss(xml);
  if (!parsed.length) throw new Error('No HTTPS audio enclosure entries were found in the RSS feed.');
  const checked = [];
  for (const track of parsed) checked.push(await verifyAudioUrl(track));
  const catalog = { source: FEED_URL, generatedAt: new Date().toISOString(),
    totalEntries: parsed.length, verifiedCount: checked.filter(x => x.verified).length,
    tracks: checked.filter(x => x.verified) };
  fs.writeFileSync(OUTPUT, JSON.stringify(catalog, null, 2) + '\n');
  console.log(JSON.stringify({ source: catalog.source, totalEntries: catalog.totalEntries,
    verifiedCount: catalog.verifiedCount, rejectedCount: catalog.totalEntries - catalog.verifiedCount,
    output: path.basename(OUTPUT) }, null, 2));
  if (!catalog.verifiedCount) process.exitCode = 2;
}
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { parseRss, verifyAudioUrl, fetchFeedWithRetry };
