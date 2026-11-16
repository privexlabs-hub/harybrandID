/** Data from HARY_Official_Document_Formatting_Guide.dc.html renderVals(). */
import type { CSSProperties } from "react";

export type KV = { k: string; v: string };
const kv = (a: [string, string][]): KV[] => a.map((r) => ({ k: r[0], v: r[1] }));

export const SETUP = kv([
  ["Paper", "A4 portrait, 210 × 297 mm."],
  ["Margins", "20 mm left and right; text starts 42 mm from the top and ends 28 mm from the bottom."],
  ["Header", "Logo top-left, 30 px high in Word (about 10.6 mm). Address top-right, 8 pt, Graphite."],
  ["Footer", 'A thin Charcoal rule, the legal line on the left in 7 pt Ash, and "Page X of Y" on the right.'],
  ["Title", "One per document: 24 pt, bold, with the Ground Line under it."],
  ["Letters", "No title. The recipient block starts at the top of the text area so it fits a C5 or DL window."],
  ["Colour", "Text Charcoal #171A19; secondary text Graphite #3D413F; labels Ash #5E625F. No other colours."],
  ["File type", "Edit in .docx; send as PDF. Never send an editable file to a client."],
]);

const SANS = "var(--font-sans)";
const MONO = "var(--font-mono)";

/** Type specimen rows; `style` carries the values the original interpolated into the sample's style. */
export const TYPE: { spec: string; sample: string; style: CSSProperties }[] = [
  { spec: "TITLE · 24 PT BOLD", sample: "Invoice", style: { fontFamily: SANS, fontSize: "24pt", fontWeight: 600, letterSpacing: "-.02em", textTransform: "none" } },
  { spec: "HEADING · 13 PT BOLD", sample: "What we recommend", style: { fontFamily: SANS, fontSize: "13pt", fontWeight: 600, letterSpacing: "0", textTransform: "none" } },
  { spec: "BODY · 10.5 / 15 PT", sample: "We look at how your business runs today and find what matters.", style: { fontFamily: SANS, fontSize: "10.5pt", fontWeight: 400, letterSpacing: "0", textTransform: "none" } },
  { spec: "SECONDARY · 10.5 PT GRAPHITE", sample: "Supporting detail and notes.", style: { fontFamily: SANS, fontSize: "10.5pt", fontWeight: 400, letterSpacing: "0", textTransform: "none" } },
  { spec: "LABEL · 7.5 PT MONO CAPS", sample: "Invoice number", style: { fontFamily: MONO, fontSize: "7.5pt", fontWeight: 400, letterSpacing: ".06em", textTransform: "uppercase" } },
  { spec: "FIGURES · MONO", sample: "HRY-0001 · 4,350.00", style: { fontFamily: MONO, fontSize: "9.5pt", fontWeight: 400, letterSpacing: "0", textTransform: "none" } },
  { spec: "FOOTER · 7 PT ASH", sample: "[Hary legal entity] · [Registered number]", style: { fontFamily: SANS, fontSize: "7pt", fontWeight: 400, letterSpacing: "0", textTransform: "none" } },
];

export const TYPE_RULES = [
  "Sentence case for titles and headings. No all-caps except mono labels.",
  "Left-aligned, never justified. No underlines except links.",
  "One idea per paragraph, three or four lines at most.",
  "No colour, italics or bold for emphasis; restructure the sentence instead.",
];

export const DEMO = [
  { a: "Needs assessment", b: "1", c: "1,200.00", d: "1,200.00" },
  { a: "Solution set-up", b: "1", c: "2,250.00", d: "2,250.00" },
  { a: "Support, monthly", b: "3", c: "300.00", d: "900.00" },
];

export const TABLES = kv([
  ["Lines", "A heavy rule above the header row, hairlines between rows. No vertical lines, no boxes, no shading except the recommended option."],
  ["Header row", "Mono, 7 pt, caps, Ash."],
  ["Numbers", "JetBrains Mono, right-aligned, two decimals, thousands separators."],
  ["Totals", "Right half of the page; the final total is bold with a heavy rule above it."],
  ["Dates", 'DD/MM/YYYY in tables; "13 November 2026" in running text.'],
  ["References", "HRY-0001 for invoices, HRY-Q- quotes, HRY-R- receipts, HRY-PO- orders."],
  ["Currency", "State it once, in the header or the total line, not on every figure."],
]);

export const WRITING = kv([
  ["Lead with the answer", "The first sentence says what the reader needs to know or do."],
  ["One recommendation", "Proposals recommend one option and say why."],
  ["Plain words", "Business language, not technology language."],
  ["Short", "If a sentence works without a word, remove the word."],
  ["Placeholders", "[Square brackets] mark every field to replace. None may remain."],
  ["Names", 'Always "Hary", never "HARY" in running text.'],
  ["Sign-off", '"Kind regards," then name and role.'],
]);

export const CHECKLIST = [
  "Every [bracketed] placeholder is replaced.",
  "The reference number is unique and follows the series.",
  "Names, amounts and dates have been checked twice.",
  "Tax and legal details match the current registration.",
  "Totals add up; currency is stated once.",
  "Page numbers and the legal footer are present.",
  "The fonts are installed, or the PDF has been checked.",
  "Exported to PDF and named HARY_[Type]_[Ref].pdf.",
  "Sent from a Hary email address with the signature.",
];
