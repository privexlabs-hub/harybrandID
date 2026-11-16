// Word export: docx and the builder load lazily; the header logo PNG is fetched same-origin.
import { asset } from "@/lib/assets";
import type { DocParams } from "@/lib/generators/docSpecs";
import type { Engine } from "./engine";

const LOGO_PNG = "13_SOURCE_FILES_AND_WORKING_DOCUMENTS/06_PRESENTATION_SOURCE_FILES/HARY_Logo_Document_Header_v01.png";

export async function exportDocx(engine: Engine, title: string, params: DocParams): Promise<Blob> {
  const [{ Packer }, { createDocx }, logoRes] = await Promise.all([import("docx"), import("@/lib/generators/docxBuilder"), fetch(asset(LOGO_PNG))]);
  if (!logoRes.ok) throw new Error("Could not load the header logo");
  const logo = new Uint8Array(await logoRes.arrayBuffer());
  const X = createDocx(logo, Math.round(30 * 1344 / 417), 30);
  return Packer.toBlob(X.build({ title, body: engine.toBody(X, params) }));
}
