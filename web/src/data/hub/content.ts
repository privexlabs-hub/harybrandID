/** Hub content extracted verbatim from HARY_Brand_Hub.dc.html (renderVals and module constants). */
import type { CoverageStatus, FileStatus } from "./assets";
import type { HubPageId } from "./pages";

export const LV = "02_LOGO_VARIATIONS/";

export type Chip = { l: string; bg: string; fg: string };

export const HUB_FST: Record<FileStatus, Chip> = {
  FINAL: { l: "Final", bg: "#171A19", fg: "#F3F1EB" },
  v01: { l: "In review", bg: "#ECE9E2", fg: "#171A19" },
  PENDING: { l: "Pending", bg: "#FFFFFF", fg: "#5E625F" },
  ARCHIVED: { l: "Archived", bg: "transparent", fg: "#5E625F" },
};
export const fileStatus = (s: string): Chip => HUB_FST[s as FileStatus] ?? HUB_FST.v01;

export const HUB_CST: Record<CoverageStatus, Chip> = {
  R: { l: "Ready", bg: "#171A19", fg: "#F3F1EB" },
  P: { l: "Partial", bg: "#5F6E6A", fg: "#F3F1EB" },
  W: { l: "Pending", bg: "#FFFFFF", fg: "#5E625F" },
  N: { l: "N/A", bg: "transparent", fg: "#5E625F" },
};

export type Swatch = { n: string; hex: string; role: string; cmyk?: string; g: "p" | "s" | "n" };
export const HUB_SW: readonly Swatch[] = [
  { n: "Charcoal", hex: "#171A19", role: "Logo, type and dark grounds.", cmyk: "12 0 4 90", g: "p" },
  { n: "Ivory", hex: "#F3F1EB", role: "Primary light ground.", cmyk: "0 1 3 5", g: "p" },
  { n: "White", hex: "#FFFFFF", role: "Documents and interfaces.", cmyk: "0 0 0 0", g: "p" },
  { n: "Slate", hex: "#5F6E6A", role: "Secondary ground only. Never logo ink.", cmyk: "14 0 4 57", g: "s" },
  { n: "Stone", hex: "#D9D6CE", role: "Rules and borders.", g: "n" },
  { n: "Mist", hex: "#ECE9E2", role: "Subtle fills.", g: "n" },
  { n: "Graphite", hex: "#3D413F", role: "Secondary text on light grounds.", g: "n" },
  { n: "Ash", hex: "#5E625F", role: "Captions and labels on light grounds.", g: "n" },
];
export const SW_GROUPS: readonly { t: string; d: string; g: Swatch["g"] }[] = [
  { t: "Primary", d: "The identity runs on these three.", g: "p" },
  { t: "Secondary", d: "A background colour for marketing, never logo ink.", g: "s" },
  { t: "Support neutrals", d: "For interfaces and documents.", g: "n" },
];
/** "R G B" from a #RRGGBB hex. */
export const rgbOf = (h: string): string => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ");
/** Text colour on a swatch. */
export const onColour = (n: string): string => (["Charcoal", "Slate", "Graphite", "Ash"].includes(n) ? "#F3F1EB" : "#171A19");

export const HUB_TOKENS =
  ":root{\n  --hary-charcoal:#171A19;\n  --hary-ivory:#F3F1EB;\n  --hary-white:#FFFFFF;\n  --hary-slate:#5F6E6A;\n  --hary-stone:#D9D6CE;\n  --hary-mist:#ECE9E2;\n  --hary-graphite:#3D413F;\n  --hary-ash:#5E625F;\n  --hary-font-sans:'Instrument Sans','Helvetica Neue',Arial,sans-serif;\n  --hary-font-mono:'JetBrains Mono',ui-monospace,monospace;\n}";

export type TypeStyleKey = "display" | "heading" | "subhead" | "body" | "label";
export const HUB_TYPE: Record<TypeStyleKey, string> = {
  display: "font-family:'Instrument Sans',sans-serif;font-weight:600;font-size:64px;letter-spacing:-0.035em;line-height:0.95;",
  heading: "font-family:'Instrument Sans',sans-serif;font-weight:500;font-size:40px;letter-spacing:-0.025em;line-height:1.1;",
  subhead: "font-family:'Instrument Sans',sans-serif;font-weight:500;font-size:22px;letter-spacing:-0.01em;line-height:1.3;",
  body: "font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:16px;line-height:1.5;",
  label: "font-family:'JetBrains Mono',monospace;font-weight:400;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;",
};

export type Where = { id: string; label: string; path: string; why: string; w: string };
export const HUB_WHERE: readonly Where[] = [
  { id: "web", label: "Website header", path: LV + "06_SPECIAL_APPLICATIONS/Website_Logo/HARY_Logo_Website_Charcoal_v01.svg", why: "SVG stays sharp on every screen. Display it 24–28 px high. Use the Ivory version on dark headers.", w: "64%" },
  { id: "doc", label: "Document or slide", path: LV + "01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_Transparent_1600px_v01.png", why: "A transparent PNG works in every Office version; current versions also accept the SVG.", w: "64%" },
  { id: "dark", label: "Dark background", path: LV + "01_HORIZONTAL/Ivory/HARY_Logo_Horizontal_Ivory_v01.svg", why: "Ivory on Charcoal or Slate. White is for pure black grounds.", w: "64%" },
  { id: "photo", label: "On a photograph", path: LV + "01_HORIZONTAL/Ivory/HARY_Logo_Horizontal_Ivory_v01.svg", why: "Place it on a calm area. Ivory on dark images, Charcoal on light ones, with at least 4.5 : 1 contrast.", w: "64%" },
  { id: "square", label: "Square or tall space", path: LV + "02_STACKED/Charcoal/HARY_Logo_Stacked_Charcoal_v01.svg", why: "Covers, signage and merchandise. The stacked version keeps the symbol prominent.", w: "40%" },
  { id: "small", label: "Space under 72 px wide", path: LV + "03_STANDALONE_ICON/Charcoal/HARY_Symbol_Charcoal_v01.svg", why: "Below 72 px the wordmark gets too small, so use the symbol alone. It works down to 12 px.", w: "30%" },
  { id: "app", label: "App icon", path: LV + "03_STANDALONE_ICON/App_Icon/HARY_AppIcon_Charcoal_1024px_v01.png", why: "The operating system applies the corner mask, so don't round it yourself.", w: "40%" },
  { id: "fav", label: "Favicon", path: LV + "06_SPECIAL_APPLICATIONS/Favicon/favicon.svg", why: "Switches to ivory in dark browser themes. Add the 32 px PNG and apple-touch-icon as fallbacks.", w: "28%" },
  { id: "social", label: "Social profile picture", path: LV + "06_SPECIAL_APPLICATIONS/Social_Profile_Icon/HARY_SocialProfile_Charcoal_1080px_v01.png", why: "The symbol sits safely inside the circular crop on every platform.", w: "40%" },
  { id: "email", label: "Email signature", path: LV + "06_SPECIAL_APPLICATIONS/Email_Logo/HARY_Logo_Email_Charcoal_320x80_v01.png", why: "Display it at 160 × 40. The file is double size for sharp screens.", w: "64%" },
  { id: "print", label: "Professional print", path: "01_PRIMARY_LOGO/01_MASTER_LOGO/HARY_Logo_Primary_Charcoal_MASTER_FINAL.svg", why: "Send the vector master and ask the printer to convert it to PDF or EPS. Never send a PNG for print.", w: "64%" },
];

/** [need, folder path, target file (library path, URL or null), hub page to go to] */
export type LocateRow = { need: string; path: string; target: string | null; go: string };
const L = (need: string, path: string, target: string | null, go: string): LocateRow => ({ need, path, target, go });
export const HUB_LOCATE: readonly LocateRow[] = [
  L("A logo for a website header", "07_DIGITAL_BRAND_ASSETS/01_WEBSITE_ASSETS/Header_Logo", "07_DIGITAL_BRAND_ASSETS/01_WEBSITE_ASSETS/Header_Logo/HARY_Logo_Website_Charcoal_v01.svg", "s07"),
  L("A favicon", "07_DIGITAL_BRAND_ASSETS/01_WEBSITE_ASSETS/Favicon", "07_DIGITAL_BRAND_ASSETS/01_WEBSITE_ASSETS/Favicon/favicon.svg", "s07"),
  L("A logo for Word or PowerPoint", "02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal", LV + "01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_Transparent_1600px_v01.png", "s02"),
  L("A logo on a dark background", "02_LOGO_VARIATIONS/01_HORIZONTAL/Ivory", LV + "01_HORIZONTAL/Ivory/HARY_Logo_Horizontal_Ivory_v01.svg", "s02"),
  L("A logo for professional print", "01_PRIMARY_LOGO/01_MASTER_LOGO", "01_PRIMARY_LOGO/01_MASTER_LOGO/HARY_Logo_Primary_Charcoal_MASTER_FINAL.svg", "s01"),
  L("A social profile picture", "06_SOCIAL_MEDIA_ASSETS/00_PROFILE_ICONS", "06_SOCIAL_MEDIA_ASSETS/00_PROFILE_ICONS/HARY_SocialProfile_Charcoal_1080px_v01.png", "s06"),
  L("An app icon", "07_DIGITAL_BRAND_ASSETS/04_APPLICATION_ASSETS/App_Icons", "07_DIGITAL_BRAND_ASSETS/04_APPLICATION_ASSETS/App_Icons/HARY_AppIcon_Charcoal_1024px_v01.png", "s07"),
  L("Brand colours as code", "04_COLOUR_AND_TYPOGRAPHY/02_COLOUR_SPECIFICATIONS", "04_COLOUR_AND_TYPOGRAPHY/02_COLOUR_SPECIFICATIONS/HARY_Colour_Tokens_v01.css", "palette"),
  L("The fonts", "04_COLOUR_AND_TYPOGRAPHY/03_TYPOGRAPHY", "https://fonts.google.com/specimen/Instrument+Sans", "type"),
  L("A presentation theme (PowerPoint / Google Slides)", "07_DIGITAL_BRAND_ASSETS/03_PRESENTATION_ASSETS/PowerPoint_Theme", "07_DIGITAL_BRAND_ASSETS/03_PRESENTATION_ASSETS/PowerPoint_Theme/HARY_Presentation_Theme_v01.pptx", "s07"),
  L("An email newsletter", "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Newsletter_Templates", "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Newsletter_Templates/HARY_Newsletter_Template_v01.html", "s07"),
  L("A web or display ad", "07_DIGITAL_BRAND_ASSETS/05_DIGITAL_ADVERTISING", "07_DIGITAL_BRAND_ASSETS/06_DIGITAL_ASSET_GUIDELINES/HARY_Digital_Brand_Application_Guide.dc.html", "s07"),
  L("A social media post", "06_SOCIAL_MEDIA_ASSETS", "06_SOCIAL_MEDIA_ASSETS/07_SOCIAL_MEDIA_GUIDELINES/HARY_Social_Media_Guidelines.dc.html", "s06"),
  L("Social media sizes", "06_SOCIAL_MEDIA_ASSETS/07_SOCIAL_MEDIA_GUIDELINES", "06_SOCIAL_MEDIA_ASSETS/07_SOCIAL_MEDIA_GUIDELINES/HARY_Social_Media_Guidelines.dc.html", "s06"),
  L("A presentation", "07_DIGITAL_BRAND_ASSETS/03_PRESENTATION_ASSETS", "07_DIGITAL_BRAND_ASSETS/03_PRESENTATION_ASSETS/HARY_Presentation_Template.dc.html", "s07"),
  L("An invoice (Word)", "11_BUSINESS_DOCUMENT_TEMPLATES/01_FINANCIAL_DOCUMENTS/Invoice_Template", "11_BUSINESS_DOCUMENT_TEMPLATES/01_FINANCIAL_DOCUMENTS/Invoice_Template/HARY_Invoice_v01.docx", "s11"),
  L("A letter or proposal (Word)", "11_BUSINESS_DOCUMENT_TEMPLATES", "11_BUSINESS_DOCUMENT_TEMPLATES/02_OFFICIAL_CORRESPONDENCE/Official_Letter_Template/HARY_Official_Letter_v01.docx", "s11"),
  L("Legal documents and status", "12_LICENCES_AND_LEGAL_DOCUMENTATION/07_LEGAL_REFERENCE", "12_LICENCES_AND_LEGAL_DOCUMENTATION/07_LEGAL_REFERENCE/HARY_Legal_Documentation_Index_v01.docx", "s12"),
  L("Approved final files", "14_EXPORTS_AND_FINAL_DELIVERABLES/06_FINAL_HANDOVER", "14_EXPORTS_AND_FINAL_DELIVERABLES/06_FINAL_HANDOVER/HARY_Final_Asset_Index_v01.xlsx", "s14"),
  L("How to use the files (guides)", "15_BRAND_ASSET_USAGE_GUIDES", "15_BRAND_ASSET_USAGE_GUIDES/01_LOGO_USAGE/HARY_How_To_Use_Logo_Files_v01.docx", "s15"),
  L("Version history and revision log", "16_ARCHIVE_AND_VERSION_HISTORY/10_VERSION_DOCUMENTATION", "16_ARCHIVE_AND_VERSION_HISTORY/10_VERSION_DOCUMENTATION/HARY_Asset_Revision_Log_v01.xlsx", "s16"),
  L("Brand presentation and mockups", "10_BRAND_MOCKUPS_AND_PRESENTATION/06_BRAND_PRESENTATION", "10_BRAND_MOCKUPS_AND_PRESENTATION/06_BRAND_PRESENTATION/HARY_Brand_Presentation.dc.html", "s10"),
  L("A business card or letterhead", "08_PRINT_AND_STATIONERY/01_BUSINESS_CARDS", "08_PRINT_AND_STATIONERY/01_BUSINESS_CARDS/Print_Ready_PDF/HARY_Business_Card_PRINT_v01.pdf", "s08"),
  L("Print specs: bleed, colour, checklist", "08_PRINT_AND_STATIONERY/08_PRINT_PRODUCTION", "08_PRINT_AND_STATIONERY/08_PRINT_PRODUCTION/HARY_Print_Production_Guide.dc.html", "s08"),
  L("A company profile", "09_MARKETING_AND_PROMOTIONAL_MATERIALS/01_COMPANY_PROFILE", "09_MARKETING_AND_PROMOTIONAL_MATERIALS/01_COMPANY_PROFILE/Company_Profile_PDF/HARY_Company_Profile_PRINT_v01.pdf", "s09"),
  L("A sales presentation", "09_MARKETING_AND_PROMOTIONAL_MATERIALS/06_MARKETING_PRESENTATIONS", "09_MARKETING_AND_PROMOTIONAL_MATERIALS/06_MARKETING_PRESENTATIONS/Sales_Presentation/HARY_Sales_Presentation_v01.pptx", "s09"),
  L("An email signature", "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Signatures", "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Signatures/HARY_Email_Signature_v01.html", "s07"),
  L("An icon", "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set", "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_Sprite_v01.svg", "style"),
  L("A background for slides or social", "05_BRAND_VISUAL_ELEMENTS/06_TEXTURES_AND_BACKGROUNDS/Solid_Backgrounds", "05_BRAND_VISUAL_ELEMENTS/06_TEXTURES_AND_BACKGROUNDS/Solid_Backgrounds/HARY_Background_Solid_Charcoal_1920x1080_v01.png", "s05"),
  L("A photography brief", "05_BRAND_VISUAL_ELEMENTS/05_PHOTOGRAPHY/Photography_References", "05_BRAND_VISUAL_ELEMENTS/05_PHOTOGRAPHY/Photography_References/HARY_Photography_Brief_v01.md", "mood"),
  L("Every brand rule", "03_BRAND_GUIDELINES/07_MASTER_BRAND_MANUAL", "03_BRAND_GUIDELINES/07_MASTER_BRAND_MANUAL/HARY_Brand_Guidelines.dc.html", "s03"),
  L("Trademark and legal status", "12_LICENCES_AND_LEGAL_DOCUMENTATION", "12_LICENCES_AND_LEGAL_DOCUMENTATION/README.md", "s12"),
  L("Earlier logo concepts", "16_ARCHIVE_AND_VERSION_HISTORY", null, "s16"),
];

export const VALUES = [
  ["Discernment", "We find what matters and leave the rest.", "Every recommendation names what we would remove."],
  ["Capability", "Good advice is only half the job. We make it work.", "We stay until the solution is running."],
  ["Clarity", "If it can't be explained simply, it isn't understood yet.", "One clear page before a long deck."],
  ["Resourcefulness", "We start with what a business already has.", "Existing tools are reviewed before new ones are proposed."],
  ["Confidence", "We give a recommendation, not a menu.", "Options always come with our choice and the reason."],
].map(([n, m, p]) => ({ n, m, p }));

export const PERSONA = [
  ["Intelligent", "Clever"], ["Capable", "Corporate"], ["Confident", "Loud"], ["Simple", "Basic"], ["Solution-minded", "Tech-obsessed"],
].map(([is, not]) => ({ is, not }));

export const POSITION = [
  ["Category", "Intelligent business enabler"],
  ["Audience", "Business owners and leadership teams. To be confirmed."],
  ["Need", "Choosing the right tools, processes and partners, and making them work."],
  ["Difference", "Recommends only what fits, including nothing at all."],
  ["Proof to collect", "2–3 client cases with before-and-after results"],
  ["Not", "A software vendor, a reseller or a generic consultancy"],
].map(([k, v]) => ({ k, v }));

export const NEVERS = ["Stretch or squash", "Rotate or tilt", "Turn it upside down", "Use it as an outline", "Recolour it", "Add letters or effects", "Rearrange the lockup"];

export const LAYOUT = [
  "Generous margins; one idea per surface.",
  "Left aligned, never justified. Sentence case.",
  "The logo bottom-left on social, top-left on documents.",
  "Lead with the answer; the headline states the point.",
  "Charcoal and Ivory carry the layout; Slate is an accent ground.",
  "One device per surface: a Ground Line, a Crop or a Symbol Frame.",
];

export const NOT_USED = [
  "Patterns: tested, but the cut disappears and it reads as polka dots",
  "Textures, gradients and shadows",
  "Illustrations and decorative elements",
  "Rounded, bubbly shapes",
  "Gold or metallic effects",
  "Stock clichés: handshakes, skylines, charts",
];

export const ICONS = ["ArrowRight", "ArrowLeft", "ArrowUpRight", "ChevronDown", "ChevronRight", "Plus", "Minus", "Close", "Check", "Menu", "Search", "Download", "Copy", "Document", "Mail", "Phone", "Location", "Calendar", "User", "Clock"].map((n) => ({
  n: n.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase(),
  file: "HARY_Icon_" + n + "_v01.svg",
  src: "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_" + n + "_v01.svg",
}));

export const MOOD_WORDS = ["Clear", "Grounded", "Considered", "Warm", "Precise"];
export const PHOTO_DO = ["Real owners and teams at work", "Daylight, eye level, unposed", "Calm spaces with room for type", "Hands, notes and decisions in progress"];
export const PHOTO_NO = ["Handshakes and staged meetings", "City skylines and glass towers", "Screens full of charts", "Heavy filters or colour grading"];

export const VERSIONS = [
  ["v01, v02…", "Working or production versions under review"],
  ["FINAL", "Approved. Never edit; save changes as a new version"],
  ["MASTER", "The single definitive source for an asset"],
  ["SUPERSEDED", "Replaced, and moved to 16 Archive"],
].map(([k, v]) => ({ k, v }));

export const NAME_RULES = [
  "Underscores only; no spaces.",
  "Colour names come from the palette.",
  "Raster files include the pixel size: _1600px_.",
  "When a file is approved, rename it FINAL and archive the old FINAL as SUPERSEDED.",
];

export const NB_OPTIONS = {
  assets: ["Logo", "Symbol", "AppIcon", "SocialProfile", "BusinessCard", "Letterhead", "Invoice", "Proposal", "Report", "Instagram", "LinkedIn", "Presentation", "BrandGuidelines"],
  dets: ["Charcoal", "Ivory", "Black", "White", "Front", "Back", "Square", "Portrait", "Print", "—"],
  vers: ["v01", "v02", "v03", "FINAL", "SUPERSEDED"],
  exts: ["svg", "png", "pdf", "docx", "pptx", "xlsx", "fig"],
};

export const ANATOMY = [
  ["HARY", "Brand"], ["Logo", "Asset"], ["Horizontal", "Variation"], ["Charcoal", "Colour or detail"], ["v01", "Version"], [".svg", "Format"],
].map(([v, k], i) => ({ v, k, bg: i === 0 ? "#171A19" : "#FFFFFF", fg: i === 0 ? "#F3F1EB" : "#171A19" }));

export const RULES: readonly { n: string; t: string; d: string; link: string; go: HubPageId }[] = [
  { n: "01", t: "Use the master files", d: "Never redraw, retype or rebuild the logo. Download it.", link: "Approved logo", go: "logo" },
  { n: "02", t: "Charcoal on light, Ivory on dark", d: "Those two cover almost every case. Slate is a ground, never ink.", link: "Colour quick reference", go: "colourq" },
  { n: "03", t: "Give it room", d: "Clear space X = half the symbol height on every side.", link: "Approved logo", go: "logo" },
  { n: "04", t: "One typeface", d: "Instrument Sans for everything; JetBrains Mono only for labels and figures.", link: "Typography", go: "type" },
  { n: "05", t: "One device per surface", d: "A single Ground Line, Crop or Symbol Frame. Nothing decorative; no patterns or gradients.", link: "Visual style", go: "style" },
  { n: "06", t: "Lead with the answer", d: "Plain words, a clear recommendation and nothing unnecessary.", link: "Values and personality", go: "values" },
];

export const PAIRS = ([
  ["Charcoal", "#171A19", "Ivory", "#F3F1EB", "15.5 : 1", "Primary", 1],
  ["Charcoal", "#171A19", "White", "#FFFFFF", "17.5 : 1", "Documents and UI", 1],
  ["Ivory", "#F3F1EB", "Charcoal", "#171A19", "15.5 : 1", "Primary reverse", 1],
  ["Ivory", "#F3F1EB", "Slate", "#5F6E6A", "4.7 : 1", "Headlines and logo on Slate", 1],
  ["Graphite", "#3D413F", "Ivory", "#F3F1EB", "9.1 : 1", "Secondary text", 1],
  ["Ash", "#5E625F", "Ivory", "#F3F1EB", "5.4 : 1", "Captions", 1],
  ["Charcoal", "#171A19", "Slate", "#5F6E6A", "3.2 : 1", "Too low for text or logo", 0],
] as const).map(([fgN, fg, bgN, bg, r, use, ok]) => ({
  fgN, fg, bgN, bg, r, use,
  ok: ok ? "ALLOWED" : "NOT ALLOWED",
  chipBg: ok ? "#171A19" : "#FFFFFF",
  chipFg: ok ? "#F3F1EB" : "#5E625F",
}));

export const OPEN_ITEMS = ([
  ["Critical", "Trademark clearance search for the symbol and \"hary\"", "s12"],
  ["High", "IP assignment from the designer to the Hary legal entity", "s12"],
  ["High", "Confirm the mission, vision, audience and positioning wording", "mission"],
  ["Medium", "Press proof: confirm CMYK values and match Pantone", "s04"],
  ["Medium", "Convert the SVG masters to AI, EPS and print PDF", "s01"],
  ["Medium", "Commission photography to the brief", "s05"],
  ["Medium", "Provide the services list and client cases for marketing", "s09"],
  ["Low", "Produce mockups once the templates are approved", "s10"],
] as const).map(([p, t, go]) => ({
  p: p.toUpperCase(), t, go,
  bg: p === "Critical" ? "#171A19" : p === "High" ? "#5F6E6A" : "#FFFFFF",
  fg: p === "Critical" || p === "High" ? "#F3F1EB" : "#5E625F",
}));

/** Header buttons per page. */
export type HubAction =
  | { kind: "route"; label: string; href: string; primary?: boolean }
  | { kind: "template"; label: string; file: string; primary?: boolean }
  | { kind: "download"; label: string; path: string; primary?: boolean }
  | { kind: "external"; label: string; href: string; primary?: boolean }
  | { kind: "view"; label: string; path: string; primary?: boolean }
  | { kind: "copy"; label: string; text: string; copyLabel: string; primary?: boolean };

const MASTER_LOGO = "01_PRIMARY_LOGO/01_MASTER_LOGO/HARY_Logo_Primary_Charcoal_MASTER_FINAL.svg";
const DIR = "00_BRAND_OVERVIEW_AND_ASSET_INDEX/03_ASSET_DIRECTORY/";

export const HUB_ACTIONS: Partial<Record<HubPageId, HubAction[]>> = {
  home: [
    { kind: "template", label: "Open Brand Studio", file: "HARY_Brand_Studio.dc.html", primary: true },
    { kind: "download", label: "Download primary logo · SVG", path: MASTER_LOGO },
    { kind: "template", label: "Brand guidelines", file: "03_BRAND_GUIDELINES/07_MASTER_BRAND_MANUAL/HARY_Brand_Guidelines.dc.html" },
    { kind: "copy", label: "Copy brand colours", text: HUB_TOKENS, copyLabel: "brand colours as CSS" },
  ],
  logo: [{ kind: "route", label: "Logo quick reference", href: "logoq" }],
  palette: [
    { kind: "copy", label: "Copy CSS tokens", text: HUB_TOKENS, copyLabel: "CSS tokens", primary: true },
    { kind: "download", label: "Download tokens .css", path: "04_COLOUR_AND_TYPOGRAPHY/02_COLOUR_SPECIFICATIONS/HARY_Colour_Tokens_v01.css" },
  ],
  type: [
    { kind: "external", label: "Get Instrument Sans", href: "https://fonts.google.com/specimen/Instrument+Sans", primary: true },
    { kind: "external", label: "Get JetBrains Mono", href: "https://fonts.google.com/specimen/JetBrains+Mono" },
    // The original "Copy font link" (a Google Fonts stylesheet tag) is omitted: the app ships no Google Fonts URLs.
  ],
  index: [
    { kind: "download", label: "Download Excel", path: DIR + "HARY_Brand_Asset_Index_v01.xlsx", primary: true },
    { kind: "download", label: "Download CSV", path: DIR + "HARY_Brand_Asset_Index_v01.csv" },
  ],
  register: [{ kind: "download", label: "Download register · Excel", path: DIR + "HARY_Asset_Status_Register_v01.xlsx", primary: true }],
  naming: [{ kind: "view", label: "Naming rules · .md", path: DIR + "HARY_File_Naming_Convention_v01.md" }],
  mood: [{ kind: "view", label: "Photography brief", path: "05_BRAND_VISUAL_ELEMENTS/05_PHOTOGRAPHY/Photography_References/HARY_Photography_Brief_v01.md" }],
  style: [
    { kind: "template", label: "Visual element guidelines", file: "05_BRAND_VISUAL_ELEMENTS/07_VISUAL_ELEMENT_GUIDELINES/HARY_Visual_Element_Guidelines.dc.html", primary: true },
    { kind: "download", label: "Download icon sprite", path: "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_Sprite_v01.svg" },
  ],
};
