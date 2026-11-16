import Link from "next/link";
import { GroundedSymbol } from "@/components/brand/Symbol";
import { ROUTES } from "@/lib/routes";

/** Small fixed link back to the Brand Hub, hidden when printing. */
export function BackToHub({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href={ROUTES.hub}
      data-noprint
      className={`fixed top-3 left-3 z-50 flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[.06em] no-underline shadow-sm ${dark ? "bg-charcoal text-ivory hover:bg-ink-2" : "border border-stone bg-white text-charcoal hover:bg-paper"}`}
    >
      <GroundedSymbol fill="currentColor" width={12} />
      Brand Hub
    </Link>
  );
}
