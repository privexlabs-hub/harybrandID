// Studio view-model helpers: category list, naming, thumbnails, params merging and the editable-field walk.
import type { DocParams } from "@/lib/generators/docSpecs";
import type { Params } from "@/lib/generators/social";
import type { StudioTemplate } from "@/lib/studio/engine";
import { sameShape, type Edits } from "@/lib/studio/storage";

export const CATS: [string, string][] = [["06", "Social"], ["07", "Digital"], ["08", "Print"], ["09", "Marketing"], ["10", "Mockups"], ["11", "Documents"], ["12", "Legal"], ["14", "Handover"], ["15", "Guides"]];

export const hum = (s: string) => s.replace(/^\d+_/, "").replace(/_/g, " ").replace(/\b(IG|FB|LI|TT|YT|GEN)\b ?/g, "").replace(/ v01$/, "").trim().replace(/^./, (x) => x.toUpperCase());
export const nameOf = (t: StudioTemplate) => hum(t.file.replace(/^HARY_/, ""));

export const thumbPath = (t: StudioTemplate) =>
  t.lib === "doc" ? "05_BRAND_VISUAL_ELEMENTS/03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_Document_v01.svg"
    : t.lib === "m" ? t.dir + "/" + t.file + ".png"
      : t.lib === "p" ? t.png + "/" + t.file + "_PREVIEW.png"
        : t.dir + "/" + t.file + ".png";

export const sizeOf = (t: StudioTemplate) => (t.lib === "doc" ? "A4 · Word" : t.lib === "m" ? "Mockup" : t.lib === "p" ? `${t.W} × ${t.H} mm` : `${t.W} × ${t.H}`);
export const filePath = (t: StudioTemplate) => t.dir + "/" + t.file + (t.lib === "doc" ? ".docx" : t.lib === "m" ? ".png" : ".svg");

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/** Defaults deep-cloned, with stored edits applied where their shape matches the default. */
export function paramsOf(t: StudioTemplate, edits: Edits): Params & DocParams {
  const base = clone(t.p) as Record<string, unknown>;
  const e = edits[t.id];
  if (e) for (const k of Object.keys(e)) if (k in base && sameShape(base[k], e[k])) base[k] = clone(e[k]);
  return base as Params & DocParams;
}

/** New edits after setting the value at `path` (stores the whole top-level key, as the original). */
export function setPath(t: StudioTemplate, edits: Edits, path: (string | number)[], val: unknown): Edits {
  const e = clone(edits);
  const p = e[t.id] || {};
  const full = paramsOf(t, edits) as unknown as Record<string | number, unknown>;
  let o = full;
  for (let i = 0; i < path.length - 1; i++) o = o[path[i]] as Record<string | number, unknown>;
  o[path[path.length - 1]] = val;
  p[path[0] as string] = full[path[0]];
  e[t.id] = p;
  return e;
}

const LB: Record<string, string> = { head: "Headline", body: "Body", label: "Label", page: "Page number", num: "Number", attr: "Attribution", quote: "Quote", btn: "Button", terms: "Terms", q: "Question", a: "Answer", day: "Day", month: "Month", caption: "Caption", kicker: "Kicker", handle: "Handle", name: "Name", role: "Role", contact: "Contact", address: "Address", legal: "Legal line", ret: "Return text", sub: "Subtitle", web: "Web address", rows: "Row", steps: "Step", flap: "Flap item", coverHead: "Cover headline", coverLabel: "Cover label", flapLabel: "Flap label", rsvp: "RSVP", event: "Event", kv: "Key visual note", formats: "Formats", nums: "Figure", noLabel: "Number label" };const NL: Record<string, string> = { hs: "Headline size", ns: "Number size", qs: "Quote size", pt: "Headline size (pt)", fw: "Frame width (0–1)", imgH: "Image height", img: "Image height", rightSafe: "Right safe zone", m: "Margin", lh: "Logo height" };
const TL: Record<string, string> = { dark: "Dark background", crop: "Show the Crop", photo: "Portrait photo", atTop: "Headline at top", sticker: "Sticker zone", img: "Use photo" };
const BL: Record<string, string> = { h1: "Title", h2: "Heading", label: "Label", p: "Paragraph", field: "Field label" };

export type Path = (string | number)[];
export interface TextField { key: string; label: string; v: string; rows: number; path: Path }
export interface ToggleField { key: string; label: string; v: boolean }
export interface NumField { key: string; label: string; v: number }
export interface ColorField { key: string; label: string; v: string; dark: boolean }

/** Colour slots: shown as pickers, not text fields. `""` = template default. */
export const COLOR_LABELS: Record<string, string> = { bg: "Background", fg: "Text", fg2: "Supporting text", mut: "Muted labels" };
const isColorKey = (k: string) => k in COLOR_LABELS;

const rowsFor = (v: string) => Math.min(6, Math.max(1, Math.ceil(v.length / 34) + (v.split("\n").length - 1)));

export function deriveFields(t: StudioTemplate, P: Params & DocParams, icons: string[]) {
  const fields: TextField[] = [], toggles: ToggleField[] = [], nums: NumField[] = [], colors: ColorField[] = [];
  const add = (label: string, path: Path, v: string) => fields.push({ key: path.join("."), label, v, rows: rowsFor(v), path });
  const walk = (v: unknown, path: Path, label: string) => {
    if (typeof v === "string") { if (icons.includes(v)) return; add(label, path, v); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, path.concat(i), Array.isArray(x) ? label + " " + (path.length === 1 ? i + 1 : "") : (path.length === 1 ? label + " " + (i + 1) : label + " · " + (i === 0 ? "title" : i === 1 ? "text" : "detail"))));
  };
  if (t.lib === "doc") {
    P.blocks.forEach((b, i) => {
      if (typeof b.v === "string" && b.v) add(BL[b.t] || "Text", ["blocks", i, "v"], b.v);
      if (b.head) b.head.forEach((h, c) => { if (h) add("Table header · " + (c + 1), ["blocks", i, "head", c], h); });
      if (b.rows) b.rows.forEach((r, ri) => r.forEach((c, ci) => add((b.t === "kv" ? "Detail " : b.t === "totals" ? "Total " : "Row ") + (ri + 1) + " · " + (b.t === "kv" ? (ci ? "value" : "label") : "cell " + (ci + 1)), ["blocks", i, "rows", ri, ci], c)));
      if (b.items) b.items.forEach((it, ii) => add("Checklist item " + (ii + 1), ["blocks", i, "items", ii], it));
    });
  } else {
    Object.keys(P).forEach((k) => {
      const v = P[k];
      if (isColorKey(k) && typeof v === "string") { colors.push({ key: k, label: COLOR_LABELS[k], v: v, dark: !!t.dark }); return; }
      if (typeof v === "boolean") toggles.push({ key: k, label: TL[k] || k, v });
      else if (typeof v === "number") nums.push({ key: k, label: NL[k] || k, v });
      else walk(v, [k], LB[k] || k);
    });
  }
  return { fields, toggles, nums, colors };
}
