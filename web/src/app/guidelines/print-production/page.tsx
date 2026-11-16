import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  C, GuideDocument, GuideCover, SplitPage, StackPage, Col, SectionLabel, Headline, Note, SheetHeader,
  KeyValueList, KEY_BOLD, VALUE_INK, RuledTable, RULE_ROW_LIGHT, SignatureLines, HAIRLINE, MONO,
} from "@/components/guide";
import { InteractiveChecklist } from "@/components/docs-extra/InteractiveChecklist";
import { AFTER, BEFORE, COLOUR, COVER_PARTS, SPECS, TERMS } from "@/data/guidelines/print-production";

export const metadata: Metadata = { title: "Print production guide" };

const monoVal: CSSProperties = { fontFamily: MONO, fontSize: "7.5pt", lineHeight: 1.6 };
const tile: CSSProperties = { padding: "4mm", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "1mm" };

function BleedDiagram() {
  return (
    <svg viewBox="-14 -14 113 83" style={{ width: "110mm", height: "auto" }} role="img" aria-label="Business card with 3 mm bleed, trim 85 × 55, 4 mm safe area and crop marks">
      <rect x="-3" y="-3" width="91" height="61" fill="#171A19" />
      <path d="M41.62 30.98A30.6 30.6 0 1 1 79.72 30.98Z" transform="translate(0 -14)" fill="#5F6E6A" />
      <rect x="0" y="0" width="85" height="55" fill="none" stroke="#FF00FF" strokeWidth=".35" />
      <rect x="4" y="4" width="77" height="47" fill="none" stroke="#00AEEF" strokeWidth=".35" strokeDasharray="1.5 1" />
      <path d="M0 -4V-9M85 -4V-9M0 59V64M85 59V64M-4 0H-9M-4 55H-9M89 0H94M89 55H94" stroke="#171A19" strokeWidth=".3" />
      <text x="6" y="48" fontFamily="Instrument Sans" fontSize="2.6" fill="#F3F1EB">Build without the unnecessary.</text>
      <text x="42.5" y="-10.5" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="2.4" fill="#171A19">CROP MARKS · 1 MM OFFSET FROM BLEED</text>
      <text x="42.5" y="67" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="2.4" fill="#FF00FF">TRIM 85 × 55</text>
      <text x="6" y="8.5" fontFamily="JetBrains Mono" fontSize="2.2" fill="#00AEEF">SAFE AREA 4 MM</text>
      <text x="-3" y="-4.5" fontFamily="JetBrains Mono" fontSize="2.2" fill="#5E625F">BLEED 3 MM</text>
    </svg>
  );
}

export default function PrintProductionGuidePage() {
  return (
    <GuideDocument size="a4-landscape" label="Hary print production guide">
      <GuideCover section="08 Print and stationery" title={<>Print production<br />guide</>} subtitle={COVER_PARTS} />

      <SplitPage label="02 Bleed and trim" bg={C.ivory} cols="1fr 1.2fr">
        <div style={{ display: "grid", placeItems: "center", background: C.white, border: HAIRLINE }}>
          <BleedDiagram />
        </div>
        <Col center>
          <SectionLabel>A · Bleed and trim</SectionLabel>
          <Headline>Extend colour past the edge. Keep content inside the safe area.</Headline>
          <KeyValueList rows={TERMS} keyWidth="30mm" keyStyle={KEY_BOLD} valueStyle={VALUE_INK} />
          <Note>Every SVG source has a hidden GUIDES_HIDDEN layer showing the trim (magenta), safe area (cyan) and folds or zones (green). Show it while editing and hide it before export.</Note>
        </Col>
      </SplitPage>

      <StackPage label="03 Specification table" bg={C.white} gap="4mm" padding="13mm 16mm">
        <SheetHeader title="A · Bleed, trim and safe area by item" note="All sizes in mm · confirm with the printer before ordering" />
        <RuledTable
          columns={[
            { header: "Item", width: "52mm", style: { fontWeight: 600 } },
            { header: "Trim", width: "30mm", style: { fontFamily: MONO } },
            { header: "Bleed", width: "14mm", style: { fontFamily: MONO } },
            { header: "Safe", width: "14mm", style: { fontFamily: MONO } },
            { header: "Note", width: "1fr", style: { color: C.graphite } },
          ]}
          rows={SPECS.map((d) => [d.a, d.t, d.b, d.s, d.n])}
          fontSize="7.8pt"
          lineHeight={1.25}
          headPadding="1.5mm 0"
          headSize="6.5pt"
          rowPadding="1.05mm 0"
          rowRule={RULE_ROW_LIGHT}
        />
      </StackPage>

      <SplitPage label="04 Colour production" bg={C.ivory} cols="1fr 1.25fr">
        <Col>
          <SectionLabel>B · Colour production</SectionLabel>
          <Headline>Charcoal and Ivory carry the brand. Get those two right.</Headline>
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1.4fr 1fr", gap: "3mm" }}>
            <div style={{ ...tile, background: C.charcoal, color: C.ivory }}>
              <span style={{ fontSize: "12pt", fontWeight: 600 }}>Charcoal</span>
              <span style={monoVal}>#171A19<br />CMYK 12 0 4 90<br />Rich black for large areas:<br />60 40 40 100</span>
            </div>
            <div style={{ ...tile, background: C.ivory, border: HAIRLINE }}>
              <span style={{ fontSize: "12pt", fontWeight: 600 }}>Ivory</span>
              <span style={monoVal}>#F3F1EB<br />CMYK 0 1 3 5<br />Or a warm-white stock,<br />no ink</span>
            </div>
            <div style={{ ...tile, background: C.slate, color: C.ivory }}>
              <span style={{ fontSize: "11pt", fontWeight: 600 }}>Slate</span>
              <span style={monoVal}>#5F6E6A · CMYK 14 0 4 57</span>
            </div>
            <div style={{ ...tile, background: C.white, border: HAIRLINE }}>
              <span style={{ fontSize: "11pt", fontWeight: 600 }}>Pantone</span>
              <span style={{ fontSize: "8pt", lineHeight: 1.45, color: C.graphite }}>Not yet specified. Match from a physical swatch book at the first press proof.</span>
            </div>
          </div>
        </Col>
        <KeyValueList rows={COLOUR} keyWidth="36mm" padding="2.6mm 0" keyStyle={KEY_BOLD} valueStyle={VALUE_INK} style={{ alignSelf: "center" }} />
      </SplitPage>

      <SplitPage label="05 Quality checklist" bg={C.white} cols="1fr 1fr" padding="14mm 18mm">
        <Col gap="4mm">
          <SectionLabel>C · Print quality checklist</SectionLabel>
          <Headline size="18pt">Before the file goes to the printer</Headline>
          <InteractiveChecklist items={BEFORE} label="Before the file goes to the printer" />
        </Col>
        <Col gap="4mm">
          <SectionLabel>Proof and delivery</SectionLabel>
          <Headline size="18pt">When the proof and the job arrive</Headline>
          <InteractiveChecklist items={AFTER} label="When the proof and the job arrive" />
          <SignatureLines labels={["CHECKED BY", "APPROVED BY", "DATE"]} style={{ marginTop: "auto" }} />
        </Col>
      </SplitPage>
    </GuideDocument>
  );
}
