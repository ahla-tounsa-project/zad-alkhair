const assert = require('node:assert/strict');
const { summarizeDnsResponse, DOMAINS } = require('./diagnose-audio-dns');
const a = summarizeDnsResponse({ Status: 0, Answer: [
  { type: 1, data: '203.0.113.8', TTL: 120 },
  { type: 28, data: '2001:db8::8', TTL: 60 }
]}, 'A');
assert.equal(a.status, 'NOERROR');
assert.deepEqual(a.addresses, ['203.0.113.8']);
assert.deepEqual(a.ttl, [120]);
const aaaa = summarizeDnsResponse({ Status: 0, Answer: [
  { type: 28, data: '2001:db8::8', TTL: 60 }
]}, 'AAAA');
assert.deepEqual(aaaa.addresses, ['2001:db8::8']);
const nx = summarizeDnsResponse({ Status: 3 }, 'A');
assert.equal(nx.status, 'NXDOMAIN');
assert.deepEqual(nx.addresses, []);
console.log('PASS: DNS-over-HTTPS response classification for A, AAAA, and NXDOMAIN');

assert.deepEqual(DOMAINS, ['samirmoustafa.com', 'www.samirmoustafa.com']);
