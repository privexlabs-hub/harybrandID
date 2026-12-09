// Builds the Brand Studio template registry from the typed generators (replaces the original
// fetch-as-text-and-execute loader). Pure: no DOM, so it also runs in tests.
import { createDigital } from "@/lib/generators/digital";
import { createDocSpecs, type DocParams, type DocSpec } from "@/lib/generators/docSpecs";
import { createPrint, type PrintTemplate } from "@/lib/generators/print";
import { createSocial, type ArtTemplate, type Fonts, type LogoShape, type Params } from "@/lib/generators/social";
import { paintOf, recolor } from "./recolor";
import { docSvg } from "./docSvg";

export type Lib = "s" | "d" | "p" | "m" | "doc";
interface Base { id: string; dir: string; file: string; use: string; W: number; H: number; lib: Lib; dark?: boolean }
export type StudioTemplate =
  | (Base & { lib: "s" | "d"; i: number; src: ArtTemplate; p: Params })
  | (Base & { lib: "p"; i: number; src: PrintTemplate; p: Params; b: number; png: string })
  | (Base & { lib: "m"; p: Params })
  | (Base & { lib: "doc"; title: string; p: DocParams });

/** The same regex extraction of the horizontal logo as the original Studio. */
export function parseLogo(svgText: string): LogoShape {
  const vb = svgText.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const d = svgText.match(/<path[^>]* d="([^"]+)"/);
  if (!vb || !d) throw new Error("Logo file could not be read");
  return { w: +vb[1], h: +vb[2], d: d[1] };
}

// [folder, name, description]
const MK: [string, string, string][] = [["01_LOGO_MOCKUPS/Logo_On_Light_Background", "Logo_Light", "Logo on Ivory"], ["01_LOGO_MOCKUPS/Logo_On_Dark_Background", "Logo_Dark", "Logo on Charcoal"], ["01_LOGO_MOCKUPS/Logo_Embossed", "Symbol_Blind_Emboss", "Symbol blind emboss"], ["01_LOGO_MOCKUPS/Logo_Application", "App_Icon_Avatar_Tab", "App icon, avatar, browser tab"], ["02_STATIONERY_MOCKUPS/Business_Cards", "Business_Cards", "Business cards"], ["02_STATIONERY_MOCKUPS/Letterheads", "Letterhead", "Letterhead"], ["02_STATIONERY_MOCKUPS/Envelopes", "Envelopes", "Envelopes"], ["02_STATIONERY_MOCKUPS/Office_Stationery", "Office_Stationery", "Office stationery"], ["03_PACKAGING_MOCKUPS/Stickers", "Stickers", "Stickers"], ["04_DIGITAL_MOCKUPS/Website", "Website_Desktop", "Website, desktop"], ["04_DIGITAL_MOCKUPS/Mobile", "Mobile_App", "Mobile app"], ["04_DIGITAL_MOCKUPS/Email", "Newsletter", "Newsletter"], ["04_DIGITAL_MOCKUPS/Social_Media", "Instagram_Grid", "Instagram grid"], ["05_PHYSICAL_BRANDING/Storefront_Signage", "Fascia_Sign", "Fascia sign"], ["05_PHYSICAL_BRANDING/Office_Signage", "Reception_Wall", "Reception wall"], ["05_PHYSICAL_BRANDING/Uniforms", "Staff_ID_and_Badge", "Staff ID and badge"], ["05_PHYSICAL_BRANDING/Merchandise", "Notebook", "Notebook"]];

/** Layouts whose default is light ink on a Charcoal canvas (no `dark` param of their own). */
const DARK_KINDS = new Set(["reelCover", "overlay", "endScreen", "highlight", "icon", "offer", "fbCover", "liBanner", "ytBanner", "ytEnd", "ad", "splash", "cardBack", "folder", "docCover", "idFront", "accessFront", "rollup", "backdrop", "counter", "stickerRound", "stickerRect", "cpBack", "cardFrontDark"]);
const CHARCOAL = "#171A19";
/** Whether a template's default design is light ink on a dark background (drives recolouring). */
export const isDarkKind = (kind: string, p: Params): boolean =>
  DARK_KINDS.has(kind) || !!p.dark || (kind === "thumb" && !p.img) || (kind === "bg" && p.bg === CHARCOAL);
/** Every template gets the four colour slots ("" = template default; existing `bg` wins). */
const withPaint = (p: Params): Params => Object.assign({ bg: "", fg: "", fg2: "", mut: "" }, p);

export function createEngine(fonts: Fonts, logo: LogoShape) {
  const mk = (outline: boolean) => { const s = createSocial({ fonts, logo, outline }); return { s, d: createDigital(s.K), p: createPrint(s.K) }; };
  const ed = mk(false), ou = mk(true);
  const DOC = createDocSpecs();
  const icons = Object.keys(ed.s.ICONS);
  const art = (list: ArtTemplate[], lib: "s" | "d"): StudioTemplate[] => list.map((t, i) => ({ id: t.file, dir: t.dir, file: t.file, use: t.use, W: t.W, H: t.H, lib, i, src: t, dark: isDarkKind(t.kind, t.p), p: withPaint(t.p) }));
  const prints: StudioTemplate[] = ed.p.templates.map((t, i) => ({ id: t.file, dir: t.dir, file: t.file, use: t.use, W: t.W, H: t.H, lib: "p" as const, i, src: t, dark: isDarkKind(t.kind, t.p), p: withPaint(t.p), b: t.b, png: t.png }));
  const mocks: StudioTemplate[] = MK.map((m) => ({ dir: "10_BRAND_MOCKUPS_AND_PRESENTATION/" + m[0], file: "HARY_MOCKUP_" + m[1] + "_v01", id: "HARY_MOCKUP_" + m[1] + "_v01", lib: "m" as const, W: 2400, H: 1600, p: {}, use: "Mockup, presentation only: " + m[2] }));
  const docs: StudioTemplate[] = DOC.specs.map((d: DocSpec) => ({ id: d.file, dir: d.dir, file: d.file, use: d.use, title: d.title, lib: "doc" as const, W: 210, H: 297, p: d.p }));
  const templates: StudioTemplate[] = [...art(ed.s.templates, "s"), ...art(ed.d.templates, "d"), ...prints, ...mocks, ...docs];

  /** Raw template SVG (no image replacement). `outline` converts text to paths (preview, PNG, PDF). */
  function render(t: StudioTemplate, params: Params | DocParams, outline: boolean): string {
    if (t.lib === "doc") return docSvg(ou.s.K, params as DocParams);
    if (t.lib === "m") return "";
    const L = outline ? ou : ed;
    let svg: string;
    if (t.lib === "p") svg = L.p.build({ ...L.p.templates[t.i], p: params as Params });
    else { const lib = t.lib === "s" ? L.s : L.d; svg = lib.build({ ...lib.templates[t.i], p: params as Params }); }
    const src = t as { src?: { kind: string; p: Params } };
    return recolor(svg, paintOf(params as Params), src.src ? isDarkKind(src.src.kind, src.src.p) : !!t.dark);
  }
  return { templates, icons, toBody: DOC.toBody, render, counts: { social: ed.s.templates.length, digital: ed.d.templates.length, print: ed.p.templates.length, docs: DOC.specs.length, mockups: MK.length } };
}

export type Engine = ReturnType<typeof createEngine>;
