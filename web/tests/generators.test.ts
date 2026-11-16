// Regression tests for the typed generator ports against golden fixtures produced from the
// original generator scripts (see tests/fixtures/generators.json).
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { describe, expect, it } from "vitest";
import { createDigital } from "@/lib/generators/digital";
import { createDocSpecs } from "@/lib/generators/docSpecs";
import { createPrint } from "@/lib/generators/print";
import { createSocial, esc, type Fonts } from "@/lib/generators/social";
import { docSvg } from "@/lib/studio/docSvg";
import { createEngine, parseLogo } from "@/lib/studio/engine";

const ROOT = path.resolve(__dirname, "..");
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/fixtures/generators.json"), "utf8")) as {
  counts: Record<string, number>;
  icons: string[];
  templates: Record<"social" | "digital" | "print", unknown[]>;
  docSpecs: unknown[];
  quotedSamples: string[];
  samples: Record<string, string>;
};

const font = (f: string) => { const b = fs.readFileSync(path.join(ROOT, "public/fonts", f)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts: Fonts = { 600: font("instrument-sans-latin-600-normal.woff"), 500: font("instrument-sans-latin-500-normal.woff"), 400: font("instrument-sans-latin-400-normal.woff"), mono: font("jetbrains-mono-latin-400-normal.woff") };
const logo = parseLogo(fs.readFileSync(path.join(ROOT, "public/brand/02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_v01.svg"), "utf8"));
const mk = (outline: boolean) => { const s = createSocial({ fonts, logo, outline }); return { s, d: createDigital(s.K), p: createPrint(s.K) }; };
const ed = mk(false), ou = mk(true);
const DOC = createDocSpecs();
const plain = (v: unknown) => JSON.parse(JSON.stringify(v));

describe("generator ports", () => {
  it("template counts match the originals", () => {
    expect({ social: ed.s.templates.length, digital: ed.d.templates.length, print: ed.p.templates.length, docs: DOC.specs.length }).toEqual(fx.counts);
    expect(Object.keys(ed.s.ICONS)).toEqual(fx.icons);
  });

  it("template lists, params and defaults are identical", () => {
    expect(plain(ed.s.templates)).toEqual(fx.templates.social);
    expect(plain(ed.d.templates)).toEqual(fx.templates.digital);
    expect(plain(ed.p.templates)).toEqual(fx.templates.print);
    expect(plain(DOC.specs)).toEqual(fx.docSpecs);
  });

  it("the golden samples avoid quotes (so the esc change cannot alter them)", () => {
    expect(fx.quotedSamples).toEqual([]);
  });

  for (const [key, svg] of Object.entries(fx.samples)) {
    it(`renders ${key} byte-for-byte`, () => {
      const [lib, file] = key.split(":");
      let out: string;
      if (lib === "doc-outline") out = docSvg(ou.s.K, plain(DOC.specs.find((d) => d.file === file)!.p));
      else if (lib === "s-outline") out = ou.s.build(ou.s.templates.find((t) => t.file === file)!);
      else if (lib === "s") out = ed.s.build(ed.s.templates.find((t) => t.file === file)!);
      else if (lib === "d") out = ed.d.build(ed.d.templates.find((t) => t.file === file)!);
      else out = ed.p.build(ed.p.templates.find((t) => t.file === file)!);
      expect(out).toBe(svg);
    });
  }

  it("esc escapes markup characters and quotes", () => {
    expect(esc(`a & <b> "c" 'd'`)).toBe("a &amp; &lt;b&gt; &quot;c&quot; &#39;d&#39;");
    const t = ed.s.templates.find((x) => x.file === "HARY_IG_Square_Statement_v01")!;
    const svg = ed.s.build({ ...t, p: { ...t.p, head: `Say "hi" <now>`, label: "it's" } });
    expect(svg).toContain("&quot;hi&quot;");
    expect(svg).toContain("&lt;now&gt;");
    expect(svg).toContain("IT&#39;S");
    expect(svg).not.toMatch(/"hi"/);
  });

  it("engine registry has every library plus 17 mockups", () => {
    const e = createEngine(fonts, logo);
    expect(e.counts).toEqual({ ...fx.counts, mockups: 17 });
    expect(e.templates.length).toBe(fx.counts.social + fx.counts.digital + fx.counts.print + fx.counts.docs + 17);
    expect(new Set(e.templates.map((t) => t.id)).size).toBe(e.templates.length);
  });
});
