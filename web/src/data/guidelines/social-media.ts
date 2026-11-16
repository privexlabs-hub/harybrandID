/** renderVals() from 06_SOCIAL_MEDIA_ASSETS/07_SOCIAL_MEDIA_GUIDELINES/HARY_Social_Media_Guidelines.dc.html */
import type { AssetItem } from "@/components/guide";

const SM = "06_SOCIAL_MEDIA_ASSETS/";
const IG = SM + "01_INSTAGRAM/";

export const heroPosts: string[] = [
  IG + "01_FEED_POSTS/Square_Post_1080x1080/HARY_IG_Square_Statement_v01.png",
  IG + "01_FEED_POSTS/Square_Post_1080x1080/HARY_IG_Square_Crop_v01.png",
  IG + "01_FEED_POSTS/Square_Post_1080x1080/HARY_IG_Square_Proof_v01.png",
];

export const principles: { t: string; d: string }[] = [
  ["One idea per post", "A single point the reader can act on. If it needs two, make a carousel."],
  ["Lead with the answer", "The headline states the point, not the topic."],
  ["Same five parts", "Label, headline, Ground Line, body and logo, always in the same positions."],
  ["Logo bottom-left", "Charcoal on light, Ivory on dark. Never moved, never resized within a format."],
  ["One device per post", "Ground Line, Crop or Symbol Frame, never two together."],
  ["Brand colours only", "Ivory, White and Charcoal for most posts; Slate only as the Crop colour."],
  ["Real photography", "People and businesses from the brief, never stock clichés."],
].map((p) => ({ t: p[0], d: p[1] }));

export const parts: { k: string; n: string; d: string; s: string }[] = [
  ["A", "Label", "Mono, caps, top-left at the margin. Topic, step or page count.", "24 px"],
  ["B", "Headline", "Instrument Sans 600, −4%, leading 0.96. Stacked from the bottom up.", "64–112 px"],
  ["C", "Ground Line", "0.618 of the headline width, 6% of the headline size thick.", "e.g. 6 px"],
  ["D", "Body", "Instrument Sans 400, leading 1.4. Optional, one or two sentences.", "36 px"],
  ["E", "Logo", "Horizontal lockup, bottom-left on the margin. Symbol alone on middle carousel slides.", "58 px high"],
].map((p) => ({ k: p[0], n: p[1], d: p[2], s: p[3] }));

export const say: [string, string][] = [
  ["“You probably need two tools, not five.”", "“Unlock a comprehensive suite of solutions!”"],
  ["A real client result, with permission", "Vague claims without a number or a name"],
  ["A question your audience is asking", "Trending formats that don’t fit the brand"],
  ["Plain sentence case", "ALL CAPS, emoji strings, exclamation marks"],
  ["One clear call to action", "Three links and a discount code"],
];

export const rules: { n: string; t: string }[] = [
  "Keep the 96 px margin; nothing but backgrounds and the Crop goes outside it.",
  "Use the Crop at least 60% of the short side, with the arc and flat both visible.",
  "Never place text over a photograph; use the image layouts.",
  "Write alt text for every image post; describe the point, not the design.",
  "Body text at least 32 px at 1080 so it stays readable on phones.",
  "Hashtags: three at most, at the end of the caption, never in the image.",
  "Video: burn-in captions with the overlay template; keep them inside the safe zone.",
  "Mark advertising or partnerships as each platform requires.",
].map((t, i) => ({ n: String(i + 1).padStart(2, "0"), t }));

export const dims: { p: string; f: string; s: string; r: string; n: string; dir: string }[] = [
  ["Instagram", "Feed post: square", "1080 × 1080", "1:1", "Grid preview crops to 3:4", "01_INSTAGRAM/01_FEED_POSTS"],
  ["", "Feed post: portrait", "1080 × 1350", "4:5", "Recommended feed format", "01_INSTAGRAM/01_FEED_POSTS"],
  ["", "Carousel slide", "1080 × 1350", "4:5", "All slides share one ratio", "01_INSTAGRAM/02_CAROUSELS"],
  ["", "Story", "1080 × 1920", "9:16", "Keep 250 top / 340 bottom clear", "01_INSTAGRAM/03_STORIES"],
  ["", "Reel cover", "1080 × 1920", "9:16", "Content inside the central 1080 × 1440", "01_INSTAGRAM/04_REELS"],
  ["", "Highlight cover", "1080 × 1920", "9:16", "Shown as a small circle; icon centred", "01_INSTAGRAM/05_HIGHLIGHTS"],
  ["Facebook", "Feed post", "1080 × 1350", "4:5", "Square 1080 × 1080 also works", "02_FACEBOOK/Feed_Posts"],
  ["", "Link image", "1200 × 630", "1.91:1", "", "02_FACEBOOK/Feed_Posts"],
  ["", "Page cover", "851 × 315 (2×)", "2.7:1", "Supplied at 1702 × 630 for sharpness; mobile crops the sides", "02_FACEBOOK/Cover_Banners"],
  ["", "Story", "1080 × 1920", "9:16", "Same safe zone as Instagram", "02_FACEBOOK/Stories"],
  ["LinkedIn", "Post image", "1080 × 1350", "4:5", "Square also works", "03_LINKEDIN/Company_Posts"],
  ["", "Link image", "1200 × 627", "1.91:1", "", "03_LINKEDIN/Company_Posts"],
  ["", "Company page cover", "1128 × 191", "5.9:1", "Left side sits behind the page logo", "03_LINKEDIN/Company_Banner"],
  ["", "Document carousel", "1080 × 1350", "4:5", "Upload the set as one PDF", "03_LINKEDIN/Professional_Carousels"],
  ["TikTok", "Video cover / overlay", "1080 × 1920", "9:16", "Keep the right 120–140 px clear of controls", "04_TIKTOK"],
  ["YouTube", "Channel banner", "2560 × 1440", "16:9", "All text and logo inside the central 1546 × 423", "05_YOUTUBE/Channel_Banner"],
  ["", "Thumbnail", "1280 × 720", "16:9", "Read at small size; bottom-right is covered by the timestamp", "05_YOUTUBE/Video_Thumbnails"],
  ["", "End screen", "1920 × 1080", "16:9", "Zones sit under YouTube’s video and subscribe elements", "05_YOUTUBE/Video_End_Screens"],
  ["All", "Profile picture", "1080 × 1080", "1:1", "Circular crop; uses the symbol", "00_PROFILE_ICONS"],
].map((d) => ({ p: d[0], f: d[1], s: d[2], r: d[3], n: d[4], dir: d[5] }));

export const steps: { n: string; t: string; d: string }[] = [
  ["01", "Install the fonts.", "Instrument Sans (400, 500, 600) and JetBrains Mono (400), free from Google Fonts."],
  ["02", "Open the SVG", "in Figma, Illustrator, Affinity or Inkscape. Every element is a named layer."],
  ["03", "Replace the text.", "Square brackets mark placeholder text. Keep the sizes; shorten the copy instead."],
  ["04", "Replace the image.", "Put the photograph in place of IMAGE_PLACEHOLDER, cropped to the same box, or clip it to the Symbol Frame."],
  ["05", "Check the safe zone.", "Show GUIDES_HIDDEN on stories, reels, TikTok and YouTube, then hide it again."],
  ["06", "Export", "at 1× as PNG (or JPG at 90% for photo-heavy posts), at the size in the file name."],
  ["07", "Save the copy", "as a new file: HARY_[Platform]_[Template]_[Topic]_v01. Keep the original template untouched."],
].map((s) => ({ n: s[0], t: s[1], d: s[2] }));

export const layers: { k: string; v: string }[] = [
  ["BACKGROUND", "Brand colour fill"],
  ["LABEL", "Topic, step or page count"],
  ["HEADLINE · QUOTE · NUMBER", "The main message"],
  ["GROUND_LINE", "Resize with the headline: 0.618 of its width"],
  ["BODY · ATTRIBUTION · TERMS", "Supporting text"],
  ["IMAGE_PLACEHOLDER", "Replace with a photograph"],
  ["CROP · SYMBOL_FRAME_IMAGE", "The brand device"],
  ["LOGO", "Never edit, move or recolour"],
  ["GUIDES_HIDDEN", "Safe zones; hidden by default"],
].map((l) => ({ k: l[0], v: l[1] }));

export const thumbs: AssetItem[] = [
  [IG + "01_FEED_POSTS/Square_Post_1080x1080/HARY_IG_Square_Statement_v01.png", "IG square"],
  [IG + "01_FEED_POSTS/Portrait_Post_1080x1350/HARY_IG_Portrait_Image_v01.png", "IG portrait"],
  [IG + "01_FEED_POSTS/Portrait_Post_1080x1350/HARY_IG_Portrait_Frame_v01.png", "IG frame"],
  [IG + "02_CAROUSELS/Educational_Carousel/HARY_IG_Carousel_Educational_02_Step_v01.png", "Carousel step"],
  [IG + "02_CAROUSELS/Informational_Carousel/HARY_IG_Carousel_Informational_02_List_v01.png", "Carousel list"],
  [IG + "03_STORIES/Promotions/HARY_IG_Story_Promotion_v01.png", "Story"],
  [IG + "04_REELS/Reel_Covers/HARY_IG_Reel_Cover_v01.png", "Reel cover"],
  [IG + "05_HIGHLIGHTS/Highlight_Covers/HARY_IG_Highlight_Services_v01.png", "Highlight"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/Events/HARY_GEN_Event_v01.png", "Event"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/Special_Offers/HARY_GEN_Special_Offer_v01.png", "Offer"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/Customer_Testimonials/HARY_GEN_Testimonial_v01.png", "Testimonial"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/FAQs/HARY_GEN_FAQ_v01.png", "FAQ"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/Company_Milestones/HARY_GEN_Milestone_v01.png", "Milestone"],
  [SM + "06_GENERAL_SOCIAL_TEMPLATES/Educational_Content/HARY_GEN_Educational_v01.png", "Educational"],
  [SM + "03_LINKEDIN/Professional_Carousels/HARY_LI_Carousel_01_Cover_v01.png", "LinkedIn doc"],
  [SM + "04_TIKTOK/Video_Covers/HARY_TT_Video_Cover_v01.png", "TikTok cover"],
].map((t) => ({ src: t[0], label: t[1], alt: "" }));
