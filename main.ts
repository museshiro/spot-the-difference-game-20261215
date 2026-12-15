// Double Take — spot the difference. Submission program (Node 22, type-stripped).
// Copies game/ and screenshots/ into the output directory and writes dossier.json
// with the vendored make.fun game library. Writes only under /output; if that is
// not writable (local test run), falls back to a relative ./output inside try/catch.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));

function clearContents(dir: string): void {
  // Empty a directory's contents only — never remove the directory itself.
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function buildInto(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    const dest = join(outDir, part);
    mkdirSync(dest, { recursive: true });
    clearContents(dest);
    cpSync(join(here, part), dest, { recursive: true });
  }
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Double Take: dossier written to ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
}

try {
  buildInto('/output');
} catch (err) {
  console.warn(`Double Take: /output unavailable (${(err as Error).message}); using ./output`);
  buildInto(join(here, 'output'));
}
