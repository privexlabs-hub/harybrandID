"use client";
import type { RefObject } from "react";
import { ASSETS } from "@/data/hub/assets";
import { fileInfo } from "@/data/hub/files";
import { ALL_PAGES, HUB_LEADS, isHubPageId, pageGroupLabel } from "@/data/hub/pages";
import { FileActionLink, FileThumb, HubLink, K } from "./ui";

/** Same matching as the original renderVals(): pages by label, lead and coverage; files by path, use and format (max 40 shown). */
export function searchHub(q: string) {
  const ql = q.trim().toLowerCase();
  const pages = ALL_PAGES.filter((p) => {
    const lead = isHubPageId(p.id) ? HUB_LEADS[p.id] : "";
    const extra = p.section ? p.section.d + " " + p.section.cov.map((c) => c.l).join(" ") : "";
    return (p.label + " " + lead + " " + extra).toLowerCase().includes(ql);
  });
  const fm = ASSETS.filter((a) => (a.p + " " + a.u + " " + a.f).toLowerCase().includes(ql));
  return { pages, fileCount: fm.length, files: fm.slice(0, 40).map(fileInfo) };
}

export function SearchResults({ q, onQuery, onClear, inputRef }: {
  q: string;
  onQuery: (v: string) => void;
  onClear: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const sr = searchHub(q);
  return (
    <section className="flex flex-col gap-8">
      {/* The sidebar search box is hidden in the narrow layout, so the results carry their own. */}
      <input
        ref={inputRef}
        type="search"
        aria-label="Search pages and files"
        value={q}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Search pages and files"
        data-noprint
        className="h-12 w-full border border-stone bg-white px-4 text-[16px] outline-none min-[960px]:hidden"
      />
      <div className="flex flex-col gap-2.5">
        <span className={K.label}>Pages · {sr.pages.length}</span>
        <div className={K.rowList}>
          {sr.pages.map((r) => (
            <HubLink key={r.id} id={r.id} onClick={onClear} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-stone py-3.5 text-[16px] no-underline hover:text-slate">
              <span>{r.label}</span>
              <span className="font-mono text-[11px] text-ash">{pageGroupLabel(r)} →</span>
            </HubLink>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <span className={K.label}>Files · {sr.fileCount}</span>
        <div className={K.rowList}>
          {sr.files.map((f) => (
            <div key={f.path} className="grid grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-3.5 border-b border-stone py-2.5">
              <FileThumb file={f} w={52} h={40} imgMax={["80%", "70%"]} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-mono text-[12.5px] break-all">{f.name}</span>
                <span className="text-[13px] break-words text-ash">{f.folder}</span>
              </div>
              <FileActionLink action={f.action} className="inline-flex h-[34px] items-center bg-charcoal px-3 text-[13px] font-medium text-ivory no-underline" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
