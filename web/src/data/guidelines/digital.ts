/** renderVals() from 07_DIGITAL_BRAND_ASSETS/06_DIGITAL_ASSET_GUIDELINES/HARY_Digital_Brand_Application_Guide.dc.html */
import type { KV } from "@/components/guide";

const kv = (a: [string, string][]): KV[] => a.map((r) => ({ k: r[0], v: r[1] }));
/** Library folder root for this guide's files. */
export const D = "07_DIGITAL_BRAND_ASSETS/";

export const principles: { t: string; d: string }[] = [
  ["Same five parts", "Label, headline, Ground Line, body and logo, in the same positions as print and social."],
  ["Live text first", "HTML text in Instrument Sans wherever the platform allows it."],
  ["Colour by role", "Charcoal for text and actions, Ivory and White for grounds, Slate only as the Crop or a single chart highlight."],
  ["Sharp corners", "Buttons, cards and images are square-cornered (2 px radius at most), like the symbol’s flat."],
  ["One device", "A Ground Line, a Crop or a Symbol Frame per screen or unit, never two."],
  ["Accessible", "Text contrast at least 4.5 : 1. Body at least 16 px on web and email. Touch targets at least 44 px."],
  ["Masters stay master", "Files in 07 are copies for convenience. The logo masters live in 01 and 02."],
].map((p) => ({ t: p[0], d: p[1] }));

export const web = kv([["Header logo", "Horizontal, 24–28 px high, left margin. Links to the home page"], ["Footer", "Charcoal ground, Ivory logo 20–24 px, tagline, legal line"], ["Favicon", "favicon.svg (adapts to dark mode) plus PNG fallbacks and apple-touch-icon"], ["Hero", "HTML headline 48–72 px, weight 600, −4%; Ground Line under it"], ["Buttons", "Charcoal fill, Ivory 16 px text weight 500, padding 14 × 24 px, square corners"], ["Share image", "1200 × 630, set as og:image on every page without its own"], ["Icons", "Brand line icons, 20–24 px, 1.5 stroke, currentColor"]]);
export const email = kv([["Width", "600 px; images supplied at 2× (1200 px)"], ["Header", "Logo image 600 × 120 on Ivory"], ["Type", "Headline 30–36 px weight 600; body 16 px; Helvetica/Arial fallback"], ["Images", "Every image has meaningful alt text; the email must make sense with images blocked"], ["Button", "Table-based, Charcoal with Ivory text; never an image"], ["Footer", "Ivory logo on Charcoal, legal entity, address, unsubscribe link"], ["Signature", "Text plus a 160 × 40 logo; no banners or quotes"]]);
export const slides = kv([["Theme", "HARY_Presentation_Theme_v01.pptx: 5 masters, brand theme colours, Instrument Sans"], ["Google Slides", "Import the same .pptx; no separate file to maintain"], ["Size", "16:9, 1920 × 1080 (13.33 × 7.5 in)"], ["Headline", "38–54 pt, weight 600; states the point, not the topic"], ["Body", "18 pt minimum; nothing under 12 pt"], ["Charts", "Charcoal bars, one Slate highlight, JetBrains Mono labels, always a source line"], ["Logo", "Full logo on Title and Close; symbol only on content slides"]]);
export const apps = kv([["App icon", "Ivory symbol on Charcoal, symbol 50% of the canvas, supplied square; the OS rounds it"], ["Splash", "Symbol at 24% of the width, centred on Charcoal. No wordmark or tagline"], ["Android 12+", "System splash API: adaptive icon plus background #171A19"], ["Store graphic", "Google Play feature 1024 × 500"], ["Interface", "Charcoal text on White/Ivory; secondary text Graphite"], ["Icons", 'Sprite: <use href="#hary-icon-…">'], ["Tokens", "App_Branding/HARY_Colour_Tokens_v01.css"]]);
export const ads = kv([["Units", "IAB standard: 728×90, 970×250, 320×50, 300×250, 300×600, 160×600"], ["Layout", "Charcoal ground; logo left or top-left; button last"], ["Copy", "Headline of 6 words or fewer; one button label"], ["Offers", "Use the Promotional_Ads versions; terms in the landing page, not the ad"], ["File size", "Static under 150 KB; check each network’s spec"], ["Border", "Add a 1 px #D9D6CE border if the page background matches the ad"], ["Animation", "HTML5: max 15 s, 3 loops, end on the static frame"]]);

export const specs: { a: string; s: string; n: string; f: string }[] = [
  ["Header logo", "24–28 high", "Horizontal, Charcoal / Ivory", "01_WEBSITE_ASSETS/Header_Logo"],
  ["Footer logo", "20–24 high", "Horizontal or symbol, Ivory on Charcoal", "01_WEBSITE_ASSETS/Footer_Logo"],
  ["Favicon set", "16–512", "SVG plus PNG, apple-touch, Android", "01_WEBSITE_ASSETS/Favicon"],
  ["Hero banner", "1920 × 800", "Only where an image is required", "01_WEBSITE_ASSETS/Website_Banners"],
  ["Share image", "1200 × 630", "Default og:image", "01_WEBSITE_ASSETS/Website_Banners"],
  ["Section background", "1920 × 1080", "Crop, dark or light", "01_WEBSITE_ASSETS/Website_Backgrounds"],
  ["Icons", "24", "20 line icons plus sprite", "01_WEBSITE_ASSETS/Website_Icons"],
  ["Email header", "1200 × 240", "Displays at 600 × 120", "02_EMAIL_BRANDING/Email_Headers"],
  ["Email banner", "1200 × 600", "Displays at 600 × 300", "02_EMAIL_BRANDING/Email_Banner_Assets"],
  ["Newsletter", "600 wide", "HTML, tables, inline styles", "02_EMAIL_BRANDING/Newsletter_Templates"],
  ["Email footer · signature", "600 / 160 × 40", "HTML blocks", "02_EMAIL_BRANDING"],
  ["PowerPoint theme", "1920 × 1080", "5 masters; also for Google Slides", "03_PRESENTATION_ASSETS/PowerPoint_Theme"],
  ["Slide backgrounds", "1920 × 1080", "Ivory, White, Charcoal, Crop", "03_PRESENTATION_ASSETS/Presentation_Backgrounds"],
  ["Slide graphics", "1920 × 1080", "Chart style, 3-step process", "03_PRESENTATION_ASSETS/Presentation_Graphics"],
  ["App icon", "1024 / 512 / 180", "Square; OS applies the mask", "04_APPLICATION_ASSETS/App_Icons"],
  ["Splash", "1290 × 2796 · 1080 × 2400", "iOS / Android", "04_APPLICATION_ASSETS/Splash_Screens"],
  ["Store feature", "1024 × 500", "Google Play", "04_APPLICATION_ASSETS/App_Branding"],
  ["Display ads", "6 IAB sizes", "Standard message", "05_DIGITAL_ADVERTISING/Web_Banners · Display_Ads"],
  ["Promotional ads", "300×250 · 300×600 · 1080²", "Offer versions", "05_DIGITAL_ADVERTISING/Promotional_Ads"],
  ["Campaign graphics", "1920 × 1080 · 1200 × 628", "Key visual and landscape", "05_DIGITAL_ADVERTISING/Campaign_Graphics"],
].map((d) => ({ a: d[0], s: d[1], n: d[2], f: d[3] }));

export const slideImages: { src: string; outline: boolean }[] = [
  { src: D + "03_PRESENTATION_ASSETS/Presentation_Cover/HARY_Slide_Cover_1920x1080_v01.png", outline: false },
  { src: D + "03_PRESENTATION_ASSETS/Presentation_Graphics/HARY_Slide_Process_3Step_1920x1080_v01.png", outline: true },
  { src: D + "03_PRESENTATION_ASSETS/Presentation_Graphics/HARY_Slide_Chart_Style_1920x1080_v01.png", outline: true },
  { src: D + "03_PRESENTATION_ASSETS/Presentation_Backgrounds/HARY_Slide_Background_Crop_1920x1080_v01.png", outline: false },
];
