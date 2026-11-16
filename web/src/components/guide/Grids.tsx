/* eslint-disable @next/next/no-img-element -- static export serves original files as-is */
import type { CSSProperties, ReactNode } from "react";
import { Page } from "@/components/doc/PrintDocument";
import { asset } from "@/lib/assets";
import { C, HAIRLINE, MONO } from "./tokens";

/** Standard content-page style: grid columns + 16 × 18 mm padding. */
export function splitStyle({ bg = C.white, cols, gap = "12mm", padding = "16mm 18mm", style }: {
  bg?: string;
  cols: string;
  gap?: string;
  padding?: string;
  style?: CSSProperties;
}): CSSProperties {
  return { background: bg, display: "grid", gridTemplateColumns: cols, gap, padding, ...style };
}

/** Column-flow page style (single column of rows, e.g. dense spec sheets). */
export function stackStyle({ bg = C.white, gap = "6mm", padding = "16mm 18mm", style }: {
  bg?: string;
  gap?: string;
  padding?: string;
  style?: CSSProperties;
}): CSSProperties {
  return { background: bg, display: "flex", flexDirection: "column", gap, padding, ...style };
}

/** A <Page> laid out as a two-(or more-)column grid: the usual guideline spread. */
export function SplitPage({ label, bg, cols, gap, padding, style, children }: {
  /** data-screen-label, e.g. "03 Ground Line" */
  label: string;
  bg?: string;
  /** grid-template-columns, e.g. "1.25fr 1fr" */
  cols: string;
  gap?: string;
  padding?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Page label={label} style={splitStyle({ bg, cols, gap, padding, style })}>
      {children}
    </Page>
  );
}

/** A <Page> laid out as a vertical flex stack. */
export function StackPage({ label, bg, gap, padding, style, children }: {
  label: string;
  bg?: string;
  gap?: string;
  padding?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Page label={label} style={stackStyle({ bg, gap, padding, style })}>
      {children}
    </Page>
  );
}

/** Vertical flex column (gap 5mm), optionally vertically centred. */
export function Col({ children, gap = "5mm", center = false, between = false, style }: {
  children: ReactNode;
  gap?: string;
  /** justify-content:center */
  center?: boolean;
  /** justify-content:space-between */
  between?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: between ? undefined : gap, justifyContent: center ? "center" : between ? "space-between" : undefined, ...style }}>
      {children}
    </div>
  );
}

/** Tile with an absolute mono caption in its top-left corner (configuration / do-don't tiles). */
export function CaptionTile({ caption, bg = C.ivory, border = false, captionColor = C.ash, captionSize = "6.5pt", captionPos, style, children }: {
  caption?: ReactNode;
  bg?: string;
  border?: boolean;
  captionColor?: string;
  captionSize?: string;
  /** caption offsets; default top 3mm, left 4mm */
  captionPos?: CSSProperties;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div style={{ background: bg, position: "relative", overflow: "hidden", border: border ? HAIRLINE : undefined, ...style }}>
      {children}
      {caption != null && (
        <span style={{ position: "absolute", top: "3mm", left: "4mm", fontFamily: MONO, fontSize: captionSize, color: captionColor, ...captionPos }}>{caption}</span>
      )}
    </div>
  );
}

export type AssetItem = { src: string; label?: ReactNode; alt?: string };

/** Grid of thumbnails (library paths) with optional 5.8pt mono captions. */
export function AssetGrid({ items, columns, gap = "3mm", border = true, labelSize = "5.8pt", align = "end", style }: {
  /** src is a BUSINESS_BRAND_ASSETS-relative path */
  items: AssetItem[];
  columns: number;
  gap?: string;
  /** 0.5pt Stone border around each image */
  border?: boolean;
  labelSize?: string;
  align?: CSSProperties["alignItems"];
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap, alignItems: align, ...style }}>
      {items.map((t) => (
        <div key={t.src} style={{ display: "flex", flexDirection: "column", gap: "1.4mm" }}>
          <img src={asset(t.src)} alt={t.alt ?? (typeof t.label === "string" ? t.label : "")} style={{ width: "100%", height: "auto", display: "block", border: border ? HAIRLINE : undefined }} />
          {t.label != null && <span style={{ fontFamily: MONO, fontSize: labelSize, color: C.graphite, lineHeight: 1.3 }}>{t.label}</span>}
        </div>
      ))}
    </div>
  );
}

export type IconItem = { name: string; src: string };

/** Grid of line icons in white hairline cells with mono names under each. */
export function IconGrid({ icons, columns = 5, gap = "2.5mm", iconSize = "9mm" }: {
  /** src is a BUSINESS_BRAND_ASSETS-relative path */
  icons: IconItem[];
  columns?: number;
  gap?: string;
  iconSize?: string;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)`, gap }}>
      {icons.map((i) => (
        <div key={i.name} style={{ background: C.white, border: HAIRLINE, display: "flex", flexDirection: "column", alignItems: "center", gap: "2.5mm", padding: "4.5mm 2mm 3mm" }}>
          <img src={asset(i.src)} alt="" style={{ width: iconSize, height: iconSize, display: "block" }} />
          <span style={{ fontFamily: MONO, fontSize: "6.5pt", color: C.graphite }}>{i.name}</span>
        </div>
      ))}
    </div>
  );
}

/** Colour card: name, mono values (one per line) and a role note, content at the bottom. */
export function Swatch({ name, values = [], note, bg, fg = C.charcoal, noteColor, border = false, nameSize = "16pt", valueSize = "8.5pt", noteSize = "9pt", padding = "6mm", nameWeight = 500, style }: {
  name: ReactNode;
  values?: string[];
  note?: ReactNode;
  bg: string;
  fg?: string;
  noteColor?: string;
  /** 0.5pt Stone border (light swatches) */
  border?: boolean;
  nameSize?: string;
  valueSize?: string;
  noteSize?: string;
  padding?: string;
  nameWeight?: number;
  style?: CSSProperties;
}) {
  return (
    <div style={{ background: bg, color: fg, border: border ? HAIRLINE : undefined, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "1.4mm", padding, ...style }}>
      <span style={{ fontSize: nameSize, fontWeight: nameWeight }}>{name}</span>
      {values.length > 0 && (
        <span style={{ fontFamily: MONO, fontSize: valueSize, lineHeight: 1.6 }}>
          {values.map((v, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {v}
            </span>
          ))}
        </span>
      )}
      {note != null && <span style={{ fontSize: noteSize, marginTop: "2mm", color: noteColor }}>{note}</span>}
    </div>
  );
}

/** Small 8mm colour square with a label to the right. */
export function ColourChip({ color, children, size = "8mm" }: { color: string; children: ReactNode; size?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "3mm", fontSize: "9pt" }}>
      <span aria-hidden style={{ width: size, height: size, background: color, flex: "none" }} />
      <span>{children}</span>
    </div>
  );
}

/** Row of flat colour blocks (e.g. Charcoal / White / Ivory / Slate strip); light blocks get an inset hairline. */
export function ColourStrip({ colors, tracks, height = "10mm", width, style }: {
  colors: string[];
  /** grid-template-columns, defaults to equal columns */
  tracks?: string;
  height?: string;
  width?: string;
  style?: CSSProperties;
}) {
  const light = new Set<string>([C.white, C.ivory]);
  return (
    <div aria-hidden style={{ display: "grid", gridTemplateColumns: tracks ?? `repeat(${colors.length}, 1fr)`, height, width, ...style }}>
      {colors.map((c, i) => (
        <div key={i} style={{ background: c, boxShadow: light.has(c) ? `inset 0 0 0 .5pt ${C.stone}` : undefined }} />
      ))}
    </div>
  );
}
