/** Static copy from 03_BRAND_GUIDELINES/07_MASTER_BRAND_MANUAL/HARY_Brand_Guidelines.dc.html */
import type { KV } from "@/components/guide";

export const contents: string[] = [
  "Who Hary is",
  "Values and personality",
  "The symbol",
  "Construction",
  "Logo configurations",
  "Clear space and minimum size",
  "Backgrounds",
  "Incorrect use",
  "Colour",
  "Typography",
  "Visual elements and layout",
  "Voice and tagline",
  "Applications",
];

export const about: { t: string; d: string }[] = [
  { t: "What Hary is", d: "An intelligent business enabler. Hary helps businesses understand what they need, evaluate their options and find a practical way forward." },
  { t: "Mission", d: "Help businesses make better decisions and act on them, with nothing unnecessary in the way." },
  { t: "Vision", d: "Every business has a capable partner that sees clearly what matters." },
  { t: "Audience", d: "Business owners and leadership teams facing decisions about tools, processes and growth. To be confirmed." },
];

export const values: KV[] = [
  { k: "Discernment", v: "We find what matters and leave the rest." },
  { k: "Capability", v: "Good advice is only half the job. We make it work." },
  { k: "Clarity", v: "If it can't be explained simply, it isn't understood yet." },
  { k: "Resourcefulness", v: "We start with what a business already has." },
  { k: "Confidence", v: "We give a recommendation, not a menu." },
];

export const personality: [string, string][] = [
  ["Intelligent", "Clever"],
  ["Capable", "Corporate"],
  ["Confident", "Loud"],
  ["Simple", "Basic"],
  ["Solution-minded", "Tech-obsessed"],
];

export const construction: KV[] = [
  { k: "Circle", v: "Diameter D" },
  { k: "Flat width", v: "0.618 D, the golden section" },
  { k: "Cut position", v: "0.786 r below the centre" },
  { k: "Proportion", v: "Height 0.893 × width" },
  { k: "Corners", v: "Sharp, never rounded" },
];

export const typeScale: { spec: [string, string]; sample: string; style: "display" | "heading" | "subhead" | "body" | "label" }[] = [
  { spec: ["DISPLAY 600", "−3.5% · 0.95"], sample: "Clear decisions", style: "display" },
  { spec: ["HEADING 500", "−2.5% · 1.1"], sample: "Know what matters first", style: "heading" },
  { spec: ["SUBHEAD 500", "−1% · 1.3"], sample: "Three options, one recommendation", style: "subhead" },
  { spec: ["BODY 400", "0 · 1.5"], sample: "We look at how your business runs today, find the two or three changes that matter, and help you make them work.", style: "body" },
  { spec: ["LABEL MONO 400", "+6% · caps"], sample: "Step 02 · Evaluate options", style: "label" },
];

export const voiceTips: [string, string][] = [
  ["Say the useful thing first.", "Lead with the answer, then the reason."],
  ["Use plain words.", "Use business language, not technology language."],
  ["Recommend.", "Give a view and stand behind it."],
  ["Cut.", "If a sentence still works without a word, remove the word."],
];

export const weSay: [string, string][] = [
  ["You need two of these tools, not five.", "Unlock a comprehensive suite of solutions."],
  ["Here's what we recommend, and why.", "There are many exciting possibilities."],
  ["Set up in a week. Paid back in a quarter.", "Revolutionise your workflow with AI."],
  ["We'll tell you if you don't need it.", "Best-in-class, cutting-edge, seamless."],
  ["Have a business problem? Talk to Hary.", "Let's synergise your growth journey!"],
];

export const minSizes = [48, 32, 24, 16].map((px) => ({
  px,
  src: `02_LOGO_VARIATIONS/03_STANDALONE_ICON/Small_Size/HARY_Symbol_Charcoal_${px}px_v01.png`,
}));
