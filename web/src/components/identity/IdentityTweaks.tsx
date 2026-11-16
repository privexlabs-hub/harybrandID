"use client";
import { createContext, useContext } from "react";
import { TweaksPanel, type TweakControl } from "@/components/ui/TweaksPanel";
import { useTweaks } from "@/lib/useTweaks";
import type { TerritoryKey } from "@/data/identity/rounds";

type Values = { showConstruction: boolean; territory: TerritoryKey };

const TweaksContext = createContext<Values>({ showConstruction: true, territory: "sage" });

export function useIdentityTweaks() {
  return useContext(TweaksContext);
}

const TERRITORIES: TerritoryKey[] = ["mono", "sage", "navy", "bronze"];

/**
 * Holds the page's editor props (the original data-props) and renders the Tweaks panel.
 * variant "r4": showConstruction. variant "rounds": territory + showConstruction.
 */
export function IdentityTweaksProvider({ variant, children }: { variant: "r4" | "rounds"; children: React.ReactNode }) {
  const [values, set] = useTweaks<{ showConstruction: boolean; territory: string }>(variant === "r4" ? "identity-r4" : "identity-rounds", {
    showConstruction: true,
    territory: "sage",
  });
  const territory = (TERRITORIES as string[]).includes(values.territory) ? (values.territory as TerritoryKey) : "sage";
  const controls: TweakControl[] = [];
  if (variant === "rounds") {
    controls.push({
      kind: "enum",
      key: "territory",
      label: "Colour territory",
      value: territory,
      options: TERRITORIES.map((t) => ({ value: t, label: t })),
      onChange: (v) => set("territory", v),
    });
  }
  controls.push({
    kind: "boolean",
    key: "showConstruction",
    label: "Show construction",
    value: values.showConstruction,
    onChange: (v) => set("showConstruction", v),
  });
  return (
    <TweaksContext.Provider value={{ showConstruction: values.showConstruction, territory }}>
      {children}
      <TweaksPanel controls={controls} />
    </TweaksContext.Provider>
  );
}

/** Construction guides path, shown only while the showConstruction tweak is on. */
export function Guides({ d }: { d: string }) {
  const { showConstruction } = useIdentityTweaks();
  if (!showConstruction) return null;
  return <path d={d} fill="none" stroke="#7D8B78" strokeWidth=".6" />;
}
