// Store Showdown — the hand-in program for black-friday-deal-finder-01.
// Node 22, standard library only. The site itself is plain static files in
// app/ (an index page, one stylesheet, and small ES modules for the deal
// data, the showdown math, the rendering and the filters); nothing it runs,
// styles or shows loads over the network, and every deal links out to the
// store that listed it. This program's only job is to hand that site in:
// it mirrors app/ and screenshots/ from beside this file into the output
// directory and writes the dossier there, using the vendored make.fun
// library to build it. vendor/makefun-frontend.ts is the kit's copy and
// must stay byte for byte as shipped, or the scorer refuses the dossier.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root: the directory this file lives in.
const root = dirname(fileURLToPath(import.meta.url));

// The grader hands us a writable /output; anywhere else the caller may
// point MAKEFUN_OUTPUT_DIR at a scratch directory instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mirror the site first, then the screenshots beside it. cpSync with
// dereference left at its default refuses to follow a symlink, which is
// what the gate wants: app/ must be plain files and directories.
mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(root, 'screenshots');
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir) && readdirSync(shotsDir).length > 0) {
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// The dossier is the judge's view of the entry: the screenshots, the
// first-load files and bytes, and the site's source. The caps below are
// the scorer's own (see the kit's reference/gate.json): at most 4 shots
// of 256 KiB each, app/ at most 993 entries and 16 MiB, and the dossier
// text capped at 160 KiB so the judge's outline stays readable.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
