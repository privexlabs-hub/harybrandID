// Loads the brand fonts for text measurement and outlining (same-origin, self-hosted woff files).
import opentype from "opentype.js";
import type { Fonts } from "@/lib/generators/social";

async function load(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("Could not load " + url);
  return opentype.parse(await r.arrayBuffer());
}

export async function loadFonts(): Promise<Fonts> {
  const sans = (w: number) => `/fonts/instrument-sans-latin-${w}-normal.woff`;
  const [f6, f5, f4, fm] = await Promise.all([load(sans(600)), load(sans(500)), load(sans(400)), load("/fonts/jetbrains-mono-latin-400-normal.woff")]);
  return { 600: f6, 500: f5, 400: f4, mono: fm };
}
