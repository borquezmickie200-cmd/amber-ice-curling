// Amber Ice Curling — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (open game/index.html in
// desktop Chrome; it plays offline with keyboard and mouse). This program
// copies game/ and screenshots/ from beside this file into /output — or
// into $MAKEFUN_OUTPUT_DIR outside the grader — and writes dossier.json
// there with the vendored make.fun library, exactly as the kit requires:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: dossier text budget, at most
// four screenshots of 256 KiB, and the game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  const to = join(out, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ beside main.ts`);
  rmSync(to, { recursive: true, force: true });   // no stale files survive
  cpSync(from, to, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes) to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: entry refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
