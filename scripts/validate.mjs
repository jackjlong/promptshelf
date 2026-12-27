#!/usr/bin/env node
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { validateCollection } from './lib/validate-collection.mjs';

let root;
try {
  ({ values: { root } } = parseArgs({
    options: { root: { type: 'string', default: fileURLToPath(new URL('..', import.meta.url)) } },
  }));
} catch (error) {
  console.error(`${error.message}\n\nUsage: node scripts/validate.mjs [--root <dir>]`);
  process.exit(2);
}

try {
  const { count, problems } = await validateCollection(root);
  for (const problem of problems) console.error(`Error: ${problem}`);
  if (problems.length) {
    console.error(`${problems.length} problem(s) found.`);
    process.exitCode = 1;
  } else {
    console.log(`${count} resource(s) valid.`);
  }
} catch (error) {
  console.error(`Validation failed: ${error.message}`);
  process.exitCode = 1;
}
