"use client";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./PrintDocument.module.css";

export type PageSize = "a4-landscape" | "a4-portrait";
const MM = 96 / 25.4; // CSS px per mm
const DIMS: Record<PageSize, [number, number]> = { "a4-landscape": [297, 210], "a4-portrait": [210, 297] };

/**
 * Replaces the original <doc-page> element: fixed-size pages on a grey desk on screen,
 * scaled down to fit narrow viewports; full-bleed, one sheet per page when printed.
 */
export function PrintDocument({ size = "a4-landscape", children, desk = "#f5f5f4", label }: {
  size?: PageSize;
  children: React.ReactNode;
  desk?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [w] = DIMS[size];
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const avail = el.clientWidth;
      setScale(Math.min(1, avail / (w * MM)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div className={styles.desk} style={{ background: desk }} aria-label={label}>
      <style>{`@page { size: A4 ${size === "a4-landscape" ? "landscape" : "portrait"}; margin: 0; }`}</style>
      <div ref={ref} className={styles.measure}>
        <div className={styles.stack} style={{ ["--page-scale" as string]: scale, ["--page-w" as string]: `${DIMS[size][0]}mm`, ["--page-h" as string]: `${DIMS[size][1]}mm` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/** One fixed page. Children are laid out in mm/pt like the original. */
export function Page({ children, className = "", style, label }: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}) {
  return (
    <div className={styles.slot} data-screen-label={label}>
      <section className={`${styles.page} ${className}`} style={style}>
        {children}
      </section>
    </div>
  );
}
