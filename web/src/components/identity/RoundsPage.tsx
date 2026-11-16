import { Wordmark } from "@/components/brand/Wordmark";
import { asset } from "@/lib/assets";
import {
  colours,
  concepts,
  directions,
  evalRows,
  finalists,
  k1why,
  lessons,
  p,
  r2,
  r3,
  r3sorted,
  territories,
  tests,
} from "@/data/identity/rounds";
import { IdentityTweaksProvider } from "./IdentityTweaks";
import { RoundsApplications } from "./RoundsApplications";
import {
  BORDER,
  ConstructionMark,
  CoverToc,
  IdentityPage,
  InlineLabel,
  Kicker,
  Lockup,
  LockupTile,
  MONO,
  Mark,
  MarkTile,
  RuledNote,
  SectionIntro,
  SizeRow,
  Swatch,
  TileLabel,
} from "./parts";

const SECTION = { padding: "96px 0", borderBottom: BORDER } as const;
const COL = { display: "flex", flexDirection: "column" } as const;
const LABEL = { fontFamily: MONO, fontSize: 11, textTransform: "uppercase", letterSpacing: ".05em", color: "#5E625F" } as const;
const SUBHEAD = { fontSize: 22, fontWeight: 500, letterSpacing: "-.01em" } as const;
const GRID_LINES = { gap: 1, background: "#D9D6CE", border: BORDER } as const;

const TOC = [
  { id: "strategy", label: "01 Strategy" },
  { id: "concepts", label: "02 Concepts (9)" },
  { id: "evaluation", label: "03 Evaluation" },
  { id: "refinement", label: "04 Refinement" },
  { id: "finalists", label: "05 Finalists" },
  { id: "recommendation", label: "06 Recommendation" },
  { id: "applications", label: "07 Applications" },
  { id: "specifications", label: "08 Specifications" },
];

const R3_COLS = "48px minmax(150px,1.4fr) repeat(8,minmax(0,1fr)) 70px";
const R3_HEAD = ["Intel. & capab.", "Distinct.", "Concept", "Simplicity", "Premium", "Timeless", "Small size", "Industry safety"];
const EVAL_COLS = "56px minmax(180px,1.6fr) repeat(6,minmax(0,1fr)) 90px";
const EVAL_HEAD = ["Distinct. 20", "Concept 20", "Simplicity 15", "Timeless 15", "Versatile 15", "Craft 15"];

/** Approved vector files (the original linked to files that were never exported). */
const VECTOR_FILES = [
  { path: "01_PRIMARY_LOGO/01_MASTER_LOGO/HARY_Symbol_Charcoal_MASTER_FINAL.svg", label: "hary-symbol.svg: standalone symbol, charcoal" },
  { path: "02_LOGO_VARIATIONS/03_STANDALONE_ICON/Ivory/HARY_Symbol_Ivory_v01.svg", label: "hary-symbol-reverse.svg: ivory, for dark grounds" },
  { path: "02_LOGO_VARIATIONS/03_STANDALONE_ICON/App_Icon/HARY_AppIcon_Charcoal_1024_v01.svg", label: "hary-app-icon.svg: favicon / app icon, 512 grid" },
  { path: "02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_v01.svg", label: "hary-horizontal.svg: primary horizontal lockup" },
  { path: "02_LOGO_VARIATIONS/02_STACKED/Charcoal/HARY_Logo_Stacked_Charcoal_v01.svg", label: "hary-stacked.svg: secondary stacked lockup" },
];

function Text({ children, size = 15, color = "#2B2F2D", lh = 1.55, style }: { children: React.ReactNode; size?: number; color?: string; lh?: number; style?: React.CSSProperties }) {
  return (
    <span className="text-pretty" style={{ fontSize: size, lineHeight: lh, color, ...style }}>
      {children}
    </span>
  );
}

function Lead({ children, size = 18 }: { children: React.ReactNode; size?: number }) {
  return (
    <p className="text-pretty" style={{ margin: 0, fontSize: size, lineHeight: 1.55, color: "#3D413F" }}>
      {children}
    </p>
  );
}

function Point({ title, children, gap = 8 }: { title: React.ReactNode; children: React.ReactNode; gap?: number }) {
  return (
    <div style={{ ...COL, gap }}>
      <span style={{ fontWeight: 600 }}>{title}</span>
      <span className="text-pretty">{children}</span>
    </div>
  );
}

function Points({ children, borderTop }: { children: React.ReactNode; borderTop?: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
        gap: 32,
        fontSize: 15,
        lineHeight: 1.6,
        color: "#2B2F2D",
        ...(borderTop ? { borderTop: "1px solid #171A19", paddingTop: 20 } : null),
      }}
    >
      {children}
    </div>
  );
}

function HeadRow({ title, meta, size = 28 }: { title: React.ReactNode; meta: React.ReactNode; size?: number }) {
  return (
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
      <span style={{ fontSize: size, fontWeight: 500, letterSpacing: "-.015em" }}>{title}</span>
      <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>{meta}</span>
    </div>
  );
}

/** Panel with a mono caption on top (Construction, Before, Size versions …). */
function CaptionPanel({
  caption,
  white = true,
  tracking = ".05em",
  children,
  footer,
}: {
  caption: string;
  white?: boolean;
  tracking?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div style={{ border: BORDER, background: white ? "#FFFFFF" : undefined, ...COL }}>
      <span style={{ ...LABEL, letterSpacing: tracking, padding: "12px 14px" }}>{caption}</span>
      {children}
      {footer}
    </div>
  );
}

function Footnote({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-pretty" style={{ fontSize: 13, lineHeight: 1.5, color: "#3D413F", padding: "0 14px 14px" }}>
      {children}
    </span>
  );
}

const B = ({ children }: { children: React.ReactNode }) => <strong style={{ fontWeight: 600 }}>{children}</strong>;

export function RoundsPage() {
  return (
    <IdentityTweaksProvider variant="rounds">
      <IdentityPage>
        {/* 00 Cover */}
        <section style={{ minHeight: "88vh", display: "grid", gridTemplateRows: "auto 1fr auto", padding: "40px 0 48px", borderBottom: BORDER }}>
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
            <span>Hary — Brand identity development</span>
            <span>Nov 2026 · Round 3 · direction pending</span>
          </div>
          <div style={{ ...COL, justifyContent: "center", gap: 40, padding: "56px 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "clamp(18px,3vw,34px)" }}>
              <Mark d={p.mark} fill="#171A19" style={{ width: "clamp(72px,10vw,128px)", height: "auto", display: "block" }} />
              <h1 style={{ margin: 0, font: "inherit" }}>
                <Wordmark size="clamp(96px,14vw,176px)" style={{ display: "block" }} />
              </h1>
            </div>
            <p className="text-pretty" style={{ margin: 0, maxWidth: "30ch", fontSize: "clamp(22px,2.4vw,30px)", lineHeight: 1.25, letterSpacing: "-.01em" }}>
              An arch needs nothing it doesn’t use. The keystone is the piece that makes it hold.
            </p>
          </div>
          <CoverToc items={TOC} min={180} />
        </section>

        {/* Round 3 */}
        <section id="round-3" style={{ ...SECTION, ...COL, gap: 72 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))", gap: 48, alignItems: "end" }}>
            <div style={{ ...COL, gap: 20 }}>
              <Kicker>Round 3 · Keystone, reconsidered</Kicker>
              <h2 style={{ margin: 0, fontWeight: 500, fontSize: "clamp(44px,6.4vw,88px)", letterSpacing: "-.04em", lineHeight: 0.94 }}>
                Keep the principle. Lose the building.
              </h2>
            </div>
            <p className="text-pretty" style={{ margin: 0, fontSize: "clamp(19px,1.9vw,23px)", lineHeight: 1.4, letterSpacing: "-.01em", color: "#2B2F2D" }}>
              Verdict on K1: yes, it&apos;s too architectural. Seen cold, it reads as a gate, bridge, vault or museum, which is the wrong industry. The idea
              underneath is still the strongest we have, though: one precise piece that locks a whole together.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", ...GRID_LINES }}>
            <div style={{ background: "#FFFFFF", padding: 24, ...COL, gap: 12 }}>
              <span style={LABEL}>What makes K1 architectural</span>
              <Text>
                <B>1. The semicircular arch.</B> This is the strongest signal: it means &quot;door&quot; in every culture. <B>2. Pillars on a ground line.</B>{" "}
                The mark stands up like a building. <B>3. Joints placed exactly as a mason cuts them.</B> Correct, but too literal.
              </Text>
            </div>
            <div style={{ background: "#FFFFFF", padding: 24, ...COL, gap: 12 }}>
              <span style={LABEL}>What&apos;s worth keeping</span>
              <Text>
                The principle: a tapered central piece holding two sides together, so the whole depends on one well-chosen part. Also the three-piece
                construction and the precision of the joints. None of these need an arch.
              </Text>
            </div>
            <div style={{ background: "#FFFFFF", padding: 24, ...COL, gap: 12 }}>
              <span style={LABEL}>Geometry I&apos;ve thrown out</span>
              <Text>
                The arch radius (22), the 28-unit pillars and the 14° radial joints all came from masonry. Every measurement below is new: angles are set by
                how they read optically, and joints are 7 units, widening to 11 in the small-size cut.
              </Text>
            </div>
          </div>

          <div style={{ ...COL, gap: 20 }}>
            <span style={SUBHEAD}>Five refinements, with K1 as the baseline</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,360px),1fr))", ...GRID_LINES }}>
              {r3.map((c) => (
                <div key={c.id} style={{ background: "#F3F1EB", ...COL }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                    <div style={{ background: "#FFFFFF", aspectRatio: "1", display: "grid", placeItems: "center", position: "relative" }}>
                      <span style={{ position: "absolute", top: 12, left: 12, fontFamily: MONO, fontSize: 12, fontWeight: 500 }}>{c.id}</span>
                      <Mark d={c.d} width="46%" />
                    </div>
                    <div style={{ background: "#000000", aspectRatio: "1", display: "grid", placeItems: "center", position: "relative" }}>
                      <span style={{ position: "absolute", top: 12, right: 12, fontFamily: MONO, fontSize: 12, color: "#FFFFFF" }}>{c.score}/80</span>
                      <Mark d={c.d} fill="#FFFFFF" width="46%" />
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 14, padding: "14px 18px", background: "#FFFFFF", borderTop: "1px solid #ECE9E2" }}>
                    <Mark d={c.d} size={32} />
                    <Mark d={c.ds} size={16} />
                    <span style={{ ...LABEL, marginLeft: "auto" }}>32 / 16 px</span>
                  </div>
                  <div style={{ padding: "16px 18px 20px", ...COL, gap: 6 }}>
                    <span style={{ fontSize: 17, fontWeight: 500 }}>{c.name}</span>
                    <Text size={14} lh={1.5}>
                      {c.idea}
                    </Text>
                    <Text size={13} lh={1.5} color="#5E625F">
                      <InlineLabel>Critique · </InlineLabel>
                      {c.note}
                    </Text>
                    <Text size={13} lh={1.5} color="#5E625F">
                      <InlineLabel>Could be mistaken for · </InlineLabel>
                      {c.risk}
                    </Text>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...COL, gap: 16 }}>
            <span style={SUBHEAD}>Objective comparison</span>
            <div style={{ overflowX: "auto", border: BORDER, background: "#FFFFFF" }}>
              <div style={{ minWidth: 940 }} role="table" aria-label="Round 3 comparison">
                <div role="row" style={{ display: "grid", gridTemplateColumns: R3_COLS, ...LABEL, borderBottom: BORDER }}>
                  <span role="columnheader" style={{ padding: "14px 10px" }} />
                  <span role="columnheader" style={{ padding: "14px 10px" }}>
                    Refinement
                  </span>
                  {R3_HEAD.map((h) => (
                    <span key={h} role="columnheader" style={{ padding: "14px 6px" }}>
                      {h}
                    </span>
                  ))}
                  <span role="columnheader" style={{ padding: "14px 10px", textAlign: "right" }}>
                    /80
                  </span>
                </div>
                {r3sorted.map((e) => (
                  <div
                    key={e.id}
                    role="row"
                    style={{ display: "grid", gridTemplateColumns: R3_COLS, alignItems: "center", borderBottom: "1px solid #ECE9E2", fontSize: 15, background: e.bg }}
                  >
                    <span role="cell" style={{ padding: 10 }}>
                      <Mark d={e.d} fill="#171A19" size={24} style={{ display: "block" }} />
                    </span>
                    <span role="cell" style={{ padding: 10, display: "flex", gap: 10, alignItems: "baseline" }}>
                      <span style={{ fontFamily: MONO, fontSize: 12 }}>{e.id}</span>
                      <span>{e.name}</span>
                    </span>
                    {e.s.map((v, i) => (
                      <span key={i} role="cell" style={{ padding: "10px 6px", fontVariantNumeric: "tabular-nums" }}>
                        {v}
                      </span>
                    ))}
                    <span role="cell" style={{ padding: 10, textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
                      {e.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <span style={{ fontSize: 13, color: "#5E625F" }}>
              &quot;Industry safety&quot; is scored inversely: 10 means it&apos;s unlikely to be read as belonging to another sector.
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 20, alignItems: "stretch" }}>
            <div style={{ ...COL, gap: 10 }}>
              <span style={{ fontFamily: MONO, fontSize: 12 }}>R3 · RECOMMENDED</span>
              <span style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-.015em" }}>Convergence</span>
              <RuledNote size={15}>
                A square made from three pieces. The keystone has become an abstract wedge, set where two sides converge. Below it they continue as one clean
                line.
              </RuledNote>
              <RuledNote size={15}>
                <B>Read top to bottom, it&apos;s Hary&apos;s promise:</B> a wide field of options (the open V), the one piece that makes sense, set precisely
                (the wedge), and a single clear way forward (the line).
              </RuledNote>
              <RuledNote size={15}>
                <B>The H, found rather than forced:</B> two independent halves joined by a single piece. That&apos;s the structure of an H, and you notice it
                the second time you look, not the first.
              </RuledNote>
              <RuledNote size={15}>
                <B>Removal test:</B> without the wedge it&apos;s a split square, generic. Without the line it&apos;s a notched block with nowhere to go.
                Remove either joint and nothing is locked. Every part is needed.
              </RuledNote>
            </div>
            <CaptionPanel
              caption="Construction · 100-unit grid"
              footer={
                <Footnote>
                  Wedge is 36 wide at the top, 12 at the base, and 50 deep (half the square), so its sides run at 13.5°. Joints and line are 7 units.
                  Optically, the line is centred on the wedge, not the square.
                </Footnote>
              }
            >
              <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24 }}>
                <ConstructionMark d={p.conv} guides={p.convGuides} fill="#171A19" width={220} height={220} />
              </div>
            </CaptionPanel>
            <div style={{ ...COL, gap: 12 }}>
              <div style={{ background: "#FFFFFF", border: BORDER, flex: 1, display: "grid", placeItems: "center", padding: 32, position: "relative" }}>
                <TileLabel tracking=".05em">Horizontal</TileLabel>
                <Lockup d={p.conv} markSize={48} wordSize={64} gap={18} color="#000000" />
              </div>
              <div style={{ background: "#000000", flex: 1, display: "grid", placeItems: "center", padding: 32, position: "relative" }}>
                <TileLabel color="#B9BCB8">Reverse</TileLabel>
                <Lockup d={p.conv} markSize={48} wordSize={64} gap={18} color="#FFFFFF" />
              </div>
              <SizeRow
                d={p.conv}
                small={p.convSmall}
                sizes={[48, 32, 24, 16]}
                fill="#000000"
                gap={18}
                style={{ background: "#FFFFFF", border: BORDER, padding: "16px 14px" }}
              >
                <span style={{ ...LABEL, marginLeft: "auto" }}>Small cut ≤ 24 px</span>
              </SizeRow>
            </div>
          </div>

          <Points borderTop>
            <Point title="Why R3 still leads (63/80)">
              It&apos;s the only refinement that keeps the keystone&apos;s logic and also adds the brand promise: convergence to clarity. It has no arch, no
              ground line and no building silhouette, so it reads as a confident abstract square with one exact decision in it.
            </Point>
            <Point title="Weaknesses I'm not hiding">
              In its normal orientation, the cut reads as a Y. That&apos;s a real problem: next to the wordmark, the lockup can read as &quot;Yhary&quot;,
              and Y-in-a-square marks already exist, so it needs a trademark search. I&apos;ve lowered its distinctiveness and industry-safety scores to 6. It
              leads by only 4 points. The next step is to reduce the Y reading: a shorter line, or a wider wedge, so the V dominates. The joints also still
              need a small-size cut, and it should never be used in outline form.
            </Point>
            <Point title="Runner-up: R2 Locked H (58)">
              This is the clearest H relationship: the keystone is the crossbar. But a positive H shape lands close to hospital and hotel signage, and at 16
              px it falls back to a plain H. Keep it as a reference, not the mark.
            </Point>
          </Points>
        </section>

        {/* Round 2 */}
        <section id="round-2" style={{ ...SECTION, ...COL, gap: 72 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))", gap: 48, alignItems: "end" }}>
            <div style={{ ...COL, gap: 20 }}>
              <Kicker>Round 2 · Intelligent and capable</Kicker>
              <h2 style={{ margin: 0, fontWeight: 500, fontSize: "clamp(48px,7vw,96px)", letterSpacing: "-.04em", lineHeight: 0.92 }}>
                Intelligence is knowing which piece matters.
              </h2>
            </div>
            <p className="text-pretty" style={{ margin: 0, fontSize: "clamp(20px,2vw,24px)", lineHeight: 1.35, letterSpacing: "-.01em", color: "#2B2F2D" }}>
              Capability is making it hold. In this round the initial is gone. The threshold stays, and the mark now shows understanding, not the name.
            </p>
          </div>

          <div style={{ ...COL, gap: 20 }}>
            <span style={SUBHEAD}>What the reference marks teach</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", ...GRID_LINES }}>
              {lessons.map((l) => (
                <div key={l.ref} style={{ background: "#FFFFFF", padding: 22, ...COL, gap: 10 }}>
                  <span style={LABEL}>{l.ref}</span>
                  <span className="text-pretty" style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.3 }}>
                    {l.lesson}
                  </span>
                  <Text size={13} lh={1.5} color="#3D413F">
                    {l.apply}
                  </Text>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 24 }}>
            <div style={{ ...COL, gap: 14 }}>
              <span style={SUBHEAD}>The idea: the keystone</span>
              <Text lh={1.6}>
                An arch is the most economical structure ever built. It stands through compression alone, with no excess material: a building that
                literally does without the unnecessary. But it only stands once the keystone is set, the one piece that locks every other piece in place.
              </Text>
              <Text lh={1.6}>
                That&apos;s Hary. It understands how a business is put together (the arch), finds the one thing that makes it work (the keystone), and opens
                a way forward (the passage).
              </Text>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 12 }}>
              {(
                [
                  { d: p.solid, step: "1 · Understand", text: "The challenge as it stands: solid and closed.", dark: false },
                  { d: p.archBlock, step: "2 · Find a way", text: "An opening. On its own it's just any doorway.", dark: false },
                  { d: p.mark, step: "3 · Make it hold", text: "The keystone is set. It's now Hary's.", dark: true },
                ] as const
              ).map((s) => (
                <div key={s.step} style={{ ...COL, gap: 12 }}>
                  <div
                    style={{
                      background: s.dark ? "#171A19" : "#FFFFFF",
                      border: s.dark ? undefined : BORDER,
                      aspectRatio: "1",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Mark d={s.d} fill={s.dark ? "#F3F1EB" : "#171A19"} width="56%" />
                  </div>
                  <span style={{ ...LABEL, color: s.dark ? "#171A19" : "#5E625F" }}>{s.step}</span>
                  <span style={{ fontSize: 13, lineHeight: 1.45, color: s.dark ? "#171A19" : "#3D413F" }}>{s.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...COL, gap: 20 }}>
            <span style={SUBHEAD}>Round 2 concepts: none built on the initial</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,220px),1fr))", ...GRID_LINES }}>
              {r2.map((c) => (
                <div key={c.id} style={{ background: c.bg, ...COL }}>
                  <div style={{ height: 200, display: "grid", placeItems: "center", position: "relative" }}>
                    <span style={{ position: "absolute", top: 14, left: 14, fontFamily: MONO, fontSize: 12, fontWeight: 500 }}>{c.id}</span>
                    <span style={{ position: "absolute", top: 14, right: 14, fontFamily: MONO, fontSize: 12 }}>{c.total}</span>
                    <Mark d={c.d} fill="#171A19" size={84} style={{ display: "block", overflow: "visible" }} />
                  </div>
                  <div style={{ padding: "0 18px 20px", ...COL, gap: 6 }}>
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{c.name}</span>
                    <Text size={13} lh={1.5} color="#3D413F">
                      {c.idea}
                    </Text>
                    <Text size={13} lh={1.5} color="#5E625F">
                      <InlineLabel>Critique · </InlineLabel>
                      {c.note}
                    </Text>
                  </div>
                </div>
              ))}
            </div>
            <span style={{ fontSize: 13, color: "#5E625F" }}>Scores use the same weighted criteria as Round 1 (out of 100).</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 20, alignItems: "stretch" }}>
            <div style={{ ...COL, gap: 10 }}>
              <span style={{ fontFamily: MONO, fontSize: 12 }}>K1 · REFINED</span>
              <span style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-.015em" }}>Keystone: construction</span>
              <RuledNote>
                Arch radius 22, centred at 60, so the crown sits at 38 and the pillars are 28 wide. That gives a 2:3 relationship between the mass above the
                crown and the opening.
              </RuledNote>
              <RuledNote>
                The keystone&apos;s sides run along radii of the arch, 14° from vertical, exactly as a real voussoir is cut. The geometry comes from the
                structure, not from style.
              </RuledNote>
              <RuledNote>
                The joints are 6 units, the thinnest cut that still reads at 32 px. Below that, a dedicated small-size version opens them to 10 units, the
                same optical correction Rand applied to IBM&apos;s stripes.
              </RuledNote>
            </div>
            <CaptionPanel caption="Construction">
              <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24 }}>
                <ConstructionMark d={p.mark} guides={p.keyGuides} fill="#171A19" width={200} height={200} />
              </div>
            </CaptionPanel>
            <CaptionPanel caption="Size versions · 64 / 32 / 24 / 16 px" footer={<Footnote>From 24 px down, use the small-size version with wider joints.</Footnote>}>
              <SizeRow
                d={p.mark}
                small={p.markSmall}
                sizes={[64, 32, 24, 16]}
                fill="#171A19"
                gap={22}
                style={{ flex: 1, justifyContent: "center", padding: 24 }}
              />
            </CaptionPanel>
          </div>

          <div style={{ ...COL, gap: 12 }}>
            <HeadRow title="K1 — Keystone identity" meta="RECOMMENDED · 82.0 · SUPERSEDES F1" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 12 }}>
              <MarkTile d={p.mark} label="Black on white" bg="#FFFFFF" fill="#000000" labelColor="#5E625F" tracking=".05em" width="40%" bordered />
              <MarkTile d={p.mark} label="White on black" bg="#000000" fill="#FFFFFF" labelColor="#B9BCB8" width="40%" />
              <MarkTile d={p.mark} label="Charcoal on sage" bg="#7D8B78" fill="#171A19" labelColor="#171A19" width="40%" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 12 }}>
              <LockupTile label="Horizontal · primary" bg="#F3F1EB" labelColor="#5E625F" tracking=".05em" bordered minHeight={240}>
                <Lockup d={p.mark} markSize={54} wordSize={72} gap={20} color="#171A19" />
              </LockupTile>
              <LockupTile label="Stacked · reverse" bg="#171A19" labelColor="#B9BCB8" minHeight={240}>
                <Lockup d={p.mark} markSize={62} wordSize={46} gap={18} color="#F3F1EB" stacked />
              </LockupTile>
            </div>
          </div>

          <div style={{ ...COL, borderTop: "1px solid #171A19" }}>
            <span style={{ fontSize: 20, fontWeight: 500, padding: "16px 0" }}>Why it reads as intelligent and capable</span>
            {k1why.map((w) => (
              <div
                key={w.k}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,1.6fr)",
                  gap: 20,
                  padding: "12px 0",
                  borderTop: BORDER,
                  fontSize: 15,
                  lineHeight: 1.5,
                }}
              >
                <span style={{ fontWeight: 500 }}>{w.k}</span>
                <span className="text-pretty" style={{ color: "#3D413F" }}>
                  {w.v}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 01 Strategy */}
        <section id="strategy" style={{ ...SECTION, ...COL, gap: 48 }}>
          <SectionIntro kicker="01 — Phase 1 · Conceptual exploration" title="The idea comes from the tagline, not the service list." maxWidth={760}>
            <Lead>
              Hary&apos;s services will change; its stance won&apos;t. &quot;Build without the unnecessary&quot; describes a method: start with what&apos;s
              there, take away what doesn&apos;t serve, keep what&apos;s left. That&apos;s subtraction, and subtraction can be drawn. Every concept below is
              judged on whether its geometry actually does this, or only claims to.
            </Lead>
          </SectionIntro>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 20 }}>
            {directions.map((d) => (
              <div key={d.letter} style={{ background: "#FFFFFF", border: BORDER, padding: 28, ...COL, gap: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                  <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-.015em" }}>{d.name}</span>
                  <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>DIR {d.letter}</span>
                </div>
                {d.rows.map((r) => (
                  <div
                    key={r.k}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "104px minmax(0,1fr)",
                      gap: 12,
                      fontSize: 14,
                      lineHeight: 1.5,
                      borderTop: "1px solid #ECE9E2",
                      paddingTop: 10,
                    }}
                  >
                    <span style={{ ...LABEL, letterSpacing: ".04em", paddingTop: 2 }}>{r.k}</span>
                    <span className="text-pretty" style={{ color: "#2B2F2D" }}>
                      {r.v}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 02 Concepts */}
        <section id="concepts" style={{ ...SECTION, ...COL, gap: 48 }}>
          <SectionIntro kicker="02 — Phase 2 · Visual concept generation" title="Nine concepts, black on ivory." maxWidth={760}>
            <Lead>
              All drawn on the same 100-unit square so weight and silhouette compare directly. Every concept is a single flat shape with no strokes. The
              critique under each one is honest.
            </Lead>
          </SectionIntro>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))", ...GRID_LINES }}>
            {concepts.map((c) => (
              <div key={c.id} style={{ background: "#F3F1EB", ...COL }}>
                <div style={{ height: 260, display: "grid", placeItems: "center", position: "relative" }}>
                  <span style={{ position: "absolute", top: 16, left: 16, fontFamily: MONO, fontSize: 12, fontWeight: 500 }}>{c.id}</span>
                  <Mark d={c.d} fill="#171A19" size={104} evenodd style={{ display: "block" }} />
                </div>
                <div style={{ padding: "0 20px 22px", ...COL, gap: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 500 }}>{c.name}</span>
                  <Text size={14} lh={1.5} color="#3D413F">
                    {c.idea}
                  </Text>
                  <Text size={13} lh={1.5} color="#5E625F">
                    <InlineLabel>Critique · </InlineLabel>
                    {c.note}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Evaluation */}
        <section id="evaluation" style={{ ...SECTION, ...COL, gap: 40 }}>
          <SectionIntro kicker="03 — Phase 3 · Evaluation" title="Weighted scoring, then judgement." maxWidth={760} />
          <div style={{ overflowX: "auto", border: BORDER, background: "#FFFFFF" }}>
            <div style={{ minWidth: 860 }} role="table" aria-label="Round 1 weighted evaluation">
              <div role="row" style={{ display: "grid", gridTemplateColumns: EVAL_COLS, ...LABEL, letterSpacing: ".04em", borderBottom: BORDER }}>
                <span role="columnheader" style={{ padding: "14px 12px" }} />
                <span role="columnheader" style={{ padding: "14px 12px" }}>
                  Concept
                </span>
                {EVAL_HEAD.map((h) => (
                  <span key={h} role="columnheader" style={{ padding: "14px 8px" }}>
                    {h}
                  </span>
                ))}
                <span role="columnheader" style={{ padding: "14px 12px", textAlign: "right" }}>
                  /100
                </span>
              </div>
              {evalRows.map((e) => (
                <div
                  key={e.id}
                  role="row"
                  style={{ display: "grid", gridTemplateColumns: EVAL_COLS, alignItems: "center", borderBottom: "1px solid #ECE9E2", fontSize: 15, background: e.bg }}
                >
                  <span role="cell" style={{ padding: "10px 12px" }}>
                    <Mark d={e.d} fill="#171A19" size={26} evenodd style={{ display: "block" }} />
                  </span>
                  <span role="cell" style={{ padding: "10px 12px", display: "flex", gap: 10, alignItems: "baseline" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12 }}>{e.id}</span>
                    <span>{e.name}</span>
                  </span>
                  {e.s.map((v, i) => (
                    <span key={i} role="cell" style={{ padding: "10px 8px", fontVariantNumeric: "tabular-nums" }}>
                      {v}
                    </span>
                  ))}
                  <span role="cell" style={{ padding: "10px 12px", textAlign: "right", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
                    {e.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <Points>
            <Point title="B2 leads clearly (85).">
              It&apos;s the only concept that does three things at once: it reads as an H, it contains a passage, and it&apos;s made by subtraction. The
              tagline describes the construction method, so the idea doesn&apos;t need explaining afterwards.
            </Point>
            <Point title="A3 and B1 rank 3rd and 4th but don't advance.">
              B2 is literally B1&apos;s notch combined with A3&apos;s arch. Refining either parent would just be refining B2 a second time. The third
              finalist slot goes to the strongest idea that&apos;s genuinely different: C3.
            </Point>
            <Point title="Rejected outright: C2, B3, A1.">
              C2 is the overlapping-shapes formula used by countless payments and SaaS brands. B3&apos;s 4-unit offset is invisible at favicon size, so its
              idea disappears exactly where the mark is used most. A1 reads as a pause button.
            </Point>
          </Points>
        </section>

        {/* 04 Refinement */}
        <section id="refinement" style={{ ...SECTION, ...COL, gap: 48 }}>
          <SectionIntro kicker="04 — Phase 4 · Refinement" title="Proportion, weight, and the removal test." maxWidth={760} />
          {finalists.map((f) => (
            <div key={f.n} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 20, alignItems: "stretch" }}>
              <div style={{ ...COL, gap: 10 }}>
                <span style={{ fontFamily: MONO, fontSize: 12 }}>
                  {f.n} · from {f.id}
                </span>
                <span style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-.015em" }}>{f.name}</span>
                {f.notes.map((t, i) => (
                  <RuledNote key={i}>{t}</RuledNote>
                ))}
              </div>
              <CaptionPanel caption="Before" white={false} tracking="normal">
                <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24 }}>
                  <Mark d={f.before} fill="#171A19" size={120} evenodd opacity=".35" style={{ display: "block" }} />
                </div>
              </CaptionPanel>
              <CaptionPanel caption="After · construction" tracking="normal">
                <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 24 }}>
                  <ConstructionMark d={f.d} guides={f.guides} fill="#171A19" width={168} height={168} evenodd />
                </div>
              </CaptionPanel>
            </div>
          ))}
          <div style={{ background: "#FFFFFF", border: BORDER, padding: 28, ...COL, gap: 24 }}>
            <span style={{ fontSize: 20, fontWeight: 500 }}>Removal test: F1</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 24 }}>
              {[
                { d: p.onlyArch, t: "Remove the notch: a doorway. The passage is there, but there's no H and no name." },
                { d: p.onlyNotch, t: "Remove the arch: a notched block. Structure without any way through." },
                { d: p.b1, t: "Square both cuts: a generic H block. This is what most companies would ship." },
              ].map((r) => (
                <div key={r.t} style={{ ...COL, gap: 12 }}>
                  <Mark d={r.d} fill="#171A19" size={72} />
                  <span style={{ fontSize: 14, lineHeight: 1.5, color: "#3D413F" }}>{r.t}</span>
                </div>
              ))}
              <div style={{ ...COL, gap: 12 }}>
                <Mark d={p.win} fill="#171A19" size={72} />
                <span style={{ fontSize: 14, lineHeight: 1.5, color: "#171A19", fontWeight: 500 }}>
                  Both cuts, one of each kind: the minimum. Nothing else can be removed.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 Finalists */}
        <section id="finalists" style={{ ...SECTION, ...COL, gap: 64 }}>
          <SectionIntro kicker="05 — Phase 5 · Finalist identities" title="Three finalists, shown as full systems." maxWidth={760} />
          {finalists.map((f) => (
            <div key={f.n} style={{ ...COL, gap: 16 }}>
              <HeadRow title={`${f.n} — ${f.name}`} meta={f.verdict} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 12 }}>
                <MarkTile d={f.d} label="SYMBOL · BLACK ON WHITE" bg="#FFFFFF" fill="#000000" labelColor="#5E625F" width="40%" bordered evenodd />
                <MarkTile d={f.d} label="WHITE ON BLACK" bg="#000000" fill="#FFFFFF" labelColor="#B9BCB8" width="40%" evenodd />
                <MarkTile d={f.d} label="COLOUR · CHARCOAL ON SAGE" bg="#7D8B78" fill="#171A19" labelColor="#171A19" width="40%" evenodd />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 12 }}>
                <LockupTile label="HORIZONTAL · PRIMARY" bg="#F3F1EB" labelColor="#5E625F" bordered minHeight={240}>
                  <Lockup d={f.d} markSize={52} wordSize={72} gap={20} color="#171A19" evenodd />
                </LockupTile>
                <LockupTile label="STACKED · REVERSE" bg="#171A19" labelColor="#B9BCB8" minHeight={240}>
                  <Lockup d={f.d} markSize={60} wordSize={46} gap={18} color="#F3F1EB" stacked evenodd />
                </LockupTile>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 12 }}>
                <div style={{ background: "#FFFFFF", border: BORDER, padding: "16px 14px", ...COL, gap: 16 }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: "#5E625F" }}>FAVICON · 48 / 32 / 24 / 16 PX</span>
                  <SizeRow d={f.d} sizes={[48, 32, 24, 16]} fill="#171A19" evenodd />
                  <span style={{ fontSize: 13, lineHeight: 1.5, color: "#3D413F" }}>{f.small}</span>
                </div>
                <div style={{ background: "#FFFFFF", border: BORDER, padding: "16px 14px", ...COL, gap: 16 }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: "#5E625F" }}>APP ICON</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 76, height: 76, borderRadius: 18, background: "#171A19", display: "grid", placeItems: "center" }}>
                      <Mark d={f.d} fill="#F3F1EB" size={40} evenodd />
                    </div>
                    <div style={{ width: 76, height: 76, borderRadius: 18, background: "#F3F1EB", border: BORDER, display: "grid", placeItems: "center" }}>
                      <Mark d={f.d} fill="#171A19" size={40} evenodd />
                    </div>
                  </div>
                </div>
                <div style={{ background: "#FFFFFF", border: BORDER, padding: "16px 14px", ...COL, gap: 10 }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: "#5E625F" }}>TYPOGRAPHY</span>
                  <Wordmark size={40} style={{ lineHeight: 1 }} />
                  <span style={{ fontSize: 13, lineHeight: 1.5, color: "#3D413F" }}>
                    Wordmark: Instrument Sans SemiBold, lowercase, tracking −45. Text: Instrument Sans 400/500. Labels: JetBrains Mono.
                  </span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 06 Recommendation */}
        <section id="recommendation" style={{ ...SECTION, ...COL, gap: 48 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 48, alignItems: "center" }}>
            <div style={{ background: "#171A19", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <Mark d={p.win} fill="#F3F1EB" width="46%" style={{ display: "block" }} />
            </div>
            <div style={{ ...COL, gap: 20 }}>
              <Kicker>06 — Recommendation</Kicker>
              <h2 style={{ margin: 0, fontWeight: 500, fontSize: "clamp(32px,4vw,48px)", letterSpacing: "-.025em", lineHeight: 1.05 }}>
                Round 1 pick: F1, the Threshold H. Superseded by <a href="#round-2">K1 Keystone</a>.
              </h2>
              <p className="text-pretty" style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: "#2B2F2D" }}>
                It&apos;s the only finalist where the brand idea and the construction are the same thing. You start with a solid block, and only two cuts are
                made. The square cut forms the H, which is the name. The arched cut forms the passage, which is the promise. It isn&apos;t tied to any
                technology, service category, or trend, so it will still make sense if Hary moves into areas that don&apos;t exist yet.
              </p>
              <p className="text-pretty" style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#5E625F" }}>
                F2 is the more striking image, but it says &quot;corner&quot; and &quot;orbit&quot; before it says Hary, and it has no letter to anchor
                recognition. F3 is well organised but looks like a dashboard icon. It&apos;s a good secondary pattern, not a symbol.
              </p>
            </div>
          </div>
          <div style={{ ...COL, borderTop: "1px solid #171A19" }}>
            <span style={{ fontSize: 20, fontWeight: 500, padding: "16px 0" }}>Final creative test</span>
            {tests.map((t) => (
              <div
                key={t.q}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) 64px minmax(0,1.3fr)",
                  gap: 20,
                  padding: "12px 0",
                  borderTop: BORDER,
                  fontSize: 15,
                  lineHeight: 1.5,
                }}
              >
                <span>{t.q}</span>
                <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 500, paddingTop: 3 }}>{t.a}</span>
                <span className="text-pretty" style={{ color: "#3D413F" }}>
                  {t.why}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 07 Applications (territory tweak) */}
        <RoundsApplications />

        {/* 08 Specifications */}
        <section id="specifications" style={{ padding: "96px 0 120px", ...COL, gap: 48 }}>
          <SectionIntro kicker="08 — Technical specifications" title="How to use the mark." maxWidth={760} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,520px),1fr))", gap: 20 }}>
            <div style={{ background: "#FFFFFF", border: BORDER, padding: 24, ...COL, gap: 20 }}>
              <span style={{ fontSize: 18, fontWeight: 500 }}>Clear space</span>
              <div style={{ display: "grid", placeItems: "center", padding: "12px 0" }}>
                <div style={{ padding: 26, outline: "1px dashed #7D8B78", background: "rgba(125,139,120,.08)" }}>
                  <Lockup d={p.mark} markSize={52} wordSize={72} gap={20} color="#171A19" />
                </div>
              </div>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: "#3D413F" }}>
                Minimum clear space on every side = <strong>x</strong>, the keystone&apos;s top width (24% of symbol height). Gap between symbol and
                wordmark = 0.38 × symbol height.
              </span>
            </div>
            <div style={{ background: "#FFFFFF", border: BORDER, padding: 24, ...COL, gap: 20 }}>
              <span style={{ fontSize: 18, fontWeight: 500 }}>Minimum sizes</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, alignItems: "end" }}>
                <div style={{ ...COL, gap: 10 }}>
                  <Mark d={p.mark} fill="#171A19" size={16} />
                  <span style={{ fontSize: 13, color: "#3D413F" }}>
                    Symbol
                    <br />
                    16 px · 4 mm
                  </span>
                </div>
                <div style={{ ...COL, gap: 10 }}>
                  <Lockup d={p.mark} markSize={14} wordSize={19} gap={5} color="#171A19" />
                  <span style={{ fontSize: 13, color: "#3D413F" }}>
                    Horizontal
                    <br />
                    72 px wide · 18 mm
                  </span>
                </div>
                <div style={{ ...COL, gap: 10, alignItems: "flex-start" }}>
                  <Lockup d={p.mark} markSize={18} wordSize={14} gap={4} color="#171A19" stacked />
                  <span style={{ fontSize: 13, color: "#3D413F" }}>
                    Stacked
                    <br />
                    40 px wide · 12 mm
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: "#3D413F" }}>
                Below 16 px, use the symbol only. Use the small-size version at 24 px and below. Don&apos;t redraw, rotate, add effects, or close the joints.
              </span>
            </div>
          </div>

          <div style={{ ...COL, gap: 16 }}>
            <span style={{ fontSize: 18, fontWeight: 500 }}>Recommended colour: Charcoal + Sage (Territory 2)</span>
            <p className="text-pretty" style={{ margin: 0, maxWidth: "72ch", fontSize: 15, lineHeight: 1.55, color: "#3D413F" }}>
              Charcoal reads as intelligent and serious without the institutional coldness of navy. Ivory keeps it approachable. Sage is a calm, non-tech
              accent that suggests practicality and growth, without the anxiety of green-for-money or blue-for-SaaS. The logo is always solid charcoal, ivory,
              black, or white. Sage is only ever used as a ground, never as logo ink.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12 }}>
              {colours.map((c) => (
                <Swatch key={c.name} hex={c.hex} height={120}>
                  <div style={{ padding: 14, ...COL, gap: 4, fontSize: 13 }}>
                    <span style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</span>
                    <span style={{ fontFamily: MONO, fontSize: 12 }}>{c.hex}</span>
                    <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>RGB {c.rgb}</span>
                    <span style={{ fontFamily: MONO, fontSize: 12, color: "#5E625F" }}>CMYK {c.cmyk}</span>
                    <span style={{ color: "#3D413F", marginTop: 4 }}>{c.use}</span>
                  </div>
                </Swatch>
              ))}
            </div>
          </div>

          <div style={{ ...COL, gap: 16 }}>
            <span style={{ fontSize: 18, fontWeight: 500 }}>Colour territories considered</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
              {territories.map((t) => (
                <div key={t.key} style={{ ...COL, gap: 8 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", height: 140, border: BORDER }}>
                    <div style={{ background: t.ink, display: "grid", placeItems: "center" }}>
                      <Mark d={p.mark} fill={t.ground} size={40} />
                    </div>
                    <div style={{ display: "grid", gridTemplateRows: "1fr 1fr" }}>
                      <div style={{ background: t.ground }} />
                      <div style={{ background: t.accent }} />
                    </div>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{t.label}</span>
                  <span className="text-pretty" style={{ fontSize: 13, lineHeight: 1.5, color: "#5E625F" }}>
                    {t.note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: 20 }}>
            <div style={{ background: "#FFFFFF", border: BORDER, padding: 24, ...COL, gap: 14 }}>
              <span style={{ fontSize: 18, fontWeight: 500 }}>Typography</span>
              <Wordmark size={64} style={{ lineHeight: 0.9 }} />
              <span className="text-pretty" style={{ fontSize: 14, lineHeight: 1.6, color: "#3D413F" }}>
                <strong>Wordmark:</strong> Instrument Sans SemiBold (OFL), lowercase, tracking −45. Chosen for its double-storey <em>a</em> (more considered
                than the single-storey a of geometric sans fonts), a compact <em>r</em> whose terminal doesn&apos;t reach into the <em>y</em>, and an{" "}
                <em>h</em> shoulder that echoes the arch in the symbol. For production artwork: outline the type, tighten <em>r–y</em> by −20 units, and trim
                the <em>r</em> terminal by 4% so the four letters sit at even optical intervals.
              </span>
              <span style={{ fontSize: 14, lineHeight: 1.6, color: "#3D413F" }}>
                <strong>Text:</strong> Instrument Sans 400 / 500. <strong>Labels and data:</strong> JetBrains Mono 400.
              </span>
            </div>
            <div style={{ background: "#FFFFFF", border: BORDER, padding: 24, ...COL, gap: 14 }}>
              <span style={{ fontSize: 18, fontWeight: 500 }}>Vector files</span>
              <div style={{ ...COL, fontSize: 14 }}>
                {VECTOR_FILES.map((v) => (
                  <a key={v.path} href={asset(v.path)} download style={{ padding: "10px 0", borderTop: "1px solid #ECE9E2" }}>
                    {v.label}
                  </a>
                ))}
              </div>
              <span style={{ fontSize: 13, lineHeight: 1.5, color: "#5E625F" }}>
                The symbol files are pure path geometry: one closed path on a 100-unit grid. The lockups reference Instrument Sans live, so convert the type to
                outlines before printing.
              </span>
            </div>
          </div>
        </section>
      </IdentityPage>
    </IdentityTweaksProvider>
  );
}
