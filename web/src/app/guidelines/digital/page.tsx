/* eslint-disable @next/next/no-img-element -- static export serves original SVG/PNG files as-is */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { asset } from "@/lib/assets";
import {
  Body,
  C,
  DarkCallout,
  GuideDocument,
  GuideCover,
  Headline,
  KeyValueList,
  Lead,
  MONO,
  Note,
  RULE_ROW_LIGHT,
  RuledTable,
  SectionLabel,
  SheetFooter,
  SheetHeader,
  SplitPage,
  StackPage,
  mono,
  type KV,
} from "@/components/guide";
import { D, ads, apps, email, principles, slideImages, slides, specs, web } from "@/data/guidelines/digital";

export const metadata: Metadata = { title: "Digital brand application guide" };

const right: CSSProperties = { display: "flex", flexDirection: "column", gap: "5mm", justifyContent: "center" };
const img100: CSSProperties = { width: "100%", height: "auto", display: "block" };
const outline: CSSProperties = { boxShadow: `0 0 0 .5pt ${C.stone}` };

/** Right-hand column shared by pages 03–07: label, headline, 30mm key/value list. */
function SpecColumn({ label, title, rows }: { label: string; title: string; rows: KV[] }) {
  return (
    <div style={right}>
      <SectionLabel>{label}</SectionLabel>
      <Headline>{title}</Headline>
      <KeyValueList rows={rows} />
    </div>
  );
}

export default function DigitalGuidePage() {
  return (
    <GuideDocument label="Hary digital brand application guide">
      <GuideCover
        section="07 Digital brand assets"
        title={
          <>
            Digital brand
            <br />
            application guide
          </>
        }
        subtitle="Website · Email · Presentations · Applications · Digital advertising"
        subtitleSize="11.5pt"
      />

      {/* 02 Principles */}
      <SplitPage label="02 Principles" bg={C.ivory} cols="1fr 1.35fr" gap="14mm">
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <SectionLabel>01 Principles</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "5mm" }}>
            <Headline size="28pt" tracking="-.03em" leading={1.05}>On screen, Hary should feel the way it works: clear, quick and without clutter.</Headline>
            <Body>
              Every digital touchpoint uses the same five parts as print and social: a label, a headline, the Ground Line, body text and the logo. Nothing is added for digital alone.
            </Body>
          </div>
          <DarkCallout size="10.5pt">
            <Lead>Live text first.</Lead> Where a platform can render HTML text, use it. Use images of text only where the platform requires them (ads, email banners, share images).
          </DarkCallout>
        </div>
        <KeyValueList
          rows={principles.map((p) => ({ k: p.t, v: p.d }))}
          keyWidth="44mm"
          gap="5mm"
          padding="3.4mm 0"
          fontSize="10.5pt"
          keyStyle={{ fontWeight: 600 }}
          valueStyle={{ color: C.ink2 }}
        />
      </SplitPage>

      {/* 03 Website — mockup drawn in markup */}
      <SplitPage label="03 Website" cols="1.2fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "4mm" }}>
          <div style={{ border: `.5pt solid ${C.stone}`, background: C.ivory, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4mm 6mm", background: C.white, borderBottom: `.5pt solid ${C.mist}` }}>
              <img src={asset(D + "01_WEBSITE_ASSETS/Header_Logo/HARY_Logo_Website_Charcoal_v01.svg")} alt="" style={{ height: "5mm", width: "auto" }} />
              <div style={{ display: "flex", gap: "5mm", alignItems: "center", fontSize: "8pt" }}>
                <span>How it works</span>
                <span>About</span>
                <span style={{ background: C.charcoal, color: C.ivory, padding: "1.4mm 3mm" }}>Talk to Hary</span>
              </div>
            </div>
            <div style={{ padding: "12mm 6mm 10mm", display: "flex", flexDirection: "column", gap: "3mm" }}>
              <span style={mono("7pt", { letterSpacing: ".06em", textTransform: "uppercase", color: C.ash })}>Business clarity</span>
              <span style={{ fontSize: "22pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.98 }}>Know what your business needs. Then make it work.</span>
              <div aria-hidden style={{ height: "1.6pt", width: "52mm", background: C.charcoal }} />
            </div>
            <div style={{ background: C.charcoal, color: C.labelDark2, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4mm 6mm", fontSize: "7pt" }}>
              <img src={asset(D + "01_WEBSITE_ASSETS/Footer_Logo/HARY_Logo_Footer_Ivory_v01.svg")} alt="" style={{ height: "4mm", width: "auto" }} />
              <span>Build without the unnecessary.</span>
            </div>
          </div>
          <Note>The header logo sits at 24–28 px on the left margin, with navigation on the right. Footers are Charcoal with the Ivory logo at 20–24 px.</Note>
        </div>
        <SpecColumn label="02 Website" title="Type does the work. Images support it." rows={web} />
      </SplitPage>

      {/* 04 Email — mockup drawn in markup */}
      <SplitPage label="04 Email" bg={C.ivory} cols="1fr 1.2fr">
        <div style={{ display: "grid", placeItems: "center" }}>
          <div style={{ width: "78mm", background: C.white, ...outline, display: "flex", flexDirection: "column" }}>
            <img src={asset(D + "02_EMAIL_BRANDING/Email_Headers/HARY_Email_Header_1200x240_v01.png")} alt="" style={img100} />
            <div style={{ padding: "5mm 5mm 0", display: "flex", flexDirection: "column", gap: "2.4mm" }}>
              <span style={mono("5pt", { letterSpacing: ".06em", textTransform: "uppercase", color: C.ash })}>[Month YYYY] · [Issue 01]</span>
              <span style={{ fontSize: "11pt", fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1.05 }}>[Main headline: the useful point.]</span>
              <div aria-hidden style={{ height: ".8pt", width: "24mm", background: C.charcoal }} />
              <span style={{ fontSize: "6.5pt", lineHeight: 1.55, color: C.graphite }}>[Two or three sentences. Lead with the answer, then the reason.]</span>
              <span style={{ alignSelf: "flex-start", background: C.charcoal, color: C.ivory, fontSize: "6pt", padding: "1.6mm 3mm" }}>[Read the guide]</span>
            </div>
            <img src={asset(D + "02_EMAIL_BRANDING/Email_Banner_Assets/HARY_Email_Banner_Guide_1200x600_v01.png")} alt="" style={{ ...img100, marginTop: "5mm" }} />
            <div style={{ background: C.charcoal, color: C.labelDark2, padding: "4mm 5mm", fontSize: "5.5pt", lineHeight: 1.6 }}>
              <span style={{ color: C.ivory }}>Build without the unnecessary.</span>
              <br />
              [Legal entity] · Unsubscribe
            </div>
          </div>
        </div>
        <SpecColumn label="03 Email" title="600 px wide, one main story, readable without images." rows={email} />
      </SplitPage>

      {/* 05 Presentations */}
      <SplitPage label="05 Presentations" cols="1.2fr 1fr">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3mm", alignContent: "center" }}>
          {slideImages.map((s) => (
            <img key={s.src} src={asset(s.src)} alt="" style={{ ...img100, ...(s.outline ? outline : {}) }} />
          ))}
        </div>
        <SpecColumn label="04 Presentations" title="One idea per slide. The headline is the point." rows={slides} />
      </SplitPage>

      {/* 06 Applications */}
      <SplitPage label="06 Applications" bg={C.ivory} cols="1fr 1.2fr">
        <div style={{ display: "flex", gap: "6mm", alignItems: "center", justifyContent: "center" }}>
          <img src={asset(D + "04_APPLICATION_ASSETS/Splash_Screens/HARY_App_Splash_1290x2796_v01.png")} alt="App splash screen" style={{ height: "118mm", width: "auto", display: "block", borderRadius: "6mm" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "5mm", alignItems: "center" }}>
            <img src={asset(D + "04_APPLICATION_ASSETS/App_Icons/HARY_AppIcon_Charcoal_512px_v01.png")} alt="App icon" style={{ width: "28mm", height: "28mm", borderRadius: "6.3mm", display: "block" }} />
            <img src={asset(D + "04_APPLICATION_ASSETS/App_Icons/HARY_AppIcon_Charcoal_512px_v01.png")} alt="" style={{ width: "14mm", height: "14mm", borderRadius: "3.2mm", display: "block" }} />
            <span style={mono("6.5pt", { color: C.ash, textAlign: "center" })}>
              Corner mask is
              <br />
              applied by the OS
            </span>
          </div>
        </div>
        <SpecColumn label="05 Applications" title="The symbol alone, on Charcoal." rows={apps} />
      </SplitPage>

      {/* 07 Digital advertising */}
      <SplitPage label="07 Digital advertising" cols="1.25fr 1fr">
        <div style={{ display: "flex", flexDirection: "column", gap: "3mm", justifyContent: "center" }}>
          <img src={asset(D + "05_DIGITAL_ADVERTISING/Web_Banners/HARY_Banner_Leaderboard_v01.png")} alt="" style={img100} />
          <div style={{ display: "flex", gap: "3mm", alignItems: "flex-start" }}>
            <img src={asset(D + "05_DIGITAL_ADVERTISING/Display_Ads/HARY_Display_HalfPage_v01.png")} alt="" style={{ ...img100, width: "30%" }} />
            <img src={asset(D + "05_DIGITAL_ADVERTISING/Display_Ads/HARY_Display_WideSkyscraper_v01.png")} alt="" style={{ ...img100, width: "16%" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3mm" }}>
              <img src={asset(D + "05_DIGITAL_ADVERTISING/Display_Ads/HARY_Display_MediumRectangle_v01.png")} alt="" style={img100} />
              <img src={asset(D + "05_DIGITAL_ADVERTISING/Promotional_Ads/HARY_Promo_MediumRectangle_v01.png")} alt="" style={img100} />
            </div>
          </div>
          <img src={asset(D + "05_DIGITAL_ADVERTISING/Web_Banners/HARY_Banner_Mobile_v01.png")} alt="" style={{ ...img100, width: "46%" }} />
        </div>
        <SpecColumn label="06 Digital advertising" title="One message, one button, recognisable at a glance." rows={ads} />
      </SplitPage>

      {/* 08 Specifications */}
      <StackPage label="08 Specifications" bg={C.ivory} gap="4mm" padding="13mm 16mm">
        <SheetHeader title="07 Specifications and files" note="All paths relative to 07_DIGITAL_BRAND_ASSETS" />
        <RuledTable
          columns={[
            { header: "Asset", width: "44mm", style: { fontWeight: 600 } },
            { header: "Size (px)", width: "30mm", style: { fontFamily: MONO } },
            { header: "Use / note", width: "1fr", style: { color: C.graphite } },
            { header: "Folder", width: "70mm", style: mono("6.8pt", { color: C.ash }) },
          ]}
          rows={specs.map((d) => [d.a, d.s, d.n, d.f])}
          fontSize="8.4pt"
          lineHeight={1.3}
          rowPadding="1.55mm 0"
          rowRule={RULE_ROW_LIGHT}
        />
        <SheetFooter style={{ marginTop: "auto" }}>
          <Lead>Colour tokens:</Lead>{" "}
          <span style={mono("7.5pt")}>--hary-charcoal #171A19 · --hary-ivory #F3F1EB · --hary-white #FFFFFF · --hary-slate #5F6E6A · --hary-graphite #3D413F</span>
        </SheetFooter>
      </StackPage>
    </GuideDocument>
  );
}
