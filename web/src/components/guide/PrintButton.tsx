"use client";

/** Small fixed "Print / PDF" button (top-right), hidden when printing. */
export function PrintButton({ label = "Print / Save PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      data-noprint
      onClick={() => window.print()}
      className="fixed top-3 right-3 z-50 cursor-pointer rounded-full border border-stone bg-white px-3 py-2 font-mono text-[11px] uppercase tracking-[.06em] text-charcoal shadow-sm hover:bg-paper"
    >
      {label}
    </button>
  );
}
