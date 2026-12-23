// Tell The Charger I Loved It — entry for u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b
//
// Your phone at 3%, one line. The voice is a dying phone leaving
// last instructions, and the comedy is in the triage: a farewell
// for the charger, silence for the group chat, and one hard
// prohibition — the camera, the app that would finish it off.
// Three beats, each one a thing anyone who has nursed a phone
// through its last percent recognises immediately.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One literal, exactly as submitted, so the text cannot drift
// through concatenation or reformatting.
const entry = '3% left. Tell the charger I loved it, tell the group chat nothing, and whatever you do, do not open the camera.';

// Mirror the bounty gate locally: an over-long edit fails here
// with a clear message instead of being handed in ineligible.
// Spreading counts Unicode code points.
const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output; MAKEFUN_OUTPUT_DIR redirects the same
// write for local inspection. Recursive mkdir keeps repeat runs
// idempotent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
