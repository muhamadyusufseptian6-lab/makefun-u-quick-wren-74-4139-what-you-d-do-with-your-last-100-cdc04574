import fs from 'node:fs';
import path from 'node:path';

// What You'd Do With Your Last $100 — one line, 1-280 chars (kit gate).
// The line is a fixed, deterministic string: no input, no randomness, no clock.
// Money math, exact: the $100 buy-back is the $40 pawned in 2020 plus $60
// of interest over six years — every dollar of the last $100 is accounted for.
const LINE =
  "I'd spend my last $100 buying back the ring I pawned for $40 in 2020, " +
  "six years and $60 of interest later, because it's the only apology I " +
  "haven't tried yet.";

// The kit runs the entry with MAKEFUN_OUTPUT_DIR set; fall back to /output.
// An empty env value counts as unset, and a relative value resolves from cwd.
const rawOut = (process.env.MAKEFUN_OUTPUT_DIR ?? '').trim();
const outDir = rawOut === '' ? '/output' : path.resolve(rawOut);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
