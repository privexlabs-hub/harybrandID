// SVG post-processing shared by preview and exports: photo insertion, guides, pixel sizing.
import type { StudioTemplate } from "./engine";

/** Replace IMAGE_PLACEHOLDER / SYMBOL_FRAME_IMAGE groups with the uploaded photo (same logic as the original). */
export function applyImage(svg: string, img: string | undefined): string {
  if (!img) return svg;
  // Only data URLs produced by readImage() reach here; quote-free by construction, escaped anyway.
  const href = img.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  let out = svg.replace(/<g id="IMAGE_PLACEHOLDER"><rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="([\d.-]+)"[^>]*\/>[\s\S]*?<\/g>/g, (_m, x, y, w, h) => `<image id="IMAGE" href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`);
  let n = 0;
  out = out.replace(/<g id="SYMBOL_FRAME_IMAGE"><path fill="[^"]*" d="(M([\d.-]+) ([\d.-]+)A([\d.-]+)[^"]*)"\/>[\s\S]*?<\/g>/g, (_m, d: string, mx: string, my: string, r: string) => {
    const w = 2 * +r, h = w * 0.8931, x = +mx - 0.191 * w, y = +my - h, id = "sf" + (n++);
    return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><image id="SYMBOL_FRAME_IMAGE" href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#${id})" preserveAspectRatio="xMidYMid slice"/>`;
  });
  return out;
}

export const hasImageSlot = (svg: string) => /<g id="(IMAGE_PLACEHOLDER|SYMBOL_FRAME_IMAGE)"|<image id="(IMAGE|SYMBOL_FRAME_IMAGE)"/.test(svg);
export const showGuides = (svg: string) => svg.replace('id="GUIDES_HIDDEN" display="none"', 'id="GUIDES_HIDDEN"');
export const stripGuides = (svg: string) => svg.replace(/<g id="GUIDES_HIDDEN"[\s\S]*?<\/g><\/svg>/, "</svg>");
export const setSize = (svg: string, w: number, h: number) => svg.replace(/<svg([^>]*?) width="[^"]+" height="[^"]+"/, `<svg$1 width="${w}" height="${h}"`);
export const viewBoxSize = (svg: string): [number, number] => { const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return m ? [+m[1], +m[2]] : [0, 0]; };
export const svgDataUrl = (svg: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

/** Preview pixel size: art native; print trim+bleed at 3.78 px/mm; documents 3.78 px/mm of the viewBox. */
export function previewSize(t: StudioTemplate, svg: string): [number, number] {
  if (t.lib === "doc") { const [w, h] = viewBoxSize(svg); return [Math.round(w * 3.78), Math.round(h * 3.78)]; }
  if (t.lib === "p") return [Math.round((t.W + 2 * t.b) * 3.78), Math.round((t.H + 2 * t.b) * 3.78)];
  return [t.W, t.H];
}
