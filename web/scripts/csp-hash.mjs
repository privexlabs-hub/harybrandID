// Post-build step: adds a strict Content-Security-Policy <meta> to every exported HTML page.
// Static export can't send headers from Next, and the framework emits inline bootstrap
// scripts, so each page gets the sha256 hashes of exactly its own inline scripts.
// No 'unsafe-eval' and no 'unsafe-inline' for scripts.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../out");
if (!fs.existsSync(out)) {
  console.error("out/ not found — run next build first");
  process.exit(1);
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (p === path.join(out, "brand")) continue; // library files, not app pages
      yield* walk(p);
    } else if (e.name.endsWith(".html")) yield p;
  }
}

export function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.map((h) => `'sha256-${h}'`).join(" ")}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' data: blob:",
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

let pages = 0;
for (const file of walk(out)) {
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/g, "");
  const hashes = new Set();
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    if (m[1].length === 0) continue;
    hashes.add(crypto.createHash("sha256").update(m[1], "utf8").digest("base64"));
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}">`;
  html = html.replace(/<head([^>]*)>/, `<head$1>${meta}`);
  fs.writeFileSync(file, html);
  pages++;
}
console.log(`CSP added to ${pages} pages.`);
