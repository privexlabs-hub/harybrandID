"use client";
/* eslint-disable @next/next/no-img-element -- library files are served as-is */
import { useState } from "react";
import { asset, basename } from "@/lib/assets";
import { logoPath } from "@/components/brand/Logo";
import { HUB_SW, HUB_WHERE, RULES, onColour, rgbOf } from "@/data/hub/content";
import { useHubCopy } from "../useHubCopy";
import { HubLink, K } from "../ui";
import { Nevers } from "./Reference";

export function QuickView() {
  return (
    <section className="flex flex-col gap-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
        {RULES.map((r) => (
          <HubLink key={r.n} id={r.go} className="flex min-h-[190px] flex-col gap-3 border border-stone bg-white p-6 no-underline hover:border-charcoal">
            <span className="font-mono text-[12px] text-ash">{r.n}</span>
            <span className="text-[20px] leading-[1.2] font-medium tracking-[-.015em]">{r.t}</span>
            <span className="text-[14px] leading-[1.5] text-graphite">{r.d}</span>
            <span className="mt-auto text-[13px]">{r.link} →</span>
          </HubLink>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <span className={K.h2}>Never</span>
        <Nevers />
      </div>
    </section>
  );
}

export function LogoQuickView() {
  const copy = useHubCopy();
  const [where, setWhere] = useState("web");
  const wq = HUB_WHERE.find((w) => w.id === where) ?? HUB_WHERE[0];
  const name = basename(wq.path);
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-6">
      <div className="flex flex-col gap-2.5">
        <span className={K.label} id="logoq-label">Where will the logo appear?</span>
        <div className={K.rowList} role="radiogroup" aria-labelledby="logoq-label">
          {HUB_WHERE.map((w) => {
            const on = w.id === where;
            return (
              <button
                key={w.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setWhere(w.id)}
                className="flex cursor-pointer items-center justify-between gap-3 border-0 border-b border-stone px-3.5 py-[13px] text-left text-[15px]"
                style={{ background: on ? "#171A19" : "transparent", color: on ? "#F3F1EB" : "#171A19" }}
              >
                <span>{w.label}</span>
                <span aria-hidden>→</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="sticky top-6 flex flex-col border border-stone bg-white">
        <div className="grid min-h-[240px] place-items-center border-b border-mist p-8" style={{ background: /Ivory/.test(wq.path) ? "#171A19" : "#F3F1EB" }}>
          <img src={asset(wq.path)} alt="" className="block h-auto max-h-[170px]" style={{ maxWidth: wq.w }} />
        </div>
        <div className="flex flex-col gap-3 p-[22px]" aria-live="polite">
          <span className={K.label}>Use this file</span>
          <span className="font-mono text-[13px] break-all">{name}</span>
          <span className="text-[15px] leading-[1.55] text-graphite">{wq.why}</span>
          <div data-noprint className="flex flex-wrap gap-2 pt-1">
            <a href={asset(wq.path)} download={name} className="inline-flex h-10 items-center bg-charcoal px-4 text-[14px] font-medium text-ivory no-underline">Download</a>
            <button type="button" onClick={() => copy(wq.path, "file path")} className="h-10 cursor-pointer border border-charcoal bg-transparent px-4 text-[14px] font-medium">
              Copy path
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ColourQuickView() {
  const copy = useHubCopy();
  const ch = asset(logoPath("horizontal", "Charcoal"));
  const iv = asset(logoPath("horizontal", "Ivory"));
  const tile = "grid h-[84px] place-items-center";
  return (
    <section className="flex flex-col gap-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3">
        {HUB_SW.filter((x) => x.g !== "n").map((s) => (
          <button
            key={s.n}
            type="button"
            onClick={() => copy(s.hex, s.n + " " + s.hex)}
            className="flex h-[220px] cursor-pointer flex-col items-start justify-end gap-1 border border-stone p-[18px] text-left hover:opacity-[.92]"
            style={{ background: s.hex, color: onColour(s.n) }}
          >
            <span className="text-[20px] font-medium">{s.n}</span>
            <span className="font-mono text-[13px]">{s.hex} · click to copy</span>
            <span className="font-mono text-[11px]">RGB {rgbOf(s.hex)}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
        <div className="flex flex-col gap-2.5">
          <span className="text-[20px] font-medium">Do</span>
          <div className="grid grid-cols-2 gap-2">
            <div className={`${tile} border border-stone bg-ivory`}><img src={ch} alt="Charcoal logo on Ivory" className="h-[22px] w-auto" /></div>
            <div className={`${tile} bg-charcoal`}><img src={iv} alt="Ivory logo on Charcoal" className="h-[22px] w-auto" /></div>
            <div className={`${tile} border border-stone bg-white`}><img src={ch} alt="Charcoal logo on White" className="h-[22px] w-auto" /></div>
            <div className={`${tile} bg-slate`}><img src={iv} alt="Ivory logo on Slate" className="h-[22px] w-auto" /></div>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="text-[20px] font-medium">Don&apos;t</span>
          <div className={K.rowList}>
            {["Charcoal on Slate: 3.2 : 1 is too low", "Slate, or any other colour, as logo ink", "Tints, gradients or gold", "Light grey text on Ivory: use Graphite or Ash"].map((t) => (
              <span key={t} className="border-b border-stone py-[11px] text-[15px]">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
