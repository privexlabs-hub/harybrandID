/* eslint-disable @next/next/no-img-element -- static export serves original SVG/PNG files as-is */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Page } from "@/components/doc/PrintDocument";
import { logoPath, type LogoColour, type LogoConfig } from "@/components/brand/Logo";
import { asset } from "@/lib/assets";
import {
  Body,
  C,
  COVER_PAGE_STYLE,
  ColourChip,
  CoverCrop,
  CoverHeader,
  GuideDocument,
  HAIRLINE,
  Headline,
  KeyValueList,
  LabelRow,
  Lead,
  MONO,
  Note,
  PairList,
  RULE_ROW,
  RULE_TOP,
  Ruled,
  SectionLabel,
  SplitPage,
  StackPage,
  Swatch,
  Sym,
  mono,
  monoCaps,
} from "@/components/guide";
import { about, construction, contents, minSizes, personality, typeScale, values, voiceTips, weSay } from "@/data/guidelines/brand";

export const metadata: Metadata = { title: "Brand guidelines" };

const logo = (config: LogoConfig, colour: LogoColour) => asset(logoPath(config, colour));
const tileLabel: CSSProperties = { position: "absolute", left: "4mm", top: "3.5mm", ...monoCaps("7.5pt") };
const center: CSSProperties = { display: "grid", placeItems: "center" };
const xMark: CSSProperties = { position: "absolute", ...mono("8pt") };

const typeSample: Record<(typeof typeScale)[number]["style"], CSSProperties> = {
  display: { fontSize: "34pt", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 0.95 },
  heading: { fontSize: "20pt", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.1 },
  subhead: { fontSize: "13pt", fontWeight: 500, letterSpacing: "-.01em", lineHeight: 1.3 },
  body: { fontSize: "10.5pt", lineHeight: 1.5 },
  label: { fontFamily: MONO, fontSize: "8.5pt", letterSpacing: ".06em", textTransform: "uppercase" },
};

/** One incorrect-use tile. */
function Dont({ bg = C.white, caption, children }: { bg?: string; caption: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2.5mm" }}>
      <div style={{ flex: 1, background: bg, ...center }}>{children}</div>
      <span style={{ fontSize: "9.5pt" }}>{caption}</span>
    </div>
  );
}

export default function BrandGuidelinesPage() {
  return (
    <GuideDocument label="Hary brand guidelines">
      {/* 01 Cover */}
      <Page label="01 Cover" style={COVER_PAGE_STYLE}>
        <CoverCrop fill={C.ivory} opacity={0.06} right="-30mm" top="-24mm" />
        <CoverHeader left="Brand guidelines" />
        <div style={{ display: "flex", flexDirection: "column", gap: "9mm", position: "relative" }}>
          <img src={logo("horizontal", "Ivory")} alt="Hary" style={{ width: "118mm", height: "auto", display: "block" }} />
          <h1 style={{ margin: 0, fontSize: "20pt", fontWeight: 400, letterSpacing: "-.01em", color: C.ivory }}>Build without the unnecessary.</h1>
        </div>
      </Page>

      {/* 02 Contents */}
      <SplitPage label="02 Contents" bg={C.ivory} cols="1fr 1.3fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <Headline size="30pt" tracking="-.03em" leading={1}>Contents</Headline>
          <Body leading={1.5} style={{ maxWidth: "80mm" }}>
            This manual defines how Hary looks and sounds. When something isn&apos;t covered here, choose the option with less in it.
          </Body>
        </div>
        <Ruled style={{ fontSize: "12pt" }}>
          {contents.map((t, i) => (
            <div key={t} style={{ display: "grid", gridTemplateColumns: "14mm 1fr", padding: "3mm 0", borderBottom: RULE_ROW }}>
              <span style={mono("9pt", { color: C.ash })}>{String(i + 1).padStart(2, "0")}</span>
              <span>{t}</span>
            </div>
          ))}
        </Ruled>
      </SplitPage>

      {/* 03 Who Hary is */}
      <Page label="03 Who Hary is" style={{ background: C.white, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "16mm 18mm" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <SectionLabel>01 Who Hary is</SectionLabel>
          <SectionLabel>Draft for approval</SectionLabel>
        </div>
        <div style={{ fontSize: "28pt", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.08, maxWidth: "230mm", textWrap: "pretty" }}>
          Many people know that solutions exist. Hary knows which ones fit, and how to make them work.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "7mm", borderTop: RULE_TOP, paddingTop: "5mm" }}>
          {about.map((a) => (
            <div key={a.t} style={{ display: "flex", flexDirection: "column", gap: "2mm" }}>
              <span style={monoCaps("8pt")}>{a.t}</span>
              <span style={{ fontSize: "10.5pt", lineHeight: 1.5 }}>{a.d}</span>
            </div>
          ))}
        </div>
      </Page>

      {/* 04 Values */}
      <SplitPage label="04 Values" bg={C.ivory} cols="1fr 1fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", gap: "6mm" }}>
          <SectionLabel>02 Values</SectionLabel>
          <KeyValueList
            rows={values}
            keyWidth="42mm"
            gap="4mm"
            padding="3.4mm 0"
            fontSize="10.5pt"
            lineHeight={1.45}
            keyStyle={{ fontWeight: 600 }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6mm" }}>
          <SectionLabel>Personality</SectionLabel>
          <PairList
            heads={["Hary is", "Hary is not"]}
            rows={personality}
            gap="0"
            rowPadding="3mm 0"
            fontSize="14pt"
            lineHeight={undefined}
            rowStyle={{ letterSpacing: "-.01em" }}
          />
        </div>
      </SplitPage>

      {/* 05 Symbol */}
      <SplitPage label="05 Symbol" cols="1.1fr 1fr" gap="0" padding="0">
        <div style={{ background: C.charcoal, ...center }}>
          <Sym fill={C.ivory} style={{ width: "78mm", height: "auto" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "16mm 16mm" }}>
          <SectionLabel>03 The symbol · Grounded Circle</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
            <Headline size="24pt" tracking="-.025em" leading={1.08}>One cut, exactly where it is needed. Now it can stand.</Headline>
            <Body>
              A circle holds every possibility, but it cannot stand still. One straight cut at its base gives it a footing. That is the difference between knowing solutions exist and making one work.
            </Body>
            <Body>
              The symbol doesn&apos;t illustrate what Hary does. Like any identifier, it will take its meaning from how Hary behaves, through consistent use over time.
            </Body>
          </div>
          <Note>Always upright, always solid, always one colour. The cut is always at the base.</Note>
        </div>
      </SplitPage>

      {/* 06 Construction */}
      <SplitPage label="06 Construction" bg={C.ivory} cols="1.2fr 1fr">
        <div style={{ ...center, background: C.white, border: HAIRLINE }}>
          <svg viewBox="-24 -14 148 122" style={{ width: "128mm", height: "auto" }} role="img" aria-label="Symbol construction diagram">
            <circle cx="50" cy="50" r="50" fill="none" stroke={C.slate} strokeWidth=".35" strokeDasharray="1.2 1.2" />
            <path d="M19.1 89.31A50 50 0 1 1 80.9 89.31Z" fill={C.charcoal} />
            <path d="M-20 50H120 M50 -10V104 M-20 89.31H120 M19.1 94V104 M80.9 94V104 M19.1 100H80.9" fill="none" stroke={C.slate} strokeWidth=".35" />
            <circle cx="50" cy="50" r="1.1" fill={C.ivory} />
            <text x="50" y="108" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="3.4" fill={C.charcoal}>flat 0.618 D</text>
            <text x="104" y="48" fontFamily="JetBrains Mono" fontSize="3.4" fill={C.charcoal}>centre</text>
            <text x="104" y="87.6" fontFamily="JetBrains Mono" fontSize="3.4" fill={C.charcoal}>cut 0.786 r</text>
            <text x="52" y="-6" fontFamily="JetBrains Mono" fontSize="3.4" fill={C.charcoal}>D = 100</text>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm", justifyContent: "center" }}>
          <SectionLabel>04 Construction</SectionLabel>
          <Headline>A circle and one line. Nothing else.</Headline>
          <KeyValueList rows={construction} keyWidth="34mm" fontSize="10pt" padding="2.6mm 0" />
          <Note>A shallower cut reads as a drawing error. A deeper one turns the circle into a setting sun. Never redraw the symbol: use the master files.</Note>
        </div>
      </SplitPage>

      {/* 07 Configurations */}
      <StackPage label="07 Configurations">
        <LabelRow label="05 Logo configurations" note="The wordmark is outlined Instrument Sans SemiBold, respaced: h–a −30, a–r −28" />
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "4mm" }}>
          <div style={{ background: C.ivory, ...center, position: "relative" }}>
            <span style={tileLabel}>Horizontal · primary</span>
            <img src={logo("horizontal", "Charcoal")} alt="Horizontal logo, Charcoal" style={{ width: "70%", height: "auto" }} />
          </div>
          <div style={{ background: C.ivory, ...center, position: "relative" }}>
            <span style={tileLabel}>Stacked</span>
            <img src={logo("stacked", "Charcoal")} alt="Stacked logo, Charcoal" style={{ height: "52%", width: "auto" }} />
          </div>
          <div style={{ background: C.ivory, ...center, position: "relative" }}>
            <span style={tileLabel}>Symbol</span>
            <img src={logo("symbol", "Charcoal")} alt="Symbol, Charcoal" style={{ width: "36%", height: "auto" }} />
          </div>
          <div style={{ background: C.charcoal, ...center }}>
            <img src={logo("horizontal", "Ivory")} alt="Horizontal logo, Ivory" style={{ width: "70%", height: "auto" }} />
          </div>
          <div style={{ background: C.charcoal, ...center }}>
            <img src={logo("stacked", "Ivory")} alt="Stacked logo, Ivory" style={{ height: "52%", width: "auto" }} />
          </div>
          <div style={{ background: C.charcoal, ...center }}>
            <img src={logo("symbol", "Ivory")} alt="Symbol, Ivory" style={{ width: "36%", height: "auto" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: "4mm", fontSize: "9.5pt", lineHeight: 1.45, color: C.graphite }}>
          <span>The default. The symbol&apos;s base sits on the baseline, and it is 4% taller than the h so the curve looks equal in height.</span>
          <span>For square or tall formats: covers, signage, merchandise.</span>
          <span>Only where Hary is already named: app, favicon, avatar, watermark.</span>
        </div>
      </StackPage>

      {/* 08 Clear space */}
      <SplitPage label="08 Clear space" bg={C.ivory} cols="1.5fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>06 Clear space</SectionLabel>
          <div style={{ flex: 1, background: C.white, border: HAIRLINE, ...center }}>
            <div style={{ position: "relative", padding: "12.2mm", outline: `.4pt dashed ${C.slate}` }}>
              <img src={logo("horizontal", "Charcoal")} alt="Horizontal logo with clear space" style={{ width: "100mm", height: "auto", display: "block", outline: `.4pt solid ${C.stone}` }} />
              <span style={{ ...xMark, left: "50%", top: "3.5mm", transform: "translateX(-50%)" }}>X</span>
              <span style={{ ...xMark, left: "50%", bottom: "3.5mm", transform: "translateX(-50%)" }}>X</span>
              <span style={{ ...xMark, left: "4.5mm", top: "50%", transform: "translateY(-50%)" }}>X</span>
              <span style={{ ...xMark, right: "4.5mm", top: "50%", transform: "translateY(-50%)" }}>X</span>
            </div>
          </div>
          <Body size="10pt" leading={1.5}>X = half the symbol height. Keep it clear of text, edges and other logos. The supplied PNG exports already include it.</Body>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>Minimum size</SectionLabel>
          <div style={{ flex: 1, background: C.white, border: HAIRLINE, display: "flex", flexDirection: "column", justifyContent: "center", gap: "10mm", padding: "8mm" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
              <img src={logo("horizontal", "Charcoal")} alt="" style={{ width: "20mm", height: "auto", display: "block" }} />
              <span style={{ fontSize: "9.5pt" }}>Horizontal: 20 mm / 72 px wide</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
              <img src={logo("symbol", "Charcoal")} alt="" style={{ width: "4mm", height: "auto", display: "block" }} />
              <span style={{ fontSize: "9.5pt" }}>Symbol: 4 mm / 12 px wide</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "5mm" }}>
              {minSizes.map((m) => (
                <img key={m.px} src={asset(m.src)} alt={`Symbol at ${m.px} px`} style={{ width: m.px, height: m.px }} />
              ))}
            </div>
          </div>
          <Body size="10pt" leading={1.5}>The symbol has no gaps or thin parts, so there is no small-size variant. The same artwork works from 16 px up.</Body>
        </div>
      </SplitPage>

      {/* 09 Backgrounds */}
      <StackPage label="09 Backgrounds">
        <SectionLabel>07 Backgrounds</SectionLabel>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "4mm" }}>
          {(
            [
              [C.ivory, "Charcoal", false, "Ivory", "primary · 15.5 : 1"],
              [C.white, "Charcoal", true, "White", "documents · 17.5 : 1"],
              [C.charcoal, "Ivory", false, "Charcoal", "primary reverse · 15.5 : 1"],
              [C.slate, "Ivory", false, "Slate", "Ivory logo only · 4.7 : 1"],
            ] as const
          ).map(([bg, colour, border, name, note]) => (
            <div key={name} style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
              <div style={{ flex: 1, background: bg, border: border ? HAIRLINE : undefined, ...center }}>
                <img src={logo("stacked", colour)} alt={`${colour} logo on ${name}`} style={{ width: "44%", height: "auto" }} />
              </div>
              <span style={{ fontSize: "9.5pt" }}>
                <Lead>{name}</Lead> · {note}
              </span>
            </div>
          ))}
        </div>
        <Body size="10pt" leading={1.5} style={{ maxWidth: "200mm" }}>
          On photographs, place the logo over a calm, even area and use whichever colour gives at least 4.5 : 1. Never use a Charcoal logo on Slate (3.2 : 1).
        </Body>
      </StackPage>

      {/* 10 Incorrect use */}
      <StackPage label="10 Incorrect use" bg={C.ivory}>
        <SectionLabel>08 Incorrect use</SectionLabel>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridTemplateRows: "1fr 1fr", gap: "4mm" }}>
          <Dont caption="Don't stretch or squash.">
            <Sym stretch style={{ width: "30mm", height: "16mm" }} />
          </Dont>
          <Dont caption="Don't invert. The cut is always the base: it must stand.">
            <Sym style={{ width: "22mm", height: "auto", transform: "rotate(180deg)" }} />
          </Dont>
          <Dont caption="Don't rotate or tilt.">
            <Sym style={{ width: "22mm", height: "auto", transform: "rotate(-18deg)" }} />
          </Dont>
          <Dont caption="Don't use as an outline.">
            <svg viewBox="-2 -2 104 93.31" style={{ width: "22mm", height: "auto" }} aria-hidden>
              <path d="M19.1 89.31A50 50 0 1 1 80.9 89.31Z" fill="none" stroke={C.charcoal} strokeWidth="3" />
            </svg>
          </Dont>
          <Dont caption="Don't use Slate or any other colour as logo ink.">
            <Sym fill={C.slate} style={{ width: "22mm", height: "auto" }} />
          </Dont>
          <Dont bg={C.slate} caption="Don't place on low-contrast grounds.">
            <Sym style={{ width: "22mm", height: "auto" }} />
          </Dont>
          <Dont caption="Don't add letters, icons or effects.">
            <div style={{ position: "relative", width: "22mm" }}>
              <Sym style={{ width: "22mm", height: "auto" }} />
              <span style={{ position: "absolute", inset: 0, ...center, color: C.ivory, fontWeight: 600, fontSize: "22pt", letterSpacing: "-.04em" }}>h</span>
            </div>
          </Dont>
          <Dont caption="Don't rearrange or retype the lockup.">
            <div style={{ display: "flex", alignItems: "center", gap: "2.5mm" }}>
              <span style={{ fontWeight: 600, fontSize: "22pt", letterSpacing: "-.045em", lineHeight: 0.8 }}>hary</span>
              <Sym style={{ width: "7mm", height: "auto" }} />
            </div>
          </Dont>
        </div>
      </StackPage>

      {/* 11 Colour */}
      <StackPage label="11 Colour">
        <LabelRow label="09 Colour" note="CMYK values are screen conversions. Proof on press; Pantone is matched from physical swatches." />
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", gap: "4mm" }}>
          <Swatch name="Charcoal" bg={C.charcoal} fg={C.ivory} values={["#171A19", "RGB 23 26 25", "CMYK 12 0 4 90"]} note="Logo, type, dark grounds" noteColor={C.labelDark2} />
          <Swatch name="Ivory" bg={C.ivory} border values={["#F3F1EB", "RGB 243 241 235", "CMYK 0 1 3 5"]} note="Primary light ground" noteColor={C.graphite} />
          <Swatch name="White" bg={C.white} border values={["#FFFFFF"]} note="Documents, UI" noteColor={C.graphite} nameSize="13pt" valueSize="8pt" noteSize="8.5pt" padding="5mm" />
          <Swatch name="Slate" bg={C.slate} fg={C.ivory} values={["#5F6E6A", "RGB 95 110 106"]} note="Secondary ground only" nameSize="13pt" valueSize="8pt" noteSize="8.5pt" padding="5mm" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "4mm" }}>
          <ColourChip color={C.stone}>Stone #D9D6CE · rules</ColourChip>
          <ColourChip color={C.mist}>Mist #ECE9E2 · fills</ColourChip>
          <ColourChip color={C.graphite}>Graphite #3D413F · text</ColourChip>
          <ColourChip color={C.ash}>Ash #5E625F · captions</ColourChip>
        </div>
        <Body size="10pt" leading={1.5}>Proportion: Ivory and White about 70%, Charcoal about 25%, Slate 5% at most. No gold, no gradients, no tints of the logo colour.</Body>
      </StackPage>

      {/* 12 Typography */}
      <SplitPage label="12 Typography" bg={C.ivory} cols="1fr 1.1fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <SectionLabel>10 Typography</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
            <span style={{ fontSize: "76pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.9 }}>Aa</span>
            <span style={{ fontSize: "16pt", fontWeight: 500 }}>Instrument Sans</span>
            <Body size="10pt" leading={1.5}>One family for everything: headings, body and interface. It&apos;s clear and warm without being soft. SIL Open Font License.</Body>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2mm" }}>
            <span style={mono("13pt")}>JetBrains Mono</span>
            <Body size="10pt" leading={1.5}>Utility only: labels, figures, references. Never for headlines.</Body>
          </div>
        </div>
        <Ruled>
          {typeScale.map((t) => (
            <div key={t.style} style={{ display: "grid", gridTemplateColumns: "30mm 1fr", alignItems: "baseline", gap: "4mm", padding: "3.5mm 0", borderBottom: RULE_ROW }}>
              <span style={mono("7.5pt", { color: C.ash })}>
                {t.spec[0]}
                <br />
                {t.spec[1]}
              </span>
              <span style={typeSample[t.style]}>{t.sample}</span>
            </div>
          ))}
          <Note style={{ paddingTop: "3.5mm" }}>Sentence case everywhere. Use left alignment, never justified. Fallback stack: Helvetica Neue, Arial.</Note>
        </Ruled>
      </SplitPage>

      {/* 13 Visual elements */}
      <SplitPage label="13 Visual elements" cols="1fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>11 Visual elements · The Ground Line</SectionLabel>
          <div style={{ flex: 1, background: C.ivory, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "10mm" }}>
            <span style={{ fontSize: "24pt", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.05 }}>
              Fewer tools.
              <br />
              Better results.
            </span>
            <div aria-hidden style={{ height: "2.2pt", background: C.charcoal, marginTop: "4mm", width: "62%" }} />
          </div>
          <Body size="10pt" leading={1.5}>
            The symbol&apos;s flat becomes a solid rule that gives a headline something to stand on. It is 1/12 of the cap height thick and sits under the text, never above. Use one per layout.
          </Body>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>The Crop</SectionLabel>
          <div style={{ flex: 1, background: C.charcoal, position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", padding: "10mm" }}>
            <Sym fill={C.ivory} style={{ position: "absolute", right: "-26mm", top: "-14mm", width: "110mm", height: "auto" }} />
            <img src={logo("horizontal", "Ivory")} alt="" style={{ width: "34mm", height: "auto", position: "relative" }} />
          </div>
          <Body size="10pt" leading={1.5}>
            At large scale the symbol can run off the edge, but both the arc and the flat must stay visible. Use one device per surface. Symbol Frame, icons and photography: see the 05 visual element guidelines.
          </Body>
        </div>
      </SplitPage>

      {/* 14 Voice */}
      <SplitPage label="14 Voice" bg={C.ivory} cols="1fr 1.2fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <SectionLabel>12 Voice and tagline</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "4mm" }}>
            <Headline size="26pt" tracking="-.025em" leading={1.05}>Build without the unnecessary.</Headline>
            <Body size="10pt" leading={1.5}>
              Sentence case, with the full stop. Set in Instrument Sans 400, separate from the logo and never locked into it. It&apos;s a statement of method, so use it where Hary explains how it works, not on every surface.
            </Body>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5mm", fontSize: "10pt", lineHeight: 1.45 }}>
            {voiceTips.map(([a, b]) => (
              <span key={a}>
                <Lead>{a}</Lead> {b}
              </span>
            ))}
          </div>
        </div>
        <PairList heads={["We say", "We don't say"]} rows={weSay} />
      </SplitPage>

      {/* 15 Applications */}
      <StackPage label="15 Applications">
        <LabelRow label="13 Applications" note="Editable templates in 06, 07, 08 and 11" />
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.25fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "4mm" }}>
          {/* Website mockup */}
          <div style={{ gridRow: "span 2", background: C.ivory, display: "flex", flexDirection: "column", gap: "3mm", padding: "7mm" }}>
            <div style={{ background: C.white, border: HAIRLINE, flex: 1, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "4mm", padding: "4mm 5mm", borderBottom: `.5pt solid ${C.mist}` }}>
                <img src={logo("horizontal", "Charcoal")} alt="" style={{ height: "4.6mm", width: "auto", flexShrink: 0 }} />
                <div style={{ display: "flex", alignItems: "center", gap: "3.5mm", fontSize: "7pt", whiteSpace: "nowrap" }}>
                  <span>How it works</span>
                  <span style={{ background: C.charcoal, color: C.ivory, padding: "1mm 2.5mm" }}>Talk to Hary</span>
                </div>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "6mm 5mm" }}>
                <span style={{ fontSize: "19pt", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 0.98 }}>Know what your business needs. Then make it work.</span>
                <div aria-hidden style={{ height: "1.8pt", background: C.charcoal, width: "40%", marginTop: "3mm" }} />
              </div>
            </div>
            <span style={monoCaps("7.5pt")}>Website</span>
          </div>
          {/* Business card mockup */}
          <div style={{ background: C.ivory, display: "flex", flexDirection: "column", gap: "3mm", padding: "6mm", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "3mm" }}>
              <div style={{ width: "42mm", height: "26mm", background: C.white, boxShadow: `0 0 0 .5pt ${C.stone}`, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "3mm" }}>
                <img src={logo("horizontal", "Charcoal")} alt="" style={{ height: "3.6mm", width: "auto", alignSelf: "flex-start" }} />
                <span style={{ fontSize: "5.5pt", lineHeight: 1.4 }}>
                  Name Surname
                  <br />
                  Role · name@hary.com
                </span>
              </div>
              <div style={{ width: "42mm", height: "26mm", background: C.charcoal, ...center }}>
                <Sym fill={C.ivory} style={{ width: "8mm", height: "auto" }} />
              </div>
            </div>
            <span style={monoCaps("7.5pt")}>Business card · 85 × 55 mm</span>
          </div>
          {/* App icon / avatar */}
          <div style={{ background: C.ivory, display: "flex", flexDirection: "column", gap: "3mm", padding: "6mm", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: "4mm", alignItems: "center" }}>
              <div style={{ width: "22mm", height: "22mm", borderRadius: "5mm", background: C.charcoal, ...center }}>
                <Sym fill={C.ivory} style={{ width: "11mm", height: "auto" }} />
              </div>
              <div style={{ width: "22mm", height: "22mm", borderRadius: "50%", background: C.charcoal, ...center }}>
                <Sym fill={C.ivory} style={{ width: "9.6mm", height: "auto" }} />
              </div>
            </div>
            <span style={monoCaps("7.5pt")}>App icon · social avatar</span>
          </div>
          {/* Social post */}
          <div style={{ gridColumn: "span 2", background: C.charcoal, position: "relative", overflow: "hidden", display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "6mm" }}>
            <Sym fill={C.slate} style={{ position: "absolute", right: "-12mm", top: "-18mm", width: "70mm", height: "auto" }} />
            <span style={{ fontSize: "15pt", fontWeight: 500, letterSpacing: "-.02em", lineHeight: 1.1, color: C.ivory, position: "relative", maxWidth: "80mm" }}>
              Two tools, not five. Here&apos;s how to tell.
            </span>
            <img src={logo("horizontal", "Ivory")} alt="" style={{ height: "5mm", width: "auto", position: "relative" }} />
          </div>
        </div>
      </StackPage>

      {/* 16 Back */}
      <Page label="16 Back" style={{ background: C.charcoal, color: C.ivory, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", padding: "16mm 18mm" }}>
        <span />
        <Sym fill={C.ivory} style={{ width: "30mm", height: "auto" }} />
        <span style={{ fontFamily: MONO, fontSize: "8pt", letterSpacing: ".06em", textTransform: "uppercase", color: C.labelDark }}>
          Hary brand guidelines · Version 1.0 · Questions: brand owner (to be named)
        </span>
      </Page>
    </GuideDocument>
  );
}
