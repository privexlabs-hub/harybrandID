// Editable SVG export (live text; the brand fonts must be installed to edit it).
export function exportSvg(liveTextSvg: string): Blob {
  return new Blob([liveTextSvg], { type: "image/svg+xml" });
}
