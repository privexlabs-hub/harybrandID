"use client";
/* eslint-disable @next/next/no-img-element -- library SVGs are served as-is */
import Link from "next/link";
import { forwardRef, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import { asset } from "@/lib/assets";
import { ROUTES } from "@/lib/routes";
import { logoPath } from "@/components/brand/Logo";
import { ALL_PAGES, HUB_GROUPS, HUB_GROUP_KEYS, HUB_PAGES } from "@/data/hub/pages";

export type SidebarTheme = "dark" | "light";

const THEMES = {
  light: { bg: "#FFFFFF", fg: "#171A19", muted: "#5E625F", line: "#D9D6CE", inBg: "#F3F1EB", hover: "#ECE9E2", actBg: "#171A19", actFg: "#F3F1EB", logo: logoPath("horizontal", "Charcoal") },
  dark: { bg: "#171A19", fg: "#F3F1EB", muted: "#B9BCB8", line: "#2F3331", inBg: "#222624", hover: "#2A2E2C", actBg: "#F3F1EB", actFg: "#171A19", logo: logoPath("horizontal", "Ivory") },
} as const;

type NavItem = { id: string; label: string; num: string };
type NavGroup = { sup: string; title: string; pt: string; items: NavItem[] };

const NAV: NavGroup[] = [
  { sup: "", title: "", pt: "0px", items: [{ id: "home", label: HUB_PAGES[0].label, num: "" }] },
  ...HUB_GROUP_KEYS.map((k, gi) => ({
    sup: gi === 0 ? "00 · Brand overview and asset index" : "",
    title: HUB_GROUPS[k].t,
    pt: gi === 0 ? "14px" : "8px",
    items: HUB_PAGES.filter((p) => p.group === k).map((p, i) => ({ id: p.id, label: p.label, num: String(i + 1).padStart(2, "0") })),
  })),
  {
    sup: "",
    title: "Library · 01–16",
    pt: "14px",
    items: ALL_PAGES.filter((p) => p.group === "lib").map((p) => ({ id: p.id, label: p.label, num: p.section?.n ?? "" })),
  },
];

const mono = "font-mono text-[10.5px] uppercase tracking-[.06em]";

type Props = {
  theme: SidebarTheme;
  open: boolean;
  activeId: string | null;
  q: string;
  onQuery: (v: string) => void;
  onNavigate: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};

export const Sidebar = forwardRef<HTMLElement, Props>(function Sidebar(
  { theme, open, activeId, q, onQuery, onNavigate, onKeyDown, inputRef },
  ref,
) {
  const sb = THEMES[theme];
  const vars = { "--sb-hover": sb.hover, background: sb.bg, color: sb.fg, borderColor: sb.line } as CSSProperties;
  return (
    <aside
      ref={ref}
      id="hub-sidebar"
      aria-label="Brand hub navigation"
      data-noprint
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className={`${open ? "fixed flex" : "hidden"} top-0 left-0 z-50 h-screen w-[288px] shrink-0 flex-col overflow-y-auto border-r outline-none min-[960px]:sticky min-[960px]:flex`}
      style={vars}
    >
      <Link href={ROUTES.hub} onClick={onNavigate} className="flex items-center gap-3 px-5 pt-6 pb-[18px] no-underline" style={{ color: sb.fg }}>
        <img src={asset(sb.logo)} alt="Hary" className="block h-[26px] w-auto" />
        <span className={`${mono} pt-[5px]`} style={{ color: sb.muted }}>Brand hub</span>
      </Link>
      <div className="px-4 pb-2.5">
        <Link href={ROUTES.studio} onClick={onNavigate} className="flex items-center justify-between bg-ivory px-3 py-[11px] text-[14px] font-medium text-charcoal no-underline hover:text-slate">
          <span>Open Brand Studio</span>
          <span className="font-mono text-[11px] text-ash">217 templates →</span>
        </Link>
      </div>
      <div className="px-4 pb-3.5">
        <input
          ref={inputRef}
          type="search"
          aria-label="Search pages and files"
          value={q}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search pages and files"
          className="h-[38px] w-full border px-3 text-[14px] outline-none"
          style={{ borderColor: sb.line, background: sb.inBg, color: sb.fg }}
        />
      </div>
      <nav className="flex flex-col gap-0.5 px-2 pb-6">
        {NAV.map((g, gi) => (
          <div key={gi} className="flex flex-col gap-px" style={{ paddingTop: g.pt }}>
            {g.sup && <span className="px-3 pt-1.5 pb-0.5 text-[12px] font-semibold" style={{ color: sb.fg }}>{g.sup}</span>}
            {g.title && <span className={`${mono} px-3 pt-1.5 pb-1`} style={{ color: sb.muted }}>{g.title}</span>}
            {g.items.map((it) => {
              const act = it.id === activeId;
              return (
                <Link
                  key={it.id}
                  href={ROUTES.hubPage(it.id)}
                  onClick={onNavigate}
                  aria-current={act ? "page" : undefined}
                  className={`flex items-baseline gap-2.5 px-3 py-[7px] text-[14px] leading-[1.3] no-underline ${act ? "" : "hover:bg-[var(--sb-hover)]"}`}
                  style={{ background: act ? sb.actBg : undefined, color: act ? sb.actFg : sb.fg }}
                >
                  <span className="min-w-[18px] font-mono text-[10.5px]" style={{ color: act ? sb.actFg : sb.muted }}>{it.num}</span>
                  <span>{it.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="mt-auto border-t px-5 pt-4 pb-[22px] font-mono text-[10.5px] leading-[1.6] tracking-[.04em]" style={{ borderColor: sb.line, color: sb.muted }}>
        Identity 1.0 · Grounded Circle
        <br />
        Approved Nov 2026
      </div>
    </aside>
  );
});
