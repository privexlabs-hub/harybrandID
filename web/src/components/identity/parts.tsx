import type { CSSProperties, ReactNode } from "react";
import { BackToHub } from "@/components/ui/BackToHub";
import { Wordmark } from "@/components/brand/Wordmark";
import { Guides } from "./IdentityTweaks";
import styles from "./identity.module.css";

/* Shared building blocks for the two Identity exploration pages. */

export const MONO = "var(--font-mono)";
export const BORDER = "1px solid #D9D6CE";

/** Page container: max-width 1280, padding 0 clamp(20px,5vw,64px), original link styles. */
export function IdentityPage({ children }: { children: ReactNode }) {
  return (
    <>
      <BackToHub />
      <div className={styles.page} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(20px,5vw,64px)" }}>
        {children}
      </div>
    </>
  );
}

export const tocClass = styles.toc;

/** Cover table of contents as in-page anchor links (same look as the original plain spans). */
export function CoverToc({ items, min }: { items: { id: string; label: string }[]; min: number }) {
  return (
    <nav
      aria-label="Contents"
      style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit,minmax(${min}px,1fr))`, gap: 16, fontSize: 14, color: "#5E625F" }}
    >
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} className={styles.toc}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}

/** One mark on the 100-unit grid. */
export function Mark({
  d,
  fill = "#000000",
  size,
  width,
  height,
  evenodd,
  opacity,
  viewBox = "0 0 100 100",
  style,
  children,
}: {
  d: string;
  fill?: string;
  size?: number | string;
  width?: number | string;
  height?: number | string;
  evenodd?: boolean;
  opacity?: number | string;
  viewBox?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      width={width ?? size}
      height={height ?? (typeof size === "number" ? size : undefined)}
      style={style}
      aria-hidden
    >
      <path d={d} fill={fill} fillRule={evenodd ? "evenodd" : undefined} opacity={opacity} />
      {children}
    </svg>
  );
}

/** Mark on the −12…112 construction viewBox with the toggleable sage guides. */
export function ConstructionMark({
  d,
  guides,
  fill = "#000000",
  width,
  height,
  evenodd,
}: {
  d: string;
  guides: string;
  fill?: string;
  width: number | string;
  height?: number;
  evenodd?: boolean;
}) {
  return (
    <Mark d={d} fill={fill} viewBox="-12 -12 124 124" width={width} height={height} evenodd={evenodd} style={{ display: "block" }}>
      <Guides d={guides} />
    </Mark>
  );
}

/** Section kicker: mono 12px uppercase. */
export function Kicker({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: "#5E625F", ...style }}>
      {children}
    </span>
  );
}

/** Kicker + h2 (+ optional paragraph), as at the top of most sections. */
export function SectionIntro({
  kicker,
  title,
  children,
  maxWidth = 780,
  titleSize = "clamp(32px,4vw,48px)",
  tracking = "-.025em",
  leading = 1.05,
}: {
  kicker: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  maxWidth?: number;
  titleSize?: string;
  tracking?: string;
  leading?: number;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth }}>
      <Kicker>{kicker}</Kicker>
      <h2 style={{ margin: 0, fontWeight: 500, fontSize: titleSize, letterSpacing: tracking, lineHeight: leading }}>{title}</h2>
      {children}
    </div>
  );
}

/** Absolute label in the corner of a tile. */
export function TileLabel({ children, color = "#5E625F", tracking, style }: { children: ReactNode; color?: string; tracking?: string; style?: CSSProperties }) {
  return (
    <span
      style={{
        position: "absolute",
        top: 12,
        left: 14,
        fontFamily: MONO,
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: tracking,
        color,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Square tile with a centred mark (black on white / white on black / charcoal on sage …). */
export function MarkTile({
  d,
  label,
  bg,
  fill,
  labelColor,
  width,
  bordered,
  evenodd,
  tracking,
}: {
  d: string;
  label: ReactNode;
  bg: string;
  fill: string;
  labelColor: string;
  width: string;
  bordered?: boolean;
  evenodd?: boolean;
  tracking?: string;
}) {
  return (
    <div style={{ background: bg, border: bordered ? BORDER : undefined, aspectRatio: "1", display: "grid", placeItems: "center", position: "relative" }}>
      <TileLabel color={labelColor} tracking={tracking}>
        {label}
      </TileLabel>
      <Mark d={d} fill={fill} width={width} evenodd={evenodd} style={{ display: "block" }} />
    </div>
  );
}

/** Symbol + live wordmark, horizontal or stacked. */
export function Lockup({
  d,
  markSize,
  wordSize,
  gap,
  color,
  stacked,
  evenodd,
}: {
  d: string;
  markSize: number;
  wordSize: number;
  gap: number;
  color: string;
  stacked?: boolean;
  evenodd?: boolean;
}) {
  return (
    <div style={{ display: "flex", flexDirection: stacked ? "column" : "row", alignItems: "center", gap }}>
      <Mark d={d} fill={color} size={markSize} evenodd={evenodd} style={{ display: "block" }} />
      <Wordmark size={wordSize} color={color} />
    </div>
  );
}

/** Lockup tile (min-height, label in the corner). */
export function LockupTile({
  label,
  bg,
  labelColor,
  bordered,
  minHeight,
  tracking,
  children,
}: {
  label: ReactNode;
  bg: string;
  labelColor: string;
  bordered?: boolean;
  minHeight: number;
  tracking?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        background: bg,
        border: bordered ? BORDER : undefined,
        minHeight,
        display: "grid",
        placeItems: "center",
        position: "relative",
        padding: "48px 24px",
      }}
    >
      <TileLabel color={labelColor} tracking={tracking}>
        {label}
      </TileLabel>
      {children}
    </div>
  );
}

/** Row of marks at fixed pixel sizes (48/32/24/16 …); `small` swaps in a small-size path at ≤ smallFrom px. */
export function SizeRow({
  d,
  sizes,
  fill,
  gap = 20,
  evenodd,
  small,
  smallFrom = 24,
  style,
  children,
}: {
  d: string;
  sizes: number[];
  fill: string;
  gap?: number;
  evenodd?: boolean;
  small?: string;
  smallFrom?: number;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap, ...style }}>
      {sizes.map((s, i) => (
        <Mark key={i} d={small && s <= smallFrom ? small : d} fill={fill} size={s} evenodd={evenodd} />
      ))}
      {children}
    </div>
  );
}

/** Two-line note label used under concept cards ("Critique · ", "Risks · " …). */
export function InlineLabel({ children, size = 11, color }: { children: ReactNode; size?: number; color?: string }) {
  return <span style={{ fontFamily: MONO, fontSize: size, textTransform: "uppercase", color }}>{children}</span>;
}

/** Ruled paragraph used in finalist / refinement note lists. */
export function RuledNote({ children, size = 14 }: { children: ReactNode; size?: number }) {
  return (
    <span className="text-pretty" style={{ fontSize: size, lineHeight: 1.55, color: "#2B2F2D", borderTop: BORDER, paddingTop: 8 }}>
      {children}
    </span>
  );
}

/** Colour swatch card. */
export function Swatch({ hex, height, children, mark }: { hex: string; height: number; children: ReactNode; mark?: ReactNode }) {
  return (
    <div style={{ border: BORDER, background: "#FFFFFF", display: "flex", flexDirection: "column" }}>
      <div style={{ height, background: hex, display: mark ? "grid" : undefined, placeItems: mark ? "center" : undefined }}>{mark}</div>
      {children}
    </div>
  );
}
