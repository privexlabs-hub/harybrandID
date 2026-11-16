import type { CSSProperties } from "react";
import { GroundedSymbol } from "./Symbol";

/** Ground Line: a solid rule under a headline. */
export function GroundLine({ width = 64, thickness = 3, color = "currentColor", style }: {
  width?: number | string;
  thickness?: number | string;
  color?: string;
  style?: CSSProperties;
}) {
  return <span aria-hidden style={{ display: "block", width, height: thickness, background: color, ...style }} />;
}

/** Crop: a large symbol placed partly outside its container (container must be position:relative + overflow:hidden). */
export function Crop({ size, fill = "#5F6E6A", top, right, bottom, left, opacity }: {
  size: number | string;
  fill?: string;
  top?: number | string;
  right?: number | string;
  bottom?: number | string;
  left?: number | string;
  opacity?: number;
}) {
  return (
    <GroundedSymbol
      fill={fill}
      opacity={opacity}
      style={{ position: "absolute", width: size, height: "auto", top, right, bottom, left, pointerEvents: "none" }}
    />
  );
}

/** Uppercase mono label. */
export function MonoLabel({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={`font-mono text-[12px] uppercase tracking-[.06em] text-ash ${className}`} style={style}>
      {children}
    </span>
  );
}
