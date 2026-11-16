/** Data from HARY_Brand_Presentation.dc.html renderVals(). Paths are relative to BUSINESS_BRAND_ASSETS. */
export type Item = { src: string; n: string };

const M = "10_BRAND_MOCKUPS_AND_PRESENTATION/";
const it = (a: [string, string][]): Item[] => a.map((x) => ({ src: x[0], n: x[1] }));
const mk = (a: [string, string][]): Item[] => a.map((x) => ({ src: M + x[0], n: x[1] }));

export const PAIRS: { a: string; b: string }[] = [
  ["Intelligent", "Clever"],
  ["Capable", "Corporate"],
  ["Confident", "Loud"],
  ["Simple", "Basic"],
  ["Solution-minded", "Tech-obsessed"],
].map((p) => ({ a: p[0], b: p[1] }));

export const ICONS = ["ArrowRight", "Document", "Mail", "Check"].map(
  (n) => `05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_${n}_v01.svg`,
);

export const PORTFOLIO: { title: string; folder: string; items: Item[] }[] = [
  {
    title: "Print and stationery",
    folder: "08",
    items: it([
      ["08_PRINT_AND_STATIONERY/01_BUSINESS_CARDS/Front_Design/HARY_Business_Card_Front_v01_PREVIEW.png", "Business card"],
      ["08_PRINT_AND_STATIONERY/02_LETTERHEADS/Official_Letterhead/HARY_Letterhead_A4_v01_PREVIEW.png", "Letterhead A4"],
      ["08_PRINT_AND_STATIONERY/06_PRINT_PROMOTIONAL_ITEMS/Flyers/HARY_Flyer_A5_Front_v01_PREVIEW.png", "Flyer A5"],
      ["09_MARKETING_AND_PROMOTIONAL_MATERIALS/01_COMPANY_PROFILE/Company_Profile_Cover/HARY_Company_Profile_01_Cover_v01_PREVIEW.png", "Company profile"],
    ]),
  },
  {
    title: "Social and digital",
    folder: "06 · 07",
    items: it([
      ["06_SOCIAL_MEDIA_ASSETS/01_INSTAGRAM/01_FEED_POSTS/Portrait_Post_1080x1350/HARY_IG_Portrait_Statement_v01.png", "Instagram post"],
      ["06_SOCIAL_MEDIA_ASSETS/01_INSTAGRAM/03_STORIES/Promotions/HARY_IG_Story_Promotion_v01.png", "Story"],
      ["07_DIGITAL_BRAND_ASSETS/05_DIGITAL_ADVERTISING/Display_Ads/HARY_Display_HalfPage_v01.png", "Display ad"],
      ["06_SOCIAL_MEDIA_ASSETS/06_GENERAL_SOCIAL_TEMPLATES/Events/HARY_GEN_Event_v01.png", "Event post"],
    ]),
  },
];

export const SHOWCASE: { src: string; label: string; head: string; body: string }[] = [
  {
    src: M + "02_STATIONERY_MOCKUPS/Business_Cards/HARY_MOCKUP_Business_Cards_v01.png",
    label: "Stationery",
    head: "Quiet on the desk, clear in the hand.",
    body: "White card, Charcoal back, one Crop. The logo is in the same position on every printed item.",
  },
  {
    src: M + "04_DIGITAL_MOCKUPS/Website/HARY_MOCKUP_Website_Desktop_v01.png",
    label: "Digital",
    head: "Type does the work.",
    body: "Live headlines in Instrument Sans, the Ground Line under them, and the Crop on section backgrounds.",
  },
];

export const COLLECTION: { title: string; items: Item[] }[] = [
  {
    title: "Logo, stationery, physical",
    items: mk([
      ["01_LOGO_MOCKUPS/Logo_On_Light_Background/HARY_MOCKUP_Logo_Light_v01.png", "Logo on Ivory"],
      ["01_LOGO_MOCKUPS/Logo_Embossed/HARY_MOCKUP_Symbol_Blind_Emboss_v01.png", "Blind emboss"],
      ["02_STATIONERY_MOCKUPS/Letterheads/HARY_MOCKUP_Letterhead_v01.png", "Letterhead"],
      ["02_STATIONERY_MOCKUPS/Envelopes/HARY_MOCKUP_Envelopes_v01.png", "Envelopes"],
      ["05_PHYSICAL_BRANDING/Storefront_Signage/HARY_MOCKUP_Fascia_Sign_v01.png", "Fascia sign"],
      ["05_PHYSICAL_BRANDING/Uniforms/HARY_MOCKUP_Staff_ID_and_Badge_v01.png", "ID and badge"],
    ]),
  },
  {
    title: "Digital, office, merchandise",
    items: mk([
      ["04_DIGITAL_MOCKUPS/Mobile/HARY_MOCKUP_Mobile_App_v01.png", "Mobile"],
      ["04_DIGITAL_MOCKUPS/Email/HARY_MOCKUP_Newsletter_v01.png", "Newsletter"],
      ["04_DIGITAL_MOCKUPS/Social_Media/HARY_MOCKUP_Instagram_Grid_v01.png", "Instagram grid"],
      ["02_STATIONERY_MOCKUPS/Office_Stationery/HARY_MOCKUP_Office_Stationery_v01.png", "Office stationery"],
      ["05_PHYSICAL_BRANDING/Office_Signage/HARY_MOCKUP_Reception_Wall_v01.png", "Reception wall"],
      ["05_PHYSICAL_BRANDING/Merchandise/HARY_MOCKUP_Notebook_v01.png", "Notebook"],
    ]),
  },
];
