import { ASSETS, SECTIONS } from "@/data/hub/assets";
import { ANATOMY, HUB_CST, HUB_LOCATE, NAME_RULES, OPEN_ITEMS, VERSIONS } from "@/data/hub/content";
import { targetAction } from "@/data/hub/files";
import { NameBuilder } from "../NameBuilder";
import { HubLink, K, StatusChip, TargetActionLink } from "../ui";

export function LocateView() {
  return (
    <section className={K.rowList}>
      {HUB_LOCATE.map((l) => {
        const act = targetAction(l.target);
        return (
          <div key={l.need} className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] items-center gap-x-6 gap-y-3 border-b border-stone py-4">
            <span className="text-[17px] font-medium tracking-[-.01em]">{l.need}</span>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex-[1_1_200px] font-mono text-[11.5px] break-all text-graphite">{l.path}</span>
              <div data-noprint className="flex gap-1.5">
                {act && <TargetActionLink action={act} className={K.btnDark} />}
                <HubLink id={l.go} className={K.btnLine}>Go →</HubLink>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export function NamingView() {
  return (
    <section className="flex flex-col gap-11">
      <div className="flex flex-wrap gap-1 font-mono">
        {ANATOMY.map((a) => (
          <div key={a.k} className="flex flex-[1_1_120px] flex-col gap-2">
            <span className="px-3 py-4 text-[clamp(14px,1.6vw,18px)] break-all" style={{ background: a.bg, color: a.fg }}>{a.v}</span>
            <span className="text-[10.5px] tracking-[.05em] text-ash uppercase">{a.k}</span>
          </div>
        ))}
      </div>
      <NameBuilder />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-10">
        <div className="flex flex-col gap-3">
          <span className={K.h2}>Versions</span>
          <div className={K.rowList}>
            {VERSIONS.map((v) => (
              <div key={v.k} className="grid grid-cols-[120px_minmax(0,1fr)] gap-4 border-b border-stone py-3 text-[15px]">
                <span className="font-mono text-[13px]">{v.k}</span>
                <span>{v.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className={K.h2}>Rules</span>
          <div className={K.rowList}>
            {NAME_RULES.map((r) => <span key={r} className="border-b border-stone py-3 text-[15px] leading-[1.5]">{r}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RegisterView() {
  const covAll = SECTIONS.flatMap((x) => x.cov);
  const counts = [
    { n: ASSETS.filter((a) => a.s === "FINAL").length, l: "Final files" },
    { n: ASSETS.filter((a) => a.s === "v01").length, l: "Files in review" },
    { n: covAll.filter((c) => c.s === "R").length, l: "Items ready" },
    { n: covAll.filter((c) => c.s === "W" || c.s === "P").length, l: "Items pending or partial" },
  ];
  return (
    <section className="flex flex-col gap-11">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-3">
        {counts.map((c) => (
          <div key={c.l} className="flex flex-col gap-1 border border-stone bg-white p-5">
            <span className="text-[34px] font-semibold tracking-[-.03em]">{c.n}</span>
            <span className="text-[14px] text-graphite">{c.l}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <span className={K.h2}>Open items</span>
        <div className={K.rowList}>
          {OPEN_ITEMS.map((o) => (
            <HubLink key={o.t} id={o.go} className="grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 border-b border-stone py-[13px] text-[15px] no-underline hover:text-slate">
              <span className={`${K.chip} justify-self-start`} style={{ background: o.bg, color: o.fg }}>{o.p}</span>
              <span>{o.t}</span>
              <span className="text-ash">→</span>
            </HubLink>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <span className={K.h2}>By section</span>
        <div className={K.rowList}>
          {SECTIONS.map((s) => (
            <HubLink key={s.n} id={"s" + s.n} className="grid grid-cols-[40px_minmax(0,1fr)_84px] items-baseline gap-x-4 gap-y-1 border-b min-[640px]:grid-cols-[40px_minmax(0,1fr)_84px_minmax(0,1.6fr)] min-[640px]:gap-4 border-stone py-3 text-[14px] leading-[1.45] no-underline hover:text-slate">
              <span className="font-mono text-[12px]">{s.n}</span>
              <span className="font-medium">{s.t}</span>
              <StatusChip st={HUB_CST[s.s]} className="justify-self-start" />
              <span className="col-start-2 col-end-4 text-graphite [overflow-wrap:anywhere] min-[640px]:col-auto">{s.next}</span>
            </HubLink>
          ))}
        </div>
      </div>
    </section>
  );
}
