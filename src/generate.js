const crypto = require('crypto');

const PREFIXES = {
  live: 'sk_live_',
  test: 'sk_test_',
  public: 'pk_',
};

/**
 * Generate a cryptographically secure API key.
 *
 * @param {object} [options]
 * @param {'live'|'test'|'public'} [options.prefix='test'] - Key type prefix.
 * @param {number} [options.length=32] - Number of random bytes (before hex encoding).
 * @returns {{ key: string, created: string }}
 */
function generateApiKey(options = {}) {
  const { prefix = 'test', length = 32 } = options;

  const prefixStr = PREFIXES[prefix];
  if (!prefixStr) {
    throw new Error(
      `Invalid prefix "${prefix}". Must be one of: ${Object.keys(PREFIXES).join(', ')}`
    );
  }

  if (!Number.isInteger(length) || length < 16 || length > 128) {
    throw new Error('Length must be an integer between 16 and 128');
  }

  const randomPart = crypto.randomBytes(length).toString('hex');
  const key = `${prefixStr}${randomPart}`;

  return {
    key,
    prefix: prefixStr,
    created: new Date().toISOString(),
  };
}

module.exports = { generateApiKey, PREFIXES };
