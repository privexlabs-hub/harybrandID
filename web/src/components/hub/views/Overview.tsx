/* eslint-disable @next/next/no-img-element -- library SVGs are served as-is */
import Link from "next/link";
import { asset } from "@/lib/assets";
import { ROUTES } from "@/lib/routes";
import { GroundedSymbol } from "@/components/brand/Symbol";
import { logoPath } from "@/components/brand/Logo";
import { ASSETS, SECTIONS } from "@/data/hub/assets";
import { HUB_CST, PERSONA, POSITION, VALUES } from "@/data/hub/content";
import { HUB_GROUPS, HUB_GROUP_KEYS, HUB_PAGES } from "@/data/hub/pages";
import { HeroSearch } from "../HeroSearch";
import { HubLink, K, PaletteStrip, RuleHeading, StatusChip } from "../ui";

const IVORY_H = asset(logoPath("horizontal", "Ivory"));
const CHARCOAL_H = asset(logoPath("horizontal", "Charcoal"));
const statLink = "flex flex-col gap-1 border border-stone bg-white p-5 no-underline hover:text-slate";

export function HomeView() {
  const lib = SECTIONS.map((x) => ({ ...x, st: HUB_CST[x.s], count: ASSETS.filter((a) => a.p.startsWith(x.k + "/")).length }));
  const cFinal = ASSETS.filter((a) => a.s === "FINAL").length;
  const cReview = ASSETS.filter((a) => a.s === "v01").length;
  const cPending = SECTIONS.reduce((n, x) => n + x.cov.filter((c) => c.s === "W").length, 0);
  return (
    <section className="flex flex-col gap-14">
      <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-end gap-8 overflow-hidden bg-charcoal p-[clamp(28px,5vw,56px)] text-ivory">
        <GroundedSymbol fill="#5F6E6A" style={{ position: "absolute", right: -90, top: -70, width: 420, height: "auto" }} />
        <div className="relative flex flex-col gap-[22px]">
          <img src={IVORY_H} alt="Hary" className="block h-auto w-[min(100%,300px)]" />
          <span className="text-[20px] tracking-[-.01em]">Build without the unnecessary.</span>
        </div>
        <div className="relative flex flex-col gap-3">
          <span className={K.labelDark}>Find anything</span>
          <HeroSearch />
        </div>
      </div>

      <div className="flex flex-col gap-[18px]">
        <RuleHeading size="24" title="00 · Brand overview and asset index" note="Start with these" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
          {HUB_GROUP_KEYS.map((k) => (
            <div key={k} className="flex flex-col gap-3.5 border border-stone bg-white p-[22px]">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-ash">{HUB_GROUPS[k].f}</span>
                <span className="text-[19px] font-medium tracking-[-.01em]">{HUB_GROUPS[k].t.slice(3)}</span>
                <span className="text-[14px] leading-[1.45] text-graphite">{HUB_GROUPS[k].d}</span>
              </div>
              <div className="flex flex-col border-t border-mist">
                {HUB_PAGES.filter((p) => p.group === k).map((p) => (
                  <HubLink key={p.id} id={p.id} className="flex justify-between gap-2.5 border-b border-mist py-[9px] text-[14px] no-underline hover:text-slate">
                    <span>{p.label}</span>
                    <span className="text-ash">→</span>
                  </HubLink>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[18px]">
        <RuleHeading size="24" title="The library · 01–16" note={`${ASSETS.length} files`} />
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-px border border-stone bg-stone">
          {lib.map((s) => (
            <HubLink key={s.n} id={"s" + s.n} className="flex min-h-[150px] flex-col gap-2.5 bg-white p-[18px] no-underline hover:bg-paper">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-medium">{s.n}</span>
                <StatusChip st={s.st} />
              </div>
              <span className="text-[17px] font-medium tracking-[-.01em]">{s.t}</span>
              <span className="text-[13px] leading-[1.45] text-pretty text-ash">{s.d}</span>
              <span className="mt-auto font-mono text-[11px] text-ash">{s.count} files</span>
            </HubLink>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3">
        {[
          [cFinal, "Final, approved files"],
          [cReview, "Production files in review"],
          [cPending, "Items still to produce"],
        ].map(([n, l]) => (
          <HubLink key={l} id="register" className={statLink}>
            <span className="text-[32px] font-semibold tracking-[-.03em]">{n}</span>
            <span className="text-[14px] text-graphite">{l}</span>
          </HubLink>
        ))}
        <HubLink id="s12" className="flex flex-col gap-1.5 bg-charcoal p-5 text-ivory no-underline hover:text-label-dark-2">
          <span className={K.labelDark}>Before launch</span>
          <span className="text-[15px] leading-[1.4]">Trademark search not yet conducted →</span>
        </HubLink>
      </div>
    </section>
  );
}

const card = "flex flex-col gap-2.5 border border-stone bg-white p-[22px] no-underline hover:text-slate";

export function IntroView() {
  const how = [
    ["summary", "01", "Understand", "Read the brand overview: who Hary is, the story, values and positioning.", "Identity summary →"],
    ["index", "02", "Find", "Search, browse the asset index, or ask the location guide where something is.", "Asset index →"],
    ["quick", "03", "Apply", "Use the quick references, download files, copy colours and open the templates.", "Brand quick guide →"],
  ];
  return (
    <section className="flex flex-col gap-12">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-10">
        <p className="m-0 text-[clamp(26px,3vw,36px)] leading-[1.12] font-medium tracking-[-.025em] text-pretty">
          Many people know that solutions exist. Hary knows which ones fit, and how to make them work.
        </p>
        <div className="flex flex-col gap-[18px] text-[16px] leading-[1.6] text-ink-2">
          <div className="flex flex-col gap-1.5">
            <span className={K.label}>What Hary is</span>
            <span className="text-pretty">An intelligent business enabler. Hary helps businesses understand what they need, evaluate their options and find a practical way forward.</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className={K.label}>Who this hub is for</span>
            <span className="text-pretty">The Hary team, and anyone producing work for Hary: designers, developers, printers, agencies and partners.</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <span className={K.h2}>How to use this hub</span>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3">
          {how.map(([id, n, t, d, link]) => (
            <HubLink key={id} id={id} className={card}>
              <span className="font-mono text-[12px] text-ash">{n}</span>
              <span className="text-[19px] font-medium">{t}</span>
              <span className="text-[14px] leading-[1.5] text-graphite">{d}</span>
              <span className="mt-auto text-[14px]">{link}</span>
            </HubLink>
          ))}
        </div>
      </div>
      <span className="text-[13px] text-ash">The mission, vision, audience and positioning wording is a draft for the brand owner to confirm.</span>
    </section>
  );
}

const sumCard = "flex min-h-[280px] flex-col gap-3.5 p-6 no-underline";
const sumText = "text-[15px] leading-[1.45]";

export function SummaryView() {
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
      <HubLink id="logo" className={`${sumCard} bg-charcoal text-ivory hover:text-label-dark-2`}>
        <span className={K.labelDark}>Symbol</span>
        <div className="grid flex-1 place-items-center"><GroundedSymbol fill="#F3F1EB" width={110} /></div>
        <span className={sumText}>Grounded Circle: a full circle with one straight cut at its base, so it can stand. →</span>
      </HubLink>
      <HubLink id="logo" className={`${sumCard} border border-stone bg-white hover:text-slate`}>
        <span className={K.label}>Logo</span>
        <div className="grid flex-1 place-items-center"><img src={CHARCOAL_H} alt="" className="h-auto w-[72%]" /></div>
        <span className={sumText}>&quot;hary&quot; in lowercase, Instrument Sans SemiBold, outlined and respaced. The symbol sits on the baseline. →</span>
      </HubLink>
      <HubLink id="palette" className={`${sumCard} border border-stone bg-white hover:text-slate`}>
        <span className={K.label}>Colour</span>
        <PaletteStrip className="min-h-[110px] flex-1" />
        <span className={sumText}>Charcoal, Ivory and White. Slate is a secondary background only. →</span>
      </HubLink>
      <HubLink id="type" className={`${sumCard} border border-stone bg-white hover:text-slate`}>
        <span className={K.label}>Typography</span>
        <div className="flex flex-1 items-center gap-5">
          <span className="text-[84px] leading-[.9] font-semibold tracking-[-.04em]">Aa</span>
          <span className="font-mono text-[26px]">Aa</span>
        </div>
        <span className={sumText}>Instrument Sans for everything. JetBrains Mono for labels and figures. →</span>
      </HubLink>
      <HubLink id="style" className={`${sumCard} border border-stone bg-white hover:text-slate`}>
        <span className={K.label}>Visual elements</span>
        <div className="flex flex-1 flex-col justify-center gap-2.5">
          <span className="text-[24px] leading-none font-semibold tracking-[-.03em]">Two tools,<br />not five.</span>
          <div className="h-1 w-[62%] bg-charcoal" />
        </div>
        <span className={sumText}>The Ground Line, the Crop, the Symbol Frame and line icons, all taken from the symbol. Nothing else is added. →</span>
      </HubLink>
      <HubLink id="values" className={`${sumCard} border border-charcoal bg-ivory hover:text-slate`}>
        <span className={K.label}>Voice and tagline</span>
        <div className="flex flex-1 items-center">
          <span className="text-[26px] leading-[1.1] font-medium tracking-[-.02em]">Build without the unnecessary.</span>
        </div>
        <span className={sumText}>Plain words. Lead with the answer. Recommend, don&apos;t list. →</span>
      </HubLink>
    </section>
  );
}

export function StoryView() {
  const r4 = ROUTES.identityR4;
  return (
    <section className="flex flex-col gap-14">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-10">
        <div className="flex flex-col gap-3.5 text-[17px] leading-[1.6] text-ink-2">
          <span className={K.label}>The insight</span>
          <span className="text-pretty">Businesses are surrounded by solutions: tools, services, platforms and advice. Knowing that solutions exist is easy. Knowing which ones are right, and making them work, is the hard part.</span>
          <span className="text-pretty">That is where Hary works: understanding the business first, choosing only what fits, and staying until it works.</span>
        </div>
        <div className="grid aspect-[4/3] place-items-center bg-charcoal">
          <GroundedSymbol fill="#F3F1EB" style={{ width: "34%", height: "auto" }} />
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
        {[
          ["The symbol", "A circle holds every possibility, but it can't stand still. One straight cut at its base gives it a footing: possibility made practical."],
          ["What it doesn't do", "It doesn't illustrate what Hary does. It identifies Hary, and it will take its meaning from how Hary behaves, through consistent use over time."],
          ["The tagline", "\"Build without the unnecessary\" describes the method and the mark alike: one decision, nothing added."],
        ].map(([t, d]) => (
          <div key={t} className="flex flex-col gap-2 border border-stone bg-white p-6">
            <span className="text-[19px] font-medium">{t}</span>
            <span className="text-[15px] leading-[1.55] text-graphite">{d}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3.5">
        <span className={K.h2}>How the identity was developed</span>
        <div className={K.rowList}>
          <TimelineRow k="Rounds 1–3">
            Threshold, Keystone and Convergence explored. Set aside: too architectural, and the last one read as the letter Y.{" "}
            <HubLink id="s16" className="prose-link">Archive</HubLink>
          </TimelineRow>
          <TimelineRow k="Round 4">
            Twelve abstract concepts in three territories: Distinction, Resolution and Alignment.{" "}
            <Link href={r4} className="prose-link">Development document</Link>
          </TimelineRow>
          <TimelineRow k="Nov 2026"><span className="font-semibold">A1 Grounded Circle approved. Identity 1.0.</span></TimelineRow>
        </div>
      </div>
    </section>
  );
}

function TimelineRow({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-5 border-b border-stone py-3.5 text-[15px] leading-[1.5]">
      <span className="font-mono text-[12px] text-ash">{k}</span>
      <span>{children}</span>
    </div>
  );
}

export function MissionView() {
  const big = "mt-auto text-[clamp(26px,3vw,34px)] leading-[1.12] font-medium tracking-[-.025em]";
  return (
    <section className="flex flex-col gap-3">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-3">
        <div className="flex min-h-[300px] flex-col gap-5 bg-charcoal p-[clamp(24px,4vw,40px)] text-ivory">
          <span className={K.labelDark}>Mission · what we do every day</span>
          <span className={big}>Help businesses make better decisions and act on them, with nothing unnecessary in the way.</span>
        </div>
        <div className="flex min-h-[300px] flex-col gap-5 border border-stone bg-white p-[clamp(24px,4vw,40px)]">
          <span className={K.label}>Vision · where we are going</span>
          <span className={big}>Every business has a capable partner that sees clearly what matters.</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-b border-stone py-4 text-[15px]">
        <span><strong className="font-semibold">Purpose in one line:</strong> Build without the unnecessary.</span>
        <span className="border border-dashed border-dash px-2 py-[3px] font-mono text-[11px] text-ash">DRAFT · OWNER TO CONFIRM</span>
      </div>
    </section>
  );
}

export function ValuesView() {
  const cols = "grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)_minmax(0,1.2fr)] gap-5";
  return (
    <section className="flex flex-col gap-12">
      <div className={K.rowList}>
        <div className={`${cols} border-b border-stone py-2.5 ${K.label}`}><span>Value</span><span>What it means</span><span>In practice</span></div>
        {VALUES.map((v) => (
          <div key={v.n} className={`${cols} items-baseline border-b border-stone py-[18px] text-[15px] leading-[1.5]`}>
            <span className="text-[20px] font-medium tracking-[-.01em]">{v.n}</span>
            <span>{v.m}</span>
            <span className="text-graphite">{v.p}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3.5">
        <span className={K.h2}>Personality</span>
        <div className={K.rowList}>
          <div className={`grid grid-cols-2 border-b border-stone py-2.5 ${K.label}`}><span>Hary is</span><span>Hary is not</span></div>
          {PERSONA.map((p) => (
            <div key={p.is} className="grid grid-cols-2 border-b border-stone py-3.5 text-[clamp(18px,2vw,22px)] tracking-[-.01em]">
              <span>{p.is}</span>
              <span className="text-ash">{p.not}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PositioningView() {
  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-[18px] border border-stone bg-white p-[clamp(24px,4vw,40px)]">
        <span className={K.label}>Positioning statement · draft</span>
        <p className="m-0 text-[clamp(22px,2.6vw,30px)] leading-[1.25] font-medium tracking-[-.02em] text-pretty">
          For <u>business owners and leadership teams</u> facing decisions about tools, processes and growth, Hary is the{" "}
          <u>intelligent business enabler</u> that works out what is actually needed and makes it work. Unlike providers that sell more, Hary
          recommends only what fits, including nothing at all.
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-px border border-stone bg-stone">
        {POSITION.map((p) => (
          <div key={p.k} className="flex flex-col gap-2 bg-white p-5">
            <span className={K.label}>{p.k}</span>
            <span className="text-[15px] leading-[1.5]">{p.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
