/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Page } from "@/components/doc/PrintDocument";
import {
  C, GuideDocument, COVER_PAGE_STYLE, CoverCrop, CoverHeader, SplitPage, StackPage, Col, SectionLabel, Headline, Body,
  Rule, Ruled, Sym, RULE_ROW, MONO, mono,
} from "@/components/guide";
import { logoPath } from "@/components/brand/Logo";
import { asset } from "@/lib/assets";
import { COLLECTION, ICONS, PAIRS, PORTFOLIO, SHOWCASE } from "@/data/presentations/brand";

export const metadata: Metadata = { title: "Brand presentation" };

const tileLabel = (color: string = C.ash): CSSProperties => ({ fontFamily: MONO, fontSize: "7pt", textTransform: "uppercase", color });
const tile: CSSProperties = { display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "6mm" };
const caption: CSSProperties = { fontSize: "9pt", color: C.graphite };
const partCover: CSSProperties = { display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "6mm", padding: "16mm 18mm" };
const partLabel = (color: string): CSSProperties => ({ fontFamily: MONO, fontSize: "9pt", letterSpacing: ".06em", textTransform: "uppercase", color });
const partTitle: CSSProperties = { fontSize: "44pt", fontWeight: 600, letterSpacing: "-.045em", lineHeight: 0.95 };

export default function BrandPresentationPage() {
  return (
    <GuideDocument size="a4-landscape" label="Hary brand presentation">
      {/* Part 1 · Overview */}
      <Page label="01 Overview cover" style={COVER_PAGE_STYLE}>
        <CoverCrop />
        <CoverHeader left="Part 1 · Brand identity overview" right="Identity 1.0 · November 2026" />
        <div style={{ display: "flex", flexDirection: "column", gap: "7mm", position: "relative" }}>
          <img src={asset(logoPath("horizontal", "Ivory"))} alt="Hary" style={{ width: "110mm", height: "auto", display: "block" }} />
          <span style={{ fontSize: "18pt", color: C.desk }}>Build without the unnecessary.</span>
        </div>
        <span style={{ fontSize: "10pt", color: C.labelDark2, position: "relative" }}>Overview · Portfolio · Showcase · Mockup collection</span>
      </Page>

      <SplitPage label="02 The idea" bg={C.white} cols="1fr 1fr" gap="0" padding="0">
        <div style={{ background: C.ivory, display: "grid", placeItems: "center" }}>
          <Sym fill={C.charcoal} style={{ width: "70mm", height: "auto" }} />
        </div>
        <Col center gap="6mm" style={{ padding: "16mm" }}>
          <SectionLabel>The idea · Grounded Circle</SectionLabel>
          <Headline size="26pt" tracking="-.025em" leading={1.06}>A full circle with one straight cut at its base. Now it can stand.</Headline>
          <Rule thickness="2pt" width="40mm" />
          <Body size="11pt">The circle stands for every possibility; the cut is the decision that makes one of them work. Hary helps businesses know what they need, then make it work.</Body>
        </Col>
      </SplitPage>

      <SplitPage label="03 Identity system" bg={C.ivory} cols="1fr 1fr 1fr" gap="4mm" style={{ gridTemplateRows: "1fr 1fr" }}>
        <div style={{ ...tile, background: C.white }}>
          <span style={tileLabel()}>Logo</span>
          <img src={asset(logoPath("horizontal", "Charcoal"))} alt="Hary horizontal logo" style={{ width: "75%", height: "auto", alignSelf: "center" }} />
          <span style={caption}>Symbol and lowercase wordmark</span>
        </div>
        <div style={{ ...tile, background: C.charcoal, color: C.ivory }}>
          <span style={tileLabel(C.labelDark)}>Colour</span>
          <div aria-hidden style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", height: "20mm" }}>
            <div style={{ background: C.charcoal, boxShadow: `inset 0 0 0 .5pt ${C.graphite}` }} />
            <div style={{ background: C.ivory }} />
            <div style={{ background: C.white }} />
            <div style={{ background: C.slate }} />
          </div>
          <span style={mono("7pt", { lineHeight: 1.6 })}>#171A19 · #F3F1EB · #FFFFFF · #5F6E6A</span>
        </div>
        <div style={{ ...tile, background: C.white }}>
          <span style={tileLabel()}>Type</span>
          <span style={{ fontSize: "40pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.9 }}>Aa</span>
          <span style={caption}>Instrument Sans · JetBrains Mono</span>
        </div>
        <div style={{ ...tile, background: C.white }}>
          <span style={tileLabel()}>Ground Line</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "2mm" }}>
            <span style={{ fontSize: "16pt", fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1 }}>Fewer tools.<br />Better results.</span>
            <Rule thickness="1.6pt" width="28mm" />
          </div>
          <span style={caption}>The symbol&apos;s flat, as a rule</span>
        </div>
        <div style={{ ...tile, background: C.charcoal, position: "relative", overflow: "hidden" }}>
          <Sym fill={C.slate} style={{ position: "absolute", right: "-14mm", top: "-10mm", width: "62mm", height: "auto" }} />
          <span style={{ ...tileLabel(C.labelDark), position: "relative" }}>The Crop</span>
          <span style={{ fontSize: "9pt", color: C.ivory, position: "relative" }}>The symbol at the scale of the surface</span>
        </div>
        <div style={{ ...tile, background: C.white }}>
          <span style={tileLabel()}>Icons</span>
          <div style={{ display: "flex", gap: "4mm" }}>
            {ICONS.map((src) => (
              <img key={src} src={asset(src)} alt="" style={{ width: "8mm" }} />
            ))}
          </div>
          <span style={caption}>Line icons, sharp corners</span>
        </div>
      </SplitPage>

      <SplitPage label="04 Personality" bg={C.white} cols="1fr 1.2fr" gap="14mm">
        <Col center>
          <SectionLabel>Personality</SectionLabel>
          <Headline size="26pt" tracking="-.025em" leading={1.05}>Intelligent and capable. Never loud.</Headline>
        </Col>
        <Ruled style={{ alignSelf: "center" }}>
          {PAIRS.map((r) => (
            <div key={r.a} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "3.4mm 0", borderBottom: RULE_ROW, fontSize: "15pt", letterSpacing: "-.01em" }}>
              <span>{r.a}</span>
              <span style={{ color: C.ash }}>{r.b}</span>
            </div>
          ))}
        </Ruled>
      </SplitPage>

      {/* Part 2 · Portfolio */}
      <Page label="05 Portfolio cover" style={{ ...partCover, background: C.ivory }}>
        <span style={partLabel(C.ash)}>Part 2 · Brand identity portfolio</span>
        <span style={partTitle}>The production work.</span>
        <Rule thickness="3pt" width="110mm" />
        <span style={{ fontSize: "11pt", color: C.graphite }}>Real files from the library, shown flat at their own proportions. These are the production designs.</span>
      </Page>

      {PORTFOLIO.map((pg) => (
        <StackPage key={pg.title} label="Portfolio" bg={C.white} gap="5mm" padding="14mm 16mm">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: "16pt", fontWeight: 500, letterSpacing: "-.02em" }}>{pg.title}</span>
            <span style={mono("7.5pt", { letterSpacing: ".06em", textTransform: "uppercase", color: C.ash })}>Production design · {pg.folder}</span>
          </div>
          <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "4mm", alignItems: "center" }}>
            {pg.items.map((i) => (
              <div key={i.src} style={{ display: "flex", flexDirection: "column", gap: "2mm", minWidth: 0 }}>
                <img src={asset(i.src)} alt={i.n} style={{ width: "100%", maxHeight: "120mm", objectFit: "contain", display: "block", boxShadow: `0 0 0 .5pt ${C.stone}` }} />
                <span style={mono("6.5pt", { color: C.graphite })}>{i.n}</span>
              </div>
            ))}
          </div>
        </StackPage>
      ))}

      {/* Part 3 · Showcase */}
      <Page label="08 Showcase cover" style={{ ...partCover, background: C.charcoal, color: C.ivory }}>
        <CoverCrop right="-40mm" top="-30mm" width="200mm" />
        <span style={{ ...partLabel(C.labelDark), position: "relative" }}>Part 3 · Brand showcase</span>
        <span style={{ ...partTitle, position: "relative" }}>One system, everywhere.</span>
        <Rule thickness="3pt" width="110mm" color={C.ivory} style={{ position: "relative" }} />
      </Page>

      {SHOWCASE.map((sc) => (
        <SplitPage key={sc.src} label="Showcase" bg={C.ivory} cols="1.6fr 1fr" gap="10mm" padding="14mm 16mm">
          <div style={{ display: "grid", placeItems: "center", minHeight: 0 }}>
            <img src={asset(sc.src)} alt={`${sc.label} mockup`} style={{ width: "100%", height: "auto", maxHeight: "160mm", objectFit: "contain", display: "block" }} />
          </div>
          <Col center>
            <span style={mono("8pt", { letterSpacing: ".06em", textTransform: "uppercase", color: C.ash })}>{sc.label}</span>
            <Headline size="22pt" leading={1.08}>{sc.head}</Headline>
            <Rule thickness="1.6pt" width="34mm" />
            <Body>{sc.body}</Body>
            <span style={mono("7pt", { color: C.ash })}>Mockup · presentation only</span>
          </Col>
        </SplitPage>
      ))}

      {/* Part 4 · Mockup collection */}
      <Page label="11 Mockup collection cover" style={{ ...partCover, background: C.ivory }}>
        <span style={partLabel(C.ash)}>Part 4 · Brand mockup collection</span>
        <span style={partTitle}>Mockups.</span>
        <Rule thickness="3pt" width="110mm" />
        <span style={{ fontSize: "11pt", color: C.graphite, maxWidth: "180mm" }}>Every image in this part is a mockup for presentation only. Never print or publish from it. Production files: folders 01–09.</span>
      </Page>

      {COLLECTION.map((pg) => (
        <StackPage key={pg.title} label="Mockup collection" bg={C.white} gap="4mm" padding="12mm 14mm">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: "14pt", fontWeight: 500, letterSpacing: "-.02em" }}>{pg.title}</span>
            <span style={mono("7.5pt", { letterSpacing: ".06em", textTransform: "uppercase", color: C.charcoal, background: C.mist, padding: "1mm 2mm" })}>Mockup · not for production</span>
          </div>
          <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "3mm" }}>
            {pg.items.map((i) => (
              <div key={i.src} style={{ display: "flex", flexDirection: "column", gap: "1.5mm", minHeight: 0 }}>
                <img src={asset(i.src)} alt={`${i.n} mockup`} style={{ width: "100%", height: "auto", display: "block" }} />
                <span style={mono("6.5pt", { color: C.graphite })}>{i.n}</span>
              </div>
            ))}
          </div>
        </StackPage>
      ))}
    </GuideDocument>
  );
}
