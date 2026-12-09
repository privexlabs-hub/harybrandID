// Colour override behaviour: defaults must be a byte-identical no-op; overrides must recolour
// background and text on light and dark templates of every library.
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { describe, expect, it } from "vitest";
import { createDigital } from "@/lib/generators/digital";
import { createPrint } from "@/lib/generators/print";
import { createSocial, type Fonts } from "@/lib/generators/social";
import { createEngine, parseLogo } from "@/lib/studio/engine";

const ROOT = path.resolve(__dirname, "..");
const font = (f: string) => { const b = fs.readFileSync(path.join(ROOT, "public/fonts", f)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts: Fonts = { 600: font("instrument-sans-latin-600-normal.woff"), 500: font("instrument-sans-latin-500-normal.woff"), 400: font("instrument-sans-latin-400-normal.woff"), mono: font("jetbrains-mono-latin-400-normal.woff") };
const logo = parseLogo(fs.readFileSync(path.join(ROOT, "public/brand/02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_v01.svg"), "utf8"));
const e = createEngine(fonts, logo);
const ou = createSocial({ fonts, logo, outline: true });
const dl = createDigital(ou.K);
const pl = createPrint(ou.K);
const T = (id: string) => e.templates.find((t) => t.id === id)!;
const plain = (v: unknown) => JSON.parse(JSON.stringify(v));
const baseSvg = (id: string): string => {
  const art = ou.templates.find((x) => x.file === id);
  if (art) return ou.build(art);
  const dig = dl.templates.find((x) => x.file === id);
  if (dig) return dl.build(dig);
  const pr = pl.templates.find((x) => x.file === id);
  if (pr) return pl.build(pr);
  throw new Error("template not found: " + id);
};

describe("studio colour overrides", () => {
  it("every art and print template has the four colour slots", () => {
    for (const t of e.templates) {
      if (t.lib !== "s" && t.lib !== "d" && t.lib !== "p") continue;
      const p = plain(t.p);
      expect(typeof p.bg).toBe("string");
      expect(typeof p.fg).toBe("string");
      expect(typeof p.fg2).toBe("string");
      expect(typeof p.mut).toBe("string");
    }
  });

  it("defaults render byte-identically (recolour is a no-op)", () => {
    for (const id of ["HARY_IG_Square_Statement_v01", "HARY_IG_Square_Crop_v01", "HARY_GEN_Special_Offer_v01", "HARY_Web_Background_Crop_Dark_1920x1080_v01", "HARY_Business_Card_Front_v01", "HARY_LI_Carousel_02_Finding_v01", "HARY_Document_Cover_A4_v01", "HARY_Poster_A2_v01"]) {
      expect(e.render(T(id), plain(T(id).p), true)).toBe(baseSvg(id));
    }
  });

  it("recolours a light template's background, text, supporting text and labels", () => {
    const t = T("HARY_IG_Portrait_Statement_v01");
    const svg = e.render(t, { ...plain(t.p), bg: "#5F6E6A", fg: "#FFFFFF", fg2: "#D9D6CE", mut: "#B9BCB8" }, false);
    expect(svg).toMatch(/<rect id="BACKGROUND"[^>]*fill="#5F6E6A"/);
    expect(svg).toContain('fill="#FFFFFF"'); // headline, logo, ground line
    expect(svg).toContain('fill="#D9D6CE"');  // body
    expect(svg).toContain('fill="#B9BCB8"');  // label
    expect(svg).not.toContain('fill="#171A19"');
    expect(svg).not.toContain('fill="#3D413F"');
  });

  it("recolours a dark template and auto-contrasts when only the background is set", () => {
    const t = T("HARY_GEN_Special_Offer_v01");
    const svg = e.render(t, { ...plain(t.p), bg: "#F3F1EB" }, false);
    expect(svg).toMatch(/<rect id="BACKGROUND"[^>]*fill="#F3F1EB"/);
    expect(svg.match(/fill="#F3F1EB"/g)).toHaveLength(1); // only the background: ink flipped
    expect(svg).toContain('fill="#171A19"'); // ivory ink flipped to charcoal for contrast
  });

  it("adds a background to transparent templates when one is chosen", () => {
    const t = T("HARY_IG_Reel_Overlay_v01");
    const svg = e.render(t, { ...plain(t.p), bg: "#171A19" }, false);
    expect(svg).toMatch(/<rect id="BACKGROUND" x="0" y="0" width="1080" height="1920" fill="#171A19"\/>/);
  });

  it("normal everyday post templates exist for every requested platform", () => {
    const ids = e.templates.map((t) => t.id);
    for (const id of ["HARY_IG_Normal_Post_Square_v01", "HARY_IG_Normal_Post_Portrait_v01", "HARY_TT_Normal_Post_1080x1920_v01", "HARY_TW_Normal_Post_Square_1080x1080_v01", "HARY_TW_Normal_Post_Landscape_1600x900_v01", "HARY_FB_Normal_Post_Square_v01", "HARY_FB_Normal_Post_Portrait_v01", "HARY_LI_Normal_Post_Square_v01", "HARY_LI_Normal_Post_Portrait_1200x627_v01"]) {
      expect(ids).toContain(id);
    }
    const t = T("HARY_TW_Normal_Post_Landscape_1600x900_v01");
    const svg = e.render(t, { ...plain(t.p), bg: "#171A19", fg: "#F3F1EB" }, false);
    expect(svg).toMatch(/<rect id="BACKGROUND"[^>]*fill="#171A19"/);
    expect(svg).toContain('fill="#F3F1EB"');
  });

  it("print templates recolour too", () => {
    const t = T("HARY_Business_Card_Front_v01");
    const svg = e.render(t, { ...plain(t.p), bg: "#ECE9E2", fg: "#5F6E6A" }, false);
    expect(svg).toMatch(/<rect id="BACKGROUND"[^>]*fill="#ECE9E2"/);
    expect(svg).not.toContain('fill="#171A19"');
  });
});
