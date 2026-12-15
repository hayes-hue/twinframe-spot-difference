// "Twinframe" — a spot the difference game for the make.fun bounty
// "Make the best spot the difference game" (Node 22, standard library only).
//
// The game itself is this directory's game/ folder: plain static files a
// desktop browser loads offline (game/index.html, game/styles.css and
// the ES modules under game/src/ — no library, no network request).
// Six hand-drawn scenes (harbor, garden, kitchen, orbit station, night
// market, first snow), each rendered twice from the same object list with
// a handful of mutations on the right copy: colour, size, position or a
// missing object. Timed rounds, three lives, three hints, difficulty
// levels, score bonuses and a best score kept per scene.
//
// This program hands the entry in: it copies game/ and screenshots/
// from beside this file to /output and writes /output/dossier.json, the
// summary the judge reads, with the vendored make.fun library
// (vendor/makefun-game.ts, copied from the kit unchanged).
//
// Play it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots of 256 KiB each, a
// bounded game/ tree, and a dossier text budget the source outline
// must fit in.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Twinframe handed in: game/ and screenshots/ copied to ${out}, dossier.json written (six scenes, four screenshots).`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused: ${err.message}`);
  process.exitCode = 1;
}
