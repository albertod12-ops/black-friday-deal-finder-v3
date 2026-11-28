// DealSummit v3 — entrypoint (Node 22, standard library only).
// Hands the static site in: copies this repo's app/ and screenshots/ into
// the grader's output directory and writes dossier.json with the vendored
// make.fun dossier builder. Run outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shotsDir = join(repoRoot, "screenshots");
const appDir = join(repoRoot, "app");

mkdirSync(destDir, { recursive: true });
cpSync(appDir, join(destDir, "app"), { recursive: true });
mkdirSync(join(destDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(destDir, "screenshots"), { recursive: true });
}

const dossier = buildDossier(destDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(destDir, "dossier.json"), dossier);
