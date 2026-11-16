// Persisted edits (localStorage key `hary-studio-v1`, `{ edits }`). Photos are never stored.
import { isRecord, readJSON, writeJSON } from "@/lib/storage";

const KEY = "hary-studio-v1";
/** Edited top-level params per template id. Values are JSON (validated against defaults on use). */
export type Edits = Record<string, Record<string, unknown>>;

const isEdits = (v: unknown): v is { edits: Edits } =>
  isRecord(v) && isRecord(v.edits) && Object.values(v.edits).every(isRecord);

export function loadEdits(): Edits {
  const s = readJSON(KEY, isEdits);
  return s ? s.edits : {};
}

export function saveEdits(edits: Edits): void {
  writeJSON(KEY, { edits });
}

/** Keep only stored values whose shape matches the default (same type; arrays of the same shape). */
export function sameShape(def: unknown, v: unknown): boolean {
  if (Array.isArray(def)) return Array.isArray(v) && v.length === def.length && def.every((d, i) => sameShape(d, v[i]));
  if (isRecord(def)) return isRecord(v) && Object.keys(def).every((k) => sameShape(def[k], v[k]));
  if (typeof def === "number") return typeof v === "number" && Number.isFinite(v);
  return typeof v === typeof def;
}
