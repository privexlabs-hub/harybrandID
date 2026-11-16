import { SECTIONS, type Section } from "./assets";

export type HubGroupKey = "ov" | "ref" | "dir" | "qr";
export type HubPageId =
  | "home"
  | "intro" | "summary" | "story" | "mission" | "values" | "positioning"
  | "logo" | "palette" | "type" | "style" | "mood"
  | "index" | "locate" | "naming" | "register"
  | "quick" | "logoq" | "colourq";

export type HubPage = { id: HubPageId; label: string; group: HubGroupKey | "start" };

export const HUB_PAGES: readonly HubPage[] = [
  { id: "home", label: "Start here", group: "start" },
  { id: "intro", label: "Brand introduction", group: "ov" },
  { id: "summary", label: "Identity summary", group: "ov" },
  { id: "story", label: "Brand story", group: "ov" },
  { id: "mission", label: "Mission and vision", group: "ov" },
  { id: "values", label: "Values and personality", group: "ov" },
  { id: "positioning", label: "Positioning", group: "ov" },
  { id: "logo", label: "Approved logo", group: "ref" },
  { id: "palette", label: "Colour palette", group: "ref" },
  { id: "type", label: "Typography", group: "ref" },
  { id: "style", label: "Visual style", group: "ref" },
  { id: "mood", label: "Moodboard", group: "ref" },
  { id: "index", label: "Asset index", group: "dir" },
  { id: "locate", label: "Location guide", group: "dir" },
  { id: "naming", label: "Naming convention", group: "dir" },
  { id: "register", label: "Status register", group: "dir" },
  { id: "quick", label: "Brand quick guide", group: "qr" },
  { id: "logoq", label: "Logo quick reference", group: "qr" },
  { id: "colourq", label: "Colour quick reference", group: "qr" },
];

export const HUB_GROUPS: Record<HubGroupKey, { t: string; f: string; d: string }> = {
  ov: { t: "01 Brand overview", f: "01_BRAND_OVERVIEW", d: "Who Hary is: story, mission, values and positioning." },
  ref: { t: "02 Identity reference", f: "02_BRAND_IDENTITY_REFERENCE", d: "The approved logo, colour, type, visual style and mood." },
  dir: { t: "03 Asset directory", f: "03_ASSET_DIRECTORY", d: "Every file, where it lives, how it is named, and its status." },
  qr: { t: "04 Quick reference", f: "04_QUICK_REFERENCE", d: "One-screen answers for everyday decisions." },
};
export const HUB_GROUP_KEYS: readonly HubGroupKey[] = ["ov", "ref", "dir", "qr"];

export const HUB_LEADS: Record<HubPageId, string> = {
  home: "Understand the brand, find any file and copy what you need. Everything here follows the approved Grounded Circle identity.",
  intro: "Who Hary is, and how to use this hub.",
  summary: "The whole identity on one page. Each part links to its detail.",
  story: "The thinking behind Hary and its symbol.",
  mission: "Why Hary exists and where it is going.",
  values: "What Hary believes, and how that shows in its work.",
  positioning: "Where Hary sits, for whom, and why it is different.",
  logo: "The definitive artwork. Choose a configuration and a colour, then download.",
  palette: "The official colour values. Click any swatch or value to copy it.",
  type: "One family for everything, with a monospace for labels and figures.",
  style: "Three devices and one icon set, all taken from the symbol, plus what Hary deliberately doesn't use.",
  // Original: "…they are saved with the hub." The rebuild keeps images in the browser tab only.
  mood: "The feel of the brand, built from its own elements. Drop photo references into the empty frames; they stay in this browser tab only.",
  index: "Every file in the library. Search, filter, copy a path or download.",
  locate: "Pick what you need and go straight to it.",
  naming: "One pattern for every file name. Build a name and copy it.",
  register: "What is ready, what is partial and what is still to do.",
  quick: "Hary in one minute: six rules that cover most decisions.",
  logoq: "Choose where the logo will appear to get the right file.",
  colourq: "The four brand colours and the pairings that are allowed.",
};

/** Every page in hub order: the HUB_PAGES then the 16 library sections (s01–s16). */
export type AnyHubPage =
  | { id: HubPageId; label: string; group: HubGroupKey | "start"; section?: undefined }
  | { id: string; label: string; group: "lib"; section: Section };

export const ALL_PAGES: readonly AnyHubPage[] = [
  ...HUB_PAGES,
  ...SECTIONS.map((s) => ({ id: "s" + s.n, label: s.t, group: "lib" as const, section: s })),
];

export const findPage = (id: string): AnyHubPage | undefined => ALL_PAGES.find((p) => p.id === id);

export const isHubPageId = (id: string): id is HubPageId => HUB_PAGES.some((p) => p.id === id);

/** Header copy for a page. */
export function pageMeta(page: AnyHubPage): { crumb: string; title: string; lead: string } {
  if (page.group === "lib") return { crumb: "Library · " + page.section.k, title: page.section.t, lead: page.section.d };
  if (page.id === "home") return { crumb: "BUSINESS_BRAND_ASSETS · Start here", title: "Hary brand hub", lead: HUB_LEADS.home };
  const g = HUB_GROUPS[page.group as HubGroupKey];
  return { crumb: "00_BRAND_OVERVIEW_AND_ASSET_INDEX · " + g.f, title: page.label, lead: HUB_LEADS[page.id as HubPageId] };
}

/** Group label used in search results. */
export function pageGroupLabel(page: AnyHubPage): string {
  if (page.group === "lib") return "Library " + page.section.n;
  if (page.group === "start") return "Start";
  return HUB_GROUPS[page.group].t;
}
