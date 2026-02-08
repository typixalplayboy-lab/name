#!/usr/bin/env node

const { generateApiKey, PREFIXES } = require('./generate');

function main() {
  const args = process.argv.slice(2);

  let prefix = 'test';
  let length = 32;

  for (let i = 0; i < args.length; i++) {
    if ((args[i] === '--prefix' || args[i] === '-p') && args[i + 1]) {
      prefix = args[++i];
    } else if ((args[i] === '--length' || args[i] === '-l') && args[i + 1]) {
      length = parseInt(args[++i], 10);
    } else if (args[i] === '--help' || args[i] === '-h') {
      printUsage();
      process.exit(0);
    }
  }

  try {
    const result = generateApiKey({ prefix, length });
    console.log('\n  API Key Generated');
    console.log('  -----------------');
    console.log(`  Key:     ${result.key}`);
    console.log(`  Type:    ${prefix}`);
    console.log(`  Created: ${result.created}`);
    console.log();
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

function printUsage() {
  const prefixes = Object.keys(PREFIXES).join(', ');
  console.log(`
Usage: generate-api-key [options]

Options:
  -p, --prefix <type>   Key type: ${prefixes} (default: test)
  -l, --length <bytes>  Random bytes length, 16-128 (default: 32)
  -h, --help            Show this help message
`);
}

main();
