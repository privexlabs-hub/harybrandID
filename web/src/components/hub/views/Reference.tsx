"use client";
/* eslint-disable @next/next/no-img-element -- library SVGs are served as-is */
import Link from "next/link";
import { useId, useState } from "react";
import { asset, basename } from "@/lib/assets";
import { routeForTemplate } from "@/lib/routes";
import { GroundedSymbol, SYMBOL_PATH, SYMBOL_VIEWBOX } from "@/components/brand/Symbol";
import { logoPath, type LogoColour, type LogoConfig } from "@/components/brand/Logo";
import {
  HUB_SW,
  HUB_TYPE,
  ICONS,
  LAYOUT,
  NEVERS,
  NOT_USED,
  PAIRS,
  SW_GROUPS,
  onColour,
  rgbOf,
  type TypeStyleKey,
} from "@/data/hub/content";
import { useHubCopy } from "../useHubCopy";
import { HubLink, K, RuleHeading } from "../ui";

const CFGS: { l: string; v: LogoConfig }[] = [
  { l: "Horizontal", v: "horizontal" },
  { l: "Stacked", v: "stacked" },
  { l: "Symbol", v: "symbol" },
];
const COLS: LogoColour[] = ["Charcoal", "Ivory", "Black", "White"];
const MASTER = "01_PRIMARY_LOGO/01_MASTER_LOGO/";
const GUIDELINES = routeForTemplate("HARY_Brand_Guidelines.dc.html");
const VISUAL_GUIDE = routeForTemplate("HARY_Visual_Element_Guidelines.dc.html");

function Segmented<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: { l: string; v: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className={K.label}>{label}</span>
      <div className="flex flex-wrap border border-charcoal" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = o.v === value;
          return (
            <button
              key={o.v}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.v)}
              className="h-[38px] cursor-pointer border-0 px-4 text-[14px] font-medium"
              style={{ background: on ? "#171A19" : "#FFFFFF", color: on ? "#F3F1EB" : "#171A19" }}
            >
              {o.l}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LogoView() {
  const copy = useHubCopy();
  const [cfg, setCfg] = useState<LogoConfig>("horizontal");
  const [col, setCol] = useState<LogoColour>("Charcoal");
  const svg = logoPath(cfg, col, "svg");
  const png = logoPath(cfg, col, "png");
  const bg = col === "Ivory" || col === "White" ? "#171A19" : "#F3F1EB";
  const w = cfg === "horizontal" ? "420px" : cfg === "stacked" ? "200px" : "150px";
  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3.5">
        <div data-noprint className="flex flex-wrap items-end gap-6">
          <Segmented label="Configuration" options={CFGS} value={cfg} onChange={setCfg} />
          <Segmented label="Colour" options={COLS.map((c) => ({ l: c, v: c }))} value={col} onChange={setCol} />
        </div>
        <div className="grid min-h-[clamp(260px,38vw,420px)] place-items-center border border-stone p-10" style={{ background: bg }}>
          <img src={asset(svg)} alt={`Hary logo, ${cfg}, ${col}`} className="block h-auto max-w-full" style={{ width: w }} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => copy(svg, "file path")}
            title="Copy path"
            className="cursor-pointer border-0 bg-transparent p-0 text-left font-mono text-[12px] break-all text-graphite"
          >
            {svg} ⧉
          </button>
          <div data-noprint className="flex flex-wrap gap-2">
            <a href={asset(svg)} download={basename(svg)} className="inline-flex h-10 items-center bg-charcoal px-4 text-[14px] font-medium text-ivory no-underline">Download SVG</a>
            <a href={asset(png)} download={basename(png)} className="inline-flex h-10 items-center border border-charcoal bg-transparent px-4 text-[14px] font-medium text-charcoal no-underline">Download PNG · 1600 px</a>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-5 bg-charcoal p-6 text-ivory">
        <div className="flex flex-col gap-1">
          <span className={K.labelDark}>Definitive master · never overwrite</span>
          <span className="font-mono text-[13px] break-all">01_PRIMARY_LOGO/01_MASTER_LOGO</span>
        </div>
        <div data-noprint className="flex flex-wrap gap-2">
          <a href={asset(MASTER + "HARY_Logo_Primary_Charcoal_MASTER_FINAL.svg")} download="HARY_Logo_Primary_Charcoal_MASTER_FINAL.svg" className="inline-flex h-10 items-center bg-ivory px-4 text-[14px] font-medium text-charcoal no-underline">Master logo SVG</a>
          <a href={asset(MASTER + "HARY_Symbol_Charcoal_MASTER_FINAL.svg")} download="HARY_Symbol_Charcoal_MASTER_FINAL.svg" className="inline-flex h-10 items-center border border-ivory bg-transparent px-4 text-[14px] font-medium text-ivory no-underline">Master symbol SVG</a>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-px border border-stone bg-stone">
        {[
          ["Construction", "Circle of diameter D. Flat = 0.618 D. Cut 0.786 r below the centre. Height = 0.893 × width. Sharp corners."],
          ["Lockup", "The symbol's base sits on the baseline. It is 4% taller than the h so the curve looks equal in height."],
          ["Clear space", "X = half the symbol height on all sides. The PNG exports already include it."],
          ["Minimum size", "Horizontal: 20 mm / 72 px wide. Symbol: 4 mm / 12 px wide. No small-size variant is needed."],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-2.5 bg-white p-[22px]">
            <span className={K.label}>{k}</span>
            <span className="text-[14px] leading-[1.6]">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <span className={K.h2}>Never</span>
        <Nevers />
        {GUIDELINES && <Link href={GUIDELINES} className="prose-link self-start text-[14px]">See every rule in the brand guidelines →</Link>}
      </div>
    </section>
  );
}

export function Nevers() {
  return (
    <div className="flex flex-wrap gap-2">
      {NEVERS.map((n) => (
        <span key={n} className="border border-stone bg-white px-3 py-2 text-[14px]">{n}</span>
      ))}
    </div>
  );
}

export function PaletteView() {
  const copy = useHubCopy();
  return (
    <section className="flex flex-col gap-11">
      {SW_GROUPS.map((g) => (
        <div key={g.t} className="flex flex-col gap-3.5">
          <RuleHeading title={g.t} note={g.d} />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-3">
            {HUB_SW.filter((x) => x.g === g.g).map((x) => {
              const rgb = rgbOf(x.hex);
              const vals = [
                { k: "HEX", v: x.hex, c: x.hex },
                { k: "RGB", v: rgb, c: "rgb(" + rgb.split(" ").join(", ") + ")" },
                { k: "CMYK", v: x.cmyk || "Screen only", c: x.cmyk || "Screen only" },
              ];
              return (
                <div key={x.n} className="flex flex-col border border-stone bg-white">
                  <button
                    type="button"
                    onClick={() => copy(x.hex, x.n + " " + x.hex)}
                    title="Copy HEX"
                    className="flex h-[140px] cursor-pointer items-end justify-between border-0 border-b border-mist p-3.5 text-[15px] font-medium"
                    style={{ background: x.hex, color: onColour(x.n) }}
                  >
                    <span>{x.n}</span>
                    <span className="font-mono text-[11px]">Copy ⧉</span>
                  </button>
                  <div className="flex flex-col gap-0.5 p-3.5">
                    <span className="pb-2 text-[13px] leading-[1.45] text-graphite">{x.role}</span>
                    {vals.map((v) => (
                      <button
                        key={v.k}
                        type="button"
                        onClick={() => copy(v.c)}
                        className="flex cursor-pointer justify-between gap-2.5 border-0 border-t border-mist bg-transparent py-[7px] text-left font-mono text-[12px] text-charcoal hover:text-slate"
                      >
                        <span className="text-ash">{v.k}</span>
                        <span>{v.v}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex flex-col gap-3">
        <span className={K.h2}>Proportion</span>
        <div className="grid h-14 grid-cols-[70fr_25fr_5fr] border border-stone">
          <div className="flex items-center bg-ivory px-3.5 text-[13px]">Ivory + White · 70%</div>
          <div className="flex items-center bg-charcoal px-3.5 text-[13px] text-ivory">Charcoal · 25%</div>
          <div className="bg-slate" />
        </div>
        <span className="text-[13px] text-ash">Slate 5% at most. No gold, no gradients, no tints of the logo colour.</span>
      </div>
      <div className="flex flex-col gap-3">
        <span className={K.h2}>Approved pairings</span>
        <div className={K.rowList}>
          {PAIRS.map((p) => (
            <div key={p.fgN + p.bgN} className="grid grid-cols-[96px_minmax(0,1fr)_90px_96px] items-center gap-4 border-b border-stone py-2.5 text-[14px]">
              <div className="grid h-10 place-items-center border border-mist text-[18px] font-semibold" style={{ background: p.bg, color: p.fg }}>Aa</div>
              <span>{p.fgN} on {p.bgN} · <span className="text-ash">{p.use}</span></span>
              <span className="font-mono text-[12px]">{p.r}</span>
              <span className={`${K.chip} text-center`} style={{ background: p.chipBg, color: p.chipFg }}>{p.ok}</span>
            </div>
          ))}
        </div>
        <span className="text-[13px] text-ash">CMYK values are screen conversions. Proof on press; Pantone references will be matched from physical swatches.</span>
      </div>
    </section>
  );
}

const TYPE_ROWS: { k: TypeStyleKey; spec: string; cls: string; text: string }[] = [
  { k: "display", spec: "DISPLAY · 600 · 64 px / 34 pt · −3.5% · 0.95", cls: "text-[clamp(40px,5vw,64px)] font-semibold tracking-[-.035em] leading-[.95]", text: "Clear decisions" },
  { k: "heading", spec: "HEADING · 500 · 40 px / 20 pt · −2.5% · 1.1", cls: "text-[clamp(28px,3.4vw,40px)] font-medium tracking-[-.025em] leading-[1.1]", text: "Know what matters first" },
  { k: "subhead", spec: "SUBHEAD · 500 · 22 px / 13 pt · −1% · 1.3", cls: "text-[22px] font-medium tracking-[-.01em] leading-[1.3]", text: "Three options, one recommendation" },
  { k: "body", spec: "BODY · 400 · 16 px / 10.5 pt · 0 · 1.5", cls: "text-[16px] leading-[1.5] max-w-[60ch]", text: "We look at how your business runs today, find the two or three changes that matter, and help you make them work." },
  { k: "label", spec: "LABEL · MONO 400 · 12 px / 8.5 pt · +6% · CAPS", cls: "font-mono text-[12px] tracking-[.06em] uppercase", text: "Step 02 · Evaluate options" },
];

export function TypeView() {
  const copy = useHubCopy();
  return (
    <section className="flex flex-col gap-11">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-3">
        <div className="flex flex-col gap-4 border border-stone bg-white p-7">
          <span className={K.label}>Primary · everything</span>
          <span className="text-[96px] leading-[.85] font-semibold tracking-[-.04em]">Aa</span>
          <span className="text-[24px] font-medium tracking-[-.015em]">Instrument Sans</span>
          <div className="flex flex-col gap-1 text-[18px]">
            <span className="font-normal">Regular 400 · body</span>
            <span className="font-medium">Medium 500 · headings</span>
            <span className="font-semibold">SemiBold 600 · display, wordmark</span>
          </div>
          <span className="text-[13px] leading-[1.5] text-ash">SIL Open Font License 1.1. Free for commercial use.</span>
        </div>
        <div className="flex flex-col gap-4 border border-stone bg-white p-7">
          <span className={K.label}>Utility · labels and figures</span>
          <span className="font-mono text-[72px] leading-[.95]">Aa</span>
          <span className="font-mono text-[22px]">JetBrains Mono</span>
          <div className="flex flex-col gap-1 font-mono text-[15px]">
            <span>0123456789 · HRY-0001</span>
            <span className="text-[13px] tracking-[.06em] uppercase">Step 02 · Evaluate</span>
          </div>
          <span className="text-[13px] leading-[1.5] text-ash">Never for headlines or body text.</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <RuleHeading title="Hierarchy" note="Web size / print size · tracking · leading" />
        {TYPE_ROWS.map((r) => (
          <div key={r.k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-stone py-4">
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="font-mono text-[11px] text-ash">{r.spec}</span>
              <span className={r.cls}>{r.text}</span>
            </div>
            <button type="button" onClick={() => copy(HUB_TYPE[r.k], r.k + " style")} className="h-[34px] cursor-pointer border border-stone bg-white px-3 text-[13px]">
              Copy CSS
            </button>
          </div>
        ))}
        <span className="pt-1 text-[13px] text-ash">Sentence case everywhere. Left aligned, never justified. Fallback: Helvetica Neue, Arial.</span>
      </div>
    </section>
  );
}

const VE = "05_BRAND_VISUAL_ELEMENTS/";

function SymbolFrameDemo() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clip = `hub-sf-${id}`;
  return (
    <svg viewBox={SYMBOL_VIEWBOX} style={{ width: 150, height: "auto" }} role="img" aria-label="Symbol Frame holding a photograph">
      <defs>
        <clipPath id={clip}><path d={SYMBOL_PATH} /></clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="100" height="89.31" fill="#B9BCB8" />
        <rect y="56" width="100" height="34" fill="#9EA39F" />
      </g>
      <text x="50" y="46" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="5" fill="#171A19">PHOTOGRAPH</text>
    </svg>
  );
}

const dl = (path: string) => ({ href: asset(path), download: basename(path) });

export function StyleView() {
  return (
    <section className="flex flex-col gap-11">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-3">
        <div className="flex flex-col border border-stone bg-white">
          <div className="flex min-h-[240px] flex-col justify-end bg-ivory p-8">
            <span className="text-[34px] leading-none font-semibold tracking-[-.035em]">Fewer tools.<br />Better results.</span>
            <div className="mt-3.5 h-1 w-[62%] bg-charcoal" />
          </div>
          <div className="flex flex-col gap-2.5 p-[22px]">
            <span className="text-[19px] font-medium">The Ground Line</span>
            <span className="text-[14px] leading-[1.55] text-graphite">The symbol&apos;s flat becomes a solid rule that gives a headline something to stand on. It is 1/12 of the cap height thick and sits under the text. Use one per layout.</span>
            <a {...dl(VE + "02_GRAPHIC_SHAPES/Primary_Shapes/HARY_Shape_GroundLine_v01.svg")} data-noprint className="prose-link self-start text-[14px]">Download SVG</a>
          </div>
        </div>
        <div className="flex flex-col border border-stone bg-white">
          <div className="relative flex min-h-[240px] items-end overflow-hidden bg-charcoal p-8">
            <GroundedSymbol fill="#F3F1EB" style={{ position: "absolute", right: -60, top: -40, width: 300, height: "auto" }} />
            <img src={asset(logoPath("horizontal", "Ivory"))} alt="" className="relative h-6 w-auto" />
          </div>
          <div className="flex flex-col gap-2.5 p-[22px]">
            <span className="text-[19px] font-medium">The Crop</span>
            <span className="text-[14px] leading-[1.55] text-graphite">At large scale the symbol can run off the edge, but the arc and the flat must both stay visible. Use one per surface.</span>
            <div data-noprint className="flex gap-4 text-[14px]">
              <a {...dl(VE + "02_GRAPHIC_SHAPES/Background_Elements/HARY_Shape_CropBleed_Charcoal_v01.svg")} className="prose-link">Download light</a>
              <a {...dl(VE + "02_GRAPHIC_SHAPES/Background_Elements/HARY_Shape_CropBleed_Ivory_v01.svg")} className="prose-link">Download dark</a>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-3">
        <div className="flex flex-col border border-stone bg-white">
          <div className="grid min-h-[240px] place-items-center bg-ivory p-8"><SymbolFrameDemo /></div>
          <div className="flex flex-col gap-2.5 p-[22px]">
            <span className="text-[19px] font-medium">The Symbol Frame</span>
            <span className="text-[14px] leading-[1.55] text-graphite">The silhouette used as a window for one photograph. Use it for photographs only, never flat colour, and never next to the symbol at a similar size.</span>
            <a {...dl(VE + "02_GRAPHIC_SHAPES/Supporting_Shapes/HARY_Shape_SymbolFrame_Mask_v01.svg")} data-noprint className="prose-link self-start text-[14px]">Download mask SVG</a>
          </div>
        </div>
        <div className="flex flex-col border border-stone bg-white">
          <div className="grid min-h-[240px] grid-cols-5 content-center gap-2 bg-ivory p-7">
            {ICONS.map((i) => (
              <a key={i.file} href={asset(i.src)} download={i.file} title={i.n} aria-label={`Download ${i.n} icon`} className="grid aspect-square place-items-center border border-mist bg-white hover:border-charcoal">
                <img src={asset(i.src)} alt={i.n} className="block h-6 w-6" />
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 p-[22px]">
            <span className="text-[19px] font-medium">Line icons</span>
            <span className="text-[14px] leading-[1.55] text-graphite">20 functional icons on a 24 px grid with a 1.5 stroke and sharp corners. Click an icon to download it. Social icons always come from the platform&apos;s official files.</span>
            <div data-noprint className="flex gap-4 text-[14px]">
              <a {...dl(VE + "03_ICONOGRAPHY/Primary_Icon_Set/HARY_Icon_Sprite_v01.svg")} className="prose-link">Download sprite</a>
              <HubLink id="s05" className="prose-link">All files</HubLink>
            </div>
          </div>
        </div>
      </div>
      {VISUAL_GUIDE && (
        <Link href={VISUAL_GUIDE} className="flex flex-wrap items-center justify-between gap-4 bg-charcoal px-6 py-[22px] text-ivory no-underline hover:bg-sb-hover">
          <span className="flex flex-col gap-1">
            <span className={K.labelDark}>05 Brand visual elements</span>
            <span className="text-[18px] font-medium">Visual element guidelines: usage rules and the one-sheet reference</span>
          </span>
          <span className="text-[14px]">Open →</span>
        </Link>
      )}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-10">
        <div className="flex flex-col gap-3">
          <span className={K.h2}>Layout principles</span>
          <div className={K.rowList}>{LAYOUT.map((l) => <span key={l} className="border-b border-stone py-3 text-[15px] leading-[1.5]">{l}</span>)}</div>
        </div>
        <div className="flex flex-col gap-3">
          <span className={K.h2}>Not used</span>
          <div className={K.rowList}>{NOT_USED.map((l) => <span key={l} className="border-b border-stone py-3 text-[15px] leading-[1.5] text-ash">{l}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
