// The Brand Studio's in-page A4 document preview engine (port of docSvg() in HARY_Brand_Studio.dc.html).
// Draws a document spec as an A4 SVG (mm units), adding pages as the content grows. Pass the outline kit.
import type { DocParams } from "@/lib/generators/docSpecs";
import type { Anchor, SocialKit, TextOpts, Weight } from "@/lib/generators/social";

interface CellOpt { head?: boolean; mono?: number[]; right?: number[]; b?: boolean; kv?: boolean }
type TxExtra = Partial<Omit<TextOpts, "text" | "size" | "x">>;

export function docSvg(K: SocialKit, params: DocParams): string {
  const T = K.T, C = K.C, P = (v: number) => v * 0.3528, L = 20, CW = 170, blocks = params.blocks;
  let y = 42, o = "";
  const tx = (text: string, x: number, top: number, pt: number, o2?: TxExtra) => { const r = T(Object.assign({ text, size: P(pt), x, fill: "#171A19", wt: 400 as Weight, track: 0, lh: 1.35 }, o2 || {})); o += r.svg(top); return r.h; };
  const rect = (x: number, yy: number, w: number, h: number, f: string) => { o += '<rect x="' + x + '" y="' + yy + '" width="' + w + '" height="' + h + '" fill="' + f + '"/>'; };
  const lab = (text: string, x: number, top: number) => tx(text, x, top, 7.5, { wt: "mono", fill: "#5E625F", caps: true, track: 0.06 });
  const cellsRow = (cells: string[], ws: number[], top: number, opt: CellOpt) => { let x = L, h = 0; cells.forEach((c, i) => { const w = CW * ws[i] / 100, right = !!opt.right && opt.right.indexOf(i) >= 0, xx = right ? x + w - 2 : x + (i ? 2 : 0); const hh = opt.head ? lab(c, xx, top) : tx(c, xx, top, 9.5, { wt: opt.mono && opt.mono.indexOf(i) >= 0 ? "mono" : (opt.b ? 600 : 400), anchor: (right ? "end" : "start") as Anchor, maxW: w - 4 }); h = Math.max(h, hh); x += w; }); return h; };
  const table = (head: string[] | null | undefined, rows: string[][], ws: number[], opt?: CellOpt) => { rect(L, y, CW, 0.5, C.ch); y += 3; if (head) { y += cellsRow(head, ws, y, Object.assign({ head: true }, opt)) + 3; rect(L, y, CW, 0.2, C.st); y += 3; } rows.forEach(r => { y += cellsRow(r, ws, y, opt || {}) + 3; rect(L, y, CW, 0.2, C.st); y += 3; }); y += 1; };
  blocks.forEach(b => {
    const v = b.v as string;
    if (b.t === "h1") { y += tx(v, L, y, 24, { wt: 600, track: -0.02, maxW: CW, lh: 1.05 }) + 3; rect(L, y, 50, 0.6, C.ch); y += 8; }
    else if (b.t === "h2") { y += 5; y += tx(v, L, y, 13, { wt: 600, maxW: CW }) + 3.5; }
    else if (b.t === "label") { y += b.cover ? 20 : 4; y += lab(v, L, y) + 2; }
    else if (b.t === "p") { y += (b.before || 0) / 57; y += tx(v, L, y, b.small ? 8 : (b.lead ? 12 : 10.5), { fill: b.muted ? "#3D413F" : (b.small ? "#5E625F" : "#171A19"), wt: b.b ? 600 : 400, maxW: CW, lh: b.lead ? 1.45 : 1.43 }) + ((b.after == null ? 120 : b.after) / 57) + 1; }
    else if (b.t === "sp") y += 2;
    else if (b.t === "kv") table(null, b.rows as string[][], [30, 70], { mono: [], kv: true });
    else if (b.t === "table") table(b.head, b.rows as string[][], b.w as number[], { mono: b.mono, right: b.right });
    else if (b.t === "totals") { const x0 = L + CW / 2, rows = b.rows as string[][]; rows.forEach((r, i) => { const last = i === rows.length - 1; if (last) rect(x0, y, CW / 2, 0.5, C.ch); y += 2.5; const h1 = tx(r[0], x0, y, last ? 11 : 9.5, { wt: last ? 600 : 400, fill: last ? "#171A19" : "#3D413F" }); tx(r[1], L + CW, y, last ? 11 : 9.5, { wt: "mono", anchor: "end" }); y += h1 + 2.5; if (!last) rect(x0, y, CW / 2, 0.2, C.st); }); y += 3; }
    else if (b.t === "field") { y += 4; y += lab(v, L, y) + 1; for (let i = 0; i < (b.n || 1); i++) { y += 7; rect(L, y, CW, 0.2, C.st); } y += 2; }
    else if (b.t === "check") { (b.items as string[]).forEach(it => { o += '<rect x="' + L + '" y="' + (y - 0.2) + '" width="3.2" height="3.2" fill="none" stroke="#171A19" stroke-width="0.25"/>'; y += tx(it, L + 6, y, 10.5, { maxW: CW - 6 }) + 3.2; }); }
    else if (b.t === "scale") { const w = CW / 11; for (let i = 0; i <= 10; i++) { tx(String(i), L + i * w, y, 8, { wt: "mono" }); o += '<rect x="' + (L + i * w) + '" y="' + (y + 5) + '" width="3.2" height="3.2" fill="none" stroke="#171A19" stroke-width="0.25"/>'; } y += 12; }
  });
  const H = Math.max(297, Math.ceil((y + 34) / 297) * 297);
  let head = K.LG(L, 14, 10.6, C.ch);
  const ad = T({ text: "[Street address]\n[City, postcode]\n[hary.com]", size: P(8), x: 190, anchor: "end", fill: "#3D413F", wt: 400, track: 0, lh: 1.3 });
  head += ad.svg(14);
  let foot = "";
  for (let pg = 1; pg * 297 <= H; pg++) { const fy = pg * 297 - 14; foot += '<rect x="20" y="' + fy + '" width="170" height="0.25" fill="#171A19"/>' + T({ text: "[Hary legal entity name] · [Registered number] · [Registered address]", size: P(7), x: 20, fill: "#5E625F", wt: 400, track: 0 }).svg(fy + 2) + T({ text: "Page " + pg + " of " + (H / 297), size: P(7), x: 190, anchor: "end", fill: "#5E625F", wt: 400, track: 0 }).svg(fy + 2); if (pg > 1) foot += '<rect x="0" y="' + ((pg - 1) * 297) + '" width="210" height="0.4" fill="#D9D6CE"/>'; }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="' + H + 'mm" viewBox="0 0 210 ' + H + '"><rect width="210" height="' + H + '" fill="#FFFFFF"/>' + head + o + foot + "</svg>";
}
