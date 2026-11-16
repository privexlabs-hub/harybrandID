"use client";
import type { CSSProperties, ReactNode } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { p, territories } from "@/data/identity/rounds";
import { useIdentityTweaks } from "./IdentityTweaks";
import { BORDER, MONO, Mark, SectionIntro } from "./parts";

/* 07 Applications (Rounds 1–3), themed by the `territory` tweak. */

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ fontFamily: MONO, fontSize: 11, color: "#5E625F" }}>{label}</span>
      {children}
    </div>
  );
}

const ICON: CSSProperties = { width: 64, height: 64, borderRadius: 15, background: "#4A4E4C" };

export function RoundsApplications() {
  const { territory } = useIdentityTweaks();
  const t = territories.find((x) => x.key === territory) || territories[1];

  return (
    <section id="applications" style={{ padding: "96px 0", borderBottom: BORDER, display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionIntro kicker="07 — Application testing" title="Flat artwork, everyday contexts." maxWidth={760}>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#5E625F" }}>Colour territory shown: {t.label}. You can switch it in Tweaks.</p>
      </SectionIntro>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,520px),1fr))", gap: 20 }}>
        <Item label="01 WEBSITE HEADER">
          <div style={{ background: t.ground, border: BORDER, aspectRatio: "16/10", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "18px 24px",
                borderBottom: "1px solid rgba(23,26,25,.1)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <Mark d={p.mark} fill={t.ink} size={20} />
                <Wordmark size={26} color={t.ink} />
              </div>
              <div style={{ display: "flex", gap: 20, fontSize: 13, color: t.ink }}>
                <span>Needs</span>
                <span>How it works</span>
                <span>About</span>
              </div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, padding: 24 }}>
              <span style={{ fontSize: "clamp(26px,3.4vw,40px)", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.05, maxWidth: "16ch", color: t.ink }}>
                Have a business problem? Talk to Hary.
              </span>
              <span style={{ fontSize: 14, color: t.ink, opacity: 0.75, maxWidth: "40ch" }}>
                A smarter way to figure things out, find solutions and move forward.
              </span>
              <span style={{ alignSelf: "flex-start", background: t.ink, color: t.ground, fontSize: 13, fontWeight: 500, padding: "10px 16px" }}>
                Start with your problem
              </span>
            </div>
          </div>
        </Item>

        <Item label="02 BROWSER FAVICON">
          <div style={{ background: "#E4E2DC", border: BORDER, aspectRatio: "16/10", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 2, padding: "10px 10px 0" }}>
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: "8px 8px 0 0",
                  padding: "9px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 12,
                  width: 230,
                }}
              >
                <Mark d={p.markSmall} fill="#171A19" size={16} />
                <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Hary — Build without the unnecessary</span>
              </div>
              <div style={{ padding: "9px 14px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#5E625F", width: 180 }}>
                <span style={{ width: 16, height: 16, borderRadius: 3, background: "#C9C6BE" }} />
                <span>Inbox</span>
              </div>
            </div>
            <div style={{ background: "#FFFFFF", padding: "10px 14px" }}>
              <div style={{ background: "#F1F0EC", borderRadius: 16, padding: "7px 14px", fontSize: 12, color: "#3D413F" }}>thishary.xyz</div>
            </div>
            <div style={{ flex: 1, background: "#FFFFFF", display: "grid", placeItems: "center", borderTop: "1px solid #ECE9E2" }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
                <Mark d={p.mark} fill="#171A19" size={32} />
                <Mark d={p.mark} fill="#171A19" size={16} />
                <svg viewBox="0 0 100 100" width={16} height={16} style={{ background: "#171A19" }} aria-hidden>
                  <path d={p.mark} fill="#F3F1EB" transform="translate(15 15) scale(.7)" />
                </svg>
              </div>
            </div>
          </div>
        </Item>

        <Item label="03 MOBILE APP ICON">
          <div style={{ background: "#2B2F2D", aspectRatio: "16/10", display: "grid", placeItems: "center", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,64px)", gap: "22px 20px" }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} style={ICON} />
              ))}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 64, height: 64, borderRadius: 15, background: t.ink, display: "grid", placeItems: "center" }}>
                  <Mark d={p.mark} fill={t.ground} size={32} />
                </div>
              </div>
              <div style={ICON} />
              <div style={ICON} />
            </div>
          </div>
        </Item>

        <Item label="04 SOCIAL PROFILE">
          <div style={{ background: "#FFFFFF", border: BORDER, aspectRatio: "16/10", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ height: "42%", background: t.accent, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: "14px 18px" }}>
              <span style={{ fontSize: 14, fontWeight: 500, color: "#171A19" }}>Build without the unnecessary.</span>
            </div>
            <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  background: t.ink,
                  border: "4px solid #FFFFFF",
                  marginTop: -44,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Mark d={p.mark} fill={t.ground} size={38} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontWeight: 600, fontSize: 17 }}>Hary</span>
                <span style={{ fontSize: 13, color: "#5E625F" }}>@thishary · Business problem-solving</span>
              </div>
              <span style={{ fontSize: 14, color: "#2B2F2D", maxWidth: "44ch" }}>
                Understand the challenge. Find what makes sense. Move forward with confidence.
              </span>
            </div>
          </div>
        </Item>

        <Item label="05 BUSINESS PRESENTATION">
          <div
            style={{
              background: t.ink,
              aspectRatio: "16/9",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px 32px",
              overflow: "hidden",
            }}
          >
            <span style={{ fontFamily: MONO, fontSize: 11, color: t.ground, opacity: 0.7 }}>03 / What we help you accomplish</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.05, color: t.ground }}>
                Seven needs. Four functions.
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, fontSize: 12, color: t.ground }}>
                {["Create value", "Reach people", "Earn trust", "Sustain value"].map((s) => (
                  <span key={s} style={{ borderTop: `2px solid ${t.accent}`, paddingTop: 8 }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Mark d={p.mark} fill={t.ground} size={18} />
              <span style={{ fontSize: 11, color: t.ground, opacity: 0.7 }}>thishary.xyz</span>
            </div>
          </div>
        </Item>

        <Item label="06 DOCUMENT HEADER">
          <div style={{ background: "#E4E2DC", aspectRatio: "16/10", display: "flex", justifyContent: "center", paddingTop: 28, overflow: "hidden" }}>
            <div style={{ background: "#FFFFFF", width: "72%", padding: "30px 34px", display: "flex", flexDirection: "column", gap: 18 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #171A19",
                  paddingBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <Mark d={p.mark} fill="#171A19" size={14} />
                  <Wordmark size={19} />
                </div>
                <span style={{ fontFamily: MONO, fontSize: 9, color: "#5E625F" }}>BUSINESS BRIEF · 2026</span>
              </div>
              <span style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-.02em" }}>1. Business overview</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {["100%", "94%", "97%", "60%"].map((w, i) => (
                  <div key={i} style={{ height: 6, background: "#E4E2DC", width: w }} />
                ))}
              </div>
            </div>
          </div>
        </Item>

        <Item label="07 STATIONERY · BUSINESS CARD">
          <div
            style={{
              background: "#D9D6CE",
              aspectRatio: "16/10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              padding: 20,
              flexWrap: "wrap",
              overflow: "hidden",
            }}
          >
            <div style={{ width: 220, aspectRatio: "85/55", background: t.ink, display: "grid", placeItems: "center" }}>
              <Mark d={p.mark} fill={t.ground} size={40} />
            </div>
            <div
              style={{
                width: 220,
                aspectRatio: "85/55",
                background: "#FFFFFF",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Mark d={p.mark} fill="#171A19" size={11} />
                <Wordmark size={15} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2, fontSize: 9, lineHeight: 1.4 }}>
                <span style={{ fontWeight: 600, fontSize: 10 }}>Name Surname</span>
                <span style={{ color: "#5E625F" }}>Founder</span>
                <span style={{ color: "#5E625F" }}>hello@thishary.xyz · thishary.xyz</span>
              </div>
            </div>
          </div>
        </Item>

        <Item label="08 DIGITAL MARKETING · 1:1 POST">
          <div style={{ background: "#D9D6CE", aspectRatio: "16/10", display: "grid", placeItems: "center", overflow: "hidden" }}>
            <div
              style={{
                height: "86%",
                aspectRatio: "1",
                background: t.accent,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Mark d={p.mark} fill="#171A19" size={26} />
              <span style={{ fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 500, letterSpacing: "-.025em", lineHeight: 1.05, color: "#171A19" }}>
                Stop paying for tools that don&apos;t fix the problem.
              </span>
              <span style={{ fontSize: 11, color: "#171A19" }}>Talk to Hary · thishary.xyz</span>
            </div>
          </div>
        </Item>
      </div>
    </section>
  );
}
