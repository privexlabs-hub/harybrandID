/** Data from HARY_Print_Production_Guide.dc.html renderVals(). */
export type KV = { k: string; v: string };
const kv = (a: [string, string][]): KV[] => a.map((r) => ({ k: r[0], v: r[1] }));

export const COVER_PARTS = [
  "A · Bleed and trim guidelines (pages 02–03)",
  "B · Colour production guide (page 04)",
  "C · Print quality checklist (page 05)",
];

export const TERMS = kv([
  ["Trim", "The finished size, where the sheet is cut."],
  ["Bleed", "Background colour and the Crop extend 3 mm past the trim (10 mm on large format), so cutting tolerance never leaves a white edge."],
  ["Safe area", "Text, the logo and anything important stay inside it: 4 mm on cards, 6–8 mm on A6–A5, 10–15 mm on A4 and larger, 40–100 mm on banners."],
  ["Crop marks", "Included on small formats (cards, A6–A3) in the print PDFs. Large-format printers use their own marks."],
  ["Folds", "Tri-fold A4: panels 97 / 100 / 100 mm, so the inside flap folds without buckling."],
  ["Envelopes", "Bought ready-made, so they’re printed without bleed. Keep the address window area clear."],
]);

export type Spec = { a: string; t: string; b: string; s: string; n: string };
export const SPECS: Spec[] = (
  [
    ["Business card", "85 × 55", "3", "4", "Two pages: front, back"],
    ["Letterhead / continuation", "210 × 297", "3", "15", "Writing area 50–267 mm from the top; fold marks at 99 and 198"],
    ["Envelope DL / C5 / C4", "220×110 · 229×162 · 324×229", "0", "10", "Printed on ready-made envelopes"],
    ["Notepad A5 · memo pad A6", "148 × 210 · 105 × 148", "3", "8 · 6", "Glue edge at the top; 50 sheets"],
    ["Presentation folder", "445 × 310 (outer)", "3", "12", "The printer supplies the die-line; spine 5 mm"],
    ["Document cover", "210 × 297", "3", "15", ""],
    ["Sticky note", "76 × 76", "0", "4", "Adhesive strip at the top 12 mm"],
    ["Staff ID · access card", "54 × 86 · 86 × 54", "2", "3", "CR80 card printer; keep chip and stripe zones clear"],
    ["Name badge", "90 × 55", "2", "4", "Insert for a reusable holder"],
    ["Flyer A5", "148 × 210", "3", "8", "Two pages: front, back"],
    ["Brochure tri-fold", "297 × 210", "3", "8", "Folds at 97 and 197 (outside)"],
    ["Poster A2", "420 × 594", "3", "15", "Scales in proportion to A3/A1"],
    ["Banner", "2000 × 1000", "10", "50", "Eyelets every 940 mm"],
    ["Roll-up", "850 × 2000", "10", "40", "Bottom 150 mm sits inside the base"],
    ["Event backdrop", "3000 × 2250", "10", "100", "Logo at head height for photos"],
    ["Stickers", "Ø 50 · 80 × 30", "2", "4 · 3", "Die-cut to shape"],
    ["Company profile pages", "210 × 297", "3", "15", "Saddle-stitched; pages in multiples of 4"],
    ["Service brochure", "297 × 210", "3", "8", "Tri-fold, as above"],
    ["Campaign concept board", "420 × 297", "3", "15", "For review, not print runs"],
    ["Print ads", "210 × 297 · 210 × 148.5", "3", "12 · 10", "Check each publication’s spec"],
    ["Cards: thank-you, welcome, promo, invitation", "148 × 105", "3", "6", "Two pages: front, back"],
    ["Client information sheet", "210 × 297", "3", "15", ""],
    ["Event badge A6 · agenda A5", "105 × 148 · 148 × 210", "3", "6 · 8", "Lanyard slot 15 × 3 mm on the badge"],
    ["Exhibition counter", "1000 × 900", "10", "40", "Confirm the stand system size"],
  ] as [string, string, string, string, string][]
).map((d) => ({ a: d[0], t: d[1], b: d[2], s: d[3], n: d[4] }));

export const COLOUR = kv([
  ["Colour mode", "Supply PDFs to the printer’s profile (usually Coated FOGRA39 or PSO Uncoated). The sources are RGB, so convert at export, not before."],
  ["Paper", "Uncoated warm white is preferred. It suits the calm, flat identity and makes Ivory possible without ink."],
  ["Large dark areas", "Use the rich black build for Charcoal backgrounds, so they print deep and even, not grey."],
  ["Small black text", "Under 12 pt: 100% K only, never rich black, to avoid colour fringing."],
  ["Ivory backgrounds", "On uncoated stock, use a warm-white paper and no ink; on coated stock, print the CMYK value."],
  ["Slate", "Background colour only. Check it on the proof: it can drift green on uncoated paper."],
  ["Proofing", "Always ask for a hard proof on the real paper for the first run of any item. Screens can’t show uncoated colour."],
  ["Finishes", "Matte or uncoated only. No gloss, foil, spot UV or metallic inks."],
  ["Large format", "Ask for a printed strip of Charcoal and Slate on the actual material (PVC, fabric) before the full run."],
]);

export const BEFORE = [
  "The file is the latest version, and placeholder [brackets] have been replaced.",
  "Names, numbers, emails and the web address have been checked letter by letter.",
  "Text and the logo sit inside the safe area (show GUIDES_HIDDEN).",
  "Background colours extend into the bleed.",
  "The logo is the master file, not resized out of proportion, recoloured or redrawn.",
  "Fonts are outlined (the print PDFs already are) or embedded.",
  "Images are at least 300 dpi at final size (150 dpi for large format).",
  "Colour has been converted to the printer’s profile; small text is 100% K.",
  "The PDF is exported as PDF/X-4 with crop marks where needed.",
  "Two-sided items: the page order is front, then back.",
  "The file is named HARY_[Item]_FINAL.pdf and saved to Print_Ready_Files.",
];

export const AFTER = [
  "The proof is on the specified paper and finish.",
  "Charcoal is deep and even; Ivory is warm, not yellow or grey.",
  "Nothing important is trimmed; there are no white edges.",
  "Folds sit on the fold lines; panels are the right way up.",
  "Text is sharp; there are no missing or substituted characters.",
  "The quantity, size and paper match the order.",
  "The delivery has been spot-checked: first, middle and last sheets.",
  "Approved files and the printer’s details are recorded in Print_Ready_Files.",
  "Any issue is noted for the next run.",
];
