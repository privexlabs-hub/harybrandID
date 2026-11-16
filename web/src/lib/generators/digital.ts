// Hary digital templates v01 (typed port of
// 13_SOURCE_FILES_AND_WORKING_DOCUMENTS/05_DIGITAL_DESIGN_SOURCE_FILES/hary-digital-templates.js).
// Uses the same layout system as the social templates. createDigital(K) where K = createSocial(env).K
import type { ArtTemplate, El, Layout, Params, SocialKit } from "./social";

export function createDigital(K: SocialKit) {
  const C = K.C, T = K.T, G = K.G, L = K.L;
  const r2 = function (v: number) { return Math.round(v * 100) / 100; };
  const D: Record<string, Layout> = {};
  // Plain background, optional Crop. Used for slides and web backgrounds.
  D.bg = function (W, H, p) { let out = K.BG(W, H, p.bg); if (p.crop) out += K.CROP(W - 0.42 * H * 1.6, -0.2 * H, 0.9 * H, p.cropFill || C.sl); return out; };
  // Splash screen: Ivory symbol centred on Charcoal.
  D.splash = function (W, H) { const w = W * 0.24; return K.BG(W, H, C.ch) + K.SYM((W - w) / 2, (H - w * 0.8931) / 2, w, C.iv); };
  // Email header: logo on Ivory, centred vertically, with the Ground Line under it.
  D.emailHeader = function (W, H) { const lh = H * 0.24, m = W * 0.08; return K.BG(W, H, C.iv) + K.LG(m, (H - lh) / 2, lh, C.ch); };
  // IAB ad units. Horizontal units (ratio >= 3) run in one row; others stack.
  D.ad = function (W, H, p) {
    let out = K.BG(W, H, C.ch);
    const btnLabel = p.btn;
    if (W / H >= 3) {
      const m = H * 0.18, lh = Math.max(H * 0.28, 23), hs = Math.min(H * 0.3, 44), bs = hs * 0.58 / 34;
      const btn = K.BTN(0, btnLabel, bs, C.iv, C.ch), bx = W - m - btn.w;
      const b2 = K.BTN(bx, btnLabel, bs, C.iv, C.ch);
      const hx = m + K.LOGOW(lh) + m * 1.6;
      const head = T({ text: p.head, size: hs, lh: 1, fill: C.iv, x: hx, maxW: bx - m * 1.6 - hx, id: "HEADLINE" });
      return out + K.LG(m, (H - lh) / 2, lh, C.iv) + head.svg((H - head.h) / 2) + b2.svg((H - b2.h) / 2);
    }
    const m2 = W * 0.09, lh2 = Math.max(W * 0.075, 23), hs2 = W * (p.hs || 0.11), bs2 = hs2 * 0.5 / 34;
    if (H / W >= 1.5 && !p.num) out += K.CROP(W * 0.3, H * 0.08, W * 1.05, C.sl);
    if (H / W >= 1.5 && p.num) out += K.CROP(W * 0.45, -W * 0.3, W * 0.8, C.sl);
    const items: El[] = [];
    if (p.num) items.push(T({ text: p.num, size: hs2 * 2, lh: 0.8, track: -0.05, fill: C.iv, x: m2, id: "OFFER_VALUE" }));
    const h2 = T({ text: p.head, size: hs2, lh: 0.98, fill: C.iv, x: m2, maxW: W - 2 * m2, id: "HEADLINE" });
    items.push(p.num ? G(h2, hs2 * 0.5) : h2);
    items.push(G(K.GL(m2, h2.w * 0.618, Math.max(hs2 * 0.06, 2), C.iv), hs2 * 0.34));
    items.push(G(K.BTN(m2, btnLabel, bs2, C.iv, C.ch), hs2 * 0.8));
    return out + K.LG(m2, m2, lh2, C.iv) + K.stackUp(items, H - m2).svg;
  };
  // Simple bar chart showing the chart style: Charcoal bars, one Slate highlight, Mono labels.
  D.chart = function (W, H) {
    const m = 120, base = H - 200, vals = [62, 48, 81, 35, 54], labels = ["[A]", "[B]", "[C]", "[D]", "[E]"], bw = 150, gap = (W - 2 * m - vals.length * bw) / (vals.length - 1);
    let out = K.BG(W, H, C.wh);
    out += T({ text: "[Chart title: the point, not the topic]", size: 56, lh: 1, fill: C.ch, x: m, id: "TITLE" }).svg(110);
    out += '<rect x="' + m + '" y="' + base + '" width="' + (W - 2 * m) + '" height="3" fill="' + C.ch + '"/>';
    vals.forEach(function (v, i) { const x = m + i * (bw + gap), h = v * 6; out += '<rect id="BAR_' + (i + 1) + '" x="' + r2(x) + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" fill="' + (i === 2 ? C.sl : C.ch) + '"/>'; out += T({ text: v + "%", wt: "mono", size: 28, fill: C.ch, x: x, id: "VALUE" }).svg(base - h - 50); out += T({ text: labels[i], wt: "mono", size: 26, fill: C.ash, x: x, caps: true, id: "LABEL" }).svg(base + 36); });
    return out + T({ text: "Source: [source]", wt: 400, size: 24, fill: C.ash, x: m, id: "SOURCE" }).svg(H - 80);
  };
  // Three-step process diagram.
  D.process = function (W, H) {
    const m = 120, n = 3, gap = 48, cw = (W - 2 * m - (n - 1) * gap) / n, top = 360;
    let out = K.BG(W, H, C.iv);
    out += T({ text: "[How it works]", size: 56, lh: 1, fill: C.ch, x: m, id: "TITLE" }).svg(110);
    [["Understand", "[What we look at first.]"], ["Choose", "[How we decide what fits.]"], ["Make it work", "[How we put it in place.]"]].forEach(function (s, i) {
      const x = m + i * (cw + gap);
      out += '<rect x="' + r2(x) + '" y="' + top + '" width="' + r2(cw) + '" height="3" fill="' + C.ch + '"/>';
      out += T({ text: String(i + 1).padStart(2, "0"), wt: "mono", size: 28, fill: C.ash, x: x, id: "STEP_NUMBER" }).svg(top + 48);
      out += T({ text: s[0], wt: 600, size: 52, lh: 1, fill: C.ch, x: x, maxW: cw, id: "STEP_TITLE" }).svg(top + 120);
      out += T({ text: s[1], wt: 400, size: 30, lh: 1.4, fill: C.gr, x: x, maxW: cw - 20, id: "STEP_TEXT" }).svg(top + 210);
    });
    return out;
  };
  const all: Record<string, Layout> = Object.assign({}, L, D);
  const X: ArtTemplate[] = [], DA = "07_DIGITAL_BRAND_ASSETS/";
  function A(dir: string, name: string, W: number, H: number, kind: string, p: Params | undefined, use: string) { X.push({ dir: DA + dir, file: "HARY_" + name + "_v01", W: W, H: H, kind: kind, p: p || {}, title: "Hary · " + name.replace(/_/g, " "), use: use }); }
  A("01_WEBSITE_ASSETS/Website_Banners", "Web_Hero_Dark_1920x800", 1920, 800, "link", { dark: true, label: "[Section]", head: "Know what your business needs. Then make it work.", hs: 70 }, "Hero banner image for site builders that need one; prefer live HTML text");
  A("01_WEBSITE_ASSETS/Website_Banners", "Web_Hero_Light_1920x800", 1920, 800, "link", { label: "[Section]", head: "Fewer tools. Better results.", hs: 76 }, "Hero banner, light");
  A("01_WEBSITE_ASSETS/Website_Banners", "Web_Share_Image_1200x630", 1200, 630, "link", { dark: true, label: "hary.com", head: "Know what your business needs. Then make it work." }, "Default Open Graph / social share image");
  A("01_WEBSITE_ASSETS/Website_Backgrounds", "Web_Background_Crop_Dark_1920x1080", 1920, 1080, "bg", { bg: C.ch, crop: true }, "Section background with the Crop; text goes left");
  A("01_WEBSITE_ASSETS/Website_Backgrounds", "Web_Background_Crop_Light_1920x1080", 1920, 1080, "bg", { bg: C.iv, crop: true, cropFill: C.st }, "Light section background with a quiet Crop");
  A("02_EMAIL_BRANDING/Email_Headers", "Email_Header_1200x240", 1200, 240, "emailHeader", {}, "Email header image, displays at 600 × 120");
  A("02_EMAIL_BRANDING/Email_Banner_Assets", "Email_Banner_Announcement_1200x600", 1200, 600, "link", { dark: true, label: "News", head: "[The announcement, in one line.]" }, "Email banner, displays at 600 × 300");
  A("02_EMAIL_BRANDING/Email_Banner_Assets", "Email_Banner_Guide_1200x600", 1200, 600, "link", { label: "Guide", head: "[Guide title: one clear promise.]" }, "Email banner, light");
  A("03_PRESENTATION_ASSETS/Presentation_Cover", "Slide_Cover_1920x1080", 1920, 1080, "link", { dark: true, label: "[Client] · [Month YYYY]", head: "[Presentation title]", hs: 64 }, "Cover slide image");
  A("03_PRESENTATION_ASSETS/Presentation_Backgrounds", "Slide_Background_Ivory_1920x1080", 1920, 1080, "bg", { bg: C.iv }, "Content slide background");
  A("03_PRESENTATION_ASSETS/Presentation_Backgrounds", "Slide_Background_White_1920x1080", 1920, 1080, "bg", { bg: C.wh }, "Content slide background");
  A("03_PRESENTATION_ASSETS/Presentation_Backgrounds", "Slide_Background_Charcoal_1920x1080", 1920, 1080, "bg", { bg: C.ch }, "Statement slide background");
  A("03_PRESENTATION_ASSETS/Presentation_Backgrounds", "Slide_Background_Crop_1920x1080", 1920, 1080, "bg", { bg: C.ch, crop: true }, "Title or section slide background");
  A("03_PRESENTATION_ASSETS/Presentation_Graphics", "Slide_Chart_Style_1920x1080", 1920, 1080, "chart", {}, "Chart style: Charcoal bars, one Slate highlight");
  A("03_PRESENTATION_ASSETS/Presentation_Graphics", "Slide_Process_3Step_1920x1080", 1920, 1080, "process", {}, "Three-step process diagram");
  A("04_APPLICATION_ASSETS/Splash_Screens", "App_Splash_1290x2796", 1290, 2796, "splash", {}, "Splash, iOS portrait");
  A("04_APPLICATION_ASSETS/Splash_Screens", "App_Splash_1080x2400", 1080, 2400, "splash", {}, "Splash, Android portrait");
  A("04_APPLICATION_ASSETS/App_Branding", "App_Store_Feature_1024x500", 1024, 500, "link", { dark: true, label: "Hary", head: "Know what your business needs.", hs: 60 }, "Google Play feature graphic");
  const AD: Params = { head: "Know what your business needs.", btn: "Talk to Hary" };
  A("05_DIGITAL_ADVERTISING/Web_Banners", "Banner_Leaderboard", 728, 90, "ad", AD, "IAB leaderboard");
  A("05_DIGITAL_ADVERTISING/Web_Banners", "Banner_Billboard", 970, 250, "ad", AD, "IAB billboard");
  A("05_DIGITAL_ADVERTISING/Web_Banners", "Banner_Mobile", 320, 50, "ad", { head: "Need clarity?", btn: "Talk to Hary" }, "IAB mobile banner");
  A("05_DIGITAL_ADVERTISING/Display_Ads", "Display_MediumRectangle", 300, 250, "ad", AD, "IAB medium rectangle");
  A("05_DIGITAL_ADVERTISING/Display_Ads", "Display_HalfPage", 300, 600, "ad", Object.assign({ hs: 0.13 }, AD), "IAB half page");
  A("05_DIGITAL_ADVERTISING/Display_Ads", "Display_WideSkyscraper", 160, 600, "ad", Object.assign({ hs: 0.13 }, AD), "IAB wide skyscraper");
  const PR: Params = { num: "[Free]", head: "30-minute business review.", btn: "Book now" };
  A("05_DIGITAL_ADVERTISING/Promotional_Ads", "Promo_MediumRectangle", 300, 250, "ad", Object.assign({ hs: 0.09 }, PR), "Promotion, medium rectangle");
  A("05_DIGITAL_ADVERTISING/Promotional_Ads", "Promo_HalfPage", 300, 600, "ad", Object.assign({ hs: 0.12 }, PR), "Promotion, half page");
  A("05_DIGITAL_ADVERTISING/Promotional_Ads", "Promo_Square", 1080, 1080, "offer", { label: "Offer", num: "[Free]", head: "30-minute business review.", btn: "Book: [hary.com/review]", terms: "[Terms and end date.]" }, "Promotion for social and display networks");
  A("05_DIGITAL_ADVERTISING/Campaign_Graphics", "Campaign_Key_Visual_1920x1080", 1920, 1080, "link", { dark: true, label: "[Campaign name]", head: "[Campaign line: one clear promise.]", hs: 64 }, "Campaign key visual");
  A("05_DIGITAL_ADVERTISING/Campaign_Graphics", "Campaign_Landscape_1200x628", 1200, 628, "link", { dark: true, label: "[Campaign name]", head: "[Campaign line: one clear promise.]" }, "Campaign landscape for social and display");
  function build(t: ArtTemplate) { return K.svgDoc(t.W, t.H, t.title, all[t.kind](t.W, t.H, t.p)); }
  return { templates: X, build: build };
}

export type DigitalLib = ReturnType<typeof createDigital>;
