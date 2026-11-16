"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";

type ToastApi = { show: (msg: string) => void; copy: (text: string, label?: string) => Promise<void> };
const Ctx = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((m: string) => {
    setMsg(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 1800);
  }, []);
  const copy = useCallback(
    async (text: string, label?: string) => {
      const ok = await copyText(text);
      show(ok ? `Copied${label ? ` ${label}` : ""}: ${text.length > 60 ? text.slice(0, 57) + "…" : text}` : "Copy failed — select and copy manually");
    },
    [show],
  );
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <Ctx.Provider value={{ show, copy }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        data-noprint
        className={`pointer-events-none fixed bottom-[28px] left-1/2 z-[100] max-w-[calc(100vw-32px)] -translate-x-1/2 bg-charcoal px-[18px] py-3 font-mono text-[14px] text-ivory transition-opacity duration-200 ${msg ? "opacity-100" : "opacity-0"}`}
      >
        {msg}
      </div>
    </Ctx.Provider>
  );
}

export function useToast(): ToastApi {
  const v = useContext(Ctx);
  if (!v) throw new Error("useToast must be used inside <ToastProvider>");
  return v;
}

/** Button that copies `value` and confirms with a toast. Requires ToastProvider. */
export function CopyButton({ value, label, children, className = "", title }: {
  value: string;
  label?: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  const { copy } = useToast();
  return (
    <button type="button" className={`cursor-pointer ${className}`} title={title ?? `Copy ${value}`} onClick={() => copy(value, label)}>
      {children}
    </button>
  );
}
