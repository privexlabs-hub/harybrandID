// Security gate: no dynamic code execution or remote code in app source, and no remote
// hosts in the exported app. Dependency chunks are listed against a reviewed allowlist.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let failed = false;
const fail = (m) => { console.error("✗ " + m); failed = true; };

function* walk(dir, exts) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p, exts);
    else if (exts.some((x) => e.name.endsWith(x))) yield p;
  }
}

// 1. App source.
const SRC_PATTERNS = [
  [/\beval\s*\(/, "eval("],
  [/new\s+Function\s*\(/, "new Function("],
  [/\bFunction\s*\(\s*["'`]/, "Function(string)"],
  [/dangerouslySetInnerHTML/, "dangerouslySetInnerHTML"],
  [/\.innerHTML\s*=/, "innerHTML ="],
  [/document\.write/, "document.write"],
  [/import\s*\(\s*["'`]https?:/, "remote import()"],
  [/https?:\/\/(cdn\.jsdelivr|unpkg|fonts\.googleapis|fonts\.gstatic|cdnjs)/, "CDN URL"],
  [/addEventListener\(\s*["']message["']/, "postMessage listener"],
  [/createElement\(\s*["']script["']/, "script injection"],
];
for (const f of walk(path.join(root, "src"), [".ts", ".tsx", ".css", ".mjs", ".js"])) {
  const text = fs.readFileSync(f, "utf8");
  text.split("\n").forEach((line, i) => {
    for (const [re, name] of SRC_PATTERNS) if (re.test(line)) fail(`${path.relative(root, f)}:${i + 1} ${name}`);
  });
}

// 2. package.json: no lifecycle scripts.
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
for (const s of ["preinstall", "install", "postinstall", "prepare", "prebuild", "postbuild", "prepublish"]) {
  if (pkg.scripts?.[s]) fail(`package.json has lifecycle script "${s}"`);
}

// 3. Exported app (excluding the copied library in out/brand).
const out = path.join(root, "out");
if (fs.existsSync(out)) {
  const allow = JSON.parse(fs.readFileSync(path.join(root, "scripts/security-allowlist.json"), "utf8"));
  const accepted = {};
  for (const f of walk(out, [".html", ".js", ".css"])) {
    if (f.startsWith(path.join(out, "brand"))) continue;
    let text = fs.readFileSync(f, "utf8");
    const rel = path.relative(out, f);
    for (const sig of allow.signatures) {
      const n = text.split(sig.text).length - 1;
      if (n) {
        accepted[sig.source] = (accepted[sig.source] ?? 0) + n;
        text = text.split(sig.text).join("");
      }
    }
    if (/(cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)/.test(text)) fail(`${rel} references a CDN host`);
    if (/<script[^>]+src=["']https?:/.test(text)) fail(`${rel} loads a remote script`);
    if (/\beval\(|new Function\(|\bFunction\("/.test(text)) fail(`${rel} contains an unreviewed dynamic-code pattern`);
    if (rel.endsWith(".html") && !/http-equiv="Content-Security-Policy"/.test(text)) fail(`${rel} has no CSP meta`);
    if (rel.endsWith(".html") && /unsafe-eval/.test(text)) fail(`${rel} CSP allows unsafe-eval`);
  }
  for (const [src, n] of Object.entries(accepted)) console.log(`  reviewed dependency code: ${src} ×${n}`);
}

if (failed) process.exit(1);
console.log("✓ Security checks passed.");
