"use client";
// One colour slot for the Studio sidebar: preset swatches, a native picker, a paste-your-own hex
// field, and a "Default" reset. "" keeps the template's own design colour.
// The parent remounts this component (keyed on template + reset) so no state syncing is needed.
import { useState } from "react";
import { PALETTE, normHex } from "@/lib/studio/recolor";

const FALLBACK = { bg: ["#171A19", "#F3F1EB"], fg: ["#F3F1EB", "#171A19"], fg2: ["#C9CCC7", "#3D413F"], mut: ["#B9BCB8", "#5E625F"] };

export function ColorControl({ k, label, v, dark, onChange }: { k: string; label: string; v: string; dark: boolean; onChange: (hex: string) => void }) {
  const [text, setText] = useState(v);
  const set = (hex: string) => { setText(hex); onChange(hex); };
  const fallback = FALLBACK[k as keyof typeof FALLBACK] ?? FALLBACK.fg;
  const shown = v || (dark ? fallback[0] : fallback[1]);
  const chip = normHex(v) || shown;

  return (
    <div className="flex flex-col gap-[6px] border border-stone bg-ivory p-[10px]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-graphite">{label}</span>
        <button
          type="button"
          onClick={() => set("")}
          className={`cursor-pointer border-0 bg-transparent p-0 font-mono text-[10px] uppercase tracking-[.06em] underline ${v ? "text-graphite" : "text-ash"}`}
          title="Back to the template's own colour"
        >
          {v ? "Default" : "Template default"}
        </button>
      </div>
      <div className="flex items-center gap-[6px]">
        <label className="relative block h-8 w-8 shrink-0 cursor-pointer overflow-hidden border border-stone bg-white" title="Pick a colour" style={{ backgroundColor: chip }}>
          <input type="color" value={chip} onChange={(e) => set(e.target.value.toUpperCase())} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" aria-label={`${label} colour picker`} />
        </label>
        <input
          value={text}
          placeholder="#RRGGBB"
          onChange={(e) => {
            setText(e.target.value);
            const n = normHex(e.target.value);
            if (n) onChange(n);
          }}
          onBlur={() => { const n = normHex(text); if (n) set(n); else setText(v); }}
          spellCheck={false}
          className="w-full min-w-0 border border-stone bg-white px-[8px] py-[7px] font-mono text-[13px] uppercase text-charcoal outline-none"
          aria-label={`${label} colour code`}
        />
      </div>
      <div className="flex flex-wrap gap-[4px]">
        {PALETTE.map((c) => (
          <button
            key={c.hex}
            type="button"
            title={c.name + " " + c.hex}
            aria-label={`${label}: ${c.name} ${c.hex}`}
            onClick={() => set(c.hex)}
            className={`h-[22px] w-[22px] cursor-pointer border ${normHex(v) === c.hex ? "border-charcoal" : "border-stone"}`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[.06em] text-ash">{v ? v : "auto · template default"}</span>
    </div>
  );
}
