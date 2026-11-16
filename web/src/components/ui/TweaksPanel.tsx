"use client";
import { useState } from "react";

export type TweakControl =
  | { kind: "boolean"; key: string; label: string; value: boolean; onChange: (v: boolean) => void }
  | { kind: "enum"; key: string; label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void };

/**
 * Small floating panel exposing the page's editor props ("Tweaks" in the original design tool).
 */
export function TweaksPanel({ controls, title = "Tweaks" }: { controls: TweakControl[]; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div data-noprint className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 font-sans">
      {open && (
        <div id="tweaks-panel" className="w-[260px] rounded-[10px] border border-stone bg-white p-4 shadow-[0_8px_30px_rgba(23,26,25,.12)]">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[.06em] text-ash">{title}</div>
          <div className="flex flex-col gap-3">
            {controls.map((c) =>
              c.kind === "boolean" ? (
                <label key={c.key} className="flex cursor-pointer items-center justify-between gap-3 text-[14px]">
                  <span>{c.label}</span>
                  <input type="checkbox" className="h-4 w-4 accent-charcoal" checked={c.value} onChange={(e) => c.onChange(e.target.checked)} />
                </label>
              ) : (
                <div key={c.key} className="flex flex-col gap-1.5 text-[14px]">
                  <span>{c.label}</span>
                  <div className="flex flex-wrap gap-1" role="radiogroup" aria-label={c.label}>
                    {c.options.map((o) => (
                      <button
                        key={o.value}
                        type="button"
                        role="radio"
                        aria-checked={c.value === o.value}
                        onClick={() => c.onChange(o.value)}
                        className={`cursor-pointer rounded-full border px-2.5 py-1 text-[12px] ${c.value === o.value ? "border-charcoal bg-charcoal text-ivory" : "border-stone bg-white text-charcoal hover:bg-paper"}`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="tweaks-panel"
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer rounded-full bg-charcoal px-4 py-2.5 font-mono text-[12px] uppercase tracking-[.06em] text-ivory shadow-lg hover:bg-ink-2"
      >
        {open ? "Close" : title}
      </button>
    </div>
  );
}
