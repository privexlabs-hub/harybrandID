import assetsJson from "../assets.json";
import sectionsJson from "../sections.json";

/** Asset status codes in the index. */
export type FileStatus = "FINAL" | "v01" | "PENDING" | "ARCHIVED";
/** Coverage / section status codes. */
export type CoverageStatus = "R" | "P" | "W" | "N";

/** One row of the master asset index (path, format, status, use). */
export type Asset = { p: string; f: string; s: string; u: string };

export type CoverageItem = { l: string; s: CoverageStatus; note: string };

/** One library section 01–16. */
export type Section = {
  n: string;
  k: string;
  t: string;
  d: string;
  s: CoverageStatus;
  next: string;
  cov: CoverageItem[];
};

export const ASSETS: readonly Asset[] = assetsJson as Asset[];
export const SECTIONS: readonly Section[] = sectionsJson as Section[];

export const sectionByNum = (n: string): Section | undefined => SECTIONS.find((s) => s.n === n);

/** Files inside a library section folder. */
export const filesInSection = (sec: Section): Asset[] => ASSETS.filter((a) => a.p.startsWith(sec.k + "/"));

/** Two-digit section number of an asset, or "root" for files at the library root. */
export const secOf = (a: Asset): string => {
  const m = a.p.match(/^(\d\d)_/);
  return m ? m[1] : "root";
};
