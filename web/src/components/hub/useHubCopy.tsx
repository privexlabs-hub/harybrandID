"use client";
import { useCallback } from "react";
import { copyText } from "@/lib/clipboard";
import { useToast } from "@/components/ui/Toast";

/** Copy with the original hub's toast wording: "Copied <label or text>" (1.8 s). */
export function useHubCopy() {
  const { show } = useToast();
  return useCallback(
    async (text: string, label?: string) => {
      const ok = await copyText(text);
      show(ok ? "Copied " + (label || text) : "Copy failed — select and copy manually");
    },
    [show],
  );
}

/** Button that copies `text` with the hub toast. */
export function HubCopyButton({ text, label, className, style, title, children }: {
  text: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  children: React.ReactNode;
}) {
  const copy = useHubCopy();
  return (
    <button type="button" className={`cursor-pointer ${className ?? ""}`} style={style} title={title} onClick={() => copy(text, label)}>
      {children}
    </button>
  );
}
