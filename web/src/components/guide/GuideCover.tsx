/* eslint-disable @next/next/no-img-element -- static export serves original SVG files as-is */
import type { CSSProperties, ReactNode } from "react";
import { Page } from "@/components/doc/PrintDocument";
import { asset } from "@/lib/assets";
import { logoPath } from "@/components/brand/Logo";
import { Sym } from "./Primitives";
import { C, MONO } from "./tokens";

/** Charcoal cover page shell: 16 × 18 mm padding, content spaced top-to-bottom. */
export const COVER_PAGE_STYLE: CSSProperties = {
  background: C.charcoal,
  color: C.ivory,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "16mm 18mm",
};

/** Mono 9pt uppercase header bar of a cover: section left, version right. */
export function CoverHeader({ left, right = "Version 1.0 · November 2026" }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontFamily: MONO,
        fontSize: "9pt",
        letterSpacing: ".06em",
        textTransform: "uppercase",
        color: C.labelDark,
        position: "relative",
      }}
    >
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

/** The big Slate Crop in the top-right corner of a cover (right −34mm, top −26mm, 190mm wide by default). */
export function CoverCrop({ fill = C.slate, opacity, right = "-34mm", top = "-26mm", width = "190mm" }: {
  fill?: string;
  opacity?: number;
  right?: string;
  top?: string;
  width?: string;
}) {
  return <Sym fill={fill} opacity={opacity} style={{ position: "absolute", right, top, width, height: "auto" }} />;
}

/**
 * The shared charcoal guideline cover:
 * Slate Crop top-right, mono header "NN Section · Version 1.0 · November 2026",
 * 40pt/600 title, 3pt × 62mm Ivory Ground Line, Desk-grey subtitle, Ivory horizontal logo (9mm) bottom-left.
 */
export function GuideCover({ section, title, subtitle, subtitleSize, version, label = "01 Cover" }: {
  /** header left, e.g. "05 Brand visual elements" */
  section: ReactNode;
  /** title; use <br /> for the line break as in the original */
  title: ReactNode;
  /** one line, or an array of lines rendered as a stacked list (1.5mm gap) */
  subtitle?: ReactNode | string[];
  /** subtitle font size; defaults to 12pt for one line, 11.5pt for a list */
  subtitleSize?: string;
  /** header right; defaults to "Version 1.0 · November 2026" */
  version?: ReactNode;
  /** data-screen-label */
  label?: string;
}) {
  const isList = Array.isArray(subtitle);
  return (
    <Page label={label} style={COVER_PAGE_STYLE}>
      <CoverCrop />
      <CoverHeader left={section} right={version} />
      <div style={{ display: "flex", flexDirection: "column", gap: "7mm", position: "relative" }}>
        <h1 style={{ margin: 0, fontSize: "40pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.95 }}>{title}</h1>
        <div aria-hidden style={{ height: "3pt", width: "62mm", background: C.ivory }} />
        {subtitle != null &&
          (isList ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5mm", fontSize: subtitleSize ?? "11.5pt", color: C.desk }}>
              {(subtitle as string[]).map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          ) : (
            <span style={{ fontSize: subtitleSize ?? "12pt", color: C.desk }}>{subtitle}</span>
          ))}
      </div>
      <img
        src={asset(logoPath("horizontal", "Ivory"))}
        alt="Hary"
        style={{ height: "9mm", width: "auto", alignSelf: "flex-start", position: "relative" }}
      />
    </Page>
  );
}
