import type { CSSProperties, ReactNode } from "react";
import { SYMBOL_PATH, SYMBOL_VIEWBOX } from "@/components/brand/Symbol";
import { C, MONO, RULE_TOP, mono } from "./tokens";

/** 8.5pt uppercase mono section label (e.g. "04 Construction"). */
export function SectionLabel({ children, size = "8.5pt", color = C.ash, style }: {
  children: ReactNode;
  /** font size; 8.5pt in every guideline page */
  size?: string;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <span style={{ fontFamily: MONO, fontSize: size, letterSpacing: ".06em", textTransform: "uppercase", color, ...style }}>
      {children}
    </span>
  );
}

/** Label on the left, small sans note on the right, baseline aligned ("05 Logo configurations ……… note"). */
export function LabelRow({ label, note, noteStyle, align = "baseline", labelColor }: {
  label: ReactNode;
  note?: ReactNode;
  noteStyle?: CSSProperties;
  align?: CSSProperties["alignItems"];
  labelColor?: string;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: align }}>
      <SectionLabel color={labelColor}>{label}</SectionLabel>
      {note != null && <span style={{ fontSize: "9pt", color: C.ash, ...noteStyle }}>{note}</span>}
    </div>
  );
}

/** Header of the dense one-sheet pages: 16pt title left, 7.5pt mono note right. */
export function SheetHeader({ title, note, noteCaps = false }: {
  title: ReactNode;
  note?: ReactNode;
  /** uppercase + .06em tracking on the note */
  noteCaps?: boolean;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span style={{ fontSize: "16pt", fontWeight: 500, letterSpacing: "-.02em" }}>{title}</span>
      {note != null && (
        <span style={mono("7.5pt", { color: C.ash, ...(noteCaps ? { letterSpacing: ".06em", textTransform: "uppercase" } : {}) })}>{note}</span>
      )}
    </div>
  );
}

/** Section headline. Defaults to the 20pt / 500 / −2% / 1.1 used on most content pages. */
export function Headline({ children, size = "20pt", weight = 500, tracking = "-.02em", leading = 1.1, style }: {
  children: ReactNode;
  size?: string;
  weight?: number;
  tracking?: string;
  leading?: number;
  style?: CSSProperties;
}) {
  return <span style={{ fontSize: size, fontWeight: weight, letterSpacing: tracking, lineHeight: leading, ...style }}>{children}</span>;
}

/** Body copy span: 10.5pt / 1.55 Graphite by default. */
export function Body({ children, size = "10.5pt", leading = 1.55, color = C.graphite, style }: {
  children: ReactNode;
  size?: string;
  leading?: number;
  color?: string;
  style?: CSSProperties;
}) {
  return <span style={{ fontSize: size, lineHeight: leading, color, ...style }}>{children}</span>;
}

/** Small Ash footnote: 9pt / 1.5. */
export function Note({ children, size = "9pt", color = C.ash, style }: { children: ReactNode; size?: string; color?: string; style?: CSSProperties }) {
  return <span style={{ fontSize: size, lineHeight: 1.5, color, ...style }}>{children}</span>;
}

/** Vertical stack with a 1.2pt Charcoal top border, the container of every ruled list. */
export function Ruled({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP, ...style }}>{children}</div>;
}

/** Charcoal panel with Ivory text (e.g. "One device per surface." / "Before posting:"). */
export function DarkCallout({ children, size = "11pt", padding = "5mm 6mm", leading = 1.45, style }: {
  children: ReactNode;
  size?: string;
  padding?: string;
  leading?: number;
  style?: CSSProperties;
}) {
  return (
    <div style={{ background: C.charcoal, color: C.ivory, padding, fontSize: size, lineHeight: leading, ...style }}>{children}</div>
  );
}

/** Strong lead-in inside running text (weight 600). */
export function Lead({ children }: { children: ReactNode }) {
  return <strong style={{ fontWeight: 600 }}>{children}</strong>;
}

/** Bottom strip: 1.2pt top rule, text left, mono tagline right. */
export function SheetFooter({ children, right = "Build without the unnecessary.", style }: {
  children: ReactNode;
  right?: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "6mm", fontSize: "8.5pt", borderTop: RULE_TOP, paddingTop: "3mm", ...style }}>
      <span>{children}</span>
      <span style={mono("7.5pt", { color: C.ash })}>{right}</span>
    </div>
  );
}

/**
 * The Grounded Circle as inline SVG with an arbitrary CSS style, matching the
 * original `<svg viewBox="0 0 100 89.31" style="…"><path … fill="…"/></svg>`.
 */
export function Sym({ fill = C.charcoal, style, opacity, stretch = false }: {
  fill?: string;
  style?: CSSProperties;
  /** fill-opacity */
  opacity?: number;
  /** preserveAspectRatio="none" (the "don't stretch" example) */
  stretch?: boolean;
}) {
  return (
    <svg viewBox={SYMBOL_VIEWBOX} preserveAspectRatio={stretch ? "none" : undefined} style={{ display: "block", ...style }} aria-hidden>
      <path d={SYMBOL_PATH} fill={fill} fillOpacity={opacity} />
    </svg>
  );
}

/** A Charcoal/Ivory Ground Line block (height in pt, width any CSS length). */
export function Rule({ thickness, width, color = C.charcoal, style }: { thickness: string; width: string; color?: string; style?: CSSProperties }) {
  return <div aria-hidden style={{ height: thickness, width, background: color, ...style }} />;
}
