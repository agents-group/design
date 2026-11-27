import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const STATIC_ASSETS = [
  "index.html",
  "styles.css",
  "app.js",
  "llms.txt",
  "tokens.css",
  "logo.svg"
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of STATIC_ASSETS) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    console.error(`[build] Missing required asset: ${file}`);
    process.exit(1);
  }
  fs.copyFileSync(src, path.join(DIST, file));
}

console.log(`[build] Built ${STATIC_ASSETS.length} assets into dist/`);
