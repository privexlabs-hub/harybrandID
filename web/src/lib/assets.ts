/** URL for a file in the brand library (docs/BUSINESS_BRAND_ASSETS, served from /brand). */
export function asset(path: string): string {
  const clean = path.replace(/^(?:\.{1,2}\/|\/)+/, "");
  return "/brand/" + clean.split("/").map(encodeURIComponent).join("/");
}

/** Last path segment. */
export function basename(path: string): string {
  return path.split("/").pop() ?? path;
}

/** Folder part of a path. */
export function dirname(path: string): string {
  const i = path.lastIndexOf("/");
  return i === -1 ? "" : path.slice(0, i);
}
