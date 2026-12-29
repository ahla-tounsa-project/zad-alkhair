#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const DOMAINS = ['samirmoustafa.com', 'www.samirmoustafa.com'];
const OUTPUT = path.resolve(process.cwd(), 'audio-dns-diagnostic.json');
const RESOLVERS = [
  { name: 'Google Public DNS', url: 'https://dns.google/resolve' },
  { name: 'Cloudflare DNS', url: 'https://cloudflare-dns.com/dns-query' }
];
function summarizeDnsResponse(payload, type) {
  const status = Number(payload && payload.Status);
  const answers = Array.isArray(payload && payload.Answer) ? payload.Answer : [];
  const wanted = type === 'A' ? 1 : 28;
  return {
    status: status === 0 ? 'NOERROR' : status === 3 ? 'NXDOMAIN' : 'DNS_ERROR_' + status,
    addresses: answers.filter(x => Number(x.type) === wanted).map(x => String(x.data || '')).filter(Boolean),
    ttl: answers.filter(x => Number(x.type) === wanted).map(x => Number(x.TTL)).filter(Number.isFinite)
  };
}
async function query(resolver, domain, type, fetchImpl = fetch) {
  const url = new URL(resolver.url);
  url.searchParams.set('name', domain);
  url.searchParams.set('type', type);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetchImpl(url, {
      headers: { Accept: 'application/dns-json' },
      signal: controller.signal
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return { ...summarizeDnsResponse(await response.json(), type), type };
  } catch (error) {
    return { type, status: error.name === 'AbortError' ? 'TIMEOUT' : 'QUERY_FAILED',
      error: String(error.message || error).slice(0, 180) };
  } finally { clearTimeout(timer); }
}
async function main() {
  const results = [];
  for (const domain of DOMAINS) {
    for (const resolver of RESOLVERS) {
      results.push({ domain, resolver: resolver.name, records: [
        await query(resolver, domain, 'A'), await query(resolver, domain, 'AAAA')
      ] });
    }
  }
  const report = {
    domains: DOMAINS,
    checkedAt: new Date().toISOString(),
    method: 'DNS-over-HTTPS comparison; diagnostic only, no media imported',
    results
  };
  fs.writeFileSync(OUTPUT, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
}
if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
module.exports = { summarizeDnsResponse, DOMAINS };
