// Colour overrides for the Brand Studio: applied to the rendered SVG so every art and print
// template (social, digital, print) can recolour its background and text without touching the
// generator layouts. Defaults keep the template exactly as designed (no-op when unset).
import type { Params } from "@/lib/generators/social";

/** The editable colour slots. "" means "template default". */
export const PAINT_KEYS = ["bg", "fg", "fg2", "mut"] as const;
export type PaintKey = (typeof PAINT_KEYS)[number];
export interface Paint { bg: string; fg: string; fg2: string; mut: string }

export const PALETTE: { hex: string; name: string }[] = [
  { hex: "#171A19", name: "Charcoal" },
  { hex: "#3D413F", name: "Graphite" },
  { hex: "#5E625F", name: "Ash" },
  { hex: "#5F6E6A", name: "Slate" },
  { hex: "#B9BCB8", name: "Sage" },
  { hex: "#C9CCC7", name: "Light" },
  { hex: "#D9D6CE", name: "Stone" },
  { hex: "#ECE9E2", name: "Mist" },
  { hex: "#F3F1EB", name: "Ivory" },
  { hex: "#FFFFFF", name: "White" },
];

const HEX = { ch: "#171A19", iv: "#F3F1EB", gr: "#3D413F", lt: "#C9CCC7", ash: "#5E625F", lb: "#B9BCB8" };

/** Perceived luminance of a #rgb / #rrggbb colour (0 dark – 1 light). */
export function lum(hex: string): number {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (full.length !== 6) return 0.5;
  const r = parseInt(full.slice(0, 2), 16) / 255, g = parseInt(full.slice(2, 4), 16) / 255, b = parseInt(full.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Normalise user input to #RRGGBB, or "" when it is not a colour. */
export function normHex(v: string): string {
  const m = v.trim().match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!m) return "";
  const h = m[1];
  return "#" + (h.length === 3 ? h.split("").map((c) => c + c).join("") : h).toUpperCase();
}

const swapAttr = (svg: string, attr: string, from: string, to: string): string =>
  to === from ? svg : svg.split(attr + '="' + from + '"').join(attr + '="' + to + '"');
const swapColor = (svg: string, from: string, to: string): string =>
  swapAttr(swapAttr(svg, "fill", from, to), "stroke", from, to);

/** The paint slots for a template: every key present ("" = default) with stored edits applied. */
export function paintOf(p: Params): Paint {
  return {
    bg: typeof p.bg === "string" ? p.bg : "",
    fg: typeof p.fg === "string" ? p.fg : "",
    fg2: typeof p.fg2 === "string" ? p.fg2 : "",
    mut: typeof p.mut === "string" ? p.mut : "",
  };
}

/**
 * Recolour a rendered template SVG.
 * - bg: rewrites the BACKGROUND rect (or adds one for transparent templates).
 * - fg: replaces the template's primary text/ink colour (Ivory on dark templates, Charcoal on
 *   light ones). When only bg is set, the ink flips automatically for contrast.
 * - sub / lbl: supporting text and muted labels, auto-derived from the ink when unset.
 * No-op (byte-identical) when every slot is at its default.
 */
export function recolor(svg: string, paint: Paint, dark: boolean): string {
  if (!svg) return svg;
  let out = svg;
  const fgCustom = normHex(paint.fg);
  const bgCustom = normHex(paint.bg);
  if (bgCustom || fgCustom) {
    const fgFrom = dark ? HEX.iv : HEX.ch;
    const fgTo = fgCustom || (lum(bgCustom) > 0.5 ? HEX.ch : HEX.iv);
    out = swapColor(out, fgFrom, fgTo);
    const lightInk = lum(fgTo) > 0.5;
    const subTo = normHex(paint.fg2) || (lightInk ? HEX.lt : HEX.gr);
    const lblTo = normHex(paint.mut) || (lightInk ? HEX.lb : HEX.ash);
    out = swapColor(out, HEX.gr, subTo);
    out = swapColor(out, HEX.lt, subTo);
    out = swapColor(out, HEX.ash, lblTo);
    out = swapColor(out, HEX.lb, lblTo);
  }
  // Background last, so the ink swaps cannot overwrite the chosen canvas colour.
  if (bgCustom) {
    if (out.includes('id="BACKGROUND"')) out = out.replace(/(<rect id="BACKGROUND"[^>]*?fill=")([^"]*)(")/, "$1" + bgCustom + "$3");
    else {
      const vb = out.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/);
      if (vb) out = out.replace(/(<\/desc>)/, '$1<rect id="BACKGROUND" x="' + vb[1] + '" y="' + vb[2] + '" width="' + vb[3] + '" height="' + vb[4] + '" fill="' + bgCustom + '"/>');
    }
  }
  return out;
}
