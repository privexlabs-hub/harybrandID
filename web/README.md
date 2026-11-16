# Hary brand platform

A static Next.js app that rebuilds the Claude Design project **"Hary strategic brand identity"**. It contains the Brand Hub, Brand Studio, the Identity exploration (Rounds 1–4), the guidelines, presentations, business documents and email templates. Everything runs in the browser and there is no backend.

The original design files live in `../docs` and are left untouched. The brand library (`../docs/BUSINESS_BRAND_ASSETS`) is copied to `public/brand/` and served from `/brand/…`.

## Stack

| | Version |
| --- | --- |
| Next.js (App Router, `output: "export"`) | 16.4.6 |
| React | 19.3.1 |
| Tailwind CSS (`@tailwindcss/postcss`) | 4.3.5 |
| TypeScript (strict) | 5.9.3 |
| Studio exports | opentype.js 1.3.4, jspdf 4.2.1, svg2pdf.js 2.9.0, docx 9.15.4 |
| Fonts (self-hosted) | @fontsource Instrument Sans, JetBrains Mono, Schibsted Grotesk, Red Hat Display |

All versions are pinned exactly, and `package-lock.json` is committed.

## Commands

```bash
npm ci                 # install exactly the locked tree (install scripts disabled via .npmrc)
npm run assets         # re-copy ../docs/BUSINESS_BRAND_ASSETS → public/brand and rebuild src/data/*.json
npm run dev            # local development
npm run build          # static export to out/ + per-page CSP meta (scripts/csp-hash.mjs)
npm start              # serve out/ locally with security headers (scripts/serve.mjs)
npm run lint && npm run typecheck && npm test
npm run check:links    # every internal href/src in out/ resolves
npm run check:security # no eval/new Function/innerHTML/CDN in src, no CDN in out/
```

To deploy, upload `out/` to any static host (Netlify, Cloudflare Pages, S3+CloudFront, GitHub Pages, nginx).

## Routes

| Route | Original file |
| --- | --- |
| `/`, `/hub/<page>/` | `BUSINESS_BRAND_ASSETS/HARY_Brand_Hub.dc.html`. The old `#/<page>` hashes redirect to these routes. |
| `/studio/` | `HARY_Brand_Studio.dc.html` |
| `/identity/` | `Hary Identity R4.dc.html` |
| `/identity/rounds-1-3/` | `Hary Identity.dc.html` |
| `/guidelines/brand/` · `visual-elements/` · `social-media/` · `digital/` · `print-production/` · `document-formatting/` | The six guideline `.dc.html` documents |
| `/presentations/brand/` | `HARY_Brand_Presentation.dc.html` |
| `/presentations/template/` | `HARY_Presentation_Template.dc.html` (slide deck) |
| `/documents/business/` | `HARY_Business_Documents.dc.html` |
| `/email/footer/` · `signature/` · `newsletter/` | Email HTML templates (sandboxed preview) |

The two superseded pages in `16_ARCHIVE_AND_VERSION_HISTORY` were already broken in the original project. They are listed in the Hub but not rebuilt.

## Structure

```
src/app/            routes (server components; interactivity in small client components)
src/components/     brand · ui · doc (A4 print pages) · guide · deck · identity · hub · studio
src/data/           page content extracted from the original renderVals() and markup; assets.json / sections.json (asset index)
src/lib/            assets() URL helper, routes map, clipboard, storage, tweaks, generators/ (Studio templates), studio/ (exports)
scripts/            asset sync, CSP hashing, link and security checks, static server
tests/              vitest: asset integrity, generator regression fixtures, escaping, docx smoke test
```

**Adding templates (the Studio rule in `docs/CLAUDE.md`).** The Studio's templates come from `src/lib/generators/*`. To add a template, add it there, and it appears in the Studio automatically. Then add its files to the library and run `npm run assets`.

## Security

The original pages ran on a runtime that loaded React and Babel from unpkg and executed page code with `new Function`. The Studio also imported libraries and fonts from jsDelivr at runtime and ran its generator scripts with `new Function`. This app removes all of that:

**Code execution and network**
- There is no `eval`, `new Function`, remote `import()`, third-party `<script>`, `dangerouslySetInnerHTML` or `innerHTML`. ESLint (`no-eval`, `no-new-func`, `react/no-danger`) and `npm run check:security` enforce this.
- Every dependency comes from npm, is pinned and is bundled locally.
- Nothing is downloaded at build time or runtime. In particular `next/font/google` is not used: fonts come from @fontsource.
- `.npmrc` sets `ignore-scripts=true`, and `package.json` has no lifecycle scripts.

**Content Security Policy**
- `npm run build` writes a CSP `<meta>` into every page.
- Inline framework scripts are allowed by sha256 hash.
- The policy has no `unsafe-eval` and no `unsafe-inline` scripts, and `default-src 'self'` blocks remote origins.

**User content**
- User text is escaped, including quotes, before it goes into SVG.
- Image uploads accept PNG, JPEG and WebP only. The file's magic bytes are checked and there is a 10 MB cap.
- Studio previews render through `<img>`, so SVG scripts can't run.
- Email previews use `<iframe sandbox="">`.

**Recommended host headers.** A meta CSP can't set these, so configure them on your host. `npm start` already sends them.
```
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: SAMEORIGIN            (or CSP frame-ancestors 'self')
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Type: text/plain for /brand/**/*.js (library source files are offered as downloads)
```

**Known caveats**
- jspdf lists `html2canvas`, `canvg`, `dompurify` and `core-js` as optional dependencies. They are installed but never imported, because the Studio uses svg2pdf rather than `jspdf.html()`.
- `npm audit` currently reports a moderate ReDoS advisory in `minimatch`. It comes in through `typescript-eslint`, which is a dev-only lint dependency and isn't in the shipped app. There is no upstream fix yet.
- The email templates in the library `@import` Google Fonts themselves, as email clients expect. They are only shown inside the sandboxed preview iframe.

## Notes on fidelity

- Mixed page orientations print exactly in Chromium. Safari and Firefox honour the A4 sheets but may ignore `@page` orientation.
- The original editor "Tweaks" (construction guides, territory, sidebar theme) are a small floating **Tweaks** panel. Their values are saved per browser.
- The Hub mood board used a host-tool image slot. It is now a local drop zone; images stay in the tab and are never uploaded.
