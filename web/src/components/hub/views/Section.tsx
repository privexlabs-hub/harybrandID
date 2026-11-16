import Link from "next/link";
import { routeForTemplate } from "@/lib/routes";
import { filesInSection, type Asset, type Section } from "@/data/hub/assets";
import { HUB_CST } from "@/data/hub/content";
import { fileInfo } from "@/data/hub/files";
import { HubCopyButton } from "../useHubCopy";
import { FileActionLink, FileThumb, K, RuleHeading, StatusChip } from "../ui";

export function SectionView({ sec }: { sec: Section }) {
  const fs = filesInSection(sec);
  const gm: Record<string, Asset[]> = {};
  for (const a of fs) {
    const rel = a.p.slice(sec.k.length + 1).split("/");
    rel.pop();
    const key = rel.join("/") || "(folder root)";
    (gm[key] ??= []).push(a);
  }
  const groups = Object.keys(gm).sort().map((k) => ({ path: k, files: gm[k].map(fileInfo) }));
  const tpls = fs
    .filter((a) => a.f === "TEMPLATE")
    .map((a) => ({
      key: a.p,
      href: routeForTemplate(a.p),
      title: (a.p.split("/").pop() ?? a.p).replace("HARY_", "").replace(".dc.html", "").replace(/_/g, " "),
      use: a.u,
    }));
  const tplInner = (t: (typeof tpls)[number]) => (
    <>
      <span className={K.labelDark}>{t.href ? "Editable template" : "Archived"}</span>
      <span className="text-[19px] font-medium">{t.title}</span>
      <span className="text-[14px] leading-[1.5] text-desk">{t.use}</span>
      {t.href && <span className="mt-1.5 text-[14px]">Open template →</span>}
    </>
  );

  return (
    <section className="flex flex-col gap-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3">
        <div className="flex flex-col gap-2.5 border border-stone bg-white p-5">
          <span className={K.label}>Status</span>
          <StatusChip st={HUB_CST[sec.s]} className="self-start px-[9px]! py-1! text-[12px]!" />
          <span className="text-[14px] text-graphite">{fs.length} files in this folder</span>
        </div>
        <div className="flex flex-col gap-2.5 border border-stone bg-white p-5 min-[560px]:col-span-2">
          <span className={K.label}>Next action</span>
          <span className="text-[16px] leading-[1.5] [overflow-wrap:anywhere]">{sec.next}</span>
        </div>
      </div>

      {tpls.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
          {tpls.map((t) =>
            t.href ? (
              <Link key={t.key} href={t.href} className="flex flex-col gap-2.5 bg-charcoal p-6 text-ivory no-underline hover:bg-sb-hover">{tplInner(t)}</Link>
            ) : (
              <div key={t.key} className="flex flex-col gap-2.5 bg-charcoal p-6 text-ivory opacity-80">{tplInner(t)}</div>
            ),
          )}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <span className={K.h2}>Coverage</span>
        <div className={K.rowList}>
          {sec.cov.map((c) => (
            <div key={c.l} className="grid grid-cols-[minmax(0,1.2fr)_92px_minmax(0,1fr)] items-baseline gap-4 border-b border-stone py-3 text-[15px] leading-[1.45]">
              <span>{c.l}</span>
              <StatusChip st={HUB_CST[c.s]} className="justify-self-start" />
              <span className="text-[14px] text-ash">{c.note}</span>
            </div>
          ))}
        </div>
      </div>

      {groups.map((g) => (
        <div key={g.path} className="flex flex-col gap-3">
          <RuleHeading
            title={<span className="font-mono text-[13px] font-medium tracking-normal break-all">{g.path}</span>}
            note={<span className="text-[13px]">{g.files.length} files</span>}
          />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-3">
            {g.files.map((f) => (
              <div key={f.path} className="flex flex-col border border-stone bg-white">
                <div className="border-b border-mist">
                  <FileThumb file={f} w="100%" h={130} imgMax={["72%", "64%"]} fmtSize={13} border={false} />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3.5">
                  <span className="font-mono text-[11.5px] leading-[1.45] break-all">{f.name}</span>
                  <span className="text-[13px] leading-[1.45] text-graphite">{f.use}</span>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="border border-stone px-1.5 py-0.5 font-mono text-[10px]">{f.f}</span>
                    <span className="border border-stone px-1.5 py-0.5 font-mono text-[10px]" style={{ background: f.st.bg, color: f.st.fg }}>{f.st.l}</span>
                  </div>
                  <div data-noprint className="mt-auto flex gap-1.5 pt-1.5">
                    <FileActionLink action={f.action} className="inline-flex h-[34px] flex-1 items-center justify-center bg-charcoal text-[13px] font-medium text-ivory no-underline" />
                    <HubCopyButton text={f.path} label="file path" title="Copy path" className="h-[34px] border border-stone bg-white px-2.5 text-[13px]">
                      <span aria-hidden>⧉</span>
                      <span className="sr-only">Copy path</span>
                    </HubCopyButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
