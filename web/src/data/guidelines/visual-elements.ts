/** Data from 05_BRAND_VISUAL_ELEMENTS/07_VISUAL_ELEMENT_GUIDELINES/HARY_Visual_Element_Guidelines.dc.html */
import type { IconItem, KV } from "@/components/guide";

const ICON_DIR = "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/";
/** Library path of a primary line icon. */
export const iconPath = (name: string) => `${ICON_DIR}HARY_Icon_${name}_v01.svg`;

const names = ["ArrowRight", "ArrowLeft", "ArrowUpRight", "ChevronDown", "ChevronRight", "Plus", "Minus", "Close", "Check", "Menu", "Search", "Download", "Copy", "Document", "Mail", "Phone", "Location", "Calendar", "User", "Clock"];

/** renderVals().icons */
export const icons: IconItem[] = names.map((n) => ({ name: n.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), src: iconPath(n) }));

export const groundLine: KV[] = [
  { k: "Thickness", v: "1/12 of the headline cap height" },
  { k: "Length", v: "0.618 of the text block width, the same ratio as the symbol's flat" },
  { k: "Position", v: "Below the headline, left aligned, one line-gap away" },
  { k: "Colour", v: "Charcoal on light grounds, Ivory on dark" },
];
export const groundLineFiles = "02_GRAPHIC_SHAPES/Primary_Shapes";

export const crop: KV[] = [
  { k: "Visible", v: "The arc and part of the flat must both stay on the surface" },
  { k: "Size", v: "At least 60% of the surface's short side" },
  { k: "Colours", v: "Slate on Charcoal (quiet), Ivory on Charcoal, Charcoal on Ivory" },
  { k: "With the logo", v: "Allowed. The logo sits on a calm area, away from the arc" },
];
export const cropFiles = "02_GRAPHIC_SHAPES/Background_Elements";

export const symbolFrame: KV[] = [
  { k: "Content", v: "Photographs only: no flat colour, text or illustration" },
  { k: "Quantity", v: "One per surface, upright, never rotated" },
  { k: "Subject", v: "Keep faces and key detail clear of the cut edge" },
];
export const symbolFrameFile = "02_GRAPHIC_SHAPES/Supporting_Shapes";

export const iconRules: KV[] = [
  { k: "Grid", v: "24 × 24 with a 2-unit safe area" },
  { k: "Stroke", v: "1.5 at 24 px, scaled with the icon" },
  { k: "Corners", v: "Square caps and mitre joins, like the symbol" },
  { k: "Colour", v: "One colour: never filled, never two-tone" },
  { k: "Social icons", v: "Official platform files, unaltered. Never redrawn" },
];

export const photoBriefs = [
  { label: "TO COMMISSION · WORK IN CONTEXT", text: "An owner and an adviser across a table, in daylight. Space at the top for a headline." },
  { label: "TO COMMISSION · DETAIL", text: "Hands, notes, a decision in progress." },
  { label: "TO COMMISSION · TEAM", text: "The Hary team at work, unposed." },
];
export const lookFor = ["Owners and teams at work", "Natural daylight", "Eye level, unposed", "Calm space for type"];
export const avoid = ["Handshakes, staged meetings", "Skylines, glass towers", "Screens full of charts", "Filters, heavy grading"];

export const notUsed: KV[] = [
  { k: "Textures", v: "Would compete with the flat, solid symbol" },
  { k: "Gradients", v: "Read as tech-startup and soften the precision" },
  { k: "Illustrations", v: "A second visual language; tends toward playful" },
  { k: "Decorative elements", v: "Nothing that can't be traced to the symbol" },
  { k: "Diagrams", v: "Allowed when they explain: Charcoal lines, one Slate highlight, Mono labels" },
];

export const solidBackgrounds: { name: string; bg: string; fg?: string; border?: boolean }[] = [
  { name: "Charcoal", bg: "#171A19", fg: "#F3F1EB" },
  { name: "Ivory", bg: "#F3F1EB", border: true },
  { name: "White", bg: "#FFFFFF", border: true },
  { name: "Slate · secondary", bg: "#5F6E6A", fg: "#F3F1EB" },
];
