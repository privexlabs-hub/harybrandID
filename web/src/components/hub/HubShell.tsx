"use client";
/* eslint-disable @next/next/no-img-element -- library SVGs are served as-is */
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { asset, basename } from "@/lib/assets";
import { ROUTES, routeForTemplate } from "@/lib/routes";
import { useTweaks } from "@/lib/useTweaks";
import { ToastProvider } from "@/components/ui/Toast";
import { TweaksPanel } from "@/components/ui/TweaksPanel";
import { logoPath } from "@/components/brand/Logo";
import { HUB_ACTIONS, type HubAction } from "@/data/hub/content";
import { ALL_PAGES, findPage, isHubPageId, pageMeta } from "@/data/hub/pages";
import { Sidebar, type SidebarTheme } from "./Sidebar";
import { SearchResults } from "./SearchResults";
import { useHubCopy } from "./useHubCopy";

type SearchApi = { q: string; setQuery: (v: string, opts?: { refocus?: boolean }) => void };
const SearchCtx = createContext<SearchApi | null>(null);

/** Global hub search (the original `q`), for inputs inside page content such as the home hero. */
export function useHubSearch(): SearchApi {
  const v = useContext(SearchCtx);
  if (!v) throw new Error("useHubSearch must be used inside <HubShell>");
  return v;
}

/** Reads ?q= (useSearchParams needs a Suspense boundary in a static export). */
function QuerySync({ onParam }: { onParam: (q: string) => void }) {
  const q = useSearchParams().get("q") ?? "";
  useEffect(() => onParam(q), [q, onParam]);
  return null;
}

/** Old links like /#/logo or HARY_Brand_Hub.dc.html#/s05 land on the real route. */
function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const id = window.location.hash.replace(/^#\/?/, "");
    if (id && id !== "home" && findPage(id)) router.replace(ROUTES.hubPage(id));
  }, [router]);
  return null;
}

const normalise = (p: string) => p.replace(/\/+$/, "") || "/";
function idFromPath(pathname: string | null): string | null {
  if (!pathname) return null;
  const p = normalise(pathname);
  if (p === "/") return "home";
  const m = p.match(/^\/hub\/([^/]+)$/);
  return m && findPage(m[1]) ? m[1] : null;
}

export function HubShell({ pageId, children }: { pageId: string; children: ReactNode }) {
  return (
    <ToastProvider>
      <ShellInner pageId={pageId}>{children}</ShellInner>
    </ToastProvider>
  );
}

function ShellInner({ pageId, children }: { pageId: string; children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [tweaks, setTweak] = useTweaks("hub", { sidebarTheme: "dark" });
  const theme: SidebarTheme = tweaks.sidebarTheme === "light" ? "light" : "dark";

  // --- search (?q=) ---
  const [q, setQ] = useState("");
  const pending = useRef<string[]>([]);
  const refocus = useRef(false);
  const sideInput = useRef<HTMLInputElement>(null);
  const resultsInput = useRef<HTMLInputElement>(null);

  const onParam = useCallback((v: string) => {
    const i = pending.current.indexOf(v);
    if (i >= 0) {
      pending.current.splice(0, i + 1);
      return;
    }
    pending.current = [];
    setQ(v);
  }, []);

  const setQuery = useCallback(
    (v: string, opts?: { refocus?: boolean }) => {
      setQ(v);
      if (opts?.refocus) refocus.current = true;
      pending.current.push(v);
      const path = window.location.pathname;
      router.replace(v ? `${path}?q=${encodeURIComponent(v)}` : path, { scroll: false });
    },
    [router],
  );
  const clearQ = useCallback(() => setQ(""), []);

  // When the home hero box unmounts on the first keystroke, keep typing in the visible search box.
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    const el = [sideInput.current, resultsInput.current].find((x) => x && x.offsetParent !== null);
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [q]);

  // --- drawer (below 960 px) ---
  const [menu, setMenu] = useState(false);
  const aside = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback((restoreFocus: boolean) => {
    setMenu(false);
    if (restoreFocus) menuBtn.current?.focus();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const first = aside.current?.querySelector<HTMLElement>("a, button, input");
    (first ?? aside.current)?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu, closeMenu]);
  const trapFocus = (e: KeyboardEvent<HTMLElement>) => {
    if (!menu || e.key !== "Tab" || !aside.current) return;
    const els = Array.from(aside.current.querySelectorAll<HTMLElement>("a, button, input"));
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const searching = q.trim().length > 0;
  const currentId = idFromPath(pathname) ?? pageId;
  const page = findPage(currentId) ?? ALL_PAGES[0];
  const meta = searching
    ? { crumb: "Search", title: `Results for "${q.trim()}"`, lead: "Pages and files that match. Clear the search box to go back." }
    : pageMeta(page);
  const actions = !searching && isHubPageId(page.id) ? (HUB_ACTIONS[page.id] ?? []) : [];

  const i = ALL_PAGES.findIndex((p) => p.id === page.id);
  const prev = !searching && i > 0 ? ALL_PAGES[i - 1] : null;
  const next = !searching && i < ALL_PAGES.length - 1 ? ALL_PAGES[i + 1] : null;

  return (
    <SearchCtx.Provider value={{ q, setQuery }}>
      <Suspense fallback={null}>
        <QuerySync onParam={onParam} />
      </Suspense>
      {pageId === "home" && <LegacyHashRedirect />}
      <div className="flex min-h-screen items-start">
        {menu && (
          <div data-noprint aria-hidden className="fixed inset-0 z-40 bg-[rgba(23,26,25,.45)] min-[960px]:hidden" onClick={() => closeMenu(true)} />
        )}
        <Sidebar
          ref={aside}
          theme={theme}
          open={menu}
          activeId={searching ? null : page.id}
          q={q}
          onQuery={setQuery}
          onNavigate={() => setMenu(false)}
          onKeyDown={trapFocus}
          inputRef={sideInput}
        />
        <main className="flex min-h-screen min-w-0 flex-1 flex-col">
          <div data-noprint className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-charcoal px-5 py-3 min-[960px]:hidden">
            <Link href={ROUTES.hub} className="flex no-underline">
              <img src={asset(logoPath("horizontal", "Ivory"))} alt="Hary" className="h-[22px] w-auto" />
            </Link>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={menu}
              aria-controls="hub-sidebar"
              onClick={() => setMenu(true)}
              className="h-9 cursor-pointer border-0 bg-ivory px-3.5 text-[14px] font-medium text-charcoal"
            >
              Menu
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-10 px-[clamp(20px,4vw,48px)] pt-[clamp(28px,5vw,56px)] pb-10">
            <header className="flex flex-col gap-[18px]">
              <span className="font-mono text-[11.5px] uppercase tracking-[.06em] break-words text-ash">{meta.crumb}</span>
              <h1 className="m-0 text-[clamp(36px,5vw,56px)] leading-none font-medium tracking-[-.035em]">{meta.title}</h1>
              <div className="h-1 w-[72px] bg-charcoal" />
              <p className="m-0 max-w-[62ch] text-[clamp(17px,1.6vw,19px)] leading-[1.5] text-pretty text-graphite">{meta.lead}</p>
              <div data-noprint className="flex flex-wrap gap-2 pt-1">
                {actions.map((a) => <HeaderAction key={a.label} a={a} />)}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-10 cursor-pointer items-center border border-stone bg-transparent px-4 text-[14px] font-medium text-charcoal hover:bg-mist"
                >
                  Save as PDF
                </button>
              </div>
            </header>

            {searching ? <SearchResults q={q} onQuery={setQuery} onClear={clearQ} inputRef={resultsInput} /> : children}

            <nav data-noprint aria-label="Previous and next page" className="mt-auto grid grid-cols-2 gap-3 border-t border-stone pt-6">
              {prev ? (
                <Link href={ROUTES.hubPage(prev.id)} className="flex flex-col gap-1 border border-stone bg-white p-4 no-underline hover:text-slate">
                  <span className="font-mono text-[10.5px] text-ash">← PREVIOUS</span>
                  <span className="text-[15px] font-medium">{prev.label}</span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={ROUTES.hubPage(next.id)} className="flex flex-col gap-1 border border-stone bg-white p-4 text-right no-underline hover:text-slate">
                  <span className="font-mono text-[10.5px] text-ash">NEXT →</span>
                  <span className="text-[15px] font-medium">{next.label}</span>
                </Link>
              )}
            </nav>
          </div>
        </main>
      </div>
      <TweaksPanel
        controls={[
          {
            kind: "enum",
            key: "sidebarTheme",
            label: "Sidebar theme",
            value: theme,
            options: [
              { value: "dark", label: "Dark" },
              { value: "light", label: "Light" },
            ],
            onChange: (v) => setTweak("sidebarTheme", v),
          },
        ]}
      />
    </SearchCtx.Provider>
  );
}

const actionCls = (primary?: boolean) =>
  `inline-flex h-10 cursor-pointer items-center gap-2 border border-charcoal px-4 text-[14px] font-medium no-underline hover:opacity-[.86] ${primary ? "bg-charcoal text-ivory hover:text-ivory" : "bg-transparent text-charcoal hover:text-charcoal"}`;

function HeaderAction({ a }: { a: HubAction }) {
  const copy = useHubCopy();
  const cls = actionCls(a.primary);
  switch (a.kind) {
    case "route":
      return <Link href={ROUTES.hubPage(a.href)} className={cls}>{a.label}</Link>;
    case "template": {
      const href = routeForTemplate(a.file);
      return href ? <Link href={href} className={cls}>{a.label}</Link> : null;
    }
    case "download":
      return <a href={asset(a.path)} download={basename(a.path)} className={cls}>{a.label}</a>;
    case "external":
      return <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>{a.label}</a>;
    case "view":
      return <a href={asset(a.path)} target="_blank" rel="noopener noreferrer" className={cls}>{a.label}</a>;
    case "copy":
      return <button type="button" onClick={() => copy(a.text, a.copyLabel)} className={cls}>{a.label}</button>;
  }
}
