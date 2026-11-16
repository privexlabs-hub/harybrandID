import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  C, GuideDocument, GuideCover, SplitPage, Col, SectionLabel, Headline, Body, Ruled,
  KeyValueList, KEY_BOLD, VALUE_INK, RULE_ROW, RULE_TOP, MONO,
} from "@/components/guide";
import { InteractiveChecklist } from "@/components/docs-extra/InteractiveChecklist";
import { CHECKLIST, DEMO, SETUP, TABLES, TYPE, TYPE_RULES, WRITING } from "@/data/guidelines/document-formatting";

export const metadata: Metadata = { title: "Official document formatting guide" };

const fig: CSSProperties = { textAlign: "right", fontFamily: MONO };
const demoCols = "1fr 18mm 24mm 26mm";
const t6 = { fontFamily: "JetBrains Mono", fontSize: 6, fill: "#3D413F" } as const;

function PageSetupDiagram() {
  return (
    <svg viewBox="-30 -10 270 320" style={{ width: "96mm", height: "auto" }} role="img" aria-label="A4 page frame: 20 mm side margins, text area from 42 mm to 28 mm from the foot">
      <rect width="210" height="297" fill="#FFFFFF" stroke="#D9D6CE" strokeWidth=".6" />
      <rect x="20" y="14" width="30" height="8" fill="#171A19" /><rect x="150" y="14" width="40" height="3" fill="#B9BCB8" /><rect x="160" y="19" width="30" height="3" fill="#B9BCB8" />
      <rect x="20" y="42" width="170" height="227" fill="none" stroke="#5F6E6A" strokeWidth=".6" strokeDasharray="3 2" />
      <rect x="20" y="50" width="90" height="9" fill="#171A19" /><rect x="20" y="63" width="56" height="1.2" fill="#171A19" />
      <rect x="20" y="72" width="170" height="2.5" fill="#D9D6CE" /><rect x="20" y="78" width="160" height="2.5" fill="#D9D6CE" /><rect x="20" y="84" width="150" height="2.5" fill="#D9D6CE" />
      <rect x="20" y="279" width="170" height=".5" fill="#171A19" /><rect x="20" y="282" width="80" height="2.5" fill="#B9BCB8" /><rect x="170" y="282" width="20" height="2.5" fill="#B9BCB8" />
      <text x="-4" y="160" textAnchor="end" {...t6}>20</text><text x="214" y="160" {...t6}>20</text>
      <text x="196" y="45" {...t6}>42</text><text x="196" y="272" {...t6}>28</text>
    </svg>
  );
}

export default function DocumentFormattingGuidePage() {
  return (
    <GuideDocument size="a4-landscape" label="Hary official document formatting guide">
      <GuideCover
        section="11 Business document templates"
        title={<>Official document<br />formatting guide</>}
        subtitle="Page setup · Typography · Tables and numbers · Writing · Checklist"
        subtitleSize="11.5pt"
      />

      <SplitPage label="02 Page setup" bg={C.ivory} cols="1fr 1.25fr">
        <div style={{ display: "grid", placeItems: "center" }}><PageSetupDiagram /></div>
        <Col center>
          <SectionLabel>01 Page setup</SectionLabel>
          <Headline>One frame for every document.</Headline>
          <KeyValueList rows={SETUP} keyWidth="32mm" keyStyle={KEY_BOLD} valueStyle={VALUE_INK} />
        </Col>
      </SplitPage>

      <SplitPage label="03 Typography" bg={C.white} cols="1.2fr 1fr">
        <Ruled style={{ alignSelf: "center" }}>
          {TYPE.map((t) => (
            <div key={t.spec} style={{ display: "grid", gridTemplateColumns: "34mm 1fr", alignItems: "baseline", gap: "4mm", padding: "3mm 0", borderBottom: RULE_ROW }}>
              <span style={{ fontFamily: MONO, fontSize: "7pt", color: C.ash, lineHeight: 1.5 }}>{t.spec}</span>
              <span style={{ ...t.style, lineHeight: 1.25 }}>{t.sample}</span>
            </div>
          ))}
        </Ruled>
        <Col center>
          <SectionLabel>02 Typography</SectionLabel>
          <Headline>Instrument Sans for words. JetBrains Mono for references.</Headline>
          <Body size="10pt">Install both fonts free from Google Fonts. If a reader doesn&apos;t have them, Word falls back to Arial and Courier, so always send a PDF.</Body>
          <Ruled style={{ fontSize: "9.5pt", lineHeight: 1.45 }}>
            {TYPE_RULES.map((r) => (
              <div key={r} style={{ padding: "2.4mm 0", borderBottom: RULE_ROW }}>{r}</div>
            ))}
          </Ruled>
        </Col>
      </SplitPage>

      <SplitPage label="04 Tables and numbers" bg={C.ivory} cols="1.2fr 1fr">
        <Col gap="4mm" center>
          <div style={{ background: C.white, padding: "8mm", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "grid", gridTemplateColumns: demoCols, gap: "3mm", padding: "2.2mm 0", borderTop: RULE_TOP, borderBottom: RULE_ROW, fontFamily: MONO, fontSize: "6.5pt", textTransform: "uppercase", color: C.ash }}>
              <span>Description</span><span style={{ textAlign: "right" }}>Qty</span><span style={{ textAlign: "right" }}>Rate</span><span style={{ textAlign: "right" }}>Amount</span>
            </div>
            {DEMO.map((d) => (
              <div key={d.a} style={{ display: "grid", gridTemplateColumns: demoCols, gap: "3mm", padding: "2.6mm 0", borderBottom: RULE_ROW, fontSize: "9pt" }}>
                <span>{d.a}</span><span style={fig}>{d.b}</span><span style={fig}>{d.c}</span><span style={fig}>{d.d}</span>
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 26mm", gap: "3mm", padding: "2.6mm 0", marginLeft: "50%", borderTop: RULE_TOP, marginTop: "4mm", fontSize: "11pt", fontWeight: 600 }}>
              <span>Total due</span><span style={fig}>4,350.00</span>
            </div>
          </div>
        </Col>
        <Col center>
          <SectionLabel>03 Tables and numbers</SectionLabel>
          <Headline>Rules, not boxes.</Headline>
          <KeyValueList rows={TABLES} keyWidth="30mm" keyStyle={KEY_BOLD} valueStyle={VALUE_INK} />
        </Col>
      </SplitPage>

      <SplitPage label="05 Writing and checklist" bg={C.white} cols="1fr 1fr">
        <Col gap="4mm">
          <SectionLabel>04 Writing</SectionLabel>
          <Headline size="18pt">Lead with the answer.</Headline>
          <KeyValueList rows={WRITING} keyWidth="34mm" keyStyle={KEY_BOLD} valueStyle={VALUE_INK} />
        </Col>
        <Col gap="4mm">
          <SectionLabel>05 Before you send</SectionLabel>
          <Headline size="18pt">Checklist</Headline>
          <InteractiveChecklist items={CHECKLIST} padding="2.3mm 0" fontSize="9.5pt" label="Before you send" />
        </Col>
      </SplitPage>
    </GuideDocument>
  );
}
