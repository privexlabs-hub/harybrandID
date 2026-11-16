/** The three HTML email files in 07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING. */
export type EmailName = "footer" | "signature" | "newsletter";

export type EmailTemplate = {
  name: EmailName;
  title: string;
  description: string;
  /** Path relative to BUSINESS_BRAND_ASSETS */
  path: string;
  /** Preview frame height (px) at desktop / mobile width */
  height: { desktop: number; mobile: number };
  placeholders: { token: string; use: string }[];
  /** Extra notes about the file (fixed links, external requests). */
  notes?: string[];
};

const BASE = "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING";

export const EMAIL_TEMPLATES: Record<EmailName, EmailTemplate> = {
  footer: {
    name: "footer",
    title: "Email footer",
    description:
      "HTML footer block on Charcoal: the Ivory logo, the tagline, the legal entity and address, links, and the unsubscribe line. Paste it inside any 600 px email table. Replace [bracketed] text and LINK_URLs.",
    path: `${BASE}/Email_Footers/HARY_Email_Footer_v01.html`,
    height: { desktop: 300, mobile: 380 },
    placeholders: [
      { token: "ASSET_URL", use: "Folder URL where HARY_Logo_Email_Ivory_320x80_v01.png is hosted (the logo image)." },
      { token: "LINK_URL", use: "The hary.com, LinkedIn and Instagram links." },
      { token: "UNSUBSCRIBE_URL", use: "Your email platform’s unsubscribe link." },
      { token: "PREFERENCES_URL", use: "Your email platform’s preferences link." },
    ],
  },
  signature: {
    name: "signature",
    title: "Email signature",
    description:
      "HTML signature: name, role, email and phone, a 2 px Charcoal rule, the Charcoal logo and the tagline. Copy everything between the START and END markers into your mail client’s signature editor (HTML mode).",
    path: `${BASE}/Email_Signatures/HARY_Email_Signature_v01.html`,
    height: { desktop: 220, mobile: 240 },
    placeholders: [
      { token: "LOGO_URL", use: "Folder URL where HARY_Logo_Email_Charcoal_320x80_v01.png is hosted. Display size 160 × 40 (the file is 2× for sharpness)." },
    ],
    notes: ["The email link (mailto:name@hary.com) and the logo link (https://hary.com) are written into the file; change them along with the [bracketed] text."],
  },
  newsletter: {
    name: "newsletter",
    title: "Newsletter template",
    description:
      "Complete HTML newsletter built with tables and inline styles so it works in Outlook, Gmail and Apple Mail: 600 px, mobile-responsive, header image, banner, one main story, at most two short items and the footer.",
    path: `${BASE}/Newsletter_Templates/HARY_Newsletter_Template_v01.html`,
    height: { desktop: 1500, mobile: 1700 },
    placeholders: [
      { token: "ASSET_URL", use: "Folder URL where the 02_EMAIL_BRANDING images are uploaded (header, banner and footer logo)." },
      { token: "LINK_URL", use: "Every story, button and social link." },
      { token: "UNSUBSCRIBE_URL", use: "Your email platform’s unsubscribe link." },
      { token: "PREFERENCES_URL", use: "Your email platform’s preferences link." },
    ],
    notes: ["In email clients the file loads Instrument Sans from Google Fonts where supported; Helvetica/Arial is the fallback. The preview here uses the self-hosted font instead."],
  },
};

export const EMAIL_NAMES = Object.keys(EMAIL_TEMPLATES) as EmailName[];
