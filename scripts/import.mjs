#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { planImport, writePlan } from './lib/import-batch.mjs';

const USAGE = `Usage: node scripts/import.mjs <batch.json> [--write] [--root <dir>]

Checks a JSON batch and previews the drafts it would create.
  --write       Create the files in content/resources
  --root <dir>  Project directory (default: this repository)`;

let args;
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      write: { type: 'boolean', default: false },
      root: { type: 'string', default: fileURLToPath(new URL('..', import.meta.url)) },
      help: { type: 'boolean', short: 'h', default: false },
    },
  });
  if (!args.values.help && args.positionals.length !== 1) throw new Error('Provide one batch file.');
} catch (error) {
  console.error(`${error.message}\n\n${USAGE}`);
  process.exit(2);
}
if (args.values.help) {
  console.log(USAGE);
  process.exit(0);
}

try {
  const { root, write } = args.values;
  const batch = JSON.parse((await readFile(args.positionals[0], 'utf8')).replace(/^\uFEFF/, ''));
  const plan = await planImport(batch, root);
  for (const message of plan.skipped) console.log(`Skipped ${message}`);
  if (plan.problems.length) {
    for (const problem of plan.problems) console.error(`Error: ${problem}`);
    console.error('Nothing was written.');
    process.exitCode = 1;
  } else {
    if (write) await writePlan(plan, root);
    for (const file of plan.files) {
      console.log(`${write ? 'Created' : 'Would create'} ${path.relative(path.resolve(root), file.path)}`);
    }
    console.log(`${plan.files.length} ${write ? 'created' : 'to create'}, ${plan.skipped.length} skipped.`);
    if (!write) console.log('Dry run. Add --write to create files.');
  }
} catch (error) {
  console.error(`Import failed: ${error.message}`);
  process.exitCode = 1;
}
