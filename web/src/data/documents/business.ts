/** Content of HARY_Business_Documents.dc.html (11 Business document templates). */

export const INTRO = {
  eyebrow: "11 Business document templates · v01 · A4",
  title: "Business documents",
  body: "These share the letterhead system: 20 mm side margins, the logo top-left and the legal line at the foot. Figures are in JetBrains Mono so columns align. Bracketed text is placeholder. Tax fields must follow local requirements, so confirm them with your accountant.",
};

export const CAPTIONS = {
  invoice: "FD-01 · Invoice (duplicate and retitle for Quotation / Receipt / Purchase order)",
  proposal: "BP-01 · Proposal cover (business / partnership / service)",
  report: "RP-01 · Report / proposal inner page",
};

export const INVOICE_META: [string, string][] = [
  ["Number", "[HRY-0001]"],
  ["Date", "[DD/MM/YYYY]"],
  ["Due", "[DD/MM/YYYY]"],
];

export const INVOICE_LINES: { desc: string; qty: string; rate: string; amount: string }[] = [
  { desc: "[Needs assessment]", qty: "1", rate: "[0.00]", amount: "[0.00]" },
  { desc: "[Solution set-up]", qty: "1", rate: "[0.00]", amount: "[0.00]" },
  { desc: "[Support, monthly]", qty: "3", rate: "[0.00]", amount: "[0.00]" },
];

export const REPORT_OPTIONS: { option: string; approach: string; time: string; cost: string; recommended?: boolean }[] = [
  { option: "A", approach: "[Keep current set-up]", time: "[–]", cost: "[–]" },
  { option: "B", approach: "[Recommended approach]", time: "[4 weeks]", cost: "[0.00]", recommended: true },
  { option: "C", approach: "[Full replacement]", time: "[12 weeks]", cost: "[0.00]" },
];
