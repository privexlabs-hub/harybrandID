import type { ReactNode } from "react";
import { PrintDocument, type PageSize } from "@/components/doc/PrintDocument";
import { BackToHub } from "@/components/ui/BackToHub";
import { PrintButton } from "./PrintButton";

/**
 * Page chrome for a guideline document: BackToHub + PrintButton + <PrintDocument>.
 * Children are <Page>/<GuideCover>/<SplitPage>/<StackPage> elements, one per original sheet.
 */
export function GuideDocument({ size = "a4-landscape", label, children }: { size?: PageSize; label?: string; children: ReactNode }) {
  return (
    <main style={{ color: "#171A19" }}>
      <BackToHub />
      <PrintButton />
      <PrintDocument size={size} label={label}>
        {children}
      </PrintDocument>
    </main>
  );
}
