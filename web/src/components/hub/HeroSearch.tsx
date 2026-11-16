"use client";
import { useHubSearch } from "./HubShell";

/** "Find anything" box in the home hero; feeds the global hub search. */
export function HeroSearch() {
  const { q, setQuery } = useHubSearch();
  return (
    <input
      type="search"
      aria-label="Find anything"
      value={q}
      onChange={(e) => setQuery(e.target.value, { refocus: true })}
      placeholder="Logo, colours, invoice, favicon…"
      className="h-12 w-full border-0 bg-ivory px-4 text-[16px] text-charcoal outline-none"
    />
  );
}
