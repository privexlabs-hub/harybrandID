"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import styles from "./FitArtboard.module.css";

const MM = 96 / 25.4;

/**
 * A fixed-size artboard (sized in mm) that scales down to the width it is given on
 * narrow screens, reserving its scaled footprint. Prints at full size, one per page.
 */
export function FitArtboard({ widthMm, heightMm, label, style, children }: {
  widthMm: number;
  heightMm: number;
  label?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / (widthMm * MM))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [widthMm]);
  return (
    <div ref={ref} className={styles.measure} style={{ maxWidth: `${widthMm}mm` }}>
      <div className={styles.slot} style={{ height: `calc(${heightMm}mm * ${scale})` }}>
        <div
          className={styles.board}
          data-screen-label={label}
          style={{ ...style, width: `${widthMm}mm`, height: `${heightMm}mm`, transform: scale < 1 ? `scale(${scale})` : undefined }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
