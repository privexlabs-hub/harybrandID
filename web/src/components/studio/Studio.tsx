"use client";
/* eslint-disable @next/next/no-img-element -- previews are generated data: URLs and library PNG/SVG files */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ColorControl } from "@/components/studio/ColorControl";
import { asset } from "@/lib/assets";
import { ROUTES } from "@/lib/routes";
import { applyImage, hasImageSlot, previewSize, setSize, showGuides, svgDataUrl } from "@/lib/studio/compose";
import { downloadBlob, exportName } from "@/lib/studio/download";
import { createEngine, parseLogo, type Engine, type StudioTemplate } from "@/lib/studio/engine";
import { loadFonts } from "@/lib/studio/fonts";
import { readImage } from "@/lib/studio/image";
import { loadEdits, saveEdits, type Edits } from "@/lib/studio/storage";
import { CATS, deriveFields, filePath, nameOf, paramsOf, setPath, sizeOf, thumbPath, hum, type Path } from "./model";

const LOGO_SVG = "02_LOGO_VARIATIONS/01_HORIZONTAL/Charcoal/HARY_Logo_Horizontal_Charcoal_v01.svg";
const FALLBACK_THUMB = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 89.31" width="48" height="48"><path d="M19.1 89.31A50 50 0 1 1 80.9 89.31Z" fill="#171A19"/></svg>');
const mono = "font-mono text-[11px] uppercase tracking-[.06em] text-ash";
const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));

async function loadEngine(): Promise<Engine> {
  const [fonts, logoText] = await Promise.all([
    loadFonts(),
    fetch(asset(LOGO_SVG)).then((r) => { if (!r.ok) throw new Error("logo"); return r.text(); }),
  ]);
  return createEngine(fonts, parseLogo(logoText));
}

export function Studio() {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [status, setStatus] = useState("Loading fonts and templates…");
  const [edits, setEdits] = useState<Edits>({});
  const [imgs, setImgs] = useState<Record<string, string>>({});
  const [guides, setGuides] = useState(false);
  const [note, setNote] = useState("Edits save in this browser.");
  const [q, setQ] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const router = useRouter();
  const search = useSearchParams();
  const catParam = search.get("cat");
  const cat = CATS.some((c) => c[0] === catParam) ? (catParam as string) : "06";
  const tParam = search.get("t");

  useEffect(() => {
    let live = true;
    loadEngine()
      .then((e) => { if (!live) return; setEdits(loadEdits()); setEngine(e); })
      .catch((e) => { if (live) setStatus("Could not load the studio: " + errMsg(e)); });
    return () => { live = false; };
  }, []);

  const T = engine?.templates;
  const t: StudioTemplate | undefined = useMemo(() => {
    if (!T) return undefined;
    return T.find((x) => x.id === tParam) ?? T.find((x) => x.dir.startsWith(cat)) ?? T[0];
  }, [T, tParam, cat]);

  const go = useCallback((c: string, id: string) => {
    router.replace(`${ROUTES.studio}?cat=${encodeURIComponent(c)}&t=${encodeURIComponent(id)}`, { scroll: false });
  }, [router]);

  const P = useMemo(() => (t ? paramsOf(t, edits) : null), [t, edits]);
  const deferredP = useDeferredValue(P);
  const img = t ? imgs[t.id] : undefined;

  // Outlined SVG (text as paths), with the photo inserted: used for preview, PNG and PDF.
  const outlined = useMemo(() => (engine && t && deferredP && t.lib !== "m" ? applyImage(engine.render(t, deferredP, true), img) : ""), [engine, t, deferredP, img]);
  const previewUrl = useMemo(() => {
    if (!t) return "";
    if (t.lib === "m") return asset(t.dir + "/" + t.file + ".png");
    let svg = outlined;
    if (guides) svg = showGuides(svg);
    const [pw, ph] = previewSize(t, svg);
    return svgDataUrl(setSize(svg, pw, ph));
  }, [t, outlined, guides]);

  if (!engine || !T || !t || !P) {
    return (
      <Shell cats={CATS.map(([c, name]) => ({ c, name, n: "", active: false }))}>
        <div className="grid place-items-center px-6 py-20">
          <div className="flex flex-col items-center gap-4" role="status">
            <svg viewBox="0 0 100 89.31" width="56" height="50" aria-hidden="true"><path d="M19.1 89.31A50 50 0 1 1 80.9 89.31Z" fill="#171A19" /></svg>
            <span className="text-[16px]">{status}</span>
          </div>
        </div>
      </Shell>
    );
  }

  const cats = CATS.map(([c, name]) => ({ c, name, n: String(T.filter((x) => x.dir.startsWith(c)).length), active: cat === c }));
  const query = q.trim().toLowerCase();
  const list = T.filter((x) => (query ? (x.file + " " + x.use + " " + x.dir).toLowerCase().includes(query) : x.dir.startsWith(cat)));
  const gm = new Map<string, StudioTemplate[]>();
  list.forEach((x) => { const parts = x.dir.split("/"); const g = hum(parts[1] || parts[0]); gm.set(g, [...(gm.get(g) ?? []), x]); });

  const { fields, toggles, nums, colors } = deriveFields(t, P, engine.icons);
  const isArt = t.lib !== "doc" && t.lib !== "m", isDoc = t.lib === "doc", isMock = t.lib === "m", isPrint = t.lib === "p";
  const hasImage = isArt && hasImageSlot(outlined);

  const update = (path: Path, val: unknown) => { const e = setPath(t, edits, path, val); setEdits(e); saveEdits(e); };
  const run = (label: string, done: string, fn: () => Promise<void>) => { setNote(label); fn().then(() => setNote(done), (e) => setNote("Export failed: " + errMsg(e))); };
  const current = () => applyImage(engine.render(t, P, true), img);

  const dlPng = () => run("Exporting PNG…", "PNG downloaded.", async () => {
    const { exportPng } = await import("@/lib/studio/export-png");
    downloadBlob(await exportPng(t, current()), exportName(t.file, "png"));
  });
  const dlSvg = () => run("Exporting SVG…", "SVG downloaded. Install the brand fonts to edit it.", async () => {
    const { exportSvg } = await import("@/lib/studio/export-svg");
    downloadBlob(exportSvg(applyImage(engine.render(t, P, false), img)), exportName(t.file, "svg"));
  });
  const dlPdf = () => run("Exporting PDF…", "PDF downloaded.", async () => {
    if (t.lib !== "p") return;
    const { exportPdf } = await import("@/lib/studio/export-pdf");
    downloadBlob(await exportPdf({ W: t.W, H: t.H, b: t.b }, current()), exportName(t.file, "pdf"));
  });
  const dlDocx = () => run("Building Word file…", "Word file downloaded.", async () => {
    if (t.lib !== "doc") return;
    const { exportDocx } = await import("@/lib/studio/export-docx");
    downloadBlob(await exportDocx(engine, t.title, P), exportName(t.file, "docx"));
  });
  const onImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const id = t.id;
    readImage(f).then((url) => setImgs((m) => ({ ...m, [id]: url })), (err) => setNote(errMsg(err)));
  };
  const reset = () => {
    const e = { ...edits }; delete e[t.id];
    setImgs((m) => { const n = { ...m }; delete n[t.id]; return n; });
    setEdits(e); saveEdits(e); setResetKey((k) => k + 1); setNote("Template reset.");
  };

  return (
    <Shell cats={cats} onCat={(c) => { const f = T.find((x) => x.dir.startsWith(c)); setQ(""); if (f) go(c, f.id); }}>
      <div className="grid min-h-0 grid-cols-1 lg:grid-cols-[minmax(190px,260px)_minmax(0,1fr)_minmax(240px,320px)]">
        {/* Template list */}
        <aside className="flex min-h-0 flex-col border-b border-stone bg-white lg:max-h-[calc(100vh-52px)] lg:border-r lg:border-b-0" aria-label="Templates">
          <div className="flex gap-2 border-b border-mist p-[14px]">
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); if (e.target.value) setListOpen(true); }}
              placeholder="Search templates"
              aria-label="Search templates"
              className="w-full border border-stone bg-ivory px-3 py-[10px] text-[14px] outline-none"
            />
            <button
              type="button"
              className="shrink-0 cursor-pointer border border-charcoal bg-white px-3 text-[13px] lg:hidden"
              aria-expanded={listOpen}
              aria-controls="studio-template-list"
              onClick={() => setListOpen((o) => !o)}
            >
              {listOpen ? "Hide list" : `List · ${list.length}`}
            </button>
          </div>
          <div id="studio-template-list" className={`${listOpen ? "block" : "hidden"} max-h-[55vh] flex-1 overflow-y-auto pt-[6px] pb-6 lg:block lg:max-h-none`}>
            {[...gm.entries()].map(([name, items]) => (
              <div key={name} className="flex flex-col">
                <span className={`px-[14px] pt-[14px] pb-[6px] ${mono}`}>{name} · {items.length}</span>
                {items.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    aria-current={x.id === t.id ? "true" : undefined}
                    onClick={() => { go(cat, x.id); setListOpen(false); }}
                    className={`grid cursor-pointer grid-cols-[48px_minmax(0,1fr)] items-center gap-[10px] border-0 px-[14px] py-[7px] text-left text-charcoal hover:bg-mist ${x.id === t.id ? "bg-mist" : "bg-transparent"}`}
                  >
                    <span className="grid h-12 w-12 place-items-center overflow-hidden bg-mist">
                      <img src={asset(thumbPath(x))} alt="" loading="lazy" width={48} height={48} className="block h-12 w-12 object-contain"
                        onError={(e) => { if (e.currentTarget.src !== FALLBACK_THUMB) e.currentTarget.src = FALLBACK_THUMB; }} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-[2px]">
                      <span className="text-[13px] leading-[1.3] font-medium">{nameOf(x)}</span>
                      <span className="font-mono text-[10px] text-ash">{sizeOf(x)}{edits[x.id] ? " · edited" : ""}</span>
                    </span>
                  </button>
                ))}
              </div>
            ))}
            {list.length === 0 && <p className="px-[14px] py-4 text-[13px] text-ash">No templates match.</p>}
          </div>
        </aside>

        {/* Preview */}
        <main className="flex min-w-0 flex-col lg:max-h-[calc(100vh-52px)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone px-5 py-3">
            <div className="flex min-w-0 flex-col gap-[2px]">
              <h1 className="m-0 text-[18px] font-semibold tracking-[-.01em]">{nameOf(t)}</h1>
              <span className="font-mono text-[11px] break-all text-ash">{filePath(t)}</span>
            </div>
            {isArt && (
              <button
                type="button"
                aria-pressed={guides}
                onClick={() => setGuides((g) => !g)}
                className={`cursor-pointer border border-charcoal px-3 py-[7px] text-[13px] ${guides ? "bg-charcoal text-ivory" : "bg-white text-charcoal"}`}
              >
                Safe zones
              </button>
            )}
          </div>
          <div className="grid min-h-[260px] flex-1 place-items-center overflow-auto bg-desk p-4 sm:p-7">
            {previewUrl && (
              <img
                src={previewUrl}
                alt={`Preview of ${nameOf(t)}`}
                className="block h-auto max-h-[70vh] w-auto max-w-full bg-white shadow-[0_0_0_1px_#D9D6CE] lg:max-h-[calc(100vh-190px)]"
              />
            )}
          </div>
          <div className="border-t border-stone px-5 py-[10px] text-[13px] text-graphite">{t.use} · {sizeOf(t)}</div>
        </main>

        {/* Controls */}
        <aside className="flex min-h-0 flex-col border-t border-stone bg-white lg:max-h-[calc(100vh-52px)] lg:border-t-0 lg:border-l" aria-label="Edit template">
          <div className="flex flex-1 flex-col gap-[14px] overflow-y-auto p-[18px]">
            <span className={mono}>Content</span>
            {fields.map((f) => (
              <label key={f.key} className="flex flex-col gap-[6px]">
                <span className="text-[12px] font-medium text-graphite">{f.label}</span>
                <textarea
                  value={f.v}
                  rows={f.rows}
                  onChange={(e) => update(f.path, e.target.value)}
                  className="w-full resize-y border border-stone bg-ivory px-[10px] py-[9px] text-[14px] leading-[1.4] text-charcoal outline-none"
                />
              </label>
            ))}
            {isArt && colors.length > 0 && (
              <>
                <span className={`mt-[6px] ${mono}`}>Colours</span>
                <span className="-mt-[8px] text-[12px] leading-[1.5] text-ash">Pick a preset or paste any colour code. Leave on default to keep the approved design.</span>
                {colors.map((f) => (
                  <ColorControl key={`${t.id}:${f.key}:${resetKey}`} k={f.key} label={f.label} v={f.v} dark={f.dark} onChange={(hex) => update([f.key], hex)} />
                ))}
              </>
            )}
            {toggles.length > 0 && (
              <>
                <span className={`mt-[6px] ${mono}`}>Options</span>
                {toggles.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    role="switch"
                    aria-checked={f.v}
                    onClick={() => update([f.key], !f.v)}
                    className="flex cursor-pointer items-center justify-between border border-stone bg-white px-[10px] py-[9px] text-[14px] text-charcoal"
                  >
                    <span>{f.label}</span>
                    <span className={`px-2 py-[2px] font-mono text-[12px] ${f.v ? "bg-charcoal text-ivory" : "bg-mist text-graphite"}`}>{f.v ? "On" : "Off"}</span>
                  </button>
                ))}
              </>
            )}
            {nums.length > 0 && (
              <>
                <span className={`mt-[6px] ${mono}`}>Layout</span>
                {nums.map((f) => (
                  <label key={`${t.id}:${f.key}:${resetKey}`} className="grid grid-cols-[1fr_90px] items-center gap-[10px]">
                    <span className="text-[13px] text-graphite">{f.label}</span>
                    <input
                      type="number"
                      defaultValue={f.v}
                      onChange={(e) => { const n = parseFloat(e.target.value); if (!isNaN(n)) update([f.key], n); }}
                      className="border border-stone bg-ivory px-2 py-[7px] font-mono text-[14px] outline-none"
                    />
                  </label>
                ))}
              </>
            )}
            {hasImage && (
              <>
                <span className={`mt-[6px] ${mono}`}>Image</span>
                <label className="flex cursor-pointer items-center justify-center border border-dashed border-dash bg-ivory p-[14px] text-[14px] focus-within:outline-2 focus-within:outline-charcoal">
                  {img ? "Replace photo" : "Choose a photo"}
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onImage} className="sr-only" />
                </label>
                <span className="text-[12px] leading-[1.5] text-ash">Photographs only, from the approved brief. The image is cropped to fill the placeholder.</span>
              </>
            )}
          </div>
          <div className="flex flex-col gap-2 border-t border-stone px-[18px] py-[14px]">
            <span className={mono}>Download</span>
            {isArt && (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={dlPng} className="cursor-pointer border-0 bg-charcoal p-[11px] text-[14px] font-medium text-ivory hover:bg-sb-hover">PNG</button>
                <button type="button" onClick={dlSvg} className="cursor-pointer border border-charcoal bg-white p-[11px] text-[14px] font-medium text-charcoal">Editable SVG</button>
              </div>
            )}
            {isDoc && (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={dlDocx} className="cursor-pointer border-0 bg-charcoal p-[11px] text-[14px] font-medium text-ivory hover:bg-sb-hover">Word (.docx)</button>
                <button type="button" onClick={dlPng} className="cursor-pointer border border-charcoal bg-white p-[11px] text-[14px] font-medium text-charcoal">Preview PNG</button>
              </div>
            )}
            {isMock && (
              <>
                <a href={asset(t.dir + "/" + t.file + ".png")} download={t.file + ".png"} className="block bg-charcoal p-[11px] text-center text-[14px] font-medium text-ivory no-underline hover:text-ivory">Download mockup PNG</a>
                <span className="text-[12px] leading-[1.5] text-ash">Mockups are for presentation only and can&apos;t be edited here. Edit the production template, then update the mockup from 07_MOCKUP_SOURCE_FILES.</span>
              </>
            )}
            {isPrint && (
              <button type="button" onClick={dlPdf} className="cursor-pointer border border-charcoal bg-white p-[11px] text-[14px] font-medium text-charcoal">Print PDF · bleed + crop marks</button>
            )}
            <div className="mt-[2px] flex items-center justify-between gap-2">
              <span className="text-[12px] text-ash" role="status" aria-live="polite">{note}</span>
              <button type="button" onClick={reset} className="cursor-pointer border-0 bg-transparent p-0 text-[12px] text-graphite underline">Reset</button>
            </div>
          </div>
        </aside>
      </div>
    </Shell>
  );
}

function Shell({ cats, onCat, children }: { cats: { c: string; name: string; n: string; active: boolean }[]; onCat?: (c: string) => void; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] bg-ivory text-charcoal">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-charcoal px-4 py-[14px] text-ivory sm:px-6">
        <div className="flex items-center gap-[14px]">
          <Logo config="horizontal" colour="Ivory" style={{ height: 22, width: "auto" }} />
          <span className="font-mono text-[12px] tracking-[.06em] text-label-dark uppercase">Brand Studio</span>
        </div>
        <nav className="flex flex-wrap gap-1" aria-label="Template categories">
          {cats.map((c) => (
            <button
              key={c.c}
              type="button"
              aria-pressed={c.active}
              disabled={!onCat}
              onClick={() => onCat?.(c.c)}
              className={`cursor-pointer border-0 px-[14px] py-2 text-[14px] font-medium ${c.active ? "bg-ivory text-charcoal" : "bg-transparent text-ivory"}`}
            >
              {c.name} <span className="font-mono text-[11px] opacity-70">{c.n}</span>
            </button>
          ))}
        </nav>
        <Link href={ROUTES.hub} className="text-[14px] text-ivory underline underline-offset-[3px] hover:text-label-dark">Brand hub →</Link>
      </header>
      {children}
    </div>
  );
}
