// Hary social template generator v01 (typed port of
// 13_SOURCE_FILES_AND_WORKING_DOCUMENTS/03_SOCIAL_MEDIA_SOURCE_FILES/hary-social-templates.js).
// Builds every social template as an editable SVG (live text, named layers) from one layout system.
// env = { fonts: {600, 500, 400, mono} opentype fonts, logo: {w, h, d} horizontal logo path }
// The only intended difference from the original: esc() also escapes quotes, and colour
// attributes pass through esc() (a no-op for the built-in hex colours).
import type { Font } from "opentype.js";

export type Weight = 600 | 500 | 400 | "mono";
export type Anchor = "start" | "middle" | "end";
export type Fonts = Record<Weight, Font>;
export interface LogoShape { w: number; h: number; d: string }
export interface SocialEnv { fonts: Fonts; logo: LogoShape; outline?: boolean }

/** A stackable element: height, optional gap above, and an svg(top) renderer. */
export interface El { h: number; gap?: number; svg: (y: number) => string }
export interface TextEl extends El { w: number; lines: string[] }
export interface BtnEl extends El { w: number }
export interface TextOpts {
  text: string | undefined;
  size: number;
  fill: string;
  x: number;
  wt?: Weight;
  track?: number;
  lh?: number;
  caps?: boolean;
  maxW?: number;
  id?: string;
  anchor?: Anchor;
}

/** Any JSON-like template parameter value. */
export type ParamValue = string | number | boolean | ParamValue[];
/** Template parameters (the union of every field used by the social, digital and print layouts). */
export interface Params {
  [k: string]: ParamValue | undefined;
  label?: string; head?: string; body?: string; dark?: boolean; crop?: boolean; hs?: number; bg?: string; page?: string;
  imgH?: number; fw?: number; num?: string; ns?: number; attr?: string; quote?: string; qs?: number; photo?: boolean;
  rows?: (string | string[])[]; symbol?: boolean; img?: number | boolean | number[]; rightSafe?: number; btn?: string;
  atTop?: boolean; sticker?: boolean; caption?: string; kicker?: string; handle?: string; icon?: string; z?: number;
  stroke?: string; day?: string; month?: string; sub?: string; terms?: string; q?: string; a?: string; cropFill?: string;
  // print
  name?: string; role?: string; contact?: string; address?: string; legal?: string; ret?: string; m?: number; lh?: number;
  pt?: number; noLabel?: string; coverHead?: string; coverLabel?: string; flapLabel?: string; flap?: string[][];
  steps?: string[][]; web?: string; n?: number; tpt?: number; bpt?: number; labels?: boolean; nums?: string[][];
  kv?: string; formats?: string; rsvp?: string; event?: string;
  // studio colour overrides ("" = template default)
  fg?: string; fg2?: string; mut?: string;
}
export type Layout = (W: number, H: number, p: Params) => string;
export interface ArtTemplate { dir: string; file: string; W: number; H: number; kind: string; p: Params; title: string; use: string }

export const esc = (s: unknown): string =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function createSocial(env: SocialEnv) {
  const fonts = env.fonts, LOGO = env.logo;
  const C = { ch: "#171A19", iv: "#F3F1EB", wh: "#FFFFFF", sl: "#5F6E6A", st: "#D9D6CE", mi: "#ECE9E2", gr: "#3D413F", ash: "#5E625F", lt: "#C9CCC7", lb: "#B9BCB8", zone: "#222624" };
  const FAM: Record<Weight, string> = { 600: "Instrument Sans", 500: "Instrument Sans", 400: "Instrument Sans", mono: "JetBrains Mono" };
  const r2 = function (v: number) { return Math.round(v * 100) / 100; };
  const circ = function (cx: number, cy: number, r: number) { return "M" + (cx - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + (2 * r) + " 0a" + r + " " + r + " 0 1 0 " + (-2 * r) + " 0"; };
  const ICONS: Record<string, string> = { User: circ(12, 8, 4) + "M4 21A8 8 0 0 1 20 21", Check: "M5 12.5L10 17.5L19 7", Document: "M6 3H14L18 7V21H6ZM14 3V7H18", ArrowUpRight: "M7 17L16.5 7.5M9 7H17V15", Mail: "M3 5H21V19H3ZM3 5L12 12.5L21 5", Calendar: "M4 5H20V20H4ZM4 10H20M8 3V7M16 3V7", Clock: circ(12, 12, 9) + "M12 7V12L15.5 14", Location: "M12 21C12 21 5 14.6 5 9.5A7 7 0 0 1 19 9.5C19 14.6 12 21 12 21Z" + circ(12, 9.5, 2.5), Question: circ(12, 12, 9) + "M9.5 9.5A2.5 2.5 0 1 1 12 12V13.5M12 16.5V17" };

  function outlinePath(str: string, wt: Weight, size: number, track: number, x: number, y: number, anchor: Anchor) {
    const f = fonts[wt], w = width(str, wt, size, track);
    let sx = anchor === "end" ? x - w : (anchor === "middle" ? x - w / 2 : x);
    const gs = f.stringToGlyphs(str), scale = size / f.unitsPerEm;
    let d = "";
    gs.forEach(function (g, i) { d += g.getPath(sx, y, size).toPathData(2); sx += (g.advanceWidth as number) * scale + track * size; if (gs[i + 1]) sx += f.getKerningValue(g, gs[i + 1]) * scale; });
    return d;
  }
  function width(str: string, wt: Weight, size: number, track: number) { return fonts[wt].getAdvanceWidth(str, size, { kerning: true }) + track * size * Math.max(0, str.length - 1); }
  function wrap(text: string, wt: Weight, size: number, track: number, maxW: number) {
    const out: string[] = [];
    String(text).split("\n").forEach(function (par) {
      let line = "";
      par.split(" ").forEach(function (w) { const t = line ? line + " " + w : w; if (line && width(t, wt, size, track) > maxW) { out.push(line); line = w; } else line = t; });
      out.push(line);
    });
    return out;
  }
  // Text block. Returns {h, w, svg(top)}; h = cap height of line 1 to baseline of the last line.
  function T(o: TextOpts): TextEl {
    const wt: Weight = o.wt || 600, size = o.size, track = o.track != null ? o.track : (wt === "mono" ? 0.06 : (wt === 600 ? -0.04 : (wt === 500 ? -0.02 : 0)));
    const lh = (o.lh || 1.15) * size, txt = o.caps ? String(o.text).toUpperCase() : String(o.text);
    const lines = wrap(txt, wt, size, track, o.maxW || 1e9), cap = size * 0.72;
    const w = Math.max(...lines.map(function (l) { return width(l, wt, size, track); }));
    return { h: cap + (lines.length - 1) * lh, w: w, lines: lines, svg: function (top: number) {
      const x = o.x, a: Anchor = o.anchor || "start";
      if (env.outline) return '<path fill="' + esc(o.fill) + '" d="' + lines.map(function (l, i) { return outlinePath(l, wt, size, track, x, top + cap + i * lh, a); }).join("") + '"/>';
      return "<text" + (o.id ? ' id="' + o.id + '"' : "") + ' x="' + r2(x) + '" y="' + r2(top + cap) + '" font-family="' + FAM[wt] + '" font-weight="' + (wt === "mono" ? 400 : wt) + '" font-size="' + r2(size) + '" letter-spacing="' + r2(track * size) + '" fill="' + esc(o.fill) + '"' + (a !== "start" ? ' text-anchor="' + a + '"' : "") + ">" +
        lines.map(function (l, i) { return '<tspan x="' + r2(x) + '"' + (i ? ' dy="' + r2(lh) + '"' : "") + ">" + esc(l) + "</tspan>"; }).join("") + "</text>";
    } };
  }
  function G<E extends El>(el: E, gap: number): E { el.gap = gap; return el; }
  function stackUp(items: El[], bottom: number) { let y = bottom; const out: string[] = []; for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; y -= it.h; out.unshift(it.svg(y)); if (i > 0) y -= (it.gap || 0); } return { svg: out.join(""), top: y }; }
  function stackDown(items: El[], top: number) { let y = top; const out: string[] = []; items.forEach(function (it, i) { if (i > 0) y += (it.gap || 0); out.push(it.svg(y)); y += it.h; }); return { svg: out.join(""), bottom: y }; }
  function GL(x: number, w: number, t: number, fill: string): El { return { h: t, svg: function (y: number) { return '<rect id="GROUND_LINE" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(t) + '" fill="' + esc(fill) + '"/>'; } }; }
  function SYMD(x: number, y: number, w: number) { const h = w * 0.8931; return "M" + r2(x + 0.191 * w) + " " + r2(y + h) + "A" + r2(w / 2) + " " + r2(w / 2) + " 0 1 1 " + r2(x + 0.809 * w) + " " + r2(y + h) + "Z"; }
  function SYM(x: number, y: number, w: number, fill: string, id?: string) { return '<path id="' + (id || "SYMBOL") + '" fill="' + esc(fill) + '" d="' + SYMD(x, y, w) + '"/>'; }
  function CROP(x: number, y: number, w: number, fill: string) { return SYM(x, y, w, fill, "CROP"); }
  function LOGOW(h: number) { return LOGO.w * h / LOGO.h; }
  function LG(x: number, y: number, h: number, fill: string) { const k = h / LOGO.h; return '<g id="LOGO" transform="translate(' + r2(x) + " " + r2(y) + ") scale(" + k.toFixed(5) + ')"><path fill="' + esc(fill) + '" d="' + LOGO.d + '"/></g>'; }
  function IMG(x: number, y: number, w: number, h: number, s: number) { return '<g id="IMAGE_PLACEHOLDER"><rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(h) + '" fill="' + C.st + '"/>' + T({ text: "Place image · " + Math.round(w) + " × " + Math.round(h), wt: "mono", size: 22 * s, fill: C.gr, x: x + w / 2, anchor: "middle", caps: true }).svg(y + h / 2 - 8 * s) + "</g>"; }
  function FRAME(x: number, y: number, w: number, s: number) { const h = w * 0.8931; return '<g id="SYMBOL_FRAME_IMAGE"><path fill="' + C.st + '" d="' + SYMD(x, y, w) + '"/>' + T({ text: "Place image in frame", wt: "mono", size: 22 * s, fill: C.gr, x: x + w / 2, anchor: "middle", caps: true }).svg(y + h * 0.55 - 8 * s) + "</g>"; }
  function ICON(name: string | undefined, x: number, y: number, size: number, stroke: string, id?: string) { return '<g id="' + (id || "ICON") + '" transform="translate(' + r2(x) + " " + r2(y) + ") scale(" + r2(size / 24 * 1000) / 1000 + ')"><path d="' + ICONS[name as string] + '" fill="none" stroke="' + esc(stroke) + '" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"/></g>'; }
  function BTN(x: number, label: string | undefined, s: number, bg: string, fg: string): BtnEl { const t = T({ text: label, wt: 500, size: 34 * s, fill: fg, x: x + 36 * s }); const ph = 26 * s; return { h: t.h + 2 * ph, w: t.w + 72 * s, svg: function (y: number) { return '<g id="BUTTON"><rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(t.w + 72 * s) + '" height="' + r2(t.h + 2 * ph) + '" fill="' + esc(bg) + '"/>' + t.svg(y + ph) + "</g>"; } }; }
  function BG(W: number, H: number, fill: string | undefined) { return fill ? '<rect id="BACKGROUND" width="' + W + '" height="' + H + '" fill="' + esc(fill) + '"/>' : ""; }
  function guide(rects: number[][]) { return '<g id="GUIDES_HIDDEN" display="none">' + rects.map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="#5F6E6A" fill-opacity="0.25" stroke="#5F6E6A" stroke-dasharray="8 8"/>'; }).join("") + "</g>"; }
  function label(text: string | undefined, s: number, fill: string, x: number, y: number, anchor?: Anchor) { return T({ text: text, wt: "mono", size: 24 * s, fill: fill, x: x, caps: true, id: "LABEL", anchor: anchor }).svg(y); }

  // ---- layouts for 1080-wide formats ----
  const L: Record<string, Layout> = {};
  L.statement = function (W, H, p) {
    const s = W / 1080, m = 96 * s, dark = !!p.dark, fg = dark ? C.iv : C.ch, lh = 58 * s, ly = H - m - lh, hs = (p.hs || 104) * s, maxW = W - 2 * m;
    const head = T({ text: p.head, size: hs, lh: 0.96, fill: fg, x: m, maxW: maxW, id: "HEADLINE" });
    const items: El[] = [head, G(GL(m, head.w * 0.618, hs * 0.06, fg), hs * 0.34)];
    if (p.body) items.push(G(T({ text: p.body, wt: 400, size: 36 * s, lh: 1.4, fill: dark ? C.lt : C.gr, x: m, maxW: Math.min(maxW, 820 * s), id: "BODY" }), 48 * s));
    let out = BG(W, H, dark ? C.ch : (p.bg || C.iv));
    if (p.crop) out += CROP(0.407 * W, -0.222 * W, 0.833 * W, C.sl);
    if (p.label) out += label(p.label, s, dark ? C.lb : C.ash, m, m);
    if (p.page) out += label(p.page, s, dark ? C.lb : C.ash, W - m, m, "end");
    return out + stackUp(items, ly - 120 * s).svg + LG(m, ly, lh, fg);
  };
  L.image = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, ih = p.imgH || Math.round(H * 0.5), hs = (p.hs || 76) * s;
    const head = T({ text: p.head, size: hs, lh: 0.98, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    let out = BG(W, H, C.iv) + IMG(0, 0, W, ih, s);
    if (p.label) out += label(p.label, s, C.ash, m, ih + 64 * s);
    return out + stackUp([head, G(GL(m, head.w * 0.618, hs * 0.06, C.ch), hs * 0.34)], ly - 96 * s).svg + LG(m, ly, lh, C.ch);
  };
  L.frame = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, hs = (p.hs || 80) * s, fw = (p.fw || 0.46) * W;
    const head = T({ text: p.head, size: hs, lh: 0.98, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    let out = BG(W, H, C.iv) + FRAME(W - m - fw, m, fw, s);
    if (p.label) out += label(p.label, s, C.ash, m, m);
    return out + stackUp([head, G(GL(m, head.w * 0.618, hs * 0.06, C.ch), hs * 0.34)], ly - 110 * s).svg + LG(m, ly, lh, C.ch);
  };
  L.number = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, ns = (p.ns || 280) * s;
    const num = T({ text: p.num, size: ns, lh: 0.8, track: -0.05, fill: C.ch, x: m, id: "NUMBER" });
    const body = T({ text: p.body, wt: 500, size: 48 * s, lh: 1.15, fill: C.ch, x: m, maxW: 820 * s, id: "BODY" });
    let out = BG(W, H, p.bg || C.wh) + label(p.label, s, C.ash, m, m);
    out += stackUp([num, G(GL(m, Math.max(num.w, body.w) * 0.618, ns * 0.03, C.ch), 56 * s), G(body, 56 * s)], ly - 120 * s).svg + LG(m, ly, lh, C.ch);
    if (p.attr) out += T({ text: p.attr, wt: 400, size: 26 * s, fill: C.ash, x: W - m, anchor: "end", id: "ATTRIBUTION" }).svg(ly + lh - 26 * s * 0.72);
    return out;
  };
  L.quote = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, qs = (p.qs || 66) * s;
    const q = T({ text: p.quote, wt: 500, size: qs, lh: 1.12, fill: C.ch, x: m, maxW: W - 2 * m, id: "QUOTE" });
    const items: El[] = [q, G(GL(m, q.w * 0.618, qs * 0.06, C.ch), 48 * s)];
    if (p.attr) items.push(G(T({ text: p.attr, wt: 400, size: 30 * s, lh: 1.4, fill: C.gr, x: p.photo ? m + 150 * s : m, maxW: W - 2 * m - 150 * s, id: "ATTRIBUTION" }), 56 * s));
    let out = BG(W, H, p.bg || C.iv) + label(p.label, s, C.ash, m, m);
    const st = stackUp(items, ly - 120 * s); out += st.svg;
    if (p.photo) { const a = items[items.length - 1]; out += IMG(m, ly - 120 * s - a.h / 2 - 60 * s, 120 * s, 120 * s, 0.4); }
    return out + LG(m, ly, lh, C.ch);
  };
  L.list = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh;
    const items: El[] = [T({ text: p.head, size: 72 * s, lh: 1, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" })];
    (p.rows as string[]).forEach(function (r, i) {
      items.push(G({ h: 3 * s, svg: function (y: number) { return '<rect x="' + r2(m) + '" y="' + r2(y) + '" width="' + r2(W - 2 * m) + '" height="' + r2(3 * s) + '" fill="' + C.ch + '"/>'; } }, i ? 44 * s : 72 * s));
      const t = T({ text: r, wt: 400, size: 36 * s, lh: 1.35, fill: C.ch, x: m + 96 * s, maxW: W - 2 * m - 96 * s, id: "ROW_" + (i + 1) });
      const n = T({ text: String(i + 1).padStart(2, "0"), wt: "mono", size: 28 * s, fill: C.ash, x: m });
      items.push(G({ h: t.h, svg: function (y: number) { return n.svg(y + (t.lines.length ? 4 * s : 0)) + t.svg(y); } }, 36 * s));
    });
    let out = BG(W, H, p.bg || C.iv) + label(p.label, s, C.ash, m, m);
    if (p.page) out += label(p.page, s, C.ash, W - m, m, "end");
    return out + stackDown(items, m + 150 * s).svg + (p.symbol ? SYM(m, ly, lh / 0.8931, C.ch) : LG(m, ly, lh, C.ch));
  };
  L.step = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, hs = (p.hs || 84) * s, bg = p.bg || C.wh;
    const head = T({ text: p.head, size: hs, lh: 0.98, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    const items: El[] = [head, G(GL(m, head.w * 0.618, hs * 0.06, C.ch), hs * 0.34)];
    if (p.body) items.push(G(T({ text: p.body, wt: 400, size: 36 * s, lh: 1.4, fill: C.gr, x: m, maxW: 840 * s, id: "BODY" }), 48 * s));
    let out = BG(W, H, bg);
    let top = m;
    if (p.img) { out += IMG(0, 0, W, p.img as number, s); top = (p.img as number) + 64 * s; }
    if (p.label) out += label(p.label, s, C.ash, m, top);
    if (p.page) out += label(p.page, s, C.ash, W - m, top, "end");
    return out + stackUp(items, ly - 140 * s).svg + SYM(m, ly, lh / 0.8931, C.ch);
  };
  L.story = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, top = 250, bot = H - 340, dark = !!p.dark, fg = dark ? C.iv : C.ch, hs = (p.hs || 112) * s, maxW = W - 2 * m - (p.rightSafe || 0);
    const bg = dark ? C.ch : (p.bg || C.iv);
    let out = BG(W, H, bg);
    if (p.crop) out += CROP(0.45 * W, 300, 0.72 * W, C.sl);
    if (p.img) out += IMG(0, 0, W, p.img as number, s);
    let bottom = bot;
    if (p.btn) { const b = BTN(m, p.btn, s, dark ? C.iv : C.ch, dark ? C.ch : C.iv); out += b.svg(bot - b.h); bottom = bot - b.h - 96 * s; }
    const head = p.quote ? T({ text: p.quote, wt: 500, size: (p.qs || 68) * s, lh: 1.12, fill: fg, x: m, maxW: maxW, id: "QUOTE" }) : T({ text: p.head, size: hs, lh: 0.95, fill: fg, x: m, maxW: maxW, id: "HEADLINE" });
    const items: El[] = [head, G(GL(m, head.w * 0.618, head.lines ? (p.quote ? (p.qs || 68) : (p.hs || 112)) * s * 0.06 : 6, fg), 40 * s)];
    if (p.body) items.push(G(T({ text: p.body, wt: 400, size: 38 * s, lh: 1.4, fill: dark ? C.lt : C.gr, x: m, maxW: Math.min(maxW, 840 * s), id: "BODY" }), 48 * s));
    out += p.atTop ? stackDown(items, top + lh + 150 * s).svg : stackUp(items, bottom).svg;
    out += p.img ? "" : LG(m, top, lh, fg);
    if (p.img) out += LG(m, (p.img as number) + 64 * s, lh, fg);
    if (p.label) out += label(p.label, s, dark ? C.lb : C.ash, W - m, top + lh - 24 * 0.72 * s, "end");
    const g = [[0, 0, W, top], [0, bot, W, H - bot]];
    if (p.sticker) g.push([m, H * 0.5, W - 2 * m, H * 0.25]);
    if (p.rightSafe) g.push([W - p.rightSafe, top, p.rightSafe, bot - top]);
    return out + guide(g);
  };
  L.reelCover = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, gt = (H - W * 4 / 3) / 2, gb = H - gt, hs = (p.hs || 120) * s;
    const head = T({ text: p.head, size: hs, lh: 0.94, fill: C.iv, x: m, maxW: W - 2 * m - (p.rightSafe || 0), id: "HEADLINE" });
    let out = BG(W, H, C.ch) + CROP(0.38 * W, gt - 0.12 * W, 0.86 * W, C.sl);
    if (p.label) out += label(p.label, s, C.lb, m, gt + m);
    out += stackUp([head, G(GL(m, head.w * 0.618, hs * 0.06, C.iv), hs * 0.34)], gb - m - lh - 110 * s).svg + LG(m, gb - m - lh, lh, C.iv);
    return out + guide([[0, gt, W, gb - gt]]);
  };
  L.overlay = function (W, H, p) {
    const s = W / 1080, m = 96 * s, rs = p.rightSafe || 0, bot = H - 340;
    const t = T({ text: p.caption, wt: 500, size: 46 * s, lh: 1.2, fill: C.iv, x: m + 36 * s, maxW: W - 2 * m - rs - 72 * s, id: "CAPTION" });
    const bh = t.h + 72 * s, bw = t.w + 72 * s, by = bot - bh;
    let out = SYM(m, 250, 70 * s, C.iv, "SYMBOL_WATERMARK");
    out += '<g id="CAPTION_BAR"><rect x="' + r2(m) + '" y="' + r2(by) + '" width="' + r2(bw) + '" height="' + r2(bh) + '" fill="' + C.ch + '"/>' + t.svg(by + 36 * s) + "</g>";
    if (p.kicker) out += label(p.kicker, s, C.iv, m, by - 60 * s);
    return out + guide([[0, 0, W, 250], [0, bot, W, H - bot]].concat(rs ? [[W - rs, 250, rs, bot - 250]] : []));
  };
  L.endScreen = function (W, H, p) {
    const s = W / 1080, lh = 90 * s, cx = W / 2;
    const head = T({ text: p.head, size: 84 * s, lh: 1, fill: C.iv, x: cx, anchor: "middle", maxW: W - 220 * s, id: "HEADLINE" });
    const handle = T({ text: p.handle, wt: "mono", size: 34 * s, fill: C.lb, x: cx, anchor: "middle", id: "HANDLE" });
    const ly = H * 0.5 - 260 * s;
    return BG(W, H, C.ch) + LG(cx - LOGOW(lh) / 2, ly, lh, C.iv) + stackDown([head, G(handle, 70 * s)], ly + lh + 150 * s).svg + guide([[0, 0, W, 250], [0, H - 340, W, 340]]);
  };
  L.highlight = function (W, H, p) { const z = p.z || 340; return BG(W, H, C.ch) + ICON(p.icon, (W - z) / 2, (H - z) / 2, z, C.iv) + guide([[(W - 1080) / 2, (H - 1080) / 2, 1080, 1080]]); };
  L.icon = function (W, H, p) { const z = p.z || 440; return ICON(p.icon, (W - z) / 2, (H - z) / 2, z, p.stroke || C.iv); };
  L.event = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh;
    const day = T({ text: p.day, size: 240 * s, lh: 0.8, track: -0.05, fill: C.ch, x: m, id: "DATE_DAY" });
    const mon = T({ text: p.month, wt: "mono", size: 36 * s, fill: C.ch, x: m + day.w + 36 * s, caps: true, id: "DATE_MONTH" });
    const title = T({ text: p.head, size: 72 * s, lh: 1, fill: C.ch, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    const rows = (p.rows as string[][]).map(function (r) { const t = T({ text: r[1], wt: 400, size: 34 * s, fill: C.ch, x: m + 64 * s, id: "DETAIL" }); return G({ h: 40 * s, svg: function (y: number) { return ICON(r[0], m, y, 40 * s, C.ch) + t.svg(y + 6 * s); } }, 28 * s); });
    const btn = BTN(m, p.btn, s, C.ch, C.iv);
    const out = BG(W, H, C.iv) + label(p.label, s, C.ash, m, m);
    const st = stackDown(([{ h: day.h, svg: function (y: number) { return day.svg(y) + mon.svg(y + day.h - 36 * s * 0.72); } }, G(GL(m, 380 * s, 6 * s, C.ch), 56 * s), G(title, 64 * s)] as El[]).concat(rows.map(function (r, i) { return G(r, i ? 28 * s : 64 * s); })).concat([G(btn, 72 * s)]), m + 140 * s);
    return out + st.svg + LG(m, ly, lh, C.ch);
  };
  L.offer = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh;
    const big = T({ text: p.num, size: 260 * s, lh: 0.8, track: -0.05, fill: C.iv, x: m, id: "OFFER_VALUE" });
    const head = T({ text: p.head, size: 72 * s, lh: 1, fill: C.iv, x: m, maxW: W - 2 * m, id: "HEADLINE" });
    const terms = T({ text: p.terms, wt: 400, size: 26 * s, lh: 1.4, fill: C.lt, x: m, maxW: 760 * s, id: "TERMS" });
    const btn = BTN(m, p.btn, s, C.iv, C.ch);
    const out = BG(W, H, C.ch) + CROP(0.58 * W, -0.3 * W, 0.6 * W, C.sl) + label(p.label, s, C.lb, m, m);
    return out + stackUp([big, G(head, 64 * s), G(GL(m, head.w * 0.618, 72 * s * 0.06, C.iv), 40 * s), G(btn, 64 * s), G(terms, 48 * s)], ly - 110 * s).svg + LG(m, ly, lh, C.iv);
  };
  L.faq = function (W, H, p) {
    const s = W / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh;
    const q = T({ text: p.q, size: 84 * s, lh: 0.98, fill: C.ch, x: m, maxW: W - 2 * m, id: "QUESTION" });
    const a = T({ text: p.a, wt: 400, size: 40 * s, lh: 1.4, fill: C.gr, x: m, maxW: 860 * s, id: "ANSWER" });
    const out = BG(W, H, C.iv) + label(p.label, s, C.ash, m, m) + ICON("Question", W - m - 64 * s, m - 12 * s, 64 * s, C.ch);
    return out + stackUp([q, G(GL(m, q.w * 0.618, 84 * s * 0.06, C.ch), 84 * s * 0.34), G(a, 56 * s)], ly - 120 * s).svg + LG(m, ly, lh, C.ch);
  };

  // ---- normal everyday posts (Instagram, TikTok, Twitter/X, Facebook, LinkedIn) ----
  L.post = function (W, H, p) {
    const s = Math.min(W, 1080) / 1080, m = 96 * s, lh = 58 * s, ly = H - m - lh, dark = !!p.dark;
    const fg = p.fg || (dark ? C.iv : C.ch), hs = (p.hs || (W >= H ? 84 : 96)) * s, maxW = W - 2 * m;
    const head = T({ text: p.head, size: hs, lh: 0.98, fill: fg, x: m, maxW: maxW, id: "HEADLINE" });
    const items: El[] = [head, G(GL(m, head.w * 0.618, hs * 0.06, fg), hs * 0.34)];
    if (p.body) items.push(G(T({ text: p.body, wt: 400, size: 36 * s, lh: 1.4, fill: p.fg2 || (dark ? C.lt : C.gr), x: m, maxW: Math.min(maxW, 840 * s), id: "BODY" }), 48 * s));
    let out = BG(W, H, p.bg || (dark ? C.ch : C.iv));
    if (p.label) out += label(p.label, s, p.mut || (dark ? C.lb : C.ash), m, m);
    if (p.handle) out += T({ text: p.handle, wt: "mono", size: 26 * s, fill: p.mut || (dark ? C.lb : C.ash), x: W - m, anchor: "end", id: "HANDLE" }).svg(m - 24 * s * 0.28);
    return out + stackUp(items, ly - 110 * s).svg + LG(m, ly, lh, fg);
  };

  // ---- landscape and banner layouts ----
  L.link = function (W, H, p) {
    const s = H / 630, m = 64 * s, lw = W * 0.6, lh = 40 * s, dark = !!p.dark, fg = dark ? C.iv : C.ch, hs = (p.hs || 58) * s;
    const head = T({ text: p.head, size: hs, lh: 1, fill: fg, x: m, maxW: lw - 2 * m, id: "HEADLINE" });
    let out = BG(W, H, dark ? C.ch : C.iv);
    if (dark) out += CROP(W - 0.62 * 560 * s, (H - 500 * s) / 2, 560 * s, C.sl);
    else out += '<rect id="PANEL" x="' + r2(lw) + '" y="0" width="' + r2(W - lw) + '" height="' + H + '" fill="' + C.ch + '"/>' + CROP(W - 0.75 * 480 * s, (H - 429 * s) / 2, 480 * s, C.iv);
    out += T({ text: p.label, wt: "mono", size: 18 * s, fill: dark ? C.lb : C.ash, x: m, caps: true, id: "LABEL" }).svg(m);
    return out + stackUp([head, G(GL(m, head.w * 0.618, hs * 0.06, fg), hs * 0.36)], H - m - lh - 64 * s).svg + LG(m, H - m - lh, lh, fg);
  };
  L.fbCover = function (W, H, p) {
    const s = H / 630, t = T({ text: p.head, size: 72 * s, lh: 1, fill: C.iv, x: W * 0.34, maxW: W * 0.5, id: "TAGLINE" }), u = T({ text: p.sub, wt: "mono", size: 26 * s, fill: C.lb, x: W * 0.34, caps: true, id: "SUBLINE" });
    return BG(W, H, C.ch) + CROP(W - 560 * s, -150 * s, 820 * s, C.sl) + stackDown([t, G(u, 48 * s)], (H - t.h - u.h - 48 * s) / 2).svg;
  };
  L.liBanner = function (W, H, p) {
    const t = T({ text: p.head, wt: 500, size: 34, fill: C.iv, x: W - 56, anchor: "end", id: "TAGLINE" });
    return BG(W, H, C.ch) + CROP(300, -60, 260, C.sl) + t.svg((H - t.h) / 2);
  };
  L.ytBanner = function (W, H, p) {
    const sw = 1546, sh = 423, sx = (W - sw) / 2, sy = (H - sh) / 2, lh = 104;
    const t = T({ text: p.head, wt: 500, size: 58, fill: C.iv, x: sx + sw - 40, anchor: "end", id: "TAGLINE" });
    return BG(W, H, C.ch) + CROP(sx + sw + 60, -200, 1100, C.sl) + LG(sx + 40, sy + (sh - lh) / 2, lh, C.iv) + t.svg(sy + (sh - t.h) / 2) + guide([[sx, sy, sw, sh]]);
  };
  L.thumb = function (W, H, p) {
    const s = H / 720, m = 64 * s, lh = 44 * s;
    if (p.img) {
      const pw = W * 0.45, px = W - pw;
      const h1 = T({ text: p.head, size: 104 * s, lh: 0.94, fill: C.ch, x: px + m, maxW: pw - 2 * m, id: "HEADLINE" });
      return BG(W, H, C.iv) + IMG(0, 0, px, H, s) + stackUp([h1, G(GL(px + m, h1.w * 0.618, 104 * s * 0.06, C.ch), 36 * s)], H - m - lh - 56 * s).svg + LG(px + m, H - m - lh, lh, C.ch);
    }
    const h = T({ text: p.head, size: 150 * s, lh: 0.92, fill: C.iv, x: m, maxW: W * 0.6, id: "HEADLINE" });
    return BG(W, H, C.ch) + CROP(W * 0.7, -H * 0.2, W * 0.48, C.sl) + LG(m, m, lh, C.iv) + stackUp([h, G(GL(m, h.w * 0.618, 150 * s * 0.06, C.iv), 40 * s)], H - m - 20 * s).svg;
  };
  L.ytEnd = function (W, H, p) {
    const m = 120, lh = 64;
    const head = T({ text: p.head, size: 76, lh: 1, fill: C.iv, x: m, maxW: 700, id: "HEADLINE" });
    let out = BG(W, H, C.ch) + label(p.label, 1, C.lb, m, m);
    out += stackUp([head, G(GL(m, head.w * 0.618, 76 * 0.06, C.iv), 30)], H - m - lh - 100).svg + LG(m, H - m - lh, lh, C.iv);
    out += '<g id="END_SCREEN_ZONES"><rect x="980" y="150" width="820" height="461" fill="' + C.zone + '"/><circle cx="1130" cy="790" r="150" fill="' + C.zone + '"/></g>';
    return out;
  };

  function svgDoc(W: number, H: number, title: string, body: string) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '"><title>' + esc(title) + "</title><desc>Hary social template. Fonts: Instrument Sans 400/500/600, JetBrains Mono 400. Edit text layers; replace IMAGE_PLACEHOLDER; GUIDES_HIDDEN shows safe zones.</desc>" + body + "</svg>"; }
  function build(t: ArtTemplate) { return svgDoc(t.W, t.H, t.title, L[t.kind](t.W, t.H, t.p)); }

  // ---- template list ----
  const SM = "06_SOCIAL_MEDIA_ASSETS/", IG = SM + "01_INSTAGRAM/", FB = SM + "02_FACEBOOK/", LI = SM + "03_LINKEDIN/", TT = SM + "04_TIKTOK/", YT = SM + "05_YOUTUBE/", GE = SM + "06_GENERAL_SOCIAL_TEMPLATES/";
  const CLOSE: Params = { head: "Have a business problem? Talk to Hary.", body: "[hary.com]", dark: true };
  const X: ArtTemplate[] = [];
  function A(dir: string, name: string, W: number, H: number, kind: string, p: Params, use: string) { X.push({ dir: dir, file: "HARY_" + name + "_v01", W: W, H: H, kind: kind, p: p, title: "Hary · " + name.replace(/_/g, " "), use: use }); }
  const sq = IG + "01_FEED_POSTS/Square_Post_1080x1080", pt = IG + "01_FEED_POSTS/Portrait_Post_1080x1350";
  A(sq, "IG_Square_Statement", 1080, 1080, "statement", { label: "How we work", head: "Most businesses don't need more tools. They need the right two." }, "Feed post: one statement");
  A(sq, "IG_Square_Crop", 1080, 1080, "statement", { dark: true, crop: true, head: "Know what matters. Then make it work." }, "Feed post: dark, with the Crop");
  A(sq, "IG_Square_Image", 1080, 1080, "image", { imgH: 560, label: "[Service name]", head: "We look at how you work before we suggest anything.", hs: 64 }, "Feed post: photo and headline");
  A(sq, "IG_Square_Proof", 1080, 1080, "number", { label: "Client result · [Sector]", num: "[40%]", body: "less spent on software in the first year.", attr: "[Client name, role]", ns: 240 }, "Feed post: one result");
  A(pt, "IG_Portrait_Statement", 1080, 1350, "statement", { label: "How we work", head: "We'll tell you if you don't need it.", body: "Every recommendation starts with what you already have." }, "Feed post: statement and body");
  A(pt, "IG_Portrait_Crop", 1080, 1350, "statement", { dark: true, crop: true, label: "[Topic]", head: "Fewer tools. Better results.", body: "[One supporting sentence.]" }, "Feed post: dark, with the Crop");
  A(pt, "IG_Portrait_Image", 1080, 1350, "image", { imgH: 700, label: "[Service name]", head: "One clear plan, written for your business." }, "Feed post: photo and headline");
  A(pt, "IG_Portrait_Frame", 1080, 1350, "frame", { label: "[Client story]", head: "We start with what you already have.", fw: 0.56 }, "Feed post: Symbol Frame photo");
  const cr = IG + "02_CAROUSELS/";
  A(cr + "Educational_Carousel", "IG_Carousel_Educational_01_Cover", 1080, 1350, "statement", { dark: true, crop: true, label: "Guide · 3 questions", head: "Before you buy another tool, ask this." }, "Slide 1: cover");
  A(cr + "Educational_Carousel", "IG_Carousel_Educational_02_Step", 1080, 1350, "step", { bg: C.iv, label: "Question 01", page: "2 / 5", head: "What problem does it solve that nothing you own already does?", body: "If you can't name one in a sentence, you probably don't need it yet." }, "Slides 2–4: one point each; duplicate as needed");
  A(cr + "Educational_Carousel", "IG_Carousel_Educational_03_Close", 1080, 1350, "statement", Object.assign({ label: "5 / 5" }, CLOSE), "Last slide: call to action");
  A(cr + "Promotional_Carousel", "IG_Carousel_Promotional_01_Cover", 1080, 1350, "image", { imgH: 700, label: "[Service name]", head: "[Service]: one clear plan in two weeks." }, "Slide 1: cover");
  A(cr + "Promotional_Carousel", "IG_Carousel_Promotional_02_Benefit", 1080, 1350, "step", { label: "What you get", page: "2 / 4", head: "A written recommendation, not a menu of options.", body: "[Benefit detail in one or two sentences.]" }, "Middle slides: one benefit each");
  A(cr + "Promotional_Carousel", "IG_Carousel_Promotional_03_Close", 1080, 1350, "statement", { dark: true, label: "4 / 4", head: "Book a 30-minute business review.", body: "[hary.com/review]" }, "Last slide: offer and link");
  A(cr + "Informational_Carousel", "IG_Carousel_Informational_01_Cover", 1080, 1350, "statement", { label: "What we see", head: "Three patterns in most growing businesses." }, "Slide 1: cover");
  A(cr + "Informational_Carousel", "IG_Carousel_Informational_02_List", 1080, 1350, "list", { label: "Patterns", page: "2 / 3", head: "What we find, again and again.", rows: ["Tools bought for one problem, used for none.", "Data in five places, decisions in none.", "Processes that grew without being designed."], symbol: true }, "Middle slides: a short list");
  A(cr + "Informational_Carousel", "IG_Carousel_Informational_03_Close", 1080, 1350, "statement", Object.assign({ label: "3 / 3" }, CLOSE), "Last slide: call to action");
  A(cr + "Storytelling_Carousel", "IG_Carousel_Storytelling_01_Cover", 1080, 1350, "frame", { label: "Client story", head: "How [Client] went from five tools to two.", fw: 0.56 }, "Slide 1: cover");
  A(cr + "Storytelling_Carousel", "IG_Carousel_Storytelling_02_Chapter", 1080, 1350, "step", { img: 640, label: "Chapter 02 · The problem", page: "2 / 5", head: "[What was going wrong, in one sentence.]", body: "[Two sentences of context.]", hs: 64 }, "Middle slides: one chapter each");
  A(cr + "Storytelling_Carousel", "IG_Carousel_Storytelling_03_Close", 1080, 1350, "statement", { dark: true, label: "5 / 5", head: "The result: [outcome in one line].", body: "Talk to Hary · [hary.com]" }, "Last slide: result and call to action");
  const stv = IG + "03_STORIES/";
  A(stv + "Announcements", "IG_Story_Announcement", 1080, 1920, "story", { label: "News", head: "We're opening [new service] in [Month].", body: "[One sentence on who it is for.]" }, "Story: announcement");
  A(stv + "Promotions", "IG_Story_Promotion", 1080, 1920, "story", { dark: true, crop: true, label: "This month", head: "Free 30-minute business review.", btn: "Book: [hary.com/review]" }, "Story: promotion with link");
  A(stv + "Testimonials", "IG_Story_Testimonial", 1080, 1920, "story", { bg: C.wh, label: "Client", quote: "“They told us what not to buy. That saved us more than anything.”", body: "[Name, role, company]" }, "Story: client quote");
  A(stv + "Questions_and_Polls", "IG_Story_Question_Poll", 1080, 1920, "story", { label: "Question", head: "Which takes most of your week?", atTop: true, sticker: true }, "Story: leave the lower half for a poll or question sticker");
  A(stv + "General_Stories", "IG_Story_General", 1080, 1920, "story", { img: 1000, head: "[Headline for the story]", hs: 96 }, "Story: photo and headline");
  const rl = IG + "04_REELS/";
  A(rl + "Reel_Covers", "IG_Reel_Cover", 1080, 1920, "reelCover", { label: "Video · [Topic]", head: "3 signs you have too many tools." }, "Reel cover; content kept inside the 3:4 grid crop");
  A(rl + "Video_Overlays", "IG_Reel_Overlay", 1080, 1920, "overlay", { kicker: "Point 01", caption: "[Key point on screen, one line]" }, "Transparent overlay: watermark and caption bar");
  A(rl + "End_Screens", "IG_Reel_End_Screen", 1080, 1920, "endScreen", { head: "Follow for clear, practical business advice.", handle: "[@hary]" }, "Last 2–3 seconds of a reel");
  const hl = IG + "05_HIGHLIGHTS/";
  [["About", "User"], ["Services", "Check"], ["Guides", "Document"], ["Results", "ArrowUpRight"], ["FAQ", "Question"], ["Contact", "Mail"]].forEach(function (h) {
    A(hl + "Highlight_Covers", "IG_Highlight_" + h[0], 1080, 1920, "highlight", { icon: h[1] }, "Highlight cover: " + h[0]);
    A(hl + "Highlight_Icon_Set", "IG_Highlight_Icon_" + h[0], 1080, 1080, "icon", { icon: h[1] }, "Ivory icon, transparent: " + h[0]);
  });
  A(FB + "Feed_Posts", "FB_Feed_Portrait_Statement", 1080, 1350, "statement", { label: "How we work", head: "Good advice is only half the job. We make it work." }, "Feed post 4:5");
  A(FB + "Feed_Posts", "FB_Feed_Link_1200x630", 1200, 630, "link", { label: "Article", head: "Three signs your business has too many tools." }, "Link preview image");
  A(FB + "Cover_Banners", "FB_Page_Cover_1702x630", 1702, 630, "fbCover", { head: "Build without the unnecessary.", sub: "Talk to Hary · [hary.com]" }, "Page cover at 2× 851 × 315; profile picture carries the symbol");
  A(FB + "Stories", "FB_Story_General", 1080, 1920, "story", { label: "[Topic]", head: "Know what matters. Then make it work.", dark: true, crop: true, btn: "Learn more" }, "Story");
  A(FB + "Promotional_Graphics", "FB_Promo_Offer", 1080, 1080, "offer", { label: "Offer", num: "[20%]", head: "off your first business review.", btn: "Book: [hary.com/review]", terms: "[Terms: valid until DD/MM/YYYY. One per business.]" }, "Promotion graphic");
  A(LI + "Company_Posts", "LI_Post_Portrait_Statement", 1080, 1350, "statement", { label: "Perspective", head: "Most decisions about tools are really decisions about process.", body: "[Two sentences that support the point.]", hs: 88 }, "Company post 4:5");
  A(LI + "Company_Posts", "LI_Post_Link_1200x627", 1200, 627, "link", { label: "Article", head: "How to choose a tool in three steps." }, "Link preview image");
  A(LI + "Company_Banner", "LI_Company_Banner_1128x191", 1128, 191, "liBanner", { head: "Build without the unnecessary." }, "Company page cover; left side stays clear for the page logo");
  A(LI + "Professional_Carousels", "LI_Carousel_01_Cover", 1080, 1350, "statement", { bg: C.wh, label: "Report · [Month YYYY]", head: "What we learned from [40] business reviews.", body: "[Author name, role]", hs: 92 }, "Document carousel: cover (export the set as PDF)");
  A(LI + "Professional_Carousels", "LI_Carousel_02_Finding", 1080, 1350, "step", { label: "Finding 01", page: "2 / 6", head: "[The finding, stated as a clear point.]", body: "[Evidence in one or two sentences.]" }, "Document carousel: one finding per page");
  A(LI + "Professional_Carousels", "LI_Carousel_03_Close", 1080, 1350, "statement", Object.assign({ label: "6 / 6" }, CLOSE), "Document carousel: close");
  A(LI + "Corporate_Announcements", "LI_Announcement_1200x627", 1200, 627, "link", { dark: true, label: "Announcement", head: "Hary is now working with [Partner].", hs: 62 }, "Company announcement");
  A(TT + "Video_Covers", "TT_Video_Cover", 1080, 1920, "reelCover", { label: "Video · [Topic]", head: "Stop buying tools. Start here.", rightSafe: 120 }, "Video cover; right side kept clear of TikTok controls");
  A(TT + "Video_Overlays", "TT_Video_Overlay", 1080, 1920, "overlay", { kicker: "Tip 01", caption: "[Key point on screen, one line]", rightSafe: 140 }, "Transparent overlay");
  A(TT + "Branded_End_Screens", "TT_End_Screen", 1080, 1920, "endScreen", { head: "Follow for clear, practical business advice.", handle: "[@hary]" }, "Last 2–3 seconds of a video");
  A(YT + "Channel_Banner", "YT_Channel_Banner_2560x1440", 2560, 1440, "ytBanner", { head: "Build without the unnecessary." }, "Channel banner; logo and text inside the 1546 × 423 safe area");
  A(YT + "Video_Thumbnails", "YT_Thumbnail_Statement", 1280, 720, "thumb", { head: "Too many tools?" }, "Thumbnail: dark statement");
  A(YT + "Video_Thumbnails", "YT_Thumbnail_Image", 1280, 720, "thumb", { img: true, head: "Fix this first." }, "Thumbnail: photo and headline");
  A(YT + "Video_End_Screens", "YT_End_Screen_1920x1080", 1920, 1080, "ytEnd", { label: "Watch next", head: "Keep going: practical advice for your business." }, "End screen; zones sit under YouTube video and subscribe elements");
  A(GE + "Brand_Introduction", "GEN_Brand_Introduction", 1080, 1350, "frame", { label: "Meet Hary", head: "We help businesses know what they need, and make it work.", fw: 0.5, hs: 72 }, "Introduce Hary");
  A(GE + "Product_and_Service_Promotion", "GEN_Service_Promotion", 1080, 1350, "image", { imgH: 700, label: "[Service name]", head: "[Service name]: [the outcome in one line]." }, "Promote one service");
  A(GE + "Educational_Content", "GEN_Educational", 1080, 1350, "list", { label: "Guide", head: "How to choose a tool in three steps.", rows: ["Name the problem in one sentence.", "Check what you already own.", "Trial one option for two weeks."] }, "Teach one thing");
  A(GE + "Customer_Testimonials", "GEN_Testimonial", 1080, 1350, "quote", { label: "Client", quote: "“[Short quote from the client, in their own words.]”", attr: "[Name], [role]\n[Company]", photo: true, qs: 72 }, "Client quote with portrait");
  A(GE + "Customer_Reviews", "GEN_Review", 1080, 1350, "number", { label: "[Platform] review", num: "[5/5]", body: "“[Review text, one or two sentences.]”", attr: "[Reviewer name]", ns: 240 }, "Public review");
  A(GE + "Announcements", "GEN_Announcement", 1080, 1350, "statement", { dark: true, crop: true, label: "Announcement", head: "[The announcement, in one line.]", body: "[Date, and one sentence of detail.]" }, "Announcement");
  A(GE + "Special_Offers", "GEN_Special_Offer", 1080, 1350, "offer", { label: "Offer · ends [DD/MM]", num: "[20%]", head: "off your first business review.", btn: "Book: [hary.com/review]", terms: "[Terms: valid until DD/MM/YYYY. One per business.]" }, "Time-limited offer");
  A(GE + "Quotes_and_Inspiration", "GEN_Quote", 1080, 1350, "quote", { label: "Principle", quote: "If it can’t be explained simply, it isn’t understood yet.", qs: 84 }, "A principle or short quote");
  A(GE + "Events", "GEN_Event", 1080, 1350, "event", { label: "Event", day: "[14]", month: "[Nov 2026]", head: "[Event title: one clear promise.]", rows: [["Clock", "[18:00–19:30]"], ["Location", "[Venue, City] or Online"]], btn: "Register: [link]" }, "Event or webinar");
  A(GE + "FAQs", "GEN_FAQ", 1080, 1350, "faq", { label: "FAQ", q: "Do you sell software?", a: "No. We recommend what fits, including tools you already have." }, "One question, one answer");
  A(GE + "Company_Milestones", "GEN_Milestone", 1080, 1350, "number", { bg: C.iv, label: "Milestone", num: "[100]", body: "businesses helped since [year]. Thank you.", ns: 300 }, "Company milestone");

  // ---- normal everyday posts, per platform ----
  const TW = SM + "08_X_TWITTER/", NP = "Normal_Posts";
  A(sq, "IG_Normal_Post_Square", 1080, 1080, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]" }, "Instagram: normal square feed post");
  A(pt, "IG_Normal_Post_Portrait", 1080, 1350, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]", hs: 100 }, "Instagram: normal portrait feed post (4:5)");
  A(TT + NP, "TT_Normal_Post_1080x1920", 1080, 1920, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]", hs: 104 }, "TikTok: normal photo-mode post (9:16)");
  A(TW + NP, "TW_Normal_Post_Square_1080x1080", 1080, 1080, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]" }, "X (Twitter): normal square post");
  A(TW + NP, "TW_Normal_Post_Landscape_1600x900", 1600, 900, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]", hs: 76 }, "X (Twitter): normal landscape post (16:9)");
  A(FB + "Feed_Posts", "FB_Normal_Post_Square", 1080, 1080, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]" }, "Facebook: normal square feed post");
  A(FB + "Feed_Posts", "FB_Normal_Post_Portrait", 1080, 1350, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]", hs: 100 }, "Facebook: normal portrait feed post (4:5)");
  A(LI + "Company_Posts", "LI_Normal_Post_Square", 1080, 1080, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]" }, "LinkedIn: normal square post");
  A(LI + "Company_Posts", "LI_Normal_Post_Portrait_1200x627", 1200, 627, "post", { label: "[Topic]", head: "[Your everyday post: one clear line.]", body: "[One supporting sentence, if you need it.]", handle: "[@hary]", hs: 64 }, "LinkedIn: normal landscape post (1.91:1)");

  return { templates: X, build: build, ICONS: ICONS, K: { C: C, T: T, G: G, stackUp: stackUp, stackDown: stackDown, GL: GL, SYM: SYM, CROP: CROP, LG: LG, LOGOW: LOGOW, IMG: IMG, BTN: BTN, BG: BG, label: label, guide: guide, svgDoc: svgDoc, L: L, ICON: ICON } };
}

export type SocialLib = ReturnType<typeof createSocial>;
export type SocialKit = SocialLib["K"];
