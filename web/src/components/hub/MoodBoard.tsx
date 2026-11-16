"use client";
/* eslint-disable @next/next/no-img-element -- local object URLs and library SVGs */
import { useEffect, useRef, useState, type DragEvent } from "react";
import { asset } from "@/lib/assets";
import { GroundedSymbol } from "@/components/brand/Symbol";
import { logoPath } from "@/components/brand/Logo";
import { PaletteStrip } from "./ui";

const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = ["image/png", "image/jpeg", "image/webp"];

/** Checks the file signature, not just the declared type. */
async function sniff(file: File): Promise<boolean> {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const at = (i: number, bytes: number[]) => bytes.every((v, j) => b[i + j] === v);
  if (file.type === "image/png") return at(0, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (file.type === "image/jpeg") return at(0, [0xff, 0xd8, 0xff]);
  if (file.type === "image/webp") return at(0, [0x52, 0x49, 0x46, 0x46]) && at(8, [0x57, 0x45, 0x42, 0x50]);
  return false;
}

function ImageSlot({ id, placeholder }: { id: string; placeholder: string }) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const current = useRef<string | null>(null);

  useEffect(() => () => {
    if (current.current) URL.revokeObjectURL(current.current);
  }, []);

  const replace = (next: string | null) => {
    if (current.current) URL.revokeObjectURL(current.current);
    current.current = next;
    setUrl(next);
  };

  const accept = async (file: File | undefined) => {
    if (!file) return;
    if (!TYPES.includes(file.type)) return setError("Use a PNG, JPEG or WebP image.");
    if (file.size > MAX_BYTES) return setError("Images must be 10 MB or smaller.");
    let ok = false;
    try {
      ok = await sniff(file);
    } catch {
      ok = false;
    }
    if (!ok) return setError("That file isn't a valid PNG, JPEG or WebP image.");
    setError(null);
    replace(URL.createObjectURL(file));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setOver(false);
    void accept(e.dataTransfer.files[0]);
  };

  return (
    <div
      className="absolute inset-0"
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
    >
      <input
        ref={input}
        id={id}
        type="file"
        accept={TYPES.join(",")}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          void accept(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {url ? (
        <>
          <img src={url} alt={`Reference image: ${placeholder.replace(/^Drop a reference: /, "")}`} className="absolute inset-0 h-full w-full object-cover" />
          <div data-noprint className="absolute top-2 right-2 flex gap-1.5">
            <button type="button" onClick={() => input.current?.click()} className="cursor-pointer rounded-[5px] border-0 bg-[rgba(0,0,0,.65)] px-2 py-1.5 text-[11px] text-white hover:bg-[rgba(0,0,0,.8)]">
              Replace
            </button>
            <button type="button" onClick={() => replace(null)} className="cursor-pointer rounded-[5px] border-0 bg-[rgba(0,0,0,.65)] px-2 py-1.5 text-[11px] text-white hover:bg-[rgba(0,0,0,.8)]">
              Remove
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1.5 border-0 p-3 text-center text-[13px] leading-[1.3] text-charcoal"
          style={{ background: over ? "rgba(201,100,66,.10)" : "rgba(127,127,127,.08)", outline: over ? "2px solid #c96442" : undefined, outlineOffset: -2 }}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 border-[1.5px] border-dashed border-current opacity-35" />
          <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-45">
            <rect x="3" y="4" width="18" height="16" />
            <circle cx="9" cy="10" r="1.8" />
            <path d="M21 16l-5-5-9 9" />
          </svg>
          <span className="max-w-[90%] font-medium tracking-[.01em] opacity-75">{placeholder}</span>
          <span className="text-[11px] opacity-75 group-hover:opacity-100">or <u className="underline-offset-2">browse files</u></span>
        </button>
      )}
      {error && (
        <span role="alert" className="pointer-events-none absolute right-2 bottom-2 left-2 rounded-[5px] bg-[rgba(255,255,255,.85)] px-1.5 py-1 text-[11px] text-[#b3261e]">
          {error}
        </span>
      )}
    </div>
  );
}

/** Moodboard masonry with three local-only photo slots (people, hands, space). */
export function MoodBoard() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="grid auto-rows-[240px] grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-2.5">
        <div className="relative row-span-2 flex items-end overflow-hidden bg-charcoal p-6">
          <GroundedSymbol fill="#5F6E6A" style={{ position: "absolute", left: -30, top: -20, width: 380, height: "auto" }} />
          <span className="relative text-[26px] leading-none font-semibold tracking-[-.03em] text-ivory">Know what matters.<br />Then make it work.</span>
        </div>
        <div className="relative"><ImageSlot id="mood-people" placeholder="Drop a reference: people at work, daylight, eye level" /></div>
        <div className="flex flex-col justify-end border border-stone bg-ivory p-[22px]">
          <span className="text-[28px] leading-none font-semibold tracking-[-.035em]">Two tools,<br />not five.</span>
          <div className="mt-2.5 h-1 w-[62%] bg-charcoal" />
        </div>
        <div className="flex items-center justify-center gap-[18px] border border-stone bg-white">
          <span className="text-[96px] leading-[.9] font-semibold tracking-[-.04em]">Aa</span>
        </div>
        <div className="relative row-span-2"><ImageSlot id="mood-hands" placeholder="Drop a reference: hands, notes, a decision being made" /></div>
        <PaletteStrip />
        <div className="flex items-end bg-slate p-[22px] text-ivory">
          <span className="text-[22px] leading-[1.15] font-medium tracking-[-.02em]">We&apos;ll tell you if you don&apos;t need it.</span>
        </div>
        <div className="relative"><ImageSlot id="mood-space" placeholder="Drop a reference: calm workspace, real team" /></div>
        <div className="grid place-items-center border border-stone bg-white">
          <img src={asset(logoPath("stacked", "Charcoal"))} alt="" className="h-[44%] w-auto" />
        </div>
      </div>
      <p data-noprint className="m-0 font-mono text-[11px] tracking-[.04em] text-ash">
        Photo frames: PNG, JPEG or WebP up to 10 MB. Kept in this browser tab only — not uploaded or saved.
      </p>
    </div>
  );
}
