// Fails if any internal href/src in the exported site points at a missing file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
const missing = new Map();
let checked = 0;

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (p !== path.join(out, "brand")) yield* walk(p);
    } else if (e.name.endsWith(".html")) yield p;
  }
}
function exists(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (!clean) return true;
  let p;
  try { p = path.join(out, decodeURIComponent(clean)); } catch { return false; }
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return true;
  return fs.existsSync(path.join(p, "index.html"));
}

for (const file of walk(out)) {
  const html = fs.readFileSync(file, "utf8");
  const page = "/" + path.relative(out, file);
  // Attributes in the HTML plus URL-looking strings inside the RSC payload.
  const urls = new Set();
  for (const m of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) urls.add(m[1]);
  for (const m of html.matchAll(/\\?"(\/(?:brand|hub|identity|guidelines|presentations|documents|email|studio|fonts)\/[^"\\]*)\\?"/g)) urls.add(m[1]);
  for (const u of urls) {
    if (!u.startsWith("/") || u.startsWith("//")) continue;
    checked++;
    if (!exists(u)) {
      if (!missing.has(u)) missing.set(u, new Set());
      missing.get(u).add(page);
    }
  }
}
if (missing.size) {
  console.error(`Broken internal links (${missing.size}):`);
  for (const [u, pages] of missing) console.error(`  ${u}  ← ${[...pages].slice(0, 3).join(", ")}`);
  process.exit(1);
}
console.log(`All ${checked} internal references resolve.`);
