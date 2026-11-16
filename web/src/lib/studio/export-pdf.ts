// Print PDF: trim + bleed artwork on a page with an 8 mm slug and hand-drawn crop marks
// (no slug or marks above 500 mm wide). jsPDF and svg2pdf.js load lazily from local chunks.
import { stripGuides } from "./compose";

export interface PdfTarget { W: number; H: number; b: number }

export async function exportPdf(t: PdfTarget, outlinedSvg: string): Promise<Blob> {
  const [{ jsPDF }, { svg2pdf }] = await Promise.all([import("jspdf"), import("svg2pdf.js")]);
  const big = t.W > 500, SL = big ? 0 : 8, tw = t.W + 2 * t.b, th = t.H + 2 * t.b, PW = tw + 2 * SL, PH = th + 2 * SL;
  const doc = new jsPDF({ unit: "mm", format: [PW, PH], orientation: PW > PH ? "l" : "p", compress: true });
  const el = new DOMParser().parseFromString(stripGuides(outlinedSvg), "image/svg+xml").documentElement;
  el.setAttribute("width", String(tw)); el.setAttribute("height", String(th));
  (el as unknown as SVGElement).style.position = "absolute";
  (el as unknown as SVGElement).style.left = "-99999px";
  document.body.appendChild(el);
  try {
    await svg2pdf(el, doc, { x: SL, y: SL, width: tw, height: th });
  } finally {
    el.remove();
  }
  if (!big) {
    doc.setLineWidth(0.25); doc.setDrawColor(0, 0, 0);
    const x0 = SL + t.b, y0 = SL + t.b, x1 = x0 + t.W, y1 = y0 + t.H, g = t.b + 1, L = Math.min(5, SL - g - 0.5);
    for (const x of [x0, x1]) { doc.line(x, y0 - g, x, y0 - g - L); doc.line(x, y1 + g, x, y1 + g + L); }
    for (const y of [y0, y1]) { doc.line(x0 - g, y, x0 - g - L, y); doc.line(x1 + g, y, x1 + g + L, y); }
  }
  return doc.output("blob");
}
