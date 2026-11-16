import { asset } from "@/lib/assets";
import { routeForTemplate } from "@/lib/routes";
import type { Asset } from "./assets";
import { fileStatus, type Chip } from "./content";

/** How a file row's action button behaves. */
export type FileAction =
  | { kind: "route"; href: string; label: "Open" }
  | { kind: "archived"; label: "Archived" }
  | { kind: "view"; href: string; label: "View" }
  | { kind: "download"; href: string; name: string; label: "Download" }
  | { kind: "folder"; label: "Folder" };

export type FileInfo = {
  path: string;
  name: string;
  folder: string;
  f: string;
  use: string;
  isImg: boolean;
  src: string;
  tbg: string;
  st: Chip;
  action: FileAction;
};

const VIEW_FORMATS = ["MD", "TXT", "JSON", "CSS", "JS"];

/** Mirrors the original file(): SVG/PNG are images, Ivory/White files get a dark thumbnail. */
export function fileInfo(a: Asset): FileInfo {
  const parts = a.p.split("/");
  const name = parts.pop() ?? a.p;
  const isImg = a.f === "SVG" || a.f === "PNG";
  const tpl = a.f === "TEMPLATE" || a.f === "HTML";
  const view = VIEW_FORMATS.includes(a.f);
  const dark = /_(Ivory|White)(_|\.)/.test(name) && !/Bg_/.test(name);
  let action: FileAction;
  if (tpl) {
    const r = routeForTemplate(a.p);
    action = r ? { kind: "route", href: r, label: "Open" } : { kind: "archived", label: "Archived" };
  } else if (view) action = { kind: "view", href: asset(a.p), label: "View" };
  else if (a.f === "FOLDER") action = { kind: "folder", label: "Folder" };
  else action = { kind: "download", href: asset(a.p), name, label: "Download" };
  return {
    path: a.p,
    name,
    folder: parts.join("/") || "(library root)",
    f: a.f,
    use: a.u || "—",
    isImg,
    src: asset(a.p),
    tbg: dark ? "#171A19" : "#F7F6F2",
    st: fileStatus(a.s),
    action,
  };
}

/** Action for a location-guide target (file path, URL or page file). */
export type TargetAction =
  | { kind: "route"; href: string; label: string }
  | { kind: "external"; href: string; label: string }
  | { kind: "view"; href: string; label: string }
  | { kind: "download"; href: string; name: string; label: string };

export function targetAction(target: string | null): TargetAction | null {
  if (!target) return null;
  if (/^https?:/.test(target)) return { kind: "external", href: target, label: "Get fonts" };
  if (target.endsWith(".html")) {
    const r = routeForTemplate(target);
    return r ? { kind: "route", href: r, label: "Open" } : null;
  }
  const ext = target.split(".").pop();
  if (ext === "md") return { kind: "view", href: asset(target), label: "View" };
  return { kind: "download", href: asset(target), name: target.split("/").pop() ?? target, label: "Download" };
}
