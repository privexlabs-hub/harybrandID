/**
 * The one place that maps the original project's page files to app routes.
 * Any `.dc.html` link found in the source data goes through `routeForTemplate`.
 */
export const ROUTES = {
  hub: "/",
  hubPage: (id: string) => (id === "home" ? "/" : `/hub/${id}/`),
  studio: "/studio/",
  identityR4: "/identity/",
  identityRounds: "/identity/rounds-1-3/",
  brandGuidelines: "/guidelines/brand/",
  visualElements: "/guidelines/visual-elements/",
  socialMedia: "/guidelines/social-media/",
  digital: "/guidelines/digital/",
  printProduction: "/guidelines/print-production/",
  documentFormatting: "/guidelines/document-formatting/",
  brandPresentation: "/presentations/brand/",
  presentationTemplate: "/presentations/template/",
  businessDocuments: "/documents/business/",
  email: (name: "footer" | "signature" | "newsletter") => `/email/${name}/`,
} as const;

const TEMPLATE_ROUTES: Record<string, string> = {
  "HARY_Brand_Hub.dc.html": ROUTES.hub,
  "HARY_Brand_Studio.dc.html": ROUTES.studio,
  "Hary Identity R4.dc.html": ROUTES.identityR4,
  "Hary Identity.dc.html": ROUTES.identityRounds,
  "HARY_Brand_Guidelines.dc.html": ROUTES.brandGuidelines,
  "HARY_Visual_Element_Guidelines.dc.html": ROUTES.visualElements,
  "HARY_Social_Media_Guidelines.dc.html": ROUTES.socialMedia,
  "HARY_Digital_Brand_Application_Guide.dc.html": ROUTES.digital,
  "HARY_Print_Production_Guide.dc.html": ROUTES.printProduction,
  "HARY_Official_Document_Formatting_Guide.dc.html": ROUTES.documentFormatting,
  "HARY_Brand_Presentation.dc.html": ROUTES.brandPresentation,
  "HARY_Presentation_Template.dc.html": ROUTES.presentationTemplate,
  "HARY_Business_Documents.dc.html": ROUTES.businessDocuments,
  "HARY_Email_Footer_v01.html": ROUTES.email("footer"),
  "HARY_Email_Signature_v01.html": ROUTES.email("signature"),
  "HARY_Newsletter_Template_v01.html": ROUTES.email("newsletter"),
};

/**
 * Route for a page file from the original project (accepts a bare name, a relative path,
 * or a URL-encoded path, optionally with a #hash). Returns null for pages that are not
 * rebuilt (the two archived, superseded pages).
 */
export function routeForTemplate(path: string): string | null {
  const [file] = decodeURIComponent(path).split("#");
  const name = file.split("/").pop() ?? file;
  return TEMPLATE_ROUTES[name] ?? null;
}
