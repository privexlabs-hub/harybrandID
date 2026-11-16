// SVG → Image → canvas → PNG blob, with the original sizing rules.
import { setSize, stripGuides, svgDataUrl, viewBoxSize } from "./compose";
import type { StudioTemplate } from "./engine";

/** Art: native W×H. Print: trim + bleed at ≤300 dpi, long edge capped at 4000 px. Documents: 300 dpi. */
export function pngSize(t: StudioTemplate, svg: string): [number, number] {
  if (t.lib === "doc") { const [vw, vh] = viewBoxSize(svg), k = 300 / 25.4; return [Math.round(vw * k), Math.round(vh * k)]; }
  if (t.lib === "p") { const tw = t.W + 2 * t.b, th = t.H + 2 * t.b, k = Math.min(4000 / Math.max(tw, th), 300 / 25.4); return [Math.round(tw * k), Math.round(th * k)]; }
  return [t.W, t.H];
}

export async function exportPng(t: StudioTemplate, outlinedSvg: string): Promise<Blob> {
  let svg = stripGuides(outlinedSvg);
  const [w, h] = pngSize(t, svg);
  svg = setSize(svg, w, h);
  const img = new Image();
  img.src = svgDataUrl(svg);
  await img.decode();
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(img, 0, 0, w, h);
  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG encoding failed"))), "image/png"));
}
