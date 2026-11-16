"use client";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { copyText } from "@/lib/clipboard";

type Width = "desktop" | "mobile";

/** Files the templates reference through their ASSET_URL / LOGO_URL placeholders. */
const PLACEHOLDER_FILES: Record<string, string> = {
  "HARY_Email_Banner_Guide_1200x600_v01.png": "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Banner_Assets/HARY_Email_Banner_Guide_1200x600_v01.png",
  "HARY_Email_Header_1200x240_v01.png": "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Headers/HARY_Email_Header_1200x240_v01.png",
  "HARY_Logo_Email_Ivory_320x80_v01.png": "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Footers/HARY_Logo_Email_Ivory_320x80_v01.png",
  "HARY_Logo_Email_Charcoal_320x80_v01.png": "07_DIGITAL_BRAND_ASSETS/02_EMAIL_BRANDING/Email_Signatures/HARY_Logo_Email_Charcoal_320x80_v01.png",
};

/**
 * Preview copy of an email file: remote @imports removed (fonts come from this site instead),
 * image placeholders pointed at the library, and a CSP that allows nothing but same-site
 * images, fonts and inline styles. The frame is also sandboxed with no permissions.
 */
function previewDoc(raw: string, origin: string): string {
  const fonts = [400, 500, 600]
    .map((w) => `@font-face{font-family:'Instrument Sans';font-weight:${w};src:url('${origin}/fonts/instrument-sans-latin-${w}-normal.woff') format('woff')}`)
    .join("");
  const csp = `default-src 'none'; img-src ${origin} data:; font-src ${origin}; style-src 'unsafe-inline'`;
  return raw
    .replace(/@import\s+url\([^)]*\)\s*;?/gi, "")
    .replace(/<link[^>]+href=["']https?:[^>]*>/gi, "")
    .replace(/\b(?:ASSET_URL|LOGO_URL)\/([A-Za-z0-9_.-]+)/g, (m, file: string) =>
      PLACEHOLDER_FILES[file] ? origin + "/brand/" + PLACEHOLDER_FILES[file] : m,
    )
    .replace(/<head([^>]*)>/i, `<head$1><meta http-equiv="Content-Security-Policy" content="${csp}"><style>${fonts}</style>`)
    .replace(/^(?![\s\S]*<head)/, `<meta http-equiv="Content-Security-Policy" content="${csp}"><style>${fonts}</style>`);
}
const WIDTHS: Record<Width, { px: number; label: string }> = {
  desktop: { px: 600, label: "Desktop · 600 px" },
  mobile: { px: 375, label: "Mobile · 375 px" },
};

/** Width toggle, sandboxed preview frame and copy/open actions for one raw email HTML file. */
export function EmailPreview({ src, title, fileName, height }: {
  /** Same-origin URL of the raw file (from asset()) */
  src: string;
  title: string;
  fileName: string;
  height: { desktop: number; mobile: number };
}) {
  const [width, setWidth] = useState<Width>("desktop");
  const [busy, setBusy] = useState(false);
  const [doc, setDoc] = useState<string | null>(null);
  const { show } = useToast();

  useEffect(() => {
    let live = true;
    fetch(src, { credentials: "same-origin" })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((raw) => { if (live) setDoc(previewDoc(raw, window.location.origin)); })
      .catch(() => { if (live) setDoc("<p style=\"font-family:sans-serif;padding:24px\">Preview unavailable — open the raw file.</p>"); });
    return () => { live = false; };
  }, [src]);

  const copyHtml = async () => {
    setBusy(true);
    try {
      const res = await fetch(src, { credentials: "same-origin" });
      if (!res.ok) throw new Error(String(res.status));
      const text = await res.text();
      show((await copyText(text)) ? `Copied ${fileName} (${text.length.toLocaleString("en-GB")} characters)` : "Copy failed — open the raw file and copy manually");
    } catch {
      show("Couldn’t load the file — open the raw file instead");
    } finally {
      setBusy(false);
    }
  };

  const btn = "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[.06em]";
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Preview width" className="flex flex-wrap gap-1">
          {(Object.keys(WIDTHS) as Width[]).map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={width === w}
              onClick={() => setWidth(w)}
              className={`${btn} ${width === w ? "border-charcoal bg-charcoal text-ivory" : "border-stone bg-white text-charcoal hover:bg-paper"}`}
            >
              {WIDTHS[w].label}
            </button>
          ))}
        </div>
        <span className="mx-1 hidden h-4 w-px bg-stone sm:block" aria-hidden />
        <button type="button" onClick={copyHtml} disabled={busy} className={`${btn} border-stone bg-white text-charcoal hover:bg-paper disabled:cursor-wait disabled:opacity-60`}>
          {busy ? "Copying…" : "Copy HTML"}
        </button>
        <a href={src} target="_blank" rel="noopener noreferrer" className={`${btn} border-stone bg-white text-charcoal no-underline hover:bg-paper`}>
          Open raw file ↗
        </a>
      </div>
      <div className="overflow-x-auto rounded-[6px] border border-stone bg-mist p-4 sm:p-6">
        <iframe
          key={width}
          sandbox=""
          srcDoc={doc ?? ""}
          title={`${title} preview at ${WIDTHS[width].px} px`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="mx-auto block border-0 bg-white"
          style={{ width: WIDTHS[width].px, height: height[width], maxWidth: "none" }}
        />
      </div>
    </div>
  );
}
