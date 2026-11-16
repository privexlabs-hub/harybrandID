import type { CSSProperties, ReactNode } from "react";
import { C, MONO, RULE_ROW, RULE_TOP } from "./tokens";

/** Ash label column (most spec tables). */
export const KEY_MUTED: CSSProperties = { color: C.ash };
/** Bold label column (print / document guides). */
export const KEY_BOLD: CSSProperties = { fontWeight: 600 };
/** Ink-2 value colour that usually pairs with KEY_BOLD. */
export const VALUE_INK: CSSProperties = { color: C.ink2 };
/** Mono value (folder paths, file names). */
export const VALUE_MONO: CSSProperties = { fontFamily: MONO, fontSize: "8pt" };

export type Column = {
  /** header cell content; omit (or "") for an empty header cell */
  header?: ReactNode;
  /** CSS grid track, e.g. "30mm" or "1fr" */
  width: string;
  /** style applied to every body cell of this column */
  style?: CSSProperties;
};

/**
 * Generic ruled table: 1.2pt Charcoal top border, optional mono uppercase header row,
 * 0.5pt rules between rows. Rows are arrays of cells, one per column.
 */
export function RuledTable({
  columns,
  rows,
  gap = "3mm",
  fontSize,
  lineHeight,
  rowPadding = "2.4mm 0",
  headPadding = "1.8mm 0",
  headSize = "6.5pt",
  rowRule = RULE_ROW,
  align = "baseline",
  header = true,
  style,
  rowStyle,
}: {
  columns: Column[];
  rows: ReactNode[][];
  gap?: string;
  fontSize?: string;
  lineHeight?: number;
  rowPadding?: string;
  headPadding?: string;
  /** header font size (mono, uppercase, Ash) */
  headSize?: string;
  /** rule under each body row (RULE_ROW stone or RULE_ROW_LIGHT mist) */
  rowRule?: string;
  align?: CSSProperties["alignItems"];
  /** render the header row */
  header?: boolean;
  style?: CSSProperties;
  rowStyle?: CSSProperties;
}) {
  const tracks = columns.map((c) => c.width).join(" ");
  return (
    <div style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP, fontSize, lineHeight, ...style }}>
      {header && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: tracks,
            gap,
            padding: headPadding,
            borderBottom: RULE_ROW,
            fontFamily: MONO,
            fontSize: headSize,
            textTransform: "uppercase",
            color: C.ash,
          }}
        >
          {columns.map((c, i) => (
            <span key={i}>{c.header}</span>
          ))}
        </div>
      )}
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "grid", gridTemplateColumns: tracks, gap, padding: rowPadding, borderBottom: rowRule, alignItems: align, ...rowStyle }}>
          {r.map((cell, ci) => (
            <span key={ci} style={columns[ci]?.style}>
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export type KV = { k: ReactNode; v: ReactNode };

/** Two-column key/value ruled list (e.g. "Thickness · 1/12 of the headline cap height"). */
export function KeyValueList({
  rows,
  keyWidth = "30mm",
  gap,
  fontSize = "9.5pt",
  lineHeight = 1.45,
  padding = "2.4mm 0",
  keyStyle = KEY_MUTED,
  valueStyle,
  style,
}: {
  rows: KV[];
  keyWidth?: string;
  gap?: string;
  fontSize?: string;
  lineHeight?: number;
  padding?: string;
  keyStyle?: CSSProperties;
  valueStyle?: CSSProperties;
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP, fontSize, lineHeight, ...style }}>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: `${keyWidth} 1fr`, gap, padding, borderBottom: RULE_ROW }}>
          <span style={keyStyle}>{r.k}</span>
          <span style={valueStyle}>{r.v}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Do / don't pairs: a mono header row ("We say" / "We don't say") then two equal columns,
 * the second in Ash.
 */
export function PairList({
  heads,
  rows,
  gap = "6mm",
  headPadding = "2.6mm 0",
  headSize = "8pt",
  rowPadding = "3.4mm 0",
  fontSize = "10.5pt",
  lineHeight = 1.4,
  rowStyle,
  firstStyle,
  secondStyle = { color: C.ash },
}: {
  heads: [ReactNode, ReactNode];
  rows: [ReactNode, ReactNode][];
  gap?: string;
  headPadding?: string;
  headSize?: string;
  rowPadding?: string;
  fontSize?: string;
  lineHeight?: number;
  rowStyle?: CSSProperties;
  firstStyle?: CSSProperties;
  secondStyle?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap,
          padding: headPadding,
          fontFamily: MONO,
          fontSize: headSize,
          textTransform: "uppercase",
          color: C.ash,
          borderBottom: RULE_ROW,
        }}
      >
        <span>{heads[0]}</span>
        <span>{heads[1]}</span>
      </div>
      {rows.map(([a, b], i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap, padding: rowPadding, borderBottom: RULE_ROW, fontSize, lineHeight, ...rowStyle }}>
          <span style={firstStyle}>{a}</span>
          <span style={secondStyle}>{b}</span>
        </div>
      ))}
    </div>
  );
}

/** Ruled list with a mono number (or any short key) column: "01 · Keep the 96 px margin…". */
export function NumberedList({
  items,
  numWidth = "8mm",
  gap = "3mm",
  padding = "2.8mm 0",
  fontSize = "10pt",
  lineHeight = 1.45,
  numStyle = { fontFamily: MONO, fontSize: "8pt", color: C.ash },
}: {
  items: { n: ReactNode; content: ReactNode }[];
  numWidth?: string;
  gap?: string;
  padding?: string;
  fontSize?: string;
  lineHeight?: number;
  numStyle?: CSSProperties;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: `${numWidth} 1fr`, gap, padding, borderBottom: RULE_ROW, fontSize, lineHeight }}>
          <span style={numStyle}>{it.n}</span>
          <span>{it.content}</span>
        </div>
      ))}
    </div>
  );
}

/** Ruled checklist with empty 3.6mm tick boxes (print-quality style). */
export function Checklist({
  items,
  padding = "2.1mm 0",
  fontSize = "9.3pt",
  lineHeight = 1.4,
}: {
  items: ReactNode[];
  padding?: string;
  fontSize?: string;
  lineHeight?: number;
}) {
  return (
    <div role="list" style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP }}>
      {items.map((c, i) => (
        <div
          role="listitem"
          key={i}
          style={{ display: "grid", gridTemplateColumns: "6mm 1fr", gap: "3mm", padding, borderBottom: RULE_ROW, fontSize, lineHeight, alignItems: "start" }}
        >
          <span aria-hidden style={{ width: "3.6mm", height: "3.6mm", border: `.6pt solid ${C.charcoal}`, marginTop: ".4mm" }} />
          <span>{c}</span>
        </div>
      ))}
    </div>
  );
}

/** Signature / sign-off lines: mono caption above a 0.5pt Charcoal rule, in equal columns. */
export function SignatureLines({ labels, gap = "4mm", style }: { labels: ReactNode[]; gap?: string; style?: CSSProperties }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${labels.length}, 1fr)`, gap, fontSize: "8.5pt", ...style }}>
      {labels.map((l, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: "6mm" }}>
          <span style={{ fontFamily: MONO, fontSize: "7pt", color: C.ash }}>{l}</span>
          <span style={{ borderTop: `.5pt solid ${C.charcoal}` }} />
        </div>
      ))}
    </div>
  );
}
