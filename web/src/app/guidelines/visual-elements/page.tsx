/* eslint-disable @next/next/no-img-element -- static export serves original SVG files as-is */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Page } from "@/components/doc/PrintDocument";
import { logoPath } from "@/components/brand/Logo";
import { SYMBOL_PATH } from "@/components/brand/Symbol";
import { asset } from "@/lib/assets";
import {
  Body,
  C,
  CaptionTile,
  ColourStrip,
  DarkCallout,
  GuideCover,
  GuideDocument,
  HAIRLINE,
  Headline,
  IconGrid,
  KEY_BOLD,
  KeyValueList,
  Lead,
  Note,
  RULE_ROW,
  RULE_TOP,
  Ruled,
  SectionLabel,
  SheetFooter,
  SheetHeader,
  SplitPage,
  Sym,
  VALUE_MONO,
  mono,
  monoCaps,
} from "@/components/guide";
import {
  avoid,
  crop,
  cropFiles,
  groundLine,
  groundLineFiles,
  iconPath,
  iconRules,
  icons,
  lookFor,
  notUsed,
  photoBriefs,
  solidBackgrounds,
  symbolFrame,
  symbolFrameFile,
} from "@/data/guidelines/visual-elements";

export const metadata: Metadata = { title: "Visual element guidelines" };

const ivoryLogo = asset(logoPath("horizontal", "Ivory"));
const charcoalLogo = asset(logoPath("horizontal", "Charcoal"));
const center: CSSProperties = { display: "grid", placeItems: "center" };
const right: CSSProperties = { display: "flex", flexDirection: "column", gap: "5mm", justifyContent: "center" };

/** A row of the principle table on page 02. */
function ElementRow({ sample, name, text, page }: { sample: ReactNode; name: string; text: string; page: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "30mm 1fr 34mm", gap: "5mm", alignItems: "center", padding: "4mm 0", borderBottom: RULE_ROW }}>
      {sample}
      <span style={{ fontSize: "10.5pt", lineHeight: 1.45 }}>
        <Lead>{name}</Lead> {text}
      </span>
      <span style={mono("8pt")}>{page}</span>
    </div>
  );
}

/** Mono 6.5pt uppercase caption at the top of a reference-sheet tile. */
function TileCap({ children, color = C.ash }: { children: ReactNode; color?: string }) {
  return <span style={monoCaps("6.5pt", color)}>{children}</span>;
}

const tile = (extra: CSSProperties): CSSProperties => ({ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "5mm", ...extra });

export default function VisualElementGuidelinesPage() {
  return (
    <GuideDocument label="Hary visual element guidelines">
      <GuideCover
        section="05 Brand visual elements"
        title={
          <>
            Visual element
            <br />
            guidelines
          </>
        }
        subtitle="Graphic element usage · Visual identity reference"
      />

      {/* 02 Principles */}
      <SplitPage label="02 Principles" bg={C.ivory} cols="1fr 1.35fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <SectionLabel>01 Principle</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
            <Headline size="28pt" tracking="-.03em" leading={1.05}>Everything comes from the symbol. Nothing is added for decoration.</Headline>
            <Body>
              The Grounded Circle is one decision: a circle and a single cut. The supporting elements use the same decision at different scales. When an element can&apos;t be traced back to the symbol, it doesn&apos;t belong to Hary.
            </Body>
          </div>
          <DarkCallout>
            <Lead>One device per surface.</Lead> Use a Ground Line, a Crop or a Symbol Frame, never two together. Icons are functional and don&apos;t count.
          </DarkCallout>
        </div>
        <Ruled>
          <div style={{ display: "grid", gridTemplateColumns: "30mm 1fr 34mm", gap: "5mm", padding: "2.6mm 0", borderBottom: RULE_ROW, ...monoCaps("7.5pt") }}>
            <span>Element</span>
            <span>Taken from the symbol</span>
            <span>Page</span>
          </div>
          <ElementRow
            name="Ground Line."
            text="The flat, used as a rule that gives a headline something to stand on."
            page="03"
            sample={
              <div style={{ height: "10mm", display: "flex", alignItems: "flex-end" }}>
                <div style={{ height: "2pt", width: "24mm", background: C.charcoal }} />
              </div>
            }
          />
          <ElementRow
            name="Crop."
            text="The whole symbol at large scale, running off the edge."
            page="04"
            sample={
              <div style={{ height: "10mm", width: "24mm", background: C.charcoal, position: "relative", overflow: "hidden" }}>
                <Sym fill={C.ivory} style={{ position: "absolute", right: "-5mm", top: "-3mm", width: "18mm", height: "auto" }} />
              </div>
            }
          />
          <ElementRow name="Symbol Frame." text="The silhouette used as a window for one photograph." page="05" sample={<Sym fill={C.slate} style={{ width: "12mm", height: "auto" }} />} />
          <ElementRow
            name="Line icons."
            text="The symbol's geometry at small size: one stroke weight and sharp corners."
            page="06"
            sample={
              <div style={{ display: "flex", gap: "2.5mm" }}>
                {["ArrowRight", "Document", "Check"].map((n) => (
                  <img key={n} src={asset(iconPath(n))} alt="" style={{ width: "6mm", height: "6mm" }} />
                ))}
              </div>
            }
          />
          <ElementRow
            name="Photography."
            text="Real businesses, shot in daylight, with calm space left for type."
            page="07"
            sample={<div style={{ height: "10mm", width: "24mm", background: C.stone, ...center, ...mono("5.5pt", { color: C.graphite }) }}>PHOTO</div>}
          />
          <ElementRow
            name="Solid backgrounds."
            text="Brand colours only, flat."
            page="08"
            sample={<ColourStrip colors={[C.charcoal, C.white, C.ivory, C.slate]} width="24mm" />}
          />
        </Ruled>
      </SplitPage>

      {/* 03 Ground Line */}
      <SplitPage label="03 Ground Line" cols="1.25fr 1fr">
        <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: "4mm" }}>
          <CaptionTile
            caption="CORRECT · UNDER THE HEADLINE, LEFT ALIGNED"
            captionSize="7pt"
            captionPos={{ top: "4mm", left: "5mm" }}
            style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "10mm", overflow: "visible" }}
          >
            <span style={{ fontSize: "30pt", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 0.98 }}>
              Fewer tools.
              <br />
              Better results.
            </span>
            <div aria-hidden style={{ height: "2.5pt", background: C.charcoal, marginTop: "4mm", width: "62%" }} />
          </CaptionTile>
          <CaptionTile
            bg={C.charcoal}
            caption="REVERSE · IVORY ON CHARCOAL"
            captionColor={C.labelDark}
            captionSize="7pt"
            captionPos={{ top: "4mm", left: "5mm" }}
            style={{ color: C.ivory, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "10mm", overflow: "visible" }}
          >
            <span style={{ fontSize: "22pt", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1 }}>Know what matters.</span>
            <div aria-hidden style={{ height: "1.9pt", background: C.ivory, marginTop: "3mm", width: "62%" }} />
          </CaptionTile>
        </div>
        <div style={right}>
          <SectionLabel>02 Ground Line</SectionLabel>
          <Headline>The flat, as a rule.</Headline>
          <KeyValueList rows={[...groundLine, { k: "Files", v: <span style={VALUE_MONO}>{groundLineFiles}</span> }]} keyWidth="32mm" fontSize="10pt" padding="2.6mm 0" />
          <Note>Never above text, never stacked, never as a divider between paragraphs, never with rounded ends.</Note>
        </div>
      </SplitPage>

      {/* 04 Crop */}
      <SplitPage label="04 Crop" bg={C.ivory} cols="1.25fr 1fr">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1.3fr 1fr", gap: "4mm" }}>
          <div style={{ gridColumn: "span 2", background: C.charcoal, position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", padding: "7mm" }}>
            <Sym fill={C.slate} style={{ position: "absolute", right: "-20mm", top: "-16mm", width: "96mm", height: "auto" }} />
            <img src={ivoryLogo} alt="" style={{ height: "6mm", width: "auto", position: "relative" }} />
          </div>
          <CaptionTile bg={C.white} border caption="✕ FLAT CROPPED AWAY · READS AS A CIRCLE">
            <Sym style={{ position: "absolute", left: "8mm", bottom: "-6mm", width: "70mm", height: "auto" }} />
          </CaptionTile>
          <CaptionTile bg={C.white} border caption="✕ ARC LOST" captionPos={{ left: "auto", right: "4mm" }}>
            <Sym style={{ position: "absolute", left: "-30mm", top: "2mm", width: "70mm", height: "auto" }} />
          </CaptionTile>
        </div>
        <div style={right}>
          <SectionLabel>03 Crop</SectionLabel>
          <Headline>The symbol at the scale of the surface.</Headline>
          <KeyValueList rows={[...crop, { k: "Files", v: <span style={VALUE_MONO}>{cropFiles}</span> }]} keyWidth="32mm" fontSize="10pt" padding="2.6mm 0" />
          <Note>The Crop takes the role a pattern would usually play: recognition on large surfaces. Always upright, never rotated or outlined.</Note>
        </div>
      </SplitPage>

      {/* 05 Symbol Frame */}
      <SplitPage label="05 Symbol Frame" cols="1.25fr 1fr">
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "4mm" }}>
          <div style={{ background: C.ivory, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "7mm" }}>
            <svg viewBox="0 0 100 89.31" style={{ width: "100%", height: "auto" }} role="img" aria-label="Symbol Frame with photograph placeholder">
              <defs>
                <clipPath id="ve-symbol-frame">
                  <path d={SYMBOL_PATH} />
                </clipPath>
              </defs>
              <g clipPath="url(#ve-symbol-frame)">
                <rect width="100" height="89.31" fill={C.labelDark} />
                <rect y="56" width="100" height="34" fill={C.dim} />
              </g>
              <text x="50" y="46" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="4" fill={C.charcoal}>PHOTOGRAPH</text>
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: "2mm" }}>
              <span style={{ fontSize: "16pt", fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1 }}>We start with what you already have.</span>
              <div aria-hidden style={{ height: "1.4pt", width: "40mm", background: C.charcoal }} />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4mm" }}>
            <CaptionTile caption="✕ FLAT COLOUR: IT BECOMES A SECOND LOGO" style={{ flex: 1, ...center, overflow: "visible" }}>
              <Sym fill={C.slate} style={{ width: "60%", height: "auto" }} />
            </CaptionTile>
            <CaptionTile caption="✕ NEXT TO THE SYMBOL AT A SIMILAR SIZE" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "4mm", overflow: "visible" }}>
              <svg viewBox="0 0 100 89.31" style={{ width: "30%", height: "auto" }} aria-hidden>
                <defs>
                  <clipPath id="ve-symbol-frame-2">
                    <path d={SYMBOL_PATH} />
                  </clipPath>
                </defs>
                <rect width="100" height="89.31" fill={C.labelDark} clipPath="url(#ve-symbol-frame-2)" />
              </svg>
              <Sym style={{ width: "24%", height: "auto" }} />
            </CaptionTile>
          </div>
        </div>
        <div style={right}>
          <SectionLabel>04 Symbol Frame</SectionLabel>
          <Headline>The silhouette as a window.</Headline>
          <Body>One photograph seen through the Grounded Circle. The image shows the business, and the shape quietly signs it as Hary.</Body>
          <KeyValueList rows={[...symbolFrame, { k: "File", v: <span style={VALUE_MONO}>{symbolFrameFile}</span> }]} keyWidth="32mm" fontSize="10pt" padding="2.6mm 0" />
        </div>
      </SplitPage>

      {/* 06 Iconography */}
      <SplitPage label="06 Iconography" bg={C.ivory} cols="1fr 1.4fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>05 Iconography</SectionLabel>
          <Headline>Functional, quiet and sharp-cornered.</Headline>
          <div style={{ background: C.white, border: HAIRLINE, ...center, padding: "6mm" }}>
            <svg viewBox="-2 -2 28 28" style={{ width: "44mm", height: "44mm" }} role="img" aria-label="24 by 24 icon grid with document icon">
              <path d="M0 0H24V24H0Z" fill="none" stroke={C.stone} strokeWidth=".12" />
              <path d="M2 2H22V22H2Z" fill="none" stroke={C.slate} strokeWidth=".12" strokeDasharray=".5 .5" />
              <path d="M0 12H24M12 0V24" fill="none" stroke={C.stone} strokeWidth=".08" />
              <path d="M6 3H14L18 7V21H6ZM14 3V7H18" fill="none" stroke={C.charcoal} strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
          </div>
          <KeyValueList rows={iconRules} keyWidth="26mm" padding="2.2mm 0" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <IconGrid icons={icons} columns={5} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.charcoal, color: C.ivory, padding: "4mm 5mm" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "3mm", fontSize: "10pt" }}>
              <span>Download the brand guidelines</span>
              <img src={asset(iconPath("ArrowRight"))} alt="" style={{ width: "5mm", height: "5mm", filter: "invert(1)" }} />
            </div>
            <span style={mono("7pt", { color: C.labelDark2 })}>IN USE · ICON SUPPORTS THE TEXT</span>
          </div>
          <Note>20 icons cover the website, documents and email. Draw new ones to the same grid and add them to Supporting_Icons. The Hary symbol is never used as an icon.</Note>
        </div>
      </SplitPage>

      {/* 07 Photography */}
      <SplitPage label="07 Photography" cols="1.25fr 1fr">
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gridTemplateRows: "1fr 1fr", gap: "4mm" }}>
          {photoBriefs.map((p, i) => (
            <div
              key={p.label}
              style={{
                gridRow: i === 0 ? "span 2" : undefined,
                background: C.mist,
                border: `.5pt dashed ${C.dash}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: i === 0 ? "6mm" : "5mm",
                gap: "1.5mm",
              }}
            >
              <span style={mono("7pt", { color: C.ash })}>{p.label}</span>
              <span style={{ fontSize: i === 0 ? "10pt" : "9.5pt", lineHeight: 1.4 }}>{p.text}</span>
            </div>
          ))}
        </div>
        <div style={right}>
          <SectionLabel>06 Photography</SectionLabel>
          <Headline>Real businesses, clearly seen.</Headline>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6mm", fontSize: "9.5pt", lineHeight: 1.45 }}>
            {(
              [
                ["LOOK FOR", lookFor, undefined],
                ["AVOID", avoid, C.ash],
              ] as const
            ).map(([head, items, color]) => (
              <div key={head} style={{ display: "flex", flexDirection: "column", borderTop: RULE_TOP }}>
                <span style={{ padding: "2mm 0", borderBottom: RULE_ROW, ...mono("7pt", { color: C.ash }) }}>{head}</span>
                {items.map((t) => (
                  <span key={t} style={{ padding: "2mm 0", borderBottom: RULE_ROW, color }}>
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <Note>No images have been approved yet. Commission them to the brief in 05_PHOTOGRAPHY/Photography_References: 4000 px minimum, sRGB, signed releases and written usage rights.</Note>
        </div>
      </SplitPage>

      {/* 08 Backgrounds */}
      <SplitPage label="08 Backgrounds" bg={C.ivory} cols="1fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>07 Backgrounds</SectionLabel>
          <Headline>Solid brand colour, nothing else.</Headline>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3mm" }}>
            {solidBackgrounds.map((b) => (
              <div key={b.name} style={{ background: b.bg, color: b.fg, border: b.border ? HAIRLINE : undefined, display: "flex", alignItems: "flex-end", padding: "4mm", fontSize: "9pt" }}>
                {b.name}
              </div>
            ))}
          </div>
          <Note>1920 × 1080 and 1080 × 1080, SVG and PNG, in 06_TEXTURES_AND_BACKGROUNDS/Solid_Backgrounds.</Note>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>Not used, and why</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "30mm 1fr", gap: "5mm", alignItems: "center", background: C.white, border: HAIRLINE, padding: "4mm" }}>
            <svg viewBox="0 0 72 72" style={{ width: "30mm", height: "30mm" }} role="img" aria-label="Rejected symbol pattern">
              <rect width="72" height="72" fill={C.ivory} />
              <g fill={C.charcoal}>
                {[22.72, 46.72, 70.72].flatMap((y) => [4.58, 28.58, 52.58].map((x) => <path key={`${x}-${y}`} d={`M${x} ${y}a6 6 0 1 1 7.42 0Z`} />))}
              </g>
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5mm", fontSize: "9.5pt", lineHeight: 1.45 }}>
              <Lead>Patterns: tested and rejected</Lead>
              <span style={{ color: C.graphite }}>At pattern scale the cut disappears, and the symbol repeats as polka dots. That&apos;s generic and playful. The Crop does the job instead.</span>
            </div>
          </div>
          <KeyValueList rows={notUsed} keyWidth="34mm" padding="2.4mm 0" keyStyle={KEY_BOLD} valueStyle={{ color: C.graphite }} />
        </div>
      </SplitPage>

      {/* 09 Visual identity reference */}
      <Page label="09 Visual identity reference" style={{ background: C.white, display: "flex", flexDirection: "column", gap: "5mm", padding: "13mm 16mm" }}>
        <SheetHeader title="Visual identity reference" note="Hary · Identity 1.0 · one sheet" noteCaps />
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "3.5mm" }}>
          <div style={tile({ background: C.ivory })}>
            <TileCap>Logo</TileCap>
            <img src={charcoalLogo} alt="Horizontal logo, Charcoal" style={{ width: "70%", height: "auto", alignSelf: "center" }} />
            <span style={{ fontSize: "8pt", lineHeight: 1.4, color: C.graphite }}>Charcoal on light, Ivory on dark. Clear space is ½ the symbol height. Minimum width 20 mm.</span>
          </div>
          <div style={tile({ background: C.charcoal, color: C.ivory })}>
            <TileCap color={C.labelDark}>Symbol</TileCap>
            <Sym fill={C.ivory} style={{ width: "34%", height: "auto", alignSelf: "center" }} />
            <span style={{ fontSize: "8pt", lineHeight: 1.4 }}>A circle and one cut. Always upright and solid.</span>
          </div>
          <div style={tile({ border: HAIRLINE })}>
            <TileCap>Colour</TileCap>
            <ColourStrip colors={[C.charcoal, C.ivory, C.white, C.slate]} tracks="2fr 2fr 1fr 1fr" height="16mm" />
            <span style={mono("6.5pt", { lineHeight: 1.6 })}>#171A19 · #F3F1EB · #FFFFFF · #5F6E6A</span>
          </div>
          <div style={tile({ border: HAIRLINE })}>
            <TileCap>Type</TileCap>
            <div style={{ display: "flex", alignItems: "baseline", gap: "4mm" }}>
              <span style={{ fontSize: "30pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.9 }}>Aa</span>
              <span style={mono("13pt")}>Aa</span>
            </div>
            <span style={{ fontSize: "8pt", lineHeight: 1.4, color: C.graphite }}>Instrument Sans for everything. JetBrains Mono for labels and figures.</span>
          </div>
          <div style={tile({ background: C.ivory })}>
            <TileCap>Devices · one per surface</TileCap>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "5mm" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.4mm" }}>
                <span style={{ fontSize: "10pt", fontWeight: 600, letterSpacing: "-.02em", lineHeight: 1 }}>
                  Ground
                  <br />
                  Line
                </span>
                <div aria-hidden style={{ height: "1.2pt", width: "9mm", background: C.charcoal }} />
              </div>
              <div style={{ width: "15mm", height: "12mm", background: C.charcoal, position: "relative", overflow: "hidden" }}>
                <Sym fill={C.slate} style={{ position: "absolute", right: "-4mm", top: "-3mm", width: "15mm", height: "auto" }} />
              </div>
              <Sym fill={C.labelDark} style={{ width: "12mm", height: "auto" }} />
            </div>
            <span style={{ fontSize: "8pt", lineHeight: 1.4, color: C.graphite }}>Ground Line · Crop · Symbol Frame</span>
          </div>
          <div style={tile({ border: HAIRLINE })}>
            <TileCap>Icons · photography</TileCap>
            <div style={{ display: "flex", gap: "2.5mm" }}>
              {["ArrowRight", "Download", "Mail", "Calendar", "Check"].map((n) => (
                <img key={n} src={asset(iconPath(n))} alt="" style={{ width: "5.5mm", height: "5.5mm" }} />
              ))}
            </div>
            <span style={{ fontSize: "8pt", lineHeight: 1.4, color: C.graphite }}>1.5 stroke, sharp corners. Real people in daylight.</span>
          </div>
        </div>
        <SheetFooter>
          <Lead>Never:</Lead> patterns, textures, gradients, illustrations, rotated or outlined symbols, two devices on one surface.
        </SheetFooter>
      </Page>
    </GuideDocument>
  );
}
