"use client";
import { useCallback, useEffect, useState } from "react";
import { isRecord, readJSON, writeJSON } from "./storage";

/**
 * Page-level "Tweaks" (the original editor props such as showConstruction or territory).
 * Starts from defaults on the server and first client render, then loads saved values in an
 * effect so hydration always matches.
 */
export function useTweaks<T extends Record<string, string | boolean>>(key: string, defaults: T) {
  const [values, setValues] = useState<T>(defaults);
  useEffect(() => {
    const saved = readJSON(`hary-tweaks:${key}`, isRecord);
    if (!saved) return;
    const next = { ...defaults };
    for (const k of Object.keys(defaults) as (keyof T)[]) {
      const v = saved[k as string];
      if (typeof v === typeof defaults[k]) next[k] = v as T[keyof T];
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading persisted client-only state after hydration
    setValues(next);
    // defaults is a literal per page; key identifies it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback(
    <K extends keyof T>(k: K, v: T[K]) => {
      setValues((prev) => {
        const next = { ...prev, [k]: v };
        writeJSON(`hary-tweaks:${key}`, next);
        return next;
      });
    },
    [key],
  );
  return [values, set] as const;
}
