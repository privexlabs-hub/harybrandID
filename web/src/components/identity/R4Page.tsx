import Link from "next/link";
import "@fontsource/schibsted-grotesk/600.css";
import "@fontsource/red-hat-display/600.css";
import { Wordmark } from "@/components/brand/Wordmark";
import { ROUTES } from "@/lib/routes";
import { all, colours, decision, dirs, finalists, research, win } from "@/data/identity/r4";
import { IdentityTweaksProvider } from "./IdentityTweaks";
import {
  BORDER,
  ConstructionMark,
  CoverToc,
  IdentityPage,
  InlineLabel,
  Kicker,
  LockupTile,
  Lockup,
  MONO,
  Mark,
  RuledNote,
  SectionIntro,
  SizeRow,
  Swatch,
  TileLabel,
} from "./parts";

const SECTION = { padding: "96px 0", borderBottom: BORDER } as const;
const COL = { display: "flex", flexDirection: "column" } as const;

const TOC = [
  { id: "insight", label: "01 Insight" },
  { id: "research", label: "02 Research" },
  { id: "territories", label: "03 Territories" },
  { id: "concepts", label: "04 Twelve concepts" },
  { id: "evaluation", label: "05 Evaluation" },
  { id: "finalists", label: "06 Finalists" },
  { id: "wordmark", label: "07 Wordmark & colour" },
  { id: "decision", label: "08 Decision" },
];

const INSIGHT = [
  ["Threshold, redefined", "Not a doorway. The moment a set of possibilities becomes a decision, when what matters separates from what doesn't."],
  ["Intelligence", "Discernment: seeing exactly where to act, and acting only there."],
  ["Capability", "Making the right idea usable: stable, grounded and able to bear weight."],
  ["Ruled out", "The letter H, arches, keystones, buildings, arrows, Y-forms, eyes, targets, checkmarks, puzzles, networks. No earlier geometry is reused."],
];

const EVAL_COLS = "44px minmax(150px,1.3fr) repeat(8,minmax(0,.8fr)) minmax(0,.8fr) minmax(0,.9fr)";
const CRITERIA = ["Appropriate", "Distinct", "Simple", "Concept", "Timeless", "Versatile", "Industry-free", "Craft"];

const VOICES = [
  {
    label: "Neo-grotesk · Instrument Sans 600 · recommended",
    family: "var(--font-sans)",
    tracking: "-.045em",
    note: "Double-storey a, compact r, and an h shoulder whose curve echoes the circle in A1. It's warm without being soft. For production: outline it, tighten r–y by −20 units, and set the a's bowl slightly larger than the r terminal's reach.",
  },
  {
    label: "Grotesk · Schibsted Grotesk 600",
    family: "var(--font-schibsted)",
    tracking: "-.04em",
    note: "More editorial and more authoritative, with tighter apertures. Its strength fits a publisher better than an enabler. Close second.",
  },
  {
    label: "Humanist-geometric · Red Hat Display 600",
    family: "var(--font-redhat)",
    tracking: "-.035em",
    note: "The friendliest of the three, but the round a and y drift toward consumer tech. It also doubles the circle motif, which makes the symbol feel less singular.",
  },
];

function Para({ children, size = 16, color = "#3D413F", lh = 1.55 }: { children: React.ReactNode; size?: number; color?: string; lh?: number }) {
  return (
    <p className="text-pretty" style={{ margin: 0, fontSize: size, lineHeight: lh, color }}>
      {children}
    </p>
  );
}

function Point({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ ...COL, gap: 6 }}>
      <span style={{ fontWeight: 600 }}>{title}</span>
      <span className="text-pretty">{children}</span>
    </div>
  );
}

export function R4Page() {
  return (
    <IdentityTweaksProvider variant="r4">
      <IdentityPage>
        {/* 00 Cover */}
        <section style={{ minHeight: "84vh", display: "grid", gridTemplateRows: "auto 1fr auto", padding: "40px 0 48px", borderBottom: BORDER }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "#5E625F",
            }}
          >
            <span>Hary — Round 4 · Intelligence, discernment &amp; capability</span>
            <span>
              Nov 2026 · <Link href={ROUTES.identityRounds}>Rounds 1–3</Link>
            </span>
          </div>
          <div style={{ ...COL, justifyContent: "center", gap: 40, padding: "56px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "clamp(18px,3vw,34px)" }}>
              <Mark d={win.d} fill="#171A19" style={{ width: "clamp(80px,11vw,140px)", height: "auto", display: "block" }} />
              <h1 style={{ margin: 0, font: "inherit" }}>
                <Wordmark size="clamp(96px,14vw,176px)" style={{ display: "block" }} />
              </h1>
            </div>
            <p className="text-pretty" style={{ margin: 0, maxWidth: "32ch", fontSize: "clamp(22px,2.4vw,30px)", lineHeight: 1.25, letterSpacing: "-.01em" }}>
              A complete form with one decision made: the ideal, made practical. Nothing else is added.
            </p>
          </div>
          <CoverToc items={TOC} min={160} />
        </section>

        {/* 01 Insight */}
        <section
          id="insight"
          style={{ ...SECTION, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 48 }}
        >
          <div style={{ ...COL, gap: 18 }}>
            <Kicker>01 — The insight</Kicker>
            <h2 style={{ margin: 0, fontWeight: 500, fontSize: "clamp(34px,4.4vw,56px)", letterSpacing: "-.03em", lineHeight: 1.02 }}>
              Anyone can know that solutions exist. Hary knows which ones fit, and how to make them work.
            </h2>
          </div>
          <div style={{ ...COL, borderTop: "1px solid #171A19" }}>
            {INSIGHT.map(([k, v]) => (
              <div
                key={k}
                style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr)", gap: 16, padding: "14px 0", borderBottom: BORDER, fontSize: 15, lineHeight: 1.55 }}
              >
                <span style={{ fontFamily: MONO, fontSize: 11, textTransform: "uppercase", color: "#5E625F", paddingTop: 3 }}>{k}</span>
                <span className="text-pretty">{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 02 Research */}
        <section id="research" style={{ ...SECTION, ...COL, gap: 32 }}>
          <SectionIntro kicker="02 — Research" title="The decisions behind the marks, not the marks.">
            <Para>
              Each card separates what the sources say (<strong style={{ fontWeight: 600 }}>Record</strong>) from my own conclusion for Hary (
              <strong style={{ fontWeight: 600 }}>Reading</strong>). Where a source is secondary, it says so.
            </Para>
          </SectionIntro>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))",
              gap: 1,
              background: "#D9D6CE",
              border: BORDER,
            }}
          >
            {research.map((r) => (
              <div key={r.title} style={{ background: "#FFFFFF", padding: 24, ...COL, gap: 14 }}>
                <span style={{ fontSize: 19, fontWeight: 500, letterSpacing: "-.01em" }}>{r.title}</span>
                {[
                  ["Record", r.fact],
                  ["Reading for Hary", r.read],
                ].map(([k, v]) => (
                  <div key={k} style={{ ...COL, gap: 4 }}>
                    <InlineLabel color="#5E625F">{k}</InlineLabel>
                    <span className="text-pretty" style={{ fontSize: 14, lineHeight: 1.55, color: "#2B2F2D" }}>
                      {v}
                    </span>
                  </div>
                ))}
                <div style={{ ...COL, gap: 4, marginTop: "auto", paddingTop: 10, borderTop: "1px solid #ECE9E2" }}>
                  {r.links.map((l) => (
                    <a key={l.u} href={l.u} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, lineHeight: 1.5, wordBreak: "break-word" }}>
                      {l.t}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · 04 Territories and twelve concepts */}
        <section id="territories" style={{ ...SECTION, ...COL, gap: 56 }}>
          <SectionIntro kicker="03 · 04 — Territories and twelve concepts" title="Three territories, four constructions each.">
            <Para>
              All twelve are drawn on the same 100-unit grid as single solid fills, shown at 96 px and 16 px. Each concept lists its likely misreadings
              alongside its argument.
            </Para>
          </SectionIntro>
          {dirs.map((g, gi) => (
            <div key={g.letter} id={gi === 0 ? "concepts" : undefined} style={{ ...COL, gap: 18, scrollMarginTop: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 16,
                  flexWrap: "wrap",
                  borderBottom: "1px solid #171A19",
                  paddingBottom: 12,
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-.015em" }}>
                  {g.letter} — {g.name}
                </span>
                <span style={{ fontSize: 16, color: "#3D413F" }}>{g.idea}</span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,280px),1fr))",
                  gap: 1,
                  background: "#D9D6CE",
                  border: BORDER,
                }}
              >
                {g.items.map((c) => (
                  <div key={c.id} style={{ background: "#FFFFFF", ...COL }}>
                    <div style={{ height: 220, display: "grid", placeItems: "center", position: "relative" }}>
                      <span style={{ position: "absolute", top: 14, left: 14, fontFamily: MONO, fontSize: 12, fontWeight: 500 }}>{c.id}</span>
                      <Mark d={c.d} size={16} style={{ position: "absolute", bottom: 14, right: 14 }} />
                      <Mark d={c.d} size={96} style={{ display: "block" }} />
                    </div>
                    <div style={{ padding: "0 18px 20px", ...COL, gap: 8 }}>
                      <span style={{ fontSize: 18, fontWeight: 500 }}>{c.name}</span>
                      <span className="text-pretty" style={{ fontSize: 14, lineHeight: 1.5, color: "#2B2F2D" }}>
                        {c.idea}
                      </span>
                      <div style={{ ...COL, gap: 6, borderTop: "1px solid #ECE9E2", paddingTop: 8, fontSize: 13, lineHeight: 1.5, color: "#3D413F" }}>
                        {(
                          [
                            ["Principle · ", c.principle],
                            ["Geometry · ", c.geo],
                            ["For Hary · ", c.rel],
                            ["Risks · ", c.risk],
                          ] as const
                        ).map(([k, v]) => (
                          <span key={k} className="text-pretty" style={k === "Risks · " ? { color: "#171A19" } : undefined}>
                            <InlineLabel size={10} color="#5E625F">
                              {k}
                            </InlineLabel>
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* 05 Evaluation */}
        <section id="evaluation" style={{ ...SECTION, ...COL, gap: 28 }}>
          <SectionIntro kicker="05 — Evaluation" title="Judgement and measurement, kept separate." maxWidth={820}>
            <Para size={15} lh={1.6}>
              <strong style={{ fontWeight: 600 }}>Judgement (8 criteria):</strong> three levels: ●●● strong, ●●○ adequate, ●○○ weak. These are my
              professional opinions, not measurements, so there are no totals or decimals. <strong style={{ fontWeight: 600 }}>Measured:</strong> the
              smallest gap in each mark, in grid units, and the icon size at which that gap reaches 1 physical pixel (100 ÷ gap). Below that size, the gap
              disappears.
            </Para>
          </SectionIntro>
          <div style={{ overflowX: "auto", border: BORDER, background: "#FFFFFF" }}>
            <div style={{ minWidth: 1080 }} role="table" aria-label="Round 4 evaluation">
              <div
                role="row"
                style={{
                  display: "grid",
                  gridTemplateColumns: EVAL_COLS,
                  fontFamily: MONO,
                  fontSize: 10,
                  textTransform: "uppercase",
                  letterSpacing: ".03em",
                  color: "#5E625F",
                  borderBottom: BORDER,
                }}
              >
                <span role="columnheader" style={{ padding: "12px 8px" }} />
                <span role="columnheader" style={{ padding: "12px 8px" }}>
                  Concept
                </span>
                {CRITERIA.map((h, i) => (
                  <span key={i} role="columnheader" style={{ padding: "12px 6px" }}>
                    {h}
                  </span>
                ))}
                <span role="columnheader" style={{ padding: "12px 6px", background: "#F3F1EB" }}>
                  Min gap
                </span>
                <span role="columnheader" style={{ padding: "12px 6px", background: "#F3F1EB" }}>
                  Gap ≥1px from
                </span>
              </div>
              {all.map((e) => (
                <div
                  key={e.id}
                  role="row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: EVAL_COLS,
                    alignItems: "center",
                    borderBottom: "1px solid #ECE9E2",
                    fontSize: 14,
                    background: e.bg,
                  }}
                >
                  <span role="cell" style={{ padding: 8 }}>
                    <Mark d={e.d} size={22} style={{ display: "block" }} />
                  </span>
                  <span role="cell" style={{ padding: 8, display: "flex", gap: 8, alignItems: "baseline" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12 }}>{e.id}</span>
                    <span>{e.name}</span>
                  </span>
                  {e.dots.map((v, i) => (
                    <span key={i} role="cell" style={{ padding: "8px 6px", letterSpacing: 1, fontSize: 12 }}>
                      {v}
                    </span>
                  ))}
                  <span role="cell" style={{ padding: "8px 6px", fontFamily: MONO, fontSize: 12, background: "#F7F6F2" }}>
                    {e.gap}
                  </span>
                  <span role="cell" style={{ padding: "8px 6px", fontFamily: MONO, fontSize: 12, background: "#F7F6F2" }}>
                    {e.px}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
              gap: 28,
              fontSize: 15,
              lineHeight: 1.6,
              color: "#2B2F2D",
            }}
          >
            <Point title="Through to refinement: A1, C1, B2">
              These are the only three where the idea and the construction are the same thing, and where no misreading takes over at first glance. I picked
              one per territory on the merits; I didn&apos;t force a winner from each.
            </Point>
            <Point title="Rejected for the wrong associations">
              A2 reads as a speech bubble or a leaf, A4 as a document or label, and B3 as a crop tool. C2 is a bar chart or a menu icon, and owes a debt to
              IBM&apos;s stripes. C3 reads as a sunset.
            </Point>
            <Point title="Rejected for a weak idea">
              B1 and B4 put elements side by side without resolving them, which is the &quot;collection of shapes&quot; trap. A3 and C4 have movement but no
              point of decision.
            </Point>
          </div>
        </section>

        {/* 06 Finalists */}
        <section id="finalists" style={{ ...SECTION, ...COL, gap: 80 }}>
          <SectionIntro kicker="06 — Refined finalists" title="Three refined finalists, each tested at real sizes." />
          {finalists.map((f) => (
            <div key={f.id} style={{ ...COL, gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 16,
                  flexWrap: "wrap",
                  borderBottom: "1px solid #171A19",
                  paddingBottom: 12,
                }}
              >
                <span style={{ fontSize: 30, fontWeight: 500, letterSpacing: "-.015em" }}>
                  {f.id} — {f.name}
                </span>
                <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>{f.verdict}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 12 }}>
                <div style={{ ...COL, gap: 10 }}>
                  {f.notes.map((t, i) => (
                    <RuledNote key={i}>{t}</RuledNote>
                  ))}
                </div>
                <div style={{ background: "#FFFFFF", border: BORDER, aspectRatio: "1", display: "grid", placeItems: "center", position: "relative" }}>
                  <TileLabel>Black on white</TileLabel>
                  <ConstructionMark d={f.d} guides={f.guides} width="58%" />
                </div>
                <div style={{ background: "#000000", aspectRatio: "1", display: "grid", placeItems: "center", position: "relative" }}>
                  <TileLabel color="#B9BCB8">White on black</TileLabel>
                  <Mark d={f.d} fill="#FFFFFF" width="46%" />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 12 }}>
                <LockupTile label="Horizontal" bg="#FFFFFF" labelColor="#5E625F" bordered minHeight={220}>
                  <Lockup d={f.d} markSize={50} wordSize={68} gap={18} color="#000000" />
                </LockupTile>
                <LockupTile label="Stacked · reverse" bg="#000000" labelColor="#B9BCB8" minHeight={220}>
                  <Lockup d={f.d} markSize={58} wordSize={44} gap={16} color="#FFFFFF" stacked />
                </LockupTile>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 12 }}>
                <div style={{ background: "#FFFFFF", border: BORDER, padding: "16px 14px", ...COL, gap: 14 }}>
                  <InlineLabel color="#5E625F">48 / 32 / 24 / 16 px</InlineLabel>
                  <SizeRow d={f.d} sizes={[48, 32, 24, 16]} fill="#000000" />
                  <SizeRow d={f.d} sizes={[48, 32, 24, 16]} fill="#FFFFFF" style={{ background: "#000000", padding: 10 }} />
                  <span className="text-pretty" style={{ fontSize: 13, lineHeight: 1.5, color: "#3D413F" }}>
                    {f.small}
                  </span>
                </div>
                <div style={{ background: "#FFFFFF", border: BORDER, ...COL, overflow: "hidden" }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, textTransform: "uppercase", color: "#5E625F", padding: "12px 14px" }}>Website header</span>
                  <div
                    style={{
                      margin: "0 14px 14px",
                      border: "1px solid #ECE9E2",
                      background: "#F3F1EB",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 16px",
                    }}
                  >
                    <Lockup d={f.d} markSize={19} wordSize={25} gap={8} color="#171A19" />
                    <div style={{ display: "flex", gap: 14, fontSize: 12, color: "#171A19" }}>
                      <span>Needs</span>
                      <span>How it works</span>
                      <span>About</span>
                    </div>
                  </div>
                  <div style={{ margin: "0 14px 14px", fontSize: 20, fontWeight: 500, letterSpacing: "-.02em", lineHeight: 1.1 }}>
                    Have a business problem? Talk to Hary.
                  </div>
                </div>
                <div style={{ background: "#FFFFFF", border: BORDER, padding: "12px 14px", ...COL, gap: 14 }}>
                  <InlineLabel color="#5E625F">App icon</InlineLabel>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1 }}>
                    <div style={{ width: 84, height: 84, borderRadius: 20, background: "#171A19", display: "grid", placeItems: "center" }}>
                      <Mark d={f.d} fill="#F3F1EB" size={44} />
                    </div>
                    <div style={{ width: 84, height: 84, borderRadius: 20, background: "#F3F1EB", border: BORDER, display: "grid", placeItems: "center" }}>
                      <Mark d={f.d} fill="#171A19" size={44} />
                    </div>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: "#171A19", display: "grid", placeItems: "center" }}>
                      <Mark d={f.d} fill="#F3F1EB" size={22} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 07 Wordmark and colour */}
        <section id="wordmark" style={{ ...SECTION, ...COL, gap: 40 }}>
          <SectionIntro kicker="07 — Wordmark and colour" title={<>Three typographic voices for &quot;hary&quot;.</>} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
              gap: 1,
              background: "#D9D6CE",
              border: BORDER,
            }}
          >
            {VOICES.map((v) => (
              <div key={v.label} style={{ background: "#FFFFFF", padding: "28px 24px", ...COL, gap: 16 }}>
                <InlineLabel color="#5E625F">{v.label}</InlineLabel>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Mark d={win.d} fill="#171A19" size={44} />
                  <Wordmark size={64} family={v.family} tracking={v.tracking} />
                </div>
                <span className="text-pretty" style={{ fontSize: 14, lineHeight: 1.55, color: "#3D413F" }}>
                  {v.note}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: 12 }}>
            {colours.map((c) => (
              <Swatch key={c.name} hex={c.hex} height={110} mark={<Mark d={win.d} fill={c.on} size={40} />}>
                <div style={{ padding: 14, ...COL, gap: 3, fontSize: 13 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</span>
                  <span style={{ fontFamily: MONO, fontSize: 12 }}>
                    {c.hex} · RGB {c.rgb}
                  </span>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>CMYK {c.cmyk}</span>
                  <span style={{ color: "#3D413F", marginTop: 4 }}>{c.use}</span>
                </div>
              </Swatch>
            ))}
          </div>
          <span className="text-pretty" style={{ fontSize: 14, lineHeight: 1.55, color: "#3D413F", maxWidth: "80ch" }}>
            Colour only came in after the black-and-white tests. Charcoal and ivory carry the identity on their own. Slate (a muted grey-green, replacing
            the earlier sage) is a background colour for marketing, never logo ink. No gold, no gradients.
          </span>
        </section>

        {/* 08 Decision */}
        <section id="decision" style={{ padding: "96px 0 120px", ...COL, gap: 48 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ background: "#171A19", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <Mark d={win.d} fill="#F3F1EB" width="44%" />
            </div>
            <div style={{ ...COL, gap: 18 }}>
              <Kicker>08 — Recommendation</Kicker>
              <h2 style={{ margin: 0, fontWeight: 500, fontSize: "clamp(34px,4.4vw,56px)", letterSpacing: "-.03em", lineHeight: 1.02 }}>
                A1, the Grounded Circle.
              </h2>
              <Para size={18} color="#2B2F2D">
                A circle is every possibility, but it can&apos;t stand still. One straight cut, exactly where it&apos;s needed, and it can. That&apos;s the
                difference between knowing a solution exists and making it work. It&apos;s intelligence made practical, with nothing added.
              </Para>
              <Para size={15} color="#5E625F">
                This is the least clever of the three finalists, and I&apos;m recommending it deliberately. The research points the same way: Rand says
                meaning comes from the company over time, and Chase showed a plain form could become a corporate identity. Its main risk is that it&apos;s
                so simple that similar marks may already exist. A trademark search comes before anything else. I&apos;m not claiming it&apos;s available.
              </Para>
            </div>
          </div>
          <div style={{ ...COL, borderTop: "1px solid #171A19" }}>
            {decision.map((q) => (
              <div
                key={q.q}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) 90px minmax(0,1.6fr)",
                  gap: 20,
                  padding: "14px 0",
                  borderBottom: BORDER,
                  fontSize: 15,
                  lineHeight: 1.5,
                }}
              >
                <span>{q.q}</span>
                <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 500, paddingTop: 2 }}>{q.a}</span>
                <span className="text-pretty" style={{ color: "#3D413F" }}>
                  {q.why}
                </span>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))",
              gap: 28,
              fontSize: 15,
              lineHeight: 1.6,
              color: "#2B2F2D",
            }}
          >
            <Point title="Why C1 Clear Line is weaker">
              It&apos;s the most incisive and the most distinctive of the three, and it&apos;s a real alternative. But split-square marks are common in
              software and finance, and the diagonal can read as a sail or a slash. It also depends on an 8-unit gap that only reaches 1 px from 12.5 px up.
              It shows a decision without the capability that follows.
            </Point>
            <Point title="Why B2 Square & Circle is weaker">
              Its idea, rigour joined to insight, is clean. But the silhouette reads as a D, so next to the wordmark it risks looking like &quot;Dhary&quot;,
              the same letter problem as the Y in Round 3. It also looks like a pause/play control in interfaces.
            </Point>
          </div>
        </section>
      </IdentityPage>
    </IdentityTweaksProvider>
  );
}
