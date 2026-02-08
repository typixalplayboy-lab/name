const assert = require('assert');
const { generateApiKey, PREFIXES } = require('../src/generate');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
  }
}

console.log('\nRunning tests...\n');

test('generates a test key by default', () => {
  const result = generateApiKey();
  assert(result.key.startsWith('sk_test_'));
  assert(typeof result.created === 'string');
});

test('generates a live key', () => {
  const result = generateApiKey({ prefix: 'live' });
  assert(result.key.startsWith('sk_live_'));
});

test('generates a public key', () => {
  const result = generateApiKey({ prefix: 'public' });
  assert(result.key.startsWith('pk_'));
});

test('respects custom length', () => {
  const result = generateApiKey({ length: 16 });
  // 16 bytes = 32 hex chars + prefix length
  const randomPart = result.key.replace('sk_test_', '');
  assert.strictEqual(randomPart.length, 32);
});

test('generates unique keys', () => {
  const a = generateApiKey();
  const b = generateApiKey();
  assert.notStrictEqual(a.key, b.key);
});

test('rejects invalid prefix', () => {
  assert.throws(() => generateApiKey({ prefix: 'invalid' }), /Invalid prefix/);
});

test('rejects length below 16', () => {
  assert.throws(() => generateApiKey({ length: 8 }), /Length must be/);
});

test('rejects length above 128', () => {
  assert.throws(() => generateApiKey({ length: 256 }), /Length must be/);
});

console.log(`\n  ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
