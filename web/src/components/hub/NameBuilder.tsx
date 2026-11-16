"use client";
import { useState } from "react";
import { NB_OPTIONS } from "@/data/hub/content";
import { useHubCopy } from "./useHubCopy";

const field = "flex flex-col gap-[5px] font-mono text-[10.5px] text-ash";
const control = "h-[38px] border border-stone bg-white text-[14px] text-charcoal font-sans";

const clean = (v: string) => v.replace(/[^A-Za-z0-9]+/g, "");

export function NameBuilder() {
  const copy = useHubCopy();
  const [nb, setNb] = useState({ asset: "Logo", varn: "Horizontal", det: "Charcoal", ver: "v01", ext: "svg" });
  const set = (k: keyof typeof nb) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setNb({ ...nb, [k]: e.target.value });
  const out = ["HARY", nb.asset, clean(nb.varn), nb.det === "—" ? "" : nb.det, nb.ver].filter(Boolean).join("_") + "." + nb.ext;
  const sel = (label: string, k: keyof typeof nb, opts: string[]) => (
    <label className={field}>
      {label}
      <select value={nb[k]} onChange={set(k)} className={`${control} px-2`}>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <div data-noprint className="flex flex-col gap-4 border border-stone bg-white p-[22px]">
      <span className="text-[20px] font-medium">Name builder</span>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5">
        {sel("ASSET", "asset", NB_OPTIONS.assets)}
        <label className={field}>
          VARIATION
          <input value={nb.varn} onChange={set("varn")} className={`${control} px-2.5`} />
        </label>
        {sel("DETAIL", "det", NB_OPTIONS.dets)}
        {sel("VERSION", "ver", NB_OPTIONS.vers)}
        {sel("FORMAT", "ext", NB_OPTIONS.exts)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-charcoal px-4 py-3.5 text-ivory">
        <output className="font-mono text-[15px] break-all" aria-live="polite">{out}</output>
        <button type="button" onClick={() => copy(out, out)} className="h-[34px] cursor-pointer border-0 bg-ivory px-3.5 text-[13px] font-medium text-charcoal">
          Copy name
        </button>
      </div>
    </div>
  );
}
