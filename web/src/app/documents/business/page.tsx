/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { BackToHub } from "@/components/ui/BackToHub";
import { PrintButton } from "@/components/guide";
import { GroundedSymbol } from "@/components/brand/Symbol";
import { FitArtboard } from "@/components/docs-extra/FitArtboard";
import { asset } from "@/lib/assets";
import { CAPTIONS, INTRO, INVOICE_LINES, INVOICE_META, REPORT_OPTIONS } from "@/data/documents/business";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Business documents" };

const MONO = "var(--font-mono)";
const fieldLabel: CSSProperties = { fontFamily: MONO, fontSize: "7pt", textTransform: "uppercase", color: "#5E625F" };
const fig: CSSProperties = { textAlign: "right", fontFamily: MONO };
const invCols = "1fr 18mm 26mm 28mm";
const repCols = "20mm 1fr 30mm 30mm";
const LOGO_CHARCOAL = asset("02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_v01.svg");
const LOGO_IVORY = asset("02_LOGO_VARIATIONS/01_HORIZONTAL/Ivory/HARY_Logo_Horizontal_Ivory_v01.svg");
const SYMBOL_CHARCOAL = asset("02_LOGO_VARIATIONS/03_STANDALONE_ICON/Charcoal/HARY_Symbol_Charcoal_v01.svg");

function Invoice() {
  return (
    <FitArtboard widthMm={210} heightMm={297} label="Invoice" style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "16mm 20mm 14mm" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <img src={LOGO_CHARCOAL} alt="Hary" style={{ height: "7.5mm", width: "auto" }} />
        <span style={{ fontSize: "8pt", lineHeight: 1.5, textAlign: "right", color: "#3D413F" }}>[Street address]<br />[City, postcode]<br />[Tax / VAT number]</span>
      </div>
      <div style={{ marginTop: "18mm", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
          <span style={{ fontSize: "28pt", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 0.9 }}>Invoice</span>
          <div style={{ height: "2pt", width: "24mm", background: "#171A19" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "auto auto", gap: "1.4mm 6mm", fontSize: "8.5pt" }}>
          {INVOICE_META.map(([k, v]) => [
            <span key={`${k}-k`} style={{ color: "#5E625F" }}>{k}</span>,
            <span key={`${k}-v`} style={{ fontFamily: MONO }}>{v}</span>,
          ])}
        </div>
      </div>
      <div style={{ marginTop: "12mm", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10mm", fontSize: "9pt", lineHeight: 1.5 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1mm" }}><span style={fieldLabel}>Bill to</span><span>[Client company]<br />[Contact name]<br />[Address]</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1mm" }}><span style={fieldLabel}>Project</span><span>[Project or engagement name]<br />[Client PO reference]</span></div>
      </div>
      <div style={{ marginTop: "10mm", display: "flex", flexDirection: "column", fontSize: "9pt" }}>
        <div style={{ display: "grid", gridTemplateColumns: invCols, gap: "3mm", padding: "2.4mm 0", borderTop: "1.2pt solid #171A19", borderBottom: ".5pt solid #D9D6CE", ...fieldLabel }}>
          <span>Description</span><span style={{ textAlign: "right" }}>Qty</span><span style={{ textAlign: "right" }}>Rate</span><span style={{ textAlign: "right" }}>Amount</span>
        </div>
        {INVOICE_LINES.map((l) => (
          <div key={l.desc} style={{ display: "grid", gridTemplateColumns: invCols, gap: "3mm", padding: "3mm 0", borderBottom: ".5pt solid #ECE9E2" }}>
            <span>{l.desc}</span><span style={fig}>{l.qty}</span><span style={fig}>{l.rate}</span><span style={fig}>{l.amount}</span>
          </div>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 28mm", gap: "3mm", padding: "3mm 0", marginLeft: "50%" }}>
          <span style={{ color: "#5E625F" }}>Subtotal</span><span style={fig}>[0.00]</span>
          <span style={{ color: "#5E625F" }}>[Tax %]</span><span style={fig}>[0.00]</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 28mm", gap: "3mm", padding: "3mm 0", marginLeft: "50%", borderTop: "1.2pt solid #171A19", fontSize: "12pt", fontWeight: 600 }}>
          <span>Total due</span><span style={fig}>[0.00]</span>
        </div>
      </div>
      <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10mm", fontSize: "8pt", lineHeight: 1.5, paddingBottom: "6mm" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1mm" }}><span style={fieldLabel}>Payment</span><span>[Bank name] · [Account name]<br />[Account / IBAN] · [Sort code / SWIFT]</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1mm" }}><span style={fieldLabel}>Terms</span><span>[Payment terms, e.g. 14 days]</span></div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
        <div style={{ height: ".8pt", background: "#171A19" }} />
        <span style={{ fontSize: "7pt", color: "#5E625F" }}>[Hary legal entity name] · [Registered number] · [Registered address]</span>
      </div>
    </FitArtboard>
  );
}

function ProposalCover() {
  return (
    <FitArtboard widthMm={210} heightMm={297} label="Proposal cover" style={{ background: "#171A19", color: "#F3F1EB", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "18mm 20mm", overflow: "hidden" }}>
      <GroundedSymbol fill="#5F6E6A" style={{ position: "absolute", left: "40mm", top: "60mm", width: "230mm", height: "auto" }} />
      <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
        <img src={LOGO_IVORY} alt="Hary" style={{ height: "7.5mm", width: "auto" }} />
        <span style={{ fontFamily: MONO, fontSize: "7.5pt", letterSpacing: ".06em", textTransform: "uppercase", color: "#C9CCC7" }}>Proposal · [Ref]</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6mm", position: "relative" }}>
        <span style={{ fontSize: "34pt", fontWeight: 600, letterSpacing: "-.04em", lineHeight: 0.95 }}>[What we recommend for Client]</span>
        <span style={{ fontSize: "11pt", color: "#E4E1DA" }}>Prepared for [Client name] · [Month YYYY]</span>
      </div>
    </FitArtboard>
  );
}

function ReportPage() {
  return (
    <FitArtboard widthMm={210} heightMm={297} label="Report page" style={{ background: "#FFFFFF", display: "flex", flexDirection: "column", padding: "16mm 20mm 14mm" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: "7pt", textTransform: "uppercase", letterSpacing: ".06em", color: "#5E625F" }}>
        <span>[Document title]</span><span>02 Recommendation</span>
      </div>
      <div style={{ marginTop: "20mm", display: "flex", flexDirection: "column", gap: "4mm" }}>
        <span style={{ fontSize: "22pt", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.1 }}>We recommend option B: two tools, set up in four weeks.</span>
        <div style={{ height: "1.6pt", width: "40mm", background: "#171A19" }} />
      </div>
      <span style={{ marginTop: "8mm", fontSize: "10.5pt", lineHeight: 1.55, maxWidth: "140mm" }}>[Lead with the answer, then the reason. Body text: Instrument Sans 10.5/15.5 pt.]</span>
      <div style={{ marginTop: "10mm", display: "flex", flexDirection: "column", borderTop: "1.2pt solid #171A19", fontSize: "9.5pt" }}>
        <div style={{ display: "grid", gridTemplateColumns: repCols, gap: "3mm", padding: "2.4mm 0", borderBottom: ".5pt solid #D9D6CE", ...fieldLabel }}>
          <span>Option</span><span>Approach</span><span>Time</span><span>Cost</span>
        </div>
        {REPORT_OPTIONS.map((o) => (
          <div
            key={o.option}
            style={{
              display: "grid", gridTemplateColumns: repCols, gap: "3mm", padding: "3mm 0", borderBottom: ".5pt solid #ECE9E2",
              ...(o.recommended ? { background: "#F3F1EB", fontWeight: 600 } : { color: "#3D413F" }),
            }}
          >
            <span>{o.option}</span><span>{o.approach}</span><span>{o.time}</span><span>{o.cost}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img src={SYMBOL_CHARCOAL} alt="Hary" style={{ height: "4.5mm", width: "auto" }} />
        <span style={{ fontFamily: MONO, fontSize: "7pt", color: "#5E625F" }}>[Page 4]</span>
      </div>
    </FitArtboard>
  );
}

export default function BusinessDocumentsPage() {
  return (
    <main className="font-sans text-charcoal">
      <style>{"@page { size: A4 portrait; margin: 0; }"}</style>
      <BackToHub />
      <PrintButton />
      <section className={styles.canvas}>
        <div data-noprint style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 900 }}>
          <span style={{ fontFamily: MONO, fontSize: 14, letterSpacing: ".06em", textTransform: "uppercase", color: "#5E625F" }}>{INTRO.eyebrow}</span>
          <h1 style={{ margin: 0, fontSize: 44, fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.15 }}>{INTRO.title}</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#3D413F" }}>{INTRO.body}</p>
        </div>
        <div className={styles.boards}>
          <div className={styles.item}><span data-noprint className={styles.caption}>{CAPTIONS.invoice}</span><Invoice /></div>
          <div className={styles.item}><span data-noprint className={styles.caption}>{CAPTIONS.proposal}</span><ProposalCover /></div>
          <div className={styles.item}><span data-noprint className={styles.caption}>{CAPTIONS.report}</span><ReportPage /></div>
        </div>
      </section>
    </main>
  );
}
