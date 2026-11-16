// Blob download with sanitized file names.
export type ExportKind = "png" | "svg" | "docx" | "pdf";

/** `<file minus _v01>_EDIT.(png|svg|docx)` or `_EDIT_PRINT.pdf`, restricted to safe characters. */
export function exportName(file: string, kind: ExportKind): string {
  const base = file.replace("_v01", "").replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 120) || "HARY";
  return kind === "pdf" ? base + "_EDIT_PRINT.pdf" : base + "_EDIT." + kind;
}

export function downloadBlob(blob: Blob, name: string): void {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
