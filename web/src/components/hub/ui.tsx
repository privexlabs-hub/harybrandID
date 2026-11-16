/* eslint-disable @next/next/no-img-element -- static export serves the library files as-is */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ROUTES } from "@/lib/routes";
import type { FileAction, FileInfo, TargetAction } from "@/data/hub/files";
import type { Chip } from "@/data/hub/content";

/** Shared class strings for the hub's recurring text styles. */
export const K = {
  label: "font-mono text-[11px] uppercase tracking-[.06em] text-ash",
  labelDark: "font-mono text-[11px] uppercase tracking-[.06em] text-label-dark-2",
  h2: "text-[22px] font-medium tracking-[-.015em]",
  card: "border border-stone bg-white",
  rowList: "flex flex-col border-t border-charcoal",
  btnDark: "inline-flex h-[34px] items-center px-3 text-[13px] font-medium text-ivory no-underline bg-charcoal hover:text-ivory",
  btnLine: "inline-flex h-[34px] items-center border border-charcoal px-3 text-[13px] font-medium text-charcoal no-underline hover:text-charcoal",
  chip: "font-mono text-[10.5px] px-[7px] py-[3px] border border-stone",
};

/** Internal link to a hub page id ("home", "logo", "s05"…). */
export function HubLink({ id, children, className, style, onClick }: {
  id: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  return (
    <Link href={ROUTES.hubPage(id)} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}

export function StatusChip({ st, className = "", style }: { st: Chip; className?: string; style?: CSSProperties }) {
  return (
    <span className={`${K.chip} ${className}`} style={{ background: st.bg, color: st.fg, ...style }}>
      {st.l}
    </span>
  );
}

/** Thumbnail box for a file: the image for SVG/PNG, otherwise the format code. */
export function FileThumb({ file, w, h, imgMax, fmtSize = 9, border = true }: {
  file: FileInfo;
  w: number | string;
  h: number;
  imgMax: [string, string];
  fmtSize?: number;
  border?: boolean;
}) {
  return (
    <div
      className={`grid place-items-center overflow-hidden ${border ? "border border-mist" : ""}`}
      style={{ width: w, height: h, background: file.tbg }}
    >
      {file.isImg ? (
        <img src={file.src} alt="" loading="lazy" style={{ maxWidth: imgMax[0], maxHeight: imgMax[1], display: "block" }} />
      ) : (
        <span className="font-mono text-ash" style={{ fontSize: fmtSize }}>{file.f}</span>
      )}
    </div>
  );
}

/** Open / View / Download button for a file row. */
export function FileActionLink({ action, className, style }: { action: FileAction; className: string; style?: CSSProperties }) {
  switch (action.kind) {
    case "route":
      return <Link href={action.href} className={className} style={style}>{action.label}</Link>;
    case "view":
      return <a href={action.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>{action.label}</a>;
    case "download":
      return <a href={action.href} download={action.name} className={className} style={style}>{action.label}</a>;
    case "archived":
    case "folder":
      return (
        <span className={className} style={{ ...style, background: "transparent", color: "#5E625F", border: "1px solid #D9D6CE" }}>
          {action.label}
        </span>
      );
  }
}

export function TargetActionLink({ action, className }: { action: TargetAction; className: string }) {
  switch (action.kind) {
    case "route":
      return <Link href={action.href} className={className}>{action.label}</Link>;
    case "external":
    case "view":
      return <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>{action.label}</a>;
    case "download":
      return <a href={action.href} download={action.name} className={className}>{action.label}</a>;
  }
}

/** Section heading row with a bottom rule (title left, note right). */
export function RuleHeading({ title, note, size = "22" }: { title: ReactNode; note?: ReactNode; size?: "22" | "24" }) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-3 border-b border-charcoal ${size === "24" ? "gap-4 pb-3" : "pb-2.5"}`}>
      <span className={size === "24" ? "text-[24px] font-medium tracking-[-.02em]" : K.h2}>{title}</span>
      {note != null && <span className="text-[14px] text-ash">{note}</span>}
    </div>
  );
}

/** Charcoal · Ivory · White · Slate proportion strip (2:2:1:1). */
export function PaletteStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-[2fr_2fr_1fr_1fr] ${className}`}>
      <div className="bg-charcoal" />
      <div className="bg-ivory shadow-[inset_0_0_0_1px_#D9D6CE]" />
      <div className="bg-white shadow-[inset_0_0_0_1px_#D9D6CE]" />
      <div className="bg-slate" />
    </div>
  );
}
