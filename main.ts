// Tell The Charger I Loved It — entry for u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete detail carries the joke and nothing is set up
// twice, so the line lands in a single read. The cap check
// mirrors the bounty gate: a local run fails loudly here
// instead of handing in an over-long entry.
const entry = '3% left. Tell the charger I loved it, tell the group chat nothing, and whatever you do, do not open the camera.';

const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
