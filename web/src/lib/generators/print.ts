// Hary print templates v01 (typed port of
// 13_SOURCE_FILES_AND_WORKING_DOCUMENTS/04_PRINT_DESIGN_SOURCE_FILES/hary-print-templates.js).
// Same parts as the social and digital templates, drawn in millimetres.
// createPrint(K) where K = createSocial(env).K. Coordinates: mm from the trim corner. Bleed is added by doc().
import type { Anchor, ArtTemplate, El, Layout, Params, SocialKit, TextEl, TextOpts } from "./social";

export interface PrintTemplate extends ArtTemplate {
  png: string;
  pdfDir: string;
  pdf: string;
  b: number;
  safe: number;
  g?: string[];
}
interface PrintOpts { png?: string; pdfDir?: string; pdf?: string; b?: number; safe?: number; g?: string[] }
type TxOpts = Omit<TextOpts, "size"> & { pt: number; size?: number };

export function createPrint(K: SocialKit) {
  const C = K.C, T = K.T, G = K.G, L = K.L;
  const P = function (v: number) { return v * 0.3528; };
  const r2 = function (v: number) { return Math.round(v * 100) / 100; };
  function tx(o: TxOpts): TextEl { o.size = P(o.pt); if (o.wt == null) o.wt = 600; if (o.track == null && o.wt === 600 && o.pt < 14) o.track = -0.01; return T(o as TextOpts); }
  function lab(text: string | undefined, x: number, y: number, fill?: string, anchor?: Anchor, pt?: number) { return T({ text: text, wt: "mono", size: P(pt || 7), fill: fill || C.ash, x: x, caps: true, id: "LABEL", anchor: anchor }).svg(y); }
  function rect(x: number, y: number, w: number, h: number, fill: string, id?: string) { return "<rect" + (id ? ' id="' + id + '"' : "") + ' x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" fill="' + fill + '"/>'; }
  function rules(x: number, y0: number, y1: number, w: number, step: number) { let o = '<g id="RULED_LINES">'; for (let y = y0; y <= y1 + 0.01; y += step) o += rect(x, y, w, 0.2, C.st); return o + "</g>"; }
  function field(l: string, x: number, y: number, w: number) { return lab(l, x, y) + rect(x + 16, y + P(7) * 0.72, w - 16, 0.2, C.st); }
  function rule(x: number, w: number, t: number, fill?: string): El { return { h: t, svg: function (y: number) { return rect(x, y, w, t, fill || C.ch); } }; }
  function GLh(x: number, head: TextEl, pt: number, fill: string) { return G(K.GL(x, head.w * 0.618, Math.max(P(pt) * 0.06, 0.3), fill), P(pt) * 0.34); }
  function headBlock(x: number, text: string | undefined, pt: number, fill: string, maxW: number, id?: string): El[] { const h = tx({ text: text, pt: pt, lh: 0.98, fill: fill, x: x, maxW: maxW, id: id || "HEADLINE" }); return [h, GLh(x, h, pt, fill)]; }
  function legalFooter(W: number, H: number, m: number, legal: string | undefined) { return rect(m, H - 20, W - 2 * m, 0.3, C.ch, "FOOTER_RULE") + tx({ text: legal, pt: 7, wt: 400, fill: C.ash, x: m, id: "LEGAL" }).svg(H - 16) + tx({ text: "Build without the unnecessary.", pt: 7, wt: 400, fill: C.ash, x: W - m, anchor: "end", id: "TAGLINE" }).svg(H - 16); }
  const empty = (gap: number): El => G<El>({ h: 0, svg: function () { return ""; } }, gap);
  const Q: Record<string, Layout> = {};
  // ---- 01 business cards 85 × 55 ----
  Q.cardFront = function (W, H, p) { const m = 5; return K.BG(W, H, C.wh) + K.LG(m, m, 5, C.ch) + K.stackUp([tx({ text: p.name, pt: 9, fill: C.ch, x: m, id: "NAME" }), G(tx({ text: p.role, pt: 7, wt: 400, fill: C.gr, x: m, id: "ROLE" }), 1.4), G(tx({ text: p.contact, pt: 7, wt: 400, lh: 1.45, fill: C.ch, x: m, id: "CONTACT" }), 3)], H - m).svg; };
  Q.cardBack = function (W, H) { return K.BG(W, H, C.ch) + K.CROP(W * 0.5, -H * 0.3, W * 0.72, C.sl) + K.stackUp([tx({ text: "Build without the unnecessary.", pt: 7, wt: 400, fill: C.iv, x: 5, id: "TAGLINE" })], H - 5).svg; };
  // ---- 02 letterheads A4 ----
  Q.letterhead = function (W, H, p) { const m = 20; return K.BG(W, H, C.wh) + K.LG(m, 16, 8, C.ch) + tx({ text: p.address, pt: 8, wt: 400, lh: 1.5, fill: C.gr, x: W - m, anchor: "end", id: "ADDRESS" }).svg(16.5) + '<g id="FOLD_MARKS">' + rect(0, 99, 5, 0.2, C.st) + rect(0, 198, 5, 0.2, C.st) + "</g>" + legalFooter(W, H, m, p.legal); };
  Q.continuation = function (W, H, p) { const m = 20; return K.BG(W, H, C.wh) + K.SYM(m, 16, 6 / 0.8931, C.ch) + legalFooter(W, H, m, p.legal); };
  // ---- 03 envelopes ----
  Q.envelope = function (W, H, p) { const m = p.m as number, lh = p.lh as number; return K.BG(W, H, C.wh) + K.LG(m, m, lh, C.ch) + tx({ text: p.ret, pt: 7, wt: 400, lh: 1.45, fill: C.ash, x: m, id: "RETURN_ADDRESS" }).svg(m + lh + 3); };
  // ---- 04 office stationery ----
  Q.notepad = function (W, H) { const m = 12; return K.BG(W, H, C.wh) + K.LG(m, m, 6, C.ch) + lab("Notes", W - m, m + 1, C.ash, "end") + field("Date", m, 30, 70) + rules(m, 44, H - 16, W - 2 * m, 8); };
  Q.memo = function (W, H) { const m = 8; let o = K.BG(W, H, C.wh) + K.LG(m, m, 5, C.ch) + lab("Memo", W - m, m + 0.8, C.ash, "end"); ["To", "From", "Date", "Re"].forEach(function (f, i) { o += field(f, m, 24 + i * 8, W - 2 * m); }); return o + rules(m, 62, H - 12, W - 2 * m, 7); };
  Q.folder = function (W, H) { const fx = 225; return K.BG(W, H, C.ch) + K.CROP(fx + 220 * 0.32, -H * 0.1, 220 * 0.86, C.sl) + K.LG(fx + 18, H - 28, 10, C.iv) + tx({ text: "[hary.com]", pt: 9, wt: 400, fill: C.iv, x: 18, id: "WEB" }).svg(H - 18 - P(9) * 0.72); };
  Q.docCover = function (W, H, p) { const m = 20, o = K.BG(W, H, C.ch) + K.CROP(W * 0.35, -H * 0.12, W * 0.85, C.sl) + lab(p.label, m, m, C.lb) + K.LG(m, H - m - 9, 9, C.iv); return o + K.stackUp(headBlock(m, p.head, p.pt || 34, C.iv, W - 2 * m).concat(p.sub ? [G(tx({ text: p.sub, pt: 11, wt: 400, lh: 1.4, fill: C.lt, x: m, maxW: W - 2 * m, id: "SUBTITLE" }), 8)] : []), H - m - 9 - 25).svg; };
  Q.sticky = function (W, H) { return K.BG(W, H, C.wh) + K.SYM(5, H - 5 - 3.57, 4, C.ch); };
  // ---- 05 identification ----
  Q.idFront = function (W, H, p) { const m = 5; return K.BG(W, H, C.ch) + K.LG(m, m, 4.6, C.iv) + K.IMG(m, 17, 24, 30, 0.07) + K.stackUp([tx({ text: p.name, pt: 10, fill: C.iv, x: m, maxW: W - 2 * m, id: "NAME" }), G(tx({ text: p.role, pt: 7, wt: 400, fill: C.lt, x: m, id: "ROLE" }), 1.4)], H - m).svg; };
  Q.idBack = function (W, H, p) { const m = 5; return K.BG(W, H, C.wh) + K.SYM(m, m, 6, C.ch) + lab(p.noLabel || "Employee no.", m, 24) + T({ text: "[0000]", wt: "mono", size: P(9), fill: C.ch, x: m, id: "NUMBER" }).svg(29) + K.stackUp([tx({ text: p.ret, pt: 6.5, wt: 400, lh: 1.45, fill: C.gr, x: m, maxW: W - 2 * m, id: "RETURN_TEXT" })], H - m).svg; };
  Q.badge = function (W, H, p) { const m = 6; return K.BG(W, H, C.wh) + K.LG(m, m, 4.5, C.ch) + K.stackUp(headBlock(m, p.name, 18, C.ch, W - 2 * m, "NAME").concat([G(tx({ text: p.role, pt: 9, wt: 400, fill: C.gr, x: m, id: "ROLE" }), 3)]), H - m).svg; };
  Q.accessFront = function (W, H) { return K.BG(W, H, C.ch) + K.CROP(W * 0.48, -H * 0.3, W * 0.62, C.sl) + lab("Access card", 5, 5, C.lb) + K.LG(5, H - 5 - 4.6, 4.6, C.iv); };
  Q.accessBack = function (W, H, p) { return Q.idBack(W, H, { noLabel: "Card no.", ret: p.ret }); };
  // ---- 06 promotional print ----
  Q.brochureOut = function (W, H, p) {
    const m = 10;
    let o = K.BG(W, H, C.iv) + rect(197, -3, 103, H + 6, C.ch, "COVER_PANEL") + K.CROP(225, -20, 92, C.sl) + lab(p.coverLabel, 197 + m, m, C.lb);
    o += K.stackUp(headBlock(197 + m, p.coverHead, 22, C.iv, 80), H - m - 8 - 14).svg + K.LG(197 + m, H - m - 8, 8, C.iv);
    o += lab("Contact", 97 + m, m) + K.stackUp([tx({ text: p.contact, pt: 9, wt: 400, lh: 1.5, fill: C.ch, x: 97 + m, maxW: 80, id: "CONTACT" })], H - m - 6 - 12).svg + K.LG(97 + m, H - m - 6, 6, C.ch);
    const it: El[] = []; (p.flap as string[][]).forEach(function (f, i) { it.push(G(rule(m, 77, 0.3), i ? 7 : 0)); it.push(G(tx({ text: f[0], pt: 11, fill: C.ch, x: m, maxW: 77, id: "FLAP_TITLE" }), 3)); it.push(G(tx({ text: f[1], pt: 8.5, wt: 400, lh: 1.45, fill: C.gr, x: m, maxW: 77, id: "FLAP_TEXT" }), 2)); });
    return o + lab(p.flapLabel, m, m) + K.stackDown(it, m + 14).svg;
  };
  Q.brochureIn = function (W, H, p) {
    const m = 10, xs = [0, 100, 200], ws = [100, 100, 97];
    let o = K.BG(W, H, C.wh);
    (p.steps as string[][]).forEach(function (s, i) { const x = xs[i] + m, w = ws[i] - 2 * m; o += lab(s[0], x, m); o += K.stackDown(headBlock(x, s[1], 18, C.ch, w, "STEP_TITLE").concat([G(tx({ text: s[2], pt: 9, wt: 400, lh: 1.5, fill: C.gr, x: x, maxW: w, id: "STEP_TEXT" }), 6)]), m + 18).svg; });
    const b = K.BTN(200 + m, p.btn, 0.093, C.ch, C.iv); return o + b.svg(H - m - b.h);
  };
  Q.poster = function (W, H, p) { return L.statement(W, H, p); };
  Q.banner = function (W, H, p) { return L.link(W, H, p); };
  Q.rollup = function (W, H, p) {
    const m = 70, o = K.BG(W, H, C.ch) + K.CROP(W * 0.3, 200, W * 0.9, C.sl) + K.LG(m, 90, 60, C.iv);
    const it: El[] = [T({ text: p.label, wt: "mono", size: 22, fill: C.lb, x: m, caps: true, id: "LABEL" })], h = T({ text: p.head, size: 78, lh: 0.96, fill: C.iv, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    it.push(G(h, 40)); it.push(G(K.GL(m, h.w * 0.618, 5, C.iv), 26)); it.push(G(T({ text: p.body, wt: 400, size: 30, lh: 1.4, fill: C.lt, x: m, maxW: W - 2 * m, id: "BODY" }), 46));
    return o + K.stackDown(it, 1000).svg + T({ text: p.web, wt: "mono", size: 26, fill: C.lb, x: m, id: "WEB" }).svg(H - 150 - 70);
  };
  Q.backdrop = function (W, H) { return K.BG(W, H, C.ch) + K.CROP(1750, -300, 1500, C.sl) + K.LG(200, 560, 200, C.iv) + T({ text: "Build without the unnecessary.", wt: 500, size: 72, track: -0.02, fill: C.iv, x: 200, id: "TAGLINE" }).svg(860); };
  Q.counter = function (W, H) { return K.BG(W, H, C.ch) + K.CROP(420, -120, 700, C.sl) + T({ text: "Build without the unnecessary.", wt: 500, size: 34, track: -0.02, fill: C.iv, x: 70, maxW: 360, lh: 1.15, id: "TAGLINE" }).svg(70) + K.LG(70, H - 150, 80, C.iv); };
  // ---- 07 packaging ----
  Q.stickerRound = function (W, H) { return K.BG(W, H, C.ch) + K.SYM(13, (H - 24 * 0.8931) / 2, 24, C.iv); };
  Q.stickerRect = function (W, H) { return K.BG(W, H, C.ch) + K.LG((W - K.LOGOW(11)) / 2, (H - 11) / 2, 11, C.iv); };
  // ---- 09 company profile A4 ----
  function pf(W: number, H: number, n: number | undefined) { return lab("Hary · Company profile", 20, H - 14) + lab(String(n).padStart(2, "0"), W - 20, H - 14, C.ash, "end"); }
  function rows(x: number, w: number, list: string[][], tpt: number, bpt: number, labels?: boolean) { const it: El[] = []; list.forEach(function (r, i) { it.push(G(rule(x, w, 0.3), i ? 9 : 0)); if (labels) it.push(G(T({ text: r[0], wt: "mono", size: P(7), fill: C.ash, x: x, caps: true, id: "ROW_LABEL" }), 3.5)); else it.push(G(tx({ text: r[0], pt: tpt, fill: C.ch, x: x, maxW: w, id: "ROW_TITLE" }), 4)); it.push(G(tx({ text: r[1], pt: bpt, wt: 400, lh: 1.5, fill: labels ? C.ch : C.gr, x: x, maxW: w, id: "ROW_TEXT" }), labels ? 3 : 2.5)); }); return it; }
  Q.cpPage = function (W, H, p) {
    const m = 20;
    let o = K.BG(W, H, p.bg || C.wh) + lab(p.label, m, m);
    const h = tx({ text: p.head, pt: 24, lh: 1.05, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    const st = K.stackDown([h, GLh(m, h, 24, C.ch)].concat(p.rows ? [empty(14)].concat(rows(m, W - 2 * m, p.rows as string[][], p.tpt || 14, p.bpt || 10.5, p.labels)) : []), m + 16);
    o += st.svg; if (p.img) o += K.IMG(m, (p.img as number[])[0], W - 2 * m, (p.img as number[])[1], 0.14);
    return o + pf(W, H, p.n);
  };
  Q.cpResults = function (W, H, p) {
    const m = 20, h = tx({ text: p.head, pt: 24, lh: 1.05, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    let o = K.BG(W, H, C.wh) + lab(p.label, m, m);
    o += K.stackDown([h, GLh(m, h, 24, C.ch)], m + 16).svg;
    (p.nums as string[][]).forEach(function (n, i) { const x = m + i * 58; o += rect(x, 78, 50, 0.3, C.ch) + tx({ text: n[0], pt: 36, fill: C.ch, x: x, track: -0.04, id: "NUMBER" }).svg(86) + tx({ text: n[1], pt: 9, wt: 400, lh: 1.45, fill: C.gr, x: x, maxW: 50, id: "NUMBER_TEXT" }).svg(104); });
    const q = tx({ text: p.quote, pt: 16, wt: 500, lh: 1.25, fill: C.ch, x: m, maxW: W - 2 * m, id: "QUOTE" });
    o += K.stackDown([q, G(K.GL(m, q.w * 0.618, 0.6, C.ch), 6), G(tx({ text: p.attr, pt: 9, wt: 400, fill: C.gr, x: m, id: "ATTRIBUTION" }), 6)], 150).svg;
    return o + K.IMG(m, 205, W - 2 * m, 62, 0.14) + pf(W, H, p.n);
  };
  Q.cpBack = function (W, H, p) { const m = 20; return K.BG(W, H, C.ch) + K.LG(m, H - m - 9, 9, C.iv) + K.stackUp(headBlock(m, p.head, 30, C.iv, W - 2 * m).concat([G(tx({ text: p.contact, pt: 11, wt: 400, lh: 1.5, fill: C.lt, x: m, maxW: W - 2 * m, id: "CONTACT" }), 10)]), H - m - 9 - 30).svg; };
  Q.cpGrid = function (W, H) {
    const m = 20, d = ' fill="none" stroke="#5F6E6A" stroke-width="0.3" stroke-dasharray="2 1.5"';
    let o = K.BG(W, H, C.wh);
    o += '<g id="GRID"><rect x="' + m + '" y="' + m + '" width="' + (W - 2 * m) + '" height="' + (H - 2 * m) + '"' + d + '/><line x1="' + m + '" y1="' + (m + 16) + '" x2="' + (W - m) + '" y2="' + (m + 16) + '"' + d + '/><line x1="' + m + '" y1="' + (H - 14 - 3) + '" x2="' + (W - m) + '" y2="' + (H - 14 - 3) + '"' + d + '/><line x1="' + (W / 2 - 4) + '" y1="' + m + '" x2="' + (W / 2 - 4) + '" y2="' + (H - m) + '"' + d + '/><line x1="' + (W / 2 + 4) + '" y1="' + m + '" x2="' + (W / 2 + 4) + '" y2="' + (H - m) + '"' + d + "/></g>";
    ([["20 mm margins on all sides", m + 2, m + 4], ["Label: JetBrains Mono 7 pt caps", m + 2, m + 10], ["Headline starts here: Instrument Sans 600, 24 pt", m + 2, m + 20], ["Body: Instrument Sans 400, 10.5 / 15.75 pt", m + 2, m + 28], ["Two columns allowed: 8 mm gutter", W / 2 + 6, 140], ["Footer: label left, page number right, 14 mm from trim", m + 2, H - 24]] as [string, number, number][]).forEach(function (a) { o += T({ text: a[0], wt: "mono", size: P(7), fill: C.sl, x: a[1], id: "NOTE" }).svg(a[2]); });
    return o + pf(W, H, 0);
  };
  // ---- 09 marketing ----
  Q.printAd = function (W, H, p) { const m = 20; return K.BG(W, H, C.iv) + K.IMG(-3, -3, W + 6, 163, 0.16) + lab(p.label, m, 175) + K.stackDown(headBlock(m, p.head, 30, C.ch, W - 2 * m).concat([G(tx({ text: p.body, pt: 11, wt: 400, lh: 1.45, fill: C.gr, x: m, maxW: W - 2 * m, id: "BODY" }), 8), G(T({ text: p.web, wt: "mono", size: P(9), fill: C.ch, x: m, id: "WEB" }), 6)]), 186).svg + K.LG(m, H - m - 9, 9, C.ch); };
  Q.concept = function (W, H, p) {
    const m = 20, h = tx({ text: p.head, pt: 40, lh: 0.95, fill: C.ch, x: m, maxW: 220, id: "CAMPAIGN_LINE" });
    let o = K.BG(W, H, C.wh) + lab(p.label, m, m);
    o += K.stackDown([h, GLh(m, h, 40, C.ch)].concat([empty(12)]).concat(rows(m, 220, p.rows as string[][], 12, 11, true)), m + 14).svg;
    return o + K.IMG(260, m, 140, 190, 0.2) + lab("Key visual", 260, m + 196) + tx({ text: p.kv, pt: 8, wt: 400, lh: 1.4, fill: C.gr, x: 260, maxW: 140, id: "KEY_VISUAL_NOTE" }).svg(m + 202) + lab("Formats", 260, m + 220) + tx({ text: p.formats, pt: 8, wt: 400, lh: 1.5, fill: C.ch, x: 260, maxW: 140, id: "FORMATS" }).svg(m + 226);
  };
  Q.cardFrontDark = function (W, H, p) { const m = 10, o = K.BG(W, H, C.ch) + (p.crop ? K.CROP(W * 0.48, -H * 0.3, W * 0.62, C.sl) : "") + (p.label ? lab(p.label, m, m, C.lb) : ""); const it: El[] = []; if (p.num) it.push(tx({ text: p.num, pt: 48, fill: C.iv, x: m, track: -0.05, lh: 0.8, id: "OFFER_VALUE" })); const hb = headBlock(m, p.head, p.pt || 26, C.iv, W - 2 * m); if (p.num) hb[0] = G(hb[0], 6); return o + K.stackUp(it.concat(hb), H - m).svg; };
  Q.cardFrontLight = function (W, H, p) { const m = 10; return K.BG(W, H, C.iv) + lab(p.label, m, m) + K.stackUp(headBlock(m, p.head, 26, C.ch, W - 2 * m).concat([G(tx({ text: p.body, pt: 9, wt: 400, lh: 1.45, fill: C.gr, x: m, maxW: W - 2 * m, id: "BODY" }), 6)]), H - m).svg; };
  Q.cardBackNote = function (W, H, p) { const m = 10; return K.BG(W, H, C.wh) + lab(p.label, m, m) + rules(m, 28, H - 30, W - 2 * m, 8) + K.LG(m, H - m - 6, 6, C.ch) + tx({ text: "[hary.com]", pt: 7, wt: 400, fill: C.ash, x: W - m, anchor: "end", id: "WEB" }).svg(H - m - P(7) * 0.72); };
  Q.cardBackList = function (W, H, p) {
    const m = 10, o = K.BG(W, H, C.wh) + lab(p.label, m, m), it: El[] = [];
    (p.rows as string[]).forEach(function (r, i) { const t = tx({ text: r, pt: 9, wt: 400, lh: 1.45, fill: C.ch, x: m + 10, maxW: W - 2 * m - 10, id: "ROW_" + (i + 1) }), n = T({ text: String(i + 1).padStart(2, "0"), wt: "mono", size: P(7), fill: C.ash, x: m }); it.push(G({ h: t.h, svg: function (y: number) { return n.svg(y + 0.3) + t.svg(y); } }, i ? 4 : 0)); });
    if (p.terms) it.push(G(tx({ text: p.terms, pt: 6.5, wt: 400, lh: 1.45, fill: C.ash, x: m, maxW: W - 2 * m, id: "TERMS" }), 6));
    return o + K.stackDown(it, m + 12).svg + K.LG(m, H - m - 6, 6, C.ch) + tx({ text: p.contact || "[hary.com]", pt: 7, wt: 400, fill: C.ash, x: W - m, anchor: "end", id: "CONTACT" }).svg(H - m - P(7) * 0.72);
  };
  Q.inviteBack = function (W, H, p) {
    const m = 10;
    let o = K.BG(W, H, C.wh) + lab("Details", m, m), y = m + 12;
    (p.rows as string[][]).forEach(function (r) { o += K.ICON(r[0], m, y - 0.6, 4.6, C.ch) + tx({ text: r[1], pt: 9, wt: 400, fill: C.ch, x: m + 8, id: "DETAIL" }).svg(y + 0.5); y += 9; });
    return o + tx({ text: p.rsvp, pt: 9, fill: C.ch, x: m, maxW: W - 2 * m, id: "RSVP" }).svg(y + 4) + K.LG(m, H - m - 6, 6, C.ch);
  };
  Q.infoSheet = function (W, H, p) { const m = 20, o = K.BG(W, H, C.wh) + K.LG(m, 16, 8, C.ch) + lab(p.label, W - m, 17, C.ash, "end"), h = tx({ text: p.head, pt: 26, lh: 1, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" }); return o + K.stackDown([h, GLh(m, h, 26, C.ch), empty(10)].concat(rows(m, W - 2 * m, p.rows as string[][], 12, 10)), 48).svg + legalFooter(W, H, m, p.legal); };
  Q.eventBadge = function (W, H, p) { const m = 10; return K.BG(W, H, C.wh) + lab(p.event, m, 26) + K.stackDown(headBlock(m, p.name, 28, C.ch, W - 2 * m, "NAME").concat([G(tx({ text: p.role, pt: 12, wt: 400, lh: 1.35, fill: C.gr, x: m, maxW: W - 2 * m, id: "ROLE_COMPANY" }), 6)]), 38).svg + K.LG(m, H - m - 6, 6, C.ch); };
  Q.agenda = function (W, H, p) {
    const m = 12, o = K.BG(W, H, C.wh) + lab("Agenda", m, m), it = headBlock(m, p.head, 20, C.ch, W - 2 * m);
    it.push(empty(8));
    (p.rows as string[][]).forEach(function (r, i) { it.push(G(rule(m, W - 2 * m, i ? 0.2 : 0.3, i ? C.st : C.ch), i ? 4 : 0)); const t = tx({ text: r[1], pt: 10, wt: 400, lh: 1.4, fill: C.ch, x: m + 26, maxW: W - 2 * m - 26, id: "ITEM" }), n = T({ text: r[0], wt: "mono", size: P(8), fill: C.gr, x: m, id: "TIME" }); it.push(G({ h: t.h, svg: function (y: number) { return n.svg(y) + t.svg(y); } }, 4)); });
    return o + K.stackDown(it, m + 12).svg + K.LG(m, H - m - 6, 6, C.ch);
  };

  // ---- document wrapper: bleed, hidden trim/safe guides ----
  function doc(t: PrintTemplate, body: string) {
    const b = t.b, W = t.W, H = t.H, s = t.safe;
    body = body.replace(/<rect id="BACKGROUND" width="[^"]+" height="[^"]+"/, '<rect id="BACKGROUND" x="' + (-b) + '" y="' + (-b) + '" width="' + r2(W + 2 * b) + '" height="' + r2(H + 2 * b) + '"');
    const gs = ' fill="none" stroke-width="' + r2(Math.max(0.2, W / 800)) + '"';
    const g = '<g id="GUIDES_HIDDEN" display="none"><rect id="TRIM" x="0" y="0" width="' + W + '" height="' + H + '"' + gs + ' stroke="#FF00FF"/><rect id="SAFE_AREA" x="' + s + '" y="' + s + '" width="' + r2(W - 2 * s) + '" height="' + r2(H - 2 * s) + '"' + gs + ' stroke="#00AEEF" stroke-dasharray="2 2"/>' + (t.g || []).map(function (e) { return e; }).join("") + "</g>";
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + r2(W + 2 * b) + 'mm" height="' + r2(H + 2 * b) + 'mm" viewBox="' + (-b) + " " + (-b) + " " + r2(W + 2 * b) + " " + r2(H + 2 * b) + '"><title>' + t.title + "</title><desc>Hary print template. Trim " + W + " x " + H + " mm, bleed " + b + " mm, safe area " + s + " mm. Units: mm. Fonts: Instrument Sans 400/500/600, JetBrains Mono 400. Show GUIDES_HIDDEN for trim, safe area and folds.</desc>" + body + g + "</svg>";
  }
  function gl(x1: number, y1: number, x2: number, y2: number, c?: string) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#00A651") + '" stroke-width="0.3" stroke-dasharray="3 2"/>'; }

  // ---- template list ----
  const X: PrintTemplate[] = [], S = "08_PRINT_AND_STATIONERY/", M = "09_MARKETING_AND_PROMOTIONAL_MATERIALS/";
  function A(dir: string, name: string, W: number, H: number, kind: string, p: Params, use: string, o?: PrintOpts) { o = o || {}; X.push({ dir: dir, png: o.png || dir, pdfDir: o.pdfDir || dir, pdf: o.pdf || ("HARY_" + name + "_PRINT_v01"), file: "HARY_" + name + "_v01", W: W, H: H, b: o.b != null ? o.b : 3, safe: o.safe || (W < 120 ? 4 : (W < 500 ? 10 : 50)), g: o.g, kind: kind, p: p || {}, title: "Hary · " + name.replace(/_/g, " "), use: use }); }
  const BC = S + "01_BUSINESS_CARDS/", CONTACT = "[name@hary.com]\n[+00 000 000 000]\n[hary.com]", LEGAL = "[Hary legal entity name] · [Registered number] · [Registered address]", ADDR = "[Street address]\n[City, postcode]\n[hary.com]";
  A(BC + "Editable_Source", "Business_Card_Front", 85, 55, "cardFront", { name: "[Name Surname]", role: "[Role]", contact: CONTACT }, "Business card front", { png: BC + "Front_Design", pdfDir: BC + "Print_Ready_PDF", pdf: "HARY_Business_Card_PRINT_v01" });
  A(BC + "Editable_Source", "Business_Card_Back", 85, 55, "cardBack", {}, "Business card back", { png: BC + "Back_Design", pdfDir: BC + "Print_Ready_PDF", pdf: "HARY_Business_Card_PRINT_v01" });
  const LH = S + "02_LETTERHEADS/";
  A(LH + "Official_Letterhead", "Letterhead_A4", 210, 297, "letterhead", { address: ADDR, legal: LEGAL }, "Pre-printed letterhead, first page", { safe: 15, g: [gl(20, 50, 190, 50), gl(20, 267, 190, 267)] });
  A(LH + "Continuation_Sheet", "Continuation_Sheet_A4", 210, 297, "continuation", { legal: LEGAL }, "Pre-printed continuation sheet", { safe: 15 });
  const EN = S + "03_ENVELOPES/";
  A(EN + "DL_Envelope", "Envelope_DL", 220, 110, "envelope", { m: 12, lh: 6, ret: "[Return address line 1]\n[City, postcode]" }, "DL envelope front, for A4 folded in three", { b: 0, safe: 10, g: [gl(100, 45, 205, 45), gl(100, 95, 205, 95)] });
  A(EN + "C5_Envelope", "Envelope_C5", 229, 162, "envelope", { m: 14, lh: 7, ret: "[Return address line 1]\n[City, postcode]" }, "C5 envelope front, for A4 folded once", { b: 0, safe: 10, g: [gl(105, 70, 215, 70), gl(105, 140, 215, 140)] });
  A(EN + "C4_Envelope", "Envelope_C4", 324, 229, "envelope", { m: 18, lh: 8, ret: "[Return address line 1]\n[City, postcode]" }, "C4 envelope front, for A4 unfolded", { b: 0, safe: 10, g: [gl(150, 100, 305, 100), gl(150, 200, 305, 200)] });
  const OF = S + "04_OFFICE_STATIONERY/";
  A(OF + "Notepads", "Notepad_A5", 148, 210, "notepad", {}, "Notepad sheet, A5, glued pad", { safe: 8 });
  A(OF + "Memo_Pads", "Memo_Pad_A6", 105, 148, "memo", {}, "Memo pad sheet, A6", { safe: 6 });
  A(OF + "Folders", "Presentation_Folder_Outer", 445, 310, "folder", {}, "A4 presentation folder, outer spread (back · spine · front). Pockets follow the printer die-line", { safe: 12, g: [gl(220, 0, 220, 310), gl(225, 0, 225, 310)] });
  A(OF + "Document_Covers", "Document_Cover_A4", 210, 297, "docCover", { label: "Document · [Ref]", head: "[Document title]", sub: "[Client or audience] · [Month YYYY]" }, "Report or document cover, A4", { safe: 15 });
  A(OF + "Sticky_Notes", "Sticky_Note_76", 76, 76, "sticky", {}, "Sticky note, 76 × 76 mm, adhesive strip at top", { b: 0, safe: 4, g: [gl(0, 12, 76, 12)] });
  const ID = S + "05_IDENTIFICATION/", RET = "If found, please return to [Hary legal entity], [address] or call [+00 000 000 000].";
  A(ID + "Staff_ID_Cards", "Staff_ID_Front", 54, 86, "idFront", { name: "[Name Surname]", role: "[Role]" }, "Staff ID front, CR80 portrait", { b: 2, safe: 3, pdf: "HARY_Staff_ID_PRINT_v01", g: [gl(22, 3, 32, 3)] });
  A(ID + "Staff_ID_Cards", "Staff_ID_Back", 54, 86, "idBack", { ret: RET }, "Staff ID back", { b: 2, safe: 3, pdf: "HARY_Staff_ID_PRINT_v01" });
  A(ID + "Name_Badges", "Name_Badge_90x55", 90, 55, "badge", { name: "[First name]", role: "[Role]" }, "Reusable name badge insert", { b: 2, safe: 4 });
  A(ID + "Access_Cards", "Access_Card_Front", 86, 54, "accessFront", {}, "Access card front, CR80 landscape", { b: 2, safe: 3, pdf: "HARY_Access_Card_PRINT_v01" });
  A(ID + "Access_Cards", "Access_Card_Back", 86, 54, "accessBack", { ret: RET }, "Access card back; keep stripe or chip zones clear if used", { b: 2, safe: 3, pdf: "HARY_Access_Card_PRINT_v01" });
  const PR = S + "06_PRINT_PROMOTIONAL_ITEMS/";
  A(PR + "Flyers", "Flyer_A5_Front", 148, 210, "image", { imgH: 105, label: "[Service or topic]", head: "Know what your business needs. Then make it work." }, "Flyer front, A5", { safe: 8, pdf: "HARY_Flyer_A5_PRINT_v01" });
  A(PR + "Flyers", "Flyer_A5_Back", 148, 210, "list", { label: "How we work", head: "Three steps. One recommendation.", rows: ["Understand how your business runs today.", "Choose what fits, including what you already have.", "Make it work, then step back."] }, "Flyer back, A5", { safe: 8, pdf: "HARY_Flyer_A5_PRINT_v01" });
  const FLAP = [["Discernment", "We find what matters and leave the rest."], ["Capability", "Good advice is only half the job. We make it work."], ["Confidence", "We give a recommendation, not a menu."]];
  const STEPS = [["01 Understand", "We look at how you work.", "[What we look at first, in two sentences.]"], ["02 Choose", "We tell you what fits.", "[How we decide, including tools you already have.]"], ["03 Make it work", "We put it in place.", "[How we set it up and hand it over.]"]];
  const BRG = [gl(97, 0, 97, 210), gl(197, 0, 197, 210)], BRI = [gl(100, 0, 100, 210), gl(200, 0, 200, 210)];
  A(PR + "Brochures", "Brochure_Trifold_Outside", 297, 210, "brochureOut", { coverLabel: "Hary", coverHead: "Know what your business needs.", contact: "[Name]\n[name@hary.com]\n[+00 000 000 000]\n[hary.com]", flapLabel: "Why Hary", flap: FLAP }, "Tri-fold brochure, A4, outside (flap · back · cover)", { safe: 8, g: BRG, pdf: "HARY_Brochure_Trifold_PRINT_v01" });
  A(PR + "Brochures", "Brochure_Trifold_Inside", 297, 210, "brochureIn", { steps: STEPS, btn: "Talk to Hary · [hary.com]" }, "Tri-fold brochure, inside", { safe: 8, g: BRI, pdf: "HARY_Brochure_Trifold_PRINT_v01" });
  A(PR + "Posters", "Poster_A2", 420, 594, "poster", { dark: true, crop: true, label: "[Topic]", head: "Fewer tools. Better results.", body: "[One supporting sentence.] [hary.com]" }, "Poster, A2 (scales to A3/A1 in proportion)", { safe: 15 });
  A(PR + "Banners", "Banner_2000x1000", 2000, 1000, "banner", { dark: true, label: "hary.com", head: "Know what your business needs. Then make it work.", hs: 54 }, "PVC/mesh banner 2 × 1 m with eyelets", { b: 10, safe: 50, g: [[60, 60], [1000, 60], [1940, 60], [60, 940], [1000, 940], [1940, 940]].map(function (e) { return '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="10" fill="none" stroke="#00A651" stroke-width="1"/>'; }) });
  A(PR + "Roll_Up_Banners", "Rollup_850x2000", 850, 2000, "rollup", { label: "Hary", head: "Know what your business needs. Then make it work.", body: "Understand. Choose. Make it work.", web: "[hary.com]" }, "Roll-up banner 850 × 2000 mm; bottom 150 mm sits in the base", { b: 10, safe: 40, g: ['<rect x="0" y="1850" width="850" height="150" fill="#00A651" fill-opacity="0.2"/>'] });
  A(PR + "Event_Backdrops", "Backdrop_3000x2250", 3000, 2250, "backdrop", {}, "Event backdrop 3 × 2.25 m; logo at head height for photos", { b: 10, safe: 100, g: ['<rect x="0" y="1450" width="3000" height="800" fill="#00A651" fill-opacity="0.15"/>'] });
  const PK = S + "07_PACKAGING/";
  A(PK + "Stickers", "Sticker_Round_50", 50, 50, "stickerRound", {}, "Round sticker Ø 50 mm, die-cut", { b: 2, safe: 4, g: ['<circle cx="25" cy="25" r="25" fill="none" stroke="#00A651" stroke-width="0.3"/>'] });
  A(PK + "Stickers", "Sticker_Logo_80x30", 80, 30, "stickerRect", {}, "Rectangular logo sticker 80 × 30 mm", { b: 2, safe: 3 });
  // ---- 09 marketing ----
  const CP = M + "01_COMPANY_PROFILE/", CPE = CP + "Editable_Company_Profile", CPP: PrintOpts = { pdfDir: CP + "Company_Profile_PDF", pdf: "HARY_Company_Profile_PRINT_v01", safe: 15 };
  A(CPE, "Company_Profile_01_Cover", 210, 297, "docCover", { label: "Company profile · [YYYY]", head: "We help businesses know what they need, and make it work.", pt: 30 }, "Company profile cover", Object.assign({ png: CP + "Company_Profile_Cover" }, CPP));
  A(CPE, "Company_Profile_02_Who_We_Are", 210, 297, "cpPage", { n: 2, label: "01 Who we are", head: "Many people know that solutions exist. Hary knows which ones fit, and how to make them work.", labels: true, rows: [["Mission", "Help businesses make better decisions and act on them, with nothing unnecessary in the way."], ["Vision", "Every business has a capable partner that sees clearly what matters."], ["Who we work with", "[Business owners and leadership teams facing decisions about tools, processes and growth.]"]], img: [190, 75] }, "Company profile page 2", CPP);
  A(CPE, "Company_Profile_03_How_We_Work", 210, 297, "cpPage", { n: 3, bg: C.iv, label: "02 How we work", head: "Three steps. One recommendation.", tpt: 16, rows: [["01 Understand", "[How we learn how your business runs today: who we talk to, what we look at.]"], ["02 Choose", "[How we decide what fits, including what you already have. You get one recommendation, with the reasons.]"], ["03 Make it work", "[How we put it in place, train your team and step back.]"]] }, "Company profile page 3", CPP);
  A(CPE, "Company_Profile_04_What_We_Help_With", 210, 297, "cpPage", { n: 4, label: "03 What we help with", head: "Where we help.", rows: [["[Service name]", "[One sentence on the outcome for the client.]"], ["[Service name]", "[One sentence on the outcome for the client.]"], ["[Service name]", "[One sentence on the outcome for the client.]"], ["[Service name]", "[One sentence on the outcome for the client.]"]] }, "Company profile page 4", CPP);
  A(CPE, "Company_Profile_05_Why_Hary", 210, 297, "cpPage", { n: 5, bg: C.iv, label: "04 Why Hary", head: "What you can expect from us.", tpt: 12, rows: [["Discernment", "We find what matters and leave the rest."], ["Capability", "Good advice is only half the job. We make it work."], ["Clarity", "If it can’t be explained simply, it isn’t understood yet."], ["Resourcefulness", "We start with what a business already has."], ["Confidence", "We give a recommendation, not a menu."]] }, "Company profile page 5", CPP);
  A(CPE, "Company_Profile_06_Results", 210, 297, "cpResults", { n: 6, label: "05 Results", head: "What changed for our clients.", nums: [["[40%]", "[less spent on software in year one]"], ["[5 to 2]", "[tools replaced by two the team uses]"], ["[4 wk]", "[from first meeting to working set-up]"]], quote: "“[Short client quote, in their own words.]”", attr: "[Name], [role], [company]" }, "Company profile page 6", CPP);
  A(CPE, "Company_Profile_07_Contact", 210, 297, "cpBack", { head: "Have a business problem? Talk to Hary.", contact: "[Name] · [name@hary.com]\n[+00 000 000 000] · [hary.com]" }, "Company profile back page", CPP);
  A(CP + "Company_Profile_Layout", "Company_Profile_Layout_Grid", 210, 297, "cpGrid", {}, "Page grid and type spec for new profile pages", { safe: 15, pdf: "HARY_Company_Profile_Layout_Grid_PRINT_v01" });
  const PS = M + "02_PRODUCT_AND_SERVICE_PROMOTION/Service_Brochure";
  A(PS, "Service_Brochure_Outside", 297, 210, "brochureOut", { coverLabel: "[Service name]", coverHead: "[Service name]: [the outcome in one line].", contact: "[Name]\n[name@hary.com]\n[+00 000 000 000]\n[hary.com]", flapLabel: "Who it is for", flap: [["[Who it’s for]", "[One sentence on the business situation.]"], ["[What you get]", "[One sentence on the deliverable.]"], ["[How long it takes]", "[Typical timeline.]"]] }, "Service brochure, tri-fold A4, outside", { safe: 8, g: BRG, pdf: "HARY_Service_Brochure_PRINT_v01" });
  A(PS, "Service_Brochure_Inside", 297, 210, "brochureIn", { steps: [["01 The situation", "[The problem, in one line.]", "[Two sentences in the client’s words.]"], ["02 What we do", "[Our approach, in one line.]", "[Two sentences on the method.]"], ["03 What changes", "[The result, in one line.]", "[Two sentences, with a number if possible.]"]], btn: "Book a review · [hary.com]" }, "Service brochure, inside", { safe: 8, g: BRI, pdf: "HARY_Service_Brochure_PRINT_v01" });
  const AC = M + "03_ADVERTISING_CAMPAIGNS/";
  A(AC + "Campaign_Concepts", "Campaign_Concept_Board_A3", 420, 297, "concept", { label: "Campaign concept · [Example, to be approved]", head: "Know what matters. Then make it work.", rows: [["Insight", "Business owners are offered more tools than they can use, and still don’t know which one fits."], ["Idea", "Hary shows what to keep, what to cut and what to add, then makes it work."], ["Proof", "[A real client result, with permission.]"], ["Call to action", "Book a 30-minute business review."]], kv: "Charcoal, the Crop, the campaign line and the logo. Digital key visual: 07_DIGITAL_BRAND_ASSETS/05_DIGITAL_ADVERTISING/Campaign_Graphics.", formats: "Key visual 1920 × 1080 · social 1080 × 1350 · display ads (6 sizes) · print ad A4 · poster A2 · roll-up" }, "Campaign concept board template with a worked example", { safe: 15 });
  A(AC + "Print_Advertising", "Print_Ad_A4_Full_Page", 210, 297, "printAd", { label: "[Campaign name]", head: "Know what your business needs. Then make it work.", body: "[One or two sentences that support the line.]", web: "[hary.com/review]" }, "Full-page magazine ad, A4", { safe: 12 });
  A(AC + "Print_Advertising", "Print_Ad_Half_Page", 210, 148.5, "banner", { dark: true, label: "[Campaign name]", head: "Know what matters. Then make it work." }, "Half-page horizontal ad, A5 landscape", { safe: 10 });
  const CC = M + "04_CUSTOMER_COMMUNICATION/";
  A(CC + "Thank_You_Cards", "Thank_You_Card_Front", 148, 105, "cardFrontDark", { crop: true, head: "Thank you.", pt: 30 }, "Thank-you card front, A6", { safe: 6, pdf: "HARY_Thank_You_Card_PRINT_v01" });
  A(CC + "Thank_You_Cards", "Thank_You_Card_Back", 148, 105, "cardBackNote", { label: "A note from [Name]" }, "Thank-you card back, for a handwritten note", { safe: 6, pdf: "HARY_Thank_You_Card_PRINT_v01" });
  A(CC + "Welcome_Cards", "Welcome_Card_Front", 148, 105, "cardFrontLight", { label: "Welcome", head: "Welcome to Hary.", body: "We’re glad to be working with you." }, "Welcome card front, A6", { safe: 6, pdf: "HARY_Welcome_Card_PRINT_v01" });
  A(CC + "Welcome_Cards", "Welcome_Card_Back", 148, 105, "cardBackList", { label: "Your first steps", rows: ["[First step: what happens in week one.]", "[Second step: who you will meet.]", "[Third step: what we need from you.]"], contact: "[name@hary.com] · [+00 000 000 000]" }, "Welcome card back", { safe: 6, pdf: "HARY_Welcome_Card_PRINT_v01" });
  A(CC + "Promotional_Cards", "Promo_Card_Front", 148, 105, "cardFrontDark", { label: "Offer", num: "[Free]", head: "30-minute business review.", pt: 16 }, "Promotional card front, A6", { safe: 6, pdf: "HARY_Promo_Card_PRINT_v01" });
  A(CC + "Promotional_Cards", "Promo_Card_Back", 148, 105, "cardBackList", { label: "How to book", rows: ["Book at [hary.com/review].", "Or call [+00 000 000 000]."], terms: "[Terms: valid until DD/MM/YYYY. One per business.]" }, "Promotional card back", { safe: 6, pdf: "HARY_Promo_Card_PRINT_v01" });
  A(CC + "Customer_Information_Materials", "Client_Information_Sheet_A4", 210, 297, "infoSheet", { label: "For our clients", head: "How we work with you.", legal: LEGAL, rows: [["What happens first", "[The first meeting: who attends, how long, what to bring.]"], ["What you’ll receive", "[The written recommendation and when to expect it.]"], ["Who to contact", "[Name, role, email and phone.]"], ["Your information", "[How we store and protect your data; link to the privacy notice.]"]] }, "Client information sheet, A4", { safe: 15 });
  const EV = M + "05_EVENTS_AND_EXHIBITIONS/";
  A(EV + "Event_Invitations", "Event_Invitation_Front", 148, 105, "cardFrontDark", { crop: true, label: "Invitation", head: "[Event title: one clear promise.]", pt: 20 }, "Event invitation front, A6", { safe: 6, pdf: "HARY_Event_Invitation_PRINT_v01" });
  A(EV + "Event_Invitations", "Event_Invitation_Back", 148, 105, "inviteBack", { rows: [["Calendar", "[Day DD Month YYYY]"], ["Clock", "[18:00–19:30]"], ["Location", "[Venue, address, city]"]], rsvp: "RSVP by [date]: [link or email]" }, "Event invitation back", { safe: 6, pdf: "HARY_Event_Invitation_PRINT_v01" });
  A(EV + "Event_Banners", "Event_Rollup_850x2000", 850, 2000, "rollup", { label: "[Event name]", head: "[Event title: one clear promise.]", body: "[Day DD Month YYYY]\n[Venue, city]", web: "[hary.com/events]" }, "Event roll-up banner", { b: 10, safe: 40, g: ['<rect x="0" y="1850" width="850" height="150" fill="#00A651" fill-opacity="0.2"/>'] });
  A(EV + "Exhibition_Graphics", "Exhibition_Counter_1000x900", 1000, 900, "counter", {}, "Exhibition counter front panel", { b: 10, safe: 40 });
  A(EV + "Event_Stationery", "Event_Badge_A6", 105, 148, "eventBadge", { event: "[Event name] · [Date]", name: "[First name]", role: "[Role]\n[Company]" }, "Lanyard badge, A6 portrait", { safe: 6, g: ['<rect x="45" y="8" width="15" height="3" rx="1.5" fill="none" stroke="#00A651" stroke-width="0.3"/>'] });
  A(EV + "Event_Stationery", "Event_Agenda_A5", 148, 210, "agenda", { head: "[Event title]", rows: [["[18:00]", "[Arrival and welcome]"], ["[18:15]", "[Talk title, speaker]"], ["[18:45]", "[Talk or panel]"], ["[19:15]", "[Questions]"], ["[19:30]", "[Close]"]] }, "Event agenda, A5", { safe: 8 });
  const all: Record<string, Layout> = Object.assign({}, L, Q);
  function build(t: PrintTemplate) { return doc(t, all[t.kind](t.W, t.H, t.p)); }
  return { templates: X, build: build };
}

export type PrintLib = ReturnType<typeof createPrint>;
