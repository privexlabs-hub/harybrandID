/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { SlideDeck, Slide } from "@/components/deck/SlideDeck";
import { BackToHub } from "@/components/ui/BackToHub";
import { GroundedSymbol } from "@/components/brand/Symbol";
import { asset } from "@/lib/assets";
import { TEMPLATE_SLIDES as S } from "@/data/presentations/template";

export const metadata: Metadata = { title: "Presentation template" };

const MONO = "var(--font-mono)";
const runningHead: CSSProperties = { display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 24, letterSpacing: ".06em", textTransform: "uppercase", color: "#5E625F" };
const pointNum: CSSProperties = { fontFamily: MONO, fontSize: 24, color: "#5E625F" };
const point: CSSProperties = { fontSize: 32, lineHeight: 1.35 };

export default function PresentationTemplatePage() {
  return (
    <main className="font-sans text-charcoal">
      <BackToHub dark />
      <SlideDeck width={1920} height={1080} background="#171A19">
        <Slide {...S[0]} style={{ background: "#171A19", color: "#F3F1EB", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "120px 140px", position: "relative", overflow: "hidden" }}>
          <GroundedSymbol fill="#5F6E6A" style={{ position: "absolute", right: -220, top: -180, width: 1100, height: "auto" }} />
          <img src={asset("02_LOGO_VARIATIONS/01_HORIZONTAL/Ivory/HARY_Logo_Horizontal_Ivory_v01.svg")} alt="Hary" style={{ height: 64, width: "auto", alignSelf: "flex-start", position: "relative" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 36, position: "relative" }}>
            <span style={{ fontSize: 120, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.94, maxWidth: 1200 }}>[Presentation title]</span>
            <span style={{ fontSize: 36, color: "#E4E1DA" }}>[Client or audience] · [Month YYYY]</span>
          </div>
        </Slide>

        <Slide {...S[1]} style={{ background: "#F3F1EB", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 40, padding: "120px 140px" }}>
          <span style={{ fontFamily: MONO, fontSize: 32, letterSpacing: ".06em", color: "#5E625F" }}>01</span>
          <span style={{ fontSize: 140, fontWeight: 600, letterSpacing: "-.045em", lineHeight: 0.92 }}>What we found</span>
          <div style={{ height: 12, width: 780, background: "#171A19" }} />
        </Slide>

        <Slide {...S[2]} style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "110px 140px" }}>
          <div style={runningHead}><span>01 What we found</span><span>03</span></div>
          <span style={{ marginTop: 80, fontSize: 76, fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1, maxWidth: 1400 }}>[The headline states the point, not the topic.]</span>
          <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 64, borderTop: "3px solid #171A19", paddingTop: 40 }}>
            {["01", "02", "03"].map((n) => (
              <div key={n} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={pointNum}>{n}</span>
                <span style={point}>[Supporting point, one sentence.]</span>
              </div>
            ))}
          </div>
        </Slide>

        <Slide {...S[3]} style={{ background: "#F3F1EB", display: "flex", flexDirection: "column", padding: "110px 140px" }}>
          <div style={runningHead}><span>02 Recommendation</span><span>04</span></div>
          <span style={{ marginTop: 80, fontSize: 76, fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1 }}>Three options. We recommend B.</span>
          <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 32, alignItems: "end" }}>
            <div style={{ background: "#FFFFFF", padding: 48, display: "flex", flexDirection: "column", gap: 20, height: 380 }}>
              <span style={{ fontSize: 44, fontWeight: 600 }}>A</span>
              <span style={{ fontSize: 30, lineHeight: 1.35, color: "#3D413F" }}>[Option A in one line]</span>
            </div>
            <div style={{ background: "#171A19", color: "#F3F1EB", padding: 48, display: "flex", flexDirection: "column", gap: 20, height: 460 }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: ".06em", textTransform: "uppercase", color: "#C9CCC7" }}>Recommended</span>
              <span style={{ fontSize: 44, fontWeight: 600 }}>B</span>
              <span style={{ fontSize: 30, lineHeight: 1.35 }}>[Option B in one line, and why]</span>
            </div>
            <div style={{ background: "#FFFFFF", padding: 48, display: "flex", flexDirection: "column", gap: 20, height: 380 }}>
              <span style={{ fontSize: 44, fontWeight: 600 }}>C</span>
              <span style={{ fontSize: 30, lineHeight: 1.35, color: "#3D413F" }}>[Option C in one line]</span>
            </div>
          </div>
        </Slide>

        <Slide {...S[4]} style={{ background: "#171A19", color: "#F3F1EB", display: "flex", flexDirection: "column", justifyContent: "center", gap: 48, padding: "120px 140px" }}>
          <span style={{ fontSize: 360, fontWeight: 600, letterSpacing: "-.05em", lineHeight: 0.8 }}>5→2</span>
          <span style={{ fontSize: 48, lineHeight: 1.2, maxWidth: 1100, color: "#E4E1DA" }}>[What the number means, in one sentence.]</span>
        </Slide>

        <Slide {...S[5]} style={{ background: "#F3F1EB", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "120px 140px" }}>
          <img src={asset("02_LOGO_VARIATIONS/03_STANDALONE_ICON/Charcoal/HARY_Symbol_Charcoal_v01.svg")} alt="Hary" style={{ height: 96, width: "auto", alignSelf: "flex-start" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <span style={{ fontSize: 110, fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.95 }}>Build without the unnecessary.</span>
            <div style={{ height: 12, width: 780, background: "#171A19" }} />
            <span style={{ fontSize: 36, color: "#3D413F" }}>[Name] · [name@hary.com] · [hary.com]</span>
          </div>
        </Slide>
      </SlideDeck>
    </main>
  );
}
