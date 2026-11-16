import type { CSSProperties } from "react";

/** Live-text "hary" wordmark as set on the Identity pages (Instrument Sans 600, −.045em, line-height .8). */
export function Wordmark({ size, color, family, tracking = "-.045em", className, style }: {
  size: number | string;
  color?: string;
  family?: string;
  tracking?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{ fontFamily: family, fontWeight: 600, fontSize: size, letterSpacing: tracking, lineHeight: 0.8, color, ...style }}
    >
      hary
    </span>
  );
}
