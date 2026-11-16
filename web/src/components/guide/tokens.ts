import type { CSSProperties } from "react";

/** Hary palette as used verbatim by the A4 guideline documents. */
export const C = {
  charcoal: "#171A19",
  ivory: "#F3F1EB",
  white: "#FFFFFF",
  slate: "#5F6E6A",
  stone: "#D9D6CE",
  mist: "#ECE9E2",
  graphite: "#3D413F",
  ash: "#5E625F",
  ink2: "#2B2F2D",
  desk: "#E4E1DA",
  labelDark: "#B9BCB8",
  labelDark2: "#C9CCC7",
  dash: "#8A8E8B",
  dim: "#9EA39F",
} as const;

export const MONO = "var(--font-mono)";
export const SANS = "var(--font-sans)";

/** Inline JetBrains Mono, optionally sized (pt string or number of pt). */
export function mono(size?: string | number, extra?: CSSProperties): CSSProperties {
  return { fontFamily: MONO, ...(size != null ? { fontSize: typeof size === "number" ? `${size}pt` : size } : {}), ...extra };
}

/** Uppercase mono, the label style used in table headers and captions. */
export function monoCaps(size: string | number, color: string = C.ash, extra?: CSSProperties): CSSProperties {
  return mono(size, { textTransform: "uppercase", color, ...extra });
}

/** 1.2pt Charcoal top border used to open every ruled list/table. */
export const RULE_TOP = `1.2pt solid ${C.charcoal}`;
/** 0.5pt Stone row rule. */
export const RULE_ROW = `.5pt solid ${C.stone}`;
/** 0.5pt Mist row rule (dense spec tables). */
export const RULE_ROW_LIGHT = `.5pt solid ${C.mist}`;
/** 0.5pt Stone hairline border for white/ivory panels. */
export const HAIRLINE = `.5pt solid ${C.stone}`;
