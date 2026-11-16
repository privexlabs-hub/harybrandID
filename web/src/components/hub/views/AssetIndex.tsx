"use client";
import { useMemo, useState } from "react";
import { ASSETS, SECTIONS, secOf } from "@/data/hub/assets";
import { fileInfo } from "@/data/hub/files";
import { useHubCopy } from "../useHubCopy";
import { FileActionLink, FileThumb, StatusChip } from "../ui";

const FMTS = ["all", "SVG", "PNG", "TEMPLATE", "MD", "other"];
const STS: [string, string][] = [["all", "All"], ["FINAL", "Final"], ["v01", "In review"], ["PENDING", "Pending"], ["ARCHIVED", "Archived"]];
const SEC_OPTS = [{ v: "all", l: "All sections" }, { v: "root", l: "Library root" }, { v: "00", l: "00 Brand overview and index" }].concat(
  SECTIONS.map((x) => ({ v: x.n, l: x.n + " " + x.t })),
);
const COLS = "grid grid-cols-[64px_minmax(0,1.6fr)_minmax(0,1.3fr)_84px_96px_104px] gap-3";

function Chips({ label, options, value, onChange }: { label: string; options: [string, string][]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      <span className="w-14 font-mono text-[10.5px] text-ash">{label.toUpperCase()}</span>
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          aria-pressed={v === value}
          onClick={() => onChange(v)}
          className="h-[30px] cursor-pointer border border-charcoal px-2.5 font-mono text-[11px]"
          style={{ background: v === value ? "#171A19" : "#FFFFFF", color: v === value ? "#F3F1EB" : "#171A19" }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function AssetIndexView() {
  const copy = useHubCopy();
  const [iq, setIq] = useState("");
  const [isec, setIsec] = useState("all");
  const [ifmt, setIfmt] = useState("all");
  const [ist, setIst] = useState("all");
  const rows = useMemo(() => {
    const ql = iq.trim().toLowerCase();
    return ASSETS.filter((a) => {
      if (isec !== "all" && secOf(a) !== isec) return false;
      if (ifmt !== "all") {
        if (ifmt === "other") {
          if (["SVG", "PNG", "TEMPLATE", "MD"].includes(a.f)) return false;
        } else if (a.f !== ifmt) return false;
      }
      if (ist !== "all" && a.s !== ist) return false;
      if (ql && !(a.p + " " + a.u).toLowerCase().includes(ql)) return false;
      return true;
    }).map(fileInfo);
  }, [iq, isec, ifmt, ist]);

  return (
    <section className="flex flex-col gap-[18px]">
      <div data-noprint className="flex flex-col gap-3 border border-stone bg-white p-4">
        <div className="flex flex-wrap gap-2.5">
          <input
            type="search"
            aria-label="Filter by name, folder or use"
            value={iq}
            onChange={(e) => setIq(e.target.value)}
            placeholder="Filter by name, folder or use"
            className="h-10 min-w-0 flex-[1_1_260px] border border-stone bg-paper px-3 text-[14px] outline-none"
          />
          <select
            aria-label="Section"
            value={isec}
            onChange={(e) => setIsec(e.target.value)}
            className="h-10 min-w-0 flex-[0_1_260px] border border-stone bg-white px-2.5 text-[14px]"
          >
            {SEC_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
          </select>
        </div>
        <Chips label="Format" options={FMTS.map((f) => [f, f === "all" ? "All" : f === "other" ? "Other" : f])} value={ifmt} onChange={setIfmt} />
        <Chips label="Status" options={STS} value={ist} onChange={setIst} />
      </div>
      <span className="text-[14px] text-ash" aria-live="polite">Showing {rows.length} of {ASSETS.length} files</span>
      <div className="overflow-x-auto border border-stone bg-white">
        <div className="min-w-[880px]">
          <div className={`${COLS} border-b border-charcoal px-3 py-2.5 font-mono text-[10.5px] tracking-[.05em] text-ash uppercase`}>
            <span /><span>Asset · use</span><span>Folder</span><span>Format</span><span>Status</span><span />
          </div>
          {rows.map((f) => (
            <div key={f.path} className={`${COLS} items-center border-b border-mist px-3 py-2.5`}>
              <FileThumb file={f} w={64} h={44} imgMax={["80%", "72%"]} />
              <div className="flex min-w-0 flex-col gap-[3px]">
                <span className="font-mono text-[12px] break-all">{f.name}</span>
                <span className="text-[13px] leading-[1.4] text-graphite">{f.use}</span>
              </div>
              <button
                type="button"
                onClick={() => copy(f.path.split("/").slice(0, -1).join("/") + "/", "folder path")}
                title="Copy folder path"
                className="cursor-pointer border-0 bg-transparent p-0 text-left font-mono text-[11px] leading-[1.45] break-all text-ash"
              >
                {f.folder}
              </button>
              <span className="justify-self-start border border-stone px-1.5 py-[3px] font-mono text-[10.5px]">{f.f}</span>
              <StatusChip st={f.st} className="justify-self-start px-1.5!" />
              <FileActionLink action={f.action} className="inline-flex h-[34px] items-center justify-center bg-charcoal px-3 text-[13px] font-medium text-ivory no-underline" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
