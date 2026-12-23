// Pocket Kart Grand Prix - make.fun hand-in program.
//
// The game is a single self-contained page at game/index.html: a
// pseudo-3D kart racer with three tracks (Sunny GP, Sunset Coast,
// Candy Canyon), eight racers over three laps, seven AI rivals with
// rubber-banding, drift boosts in three spark tiers, and item boxes
// that hand out a boost mushroom, a homing shell or a banana. It
// loads nothing from the network, so it plays offline in a desktop
// browser straight from these files, and on a phone in landscape
// with the on-screen touch buttons.
//
// This program is the hand-in step. It sanity-checks the shipped
// page for the pieces the brief asks a screenshot to show (a track,
// karts on a grid, items to pick up, a lap counter and a finish),
// copies game/ and screenshots/ into the output directory, and
// writes dossier.json with the vendored make.fun library so the
// judge reads the same summary the server builds.
//
// Local run, outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with: node serve.ts  (then open the printed URL)

import {
  cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier, DossierError, type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');
const indexPath = join(gameDir, 'index.html');

// Markers the shipped page must carry: the title, the three tracks,
// the lap counter wording, the start control and the finish table.
// If a future edit drops one of these, the hand-in stops here
// instead of shipping a page that no longer shows what the
// screenshots promise.
const REQUIRED_MARKERS: ReadonlyArray<readonly [string, string]> = [
  ['POCKET KART', 'game title'],
  ['SUNNY GP', 'first track'],
  ['SUNSET COAST', 'second track'],
  ['CANDY CANYON', 'third track'],
  ['START RACE', 'start control on the grid screen'],
  ['LAP', 'lap counter'],
  ['FINISH', 'finish / results table'],
];

function fail(message: string): never {
  console.error(`pocket-kart: ${message}`);
  process.exit(1);
}

function checkShippedPage(): { bytes: number; markers: number } {
  if (!existsSync(indexPath)) fail('game/index.html is missing');
  const html = readFileSync(indexPath, 'utf8');
  const bytes = Buffer.byteLength(html);
  if (bytes < 10_000) {
    fail(`game/index.html is only ${bytes} bytes; the full game should ship`);
  }
  for (const [marker, what] of REQUIRED_MARKERS) {
    if (!html.toUpperCase().includes(marker)) {
      fail(`game/index.html lacks ${what} ("${marker}")`);
    }
  }
  // Offline means offline: no remote script, stylesheet or image.
  const remote = html.match(/(?:src|href)\s*=\s*["']https?:\/\//i);
  if (remote) {
    fail(`game/index.html references a remote resource: ${remote[0]}`);
  }
  return { bytes, markers: REQUIRED_MARKERS.length };
}

function checkScreenshots(): string[] {
  if (!existsSync(shotsDir)) fail('screenshots/ is missing');
  const shots = readdirSync(shotsDir)
    .filter((name) => /\.(?:png|jpe?g)$/i.test(name))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    fail(`screenshots/ holds ${shots.length} images; the brief wants 3 or 4`);
  }
  for (const name of shots) {
    const bytes = readFileSync(join(shotsDir, name));
    if (bytes.length > 262_144) {
      fail(`screenshots/${name} is ${bytes.length} bytes, over the 256 KiB cap`);
    }
    if (bytes.length < 5_000) {
      fail(`screenshots/${name} is only ${bytes.length} bytes; not a real render`);
    }
    // A real render, not a renamed text file: JPEG starts FF D8 and
    // PNG carries the eight-byte signature. The dossier gate reads
    // the same magic bytes, so check them here first.
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
    const isPng = bytes.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    );
    if (/\.jpe?g$/i.test(name) && !isJpeg) {
      fail(`screenshots/${name} is named JPEG but lacks the JPEG header`);
    }
    if (/\.png$/i.test(name) && !isPng) {
      fail(`screenshots/${name} is named PNG but lacks the PNG signature`);
    }
  }
  return shots;
}

const page = checkShippedPage();
const shots = checkScreenshots();

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// Caps mirror the scorer's gate: at most 4 screenshots of 256 KiB,
// a bounded game tree, and a dossier text budget the single page
// fits comfortably.
const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `Pocket Kart Grand Prix: game/index.html ${page.bytes} bytes, `
      + `${page.markers} markers present, screenshots ${shots.join(', ')}, `
      + `dossier.json ${Buffer.byteLength(dossier)} bytes -> ${out}`,
  );
} catch (err) {
  if (err instanceof DossierError) fail(`dossier refused: ${err.message}`);
  throw err;
}
