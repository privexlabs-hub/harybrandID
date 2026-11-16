/* eslint-disable @next/next/no-img-element -- static export serves original PNG files as-is */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  AssetGrid,
  C,
  DarkCallout,
  GuideCover,
  GuideDocument,
  Headline,
  KeyValueList,
  Lead,
  Note,
  NumberedList,
  PairList,
  RULE_ROW_LIGHT,
  RuledTable,
  SectionLabel,
  SheetHeader,
  SplitPage,
  StackPage,
  Body,
  MONO,
  mono,
} from "@/components/guide";
import { asset } from "@/lib/assets";
import { dims, heroPosts, layers, parts, principles, rules, say, steps, thumbs } from "@/data/guidelines/social-media";

export const metadata: Metadata = { title: "Social media guidelines" };

const monoCell: CSSProperties = { fontFamily: MONO };

export default function SocialMediaGuidelinesPage() {
  return (
    <GuideDocument label="Hary social media guidelines">
      <GuideCover
        section="06 Social media assets"
        title={
          <>
            Social media
            <br />
            guidelines
          </>
        }
        subtitle={["A · Social media brand guide (pages 02–04)", "B · Platform dimension guide (page 05)", "C · Template instructions (pages 06–07)"]}
      />

      {/* 02 Principles */}
      <SplitPage label="02 Brand guide: principles" bg={C.ivory} cols="1fr 1.35fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <SectionLabel>A · Social media brand guide</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
            <Headline size="28pt" tracking="-.03em" leading={1.05}>One useful idea per post, said plainly.</Headline>
            <Body>
              Hary&apos;s social channels should do what Hary does for clients: cut through noise. Every post gives one clear point a business owner can use, and nothing decorative competes with it.
            </Body>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "3mm" }}>
            {heroPosts.map((src) => (
              <img key={src} src={asset(src)} alt="" style={{ width: "100%", height: "auto", display: "block" }} />
            ))}
          </div>
        </div>
        <KeyValueList
          rows={principles.map((p) => ({ k: p.t, v: p.d }))}
          keyWidth="44mm"
          gap="5mm"
          padding="3.6mm 0"
          fontSize="10.5pt"
          keyStyle={{ fontWeight: 600 }}
          valueStyle={{ color: C.ink2 }}
        />
      </SplitPage>

      {/* 03 Layout system */}
      <SplitPage label="03 Brand guide: layout system" cols="1fr 1.2fr">
        <div style={{ display: "grid", placeItems: "center", background: C.ivory }}>
          <svg viewBox="-60 -40 1200 1430" style={{ width: "92mm", height: "auto" }} role="img" aria-label="Post layout system: label, headline, ground line, body and logo on a 96 px margin">
            <rect width="1080" height="1350" fill={C.white} stroke={C.stone} strokeWidth="2" />
            <rect x="96" y="96" width="888" height="1158" fill="none" stroke={C.slate} strokeWidth="3" strokeDasharray="14 10" />
            <rect x="96" y="96" width="300" height="24" fill={C.labelDark} />
            <rect x="96" y="760" width="760" height="86" fill={C.charcoal} />
            <rect x="96" y="866" width="640" height="86" fill={C.charcoal} />
            <rect x="96" y="986" width="460" height="6" fill={C.charcoal} />
            <rect x="96" y="1040" width="680" height="30" fill={C.labelDark} />
            <rect x="96" y="1196" width="230" height="58" fill={C.charcoal} />
            <text x="1000" y="80" fontFamily="JetBrains Mono" fontSize="30" fill={C.slate} textAnchor="end">96 px margin</text>
            <text x="420" y="118" fontFamily="JetBrains Mono" fontSize="30" fill={C.graphite}>A label</text>
            <text x="880" y="820" fontFamily="JetBrains Mono" fontSize="30" fill={C.graphite}>B headline</text>
            <text x="580" y="998" fontFamily="JetBrains Mono" fontSize="30" fill={C.graphite}>C ground line</text>
            <text x="800" y="1064" fontFamily="JetBrains Mono" fontSize="30" fill={C.graphite}>D body</text>
            <text x="350" y="1236" fontFamily="JetBrains Mono" fontSize="30" fill={C.graphite}>E logo</text>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm", justifyContent: "center" }}>
          <SectionLabel>A · Layout system (1080 px base)</SectionLabel>
          <Headline>The same five parts in the same places, on every format.</Headline>
          <RuledTable
            columns={[
              { header: "", width: "10mm", style: { fontFamily: MONO, fontWeight: 500 } },
              { header: "Part", width: "30mm", style: { fontWeight: 600 } },
              { header: "Spec", width: "1fr", style: { color: C.graphite } },
              { header: "Size at 1080", width: "34mm", style: mono("8.5pt") },
            ]}
            rows={parts.map((p) => [p.k, p.n, p.d, p.s])}
            fontSize="9.5pt"
            lineHeight={1.4}
            headSize="7pt"
            headPadding="2.2mm 0"
            rowPadding="2.4mm 0"
            align="stretch"
          />
          <Note>Other widths scale from 1080 (for example 1200 px link images use ×1.11). Headline weight 600, tracking −4%; body 400; labels in JetBrains Mono, caps, +6%.</Note>
        </div>
      </SplitPage>

      {/* 04 Content rules */}
      <SplitPage label="04 Brand guide: content rules" bg={C.ivory} cols="1fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>A · Writing and imagery</SectionLabel>
          <Headline>Lead with the useful thing.</Headline>
          <PairList heads={["We post", "We don't post"]} rows={say} gap="5mm" headPadding="2.4mm 0" headSize="7pt" rowPadding="3mm 0" fontSize="10pt" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>Rules that keep the feed consistent</SectionLabel>
          <NumberedList items={rules.map((r) => ({ n: r.n, content: r.t }))} />
        </div>
      </SplitPage>

      {/* 05 Platform dimension guide */}
      <StackPage label="05 Platform dimension guide" gap="4mm" padding="13mm 16mm">
        <SheetHeader title="B · Platform dimension guide" note="Checked November 2026 · platforms change sizes, so re-check each platform's help pages before a campaign" />
        <RuledTable
          columns={[
            { header: "Platform", width: "24mm", style: { fontWeight: 600 } },
            { header: "Format", width: "44mm" },
            { header: "Size (px)", width: "28mm", style: monoCell },
            { header: "Ratio", width: "14mm", style: monoCell },
            { header: "Safe zone / note", width: "1fr", style: { color: C.graphite } },
            { header: "Folder", width: "52mm", style: mono("6.8pt", { color: C.ash }) },
          ]}
          rows={dims.map((d) => [d.p, d.f, d.s, d.r, d.n, d.dir])}
          fontSize="8.2pt"
          lineHeight={1.3}
          rowPadding="1.55mm 0"
          rowRule={RULE_ROW_LIGHT}
        />
      </StackPage>

      {/* 06 Template instructions */}
      <SplitPage label="06 Template instructions" bg={C.ivory} cols="1.2fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>C · Template instructions</SectionLabel>
          <Headline>Edit the SVG, export the PNG.</Headline>
          <NumberedList
            items={steps.map((s) => ({
              n: s.n,
              content: (
                <>
                  <Lead>{s.t}</Lead> {s.d}
                </>
              ),
            }))}
            numWidth="9mm"
            numStyle={{ fontFamily: MONO, fontWeight: 500 }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
          <SectionLabel>Named layers in every file</SectionLabel>
          <KeyValueList rows={layers} keyWidth="44mm" gap="3mm" padding="2.2mm 0" fontSize="9pt" lineHeight={1.4} keyStyle={mono("8pt")} valueStyle={{ color: C.graphite }} />
          <DarkCallout size="9.5pt" padding="4.5mm 5mm">
            <Lead>Before posting:</Lead> text is inside the safe zone · the logo hasn&apos;t been moved or resized · the image placeholder is replaced · no square brackets are left · the file is exported at 1× as PNG, named with _v01 → _FINAL when approved.
          </DarkCallout>
        </div>
      </SplitPage>

      {/* 07 Template overview */}
      <StackPage label="07 Template overview" gap="4mm" padding="13mm 16mm">
        <SheetHeader title="C · Template overview" note="70 templates · every one as editable SVG plus PNG export" />
        <AssetGrid items={thumbs} columns={8} style={{ flex: 1 }} />
      </StackPage>
    </GuideDocument>
  );
}
