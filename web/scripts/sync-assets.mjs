// Copies the brand library from ../docs into public/ and converts the asset index to JSON.
// Run manually: `npm run assets`. Never runs as an install or build hook.
// The .dc.html pages and their runtime scripts are NOT copied: the app replaces them.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.resolve(root, "../docs/BUSINESS_BRAND_ASSETS");
const dest = path.join(root, "public/brand");

const EXCLUDE_NAMES = new Set(["support.js", "image-slot.js", "doc-page.js", "deck-stage.js", ".DS_Store"]);
const excluded = (name) => EXCLUDE_NAMES.has(name) || name.endsWith(".dc.html") || name.startsWith(".");

let copied = 0;
function copyTree(from, to) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (excluded(entry.name)) continue;
    const a = path.join(from, entry.name);
    const b = path.join(to, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(b, { recursive: true });
      copyTree(a, b);
    } else if (entry.isFile()) {
      fs.copyFileSync(a, b);
      copied++;
    }
  }
}

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });
copyTree(src, dest);

// Asset index: the source file is `window.HARY_ASSETS=[...];window.HARY_SECTIONS=[...];` (pure JSON literals).
const dataSrc = fs.readFileSync(
  path.join(src, "00_BRAND_OVERVIEW_AND_ASSET_INDEX/03_ASSET_DIRECTORY/hary-asset-data.js"),
  "utf8",
);
const grab = (name) => {
  const m = dataSrc.match(new RegExp(`window\\.${name}\\s*=\\s*(\\[[\\s\\S]*?\\]);?\\s*(?:window\\.|$)`));
  if (!m) throw new Error(`Could not find ${name}`);
  return JSON.parse(m[1]); // JSON.parse only: the data is never executed.
};
const assets = grab("HARY_ASSETS");
const sections = grab("HARY_SECTIONS");
fs.writeFileSync(path.join(root, "src/data/assets.json"), JSON.stringify(assets, null, 0) + "\n");
fs.writeFileSync(path.join(root, "src/data/sections.json"), JSON.stringify(sections, null, 2) + "\n");

// Self-hosted font binaries for the Studio's text outlining (opentype.js reads WOFF, not WOFF2).
const fontsDest = path.join(root, "public/fonts");
fs.mkdirSync(fontsDest, { recursive: true });
const fonts = [
  ["instrument-sans", "instrument-sans-latin-400-normal.woff"],
  ["instrument-sans", "instrument-sans-latin-500-normal.woff"],
  ["instrument-sans", "instrument-sans-latin-600-normal.woff"],
  ["jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"],
];
for (const [pkg, file] of fonts) {
  fs.copyFileSync(path.join(root, "node_modules/@fontsource", pkg, "files", file), path.join(fontsDest, file));
}

console.log(`Copied ${copied} files to public/brand, ${assets.length} assets, ${sections.length} sections, ${fonts.length} fonts.`);
