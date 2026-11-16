/** Slide labels and speaker notes from HARY_Presentation_Template.dc.html (data-label / data-screen-label / data-speaker-notes). */
export type SlideMeta = { label: string; screenLabel: string; notes: string };

export const TEMPLATE_SLIDES: SlideMeta[] = [
  { label: "Title", screenLabel: "01 Title", notes: "Title slide. Replace the title and client line." },
  { label: "Section", screenLabel: "02 Section", notes: "Section divider." },
  { label: "Content", screenLabel: "03 Content", notes: "Standard content slide: headline states the point; three supporting points." },
  { label: "Options", screenLabel: "04 Options", notes: "Options and recommendation. Hary always recommends one." },
  { label: "Statement", screenLabel: "05 Statement", notes: "One-number or one-line statement slide." },
  { label: "Close", screenLabel: "06 Close", notes: "Closing slide with contact." },
];
