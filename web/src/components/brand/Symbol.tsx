import type { CSSProperties } from "react";

/** Grounded Circle geometry from 13_SOURCE_FILES_AND_WORKING_DOCUMENTS/01_LOGO_SOURCE_FILES/HARY_Logo_Geometry_v01.json */
export const SYMBOL_PATH = "M19.1 89.31A50 50 0 1 1 80.9 89.31Z";
export const SYMBOL_VIEWBOX = "0 0 100 89.31";
/** Same mark on the 100-unit square grid used by the Identity exploration pages. */
export const SYMBOL_PATH_SQUARE = "M19.1 94.66A50 50 0 1 1 80.9 94.66Z";

type Props = {
  fill?: string;
  /** "tight" = cropped to the mark (100×89.31); "square" = 100×100 grid as in the Identity pages */
  frame?: "tight" | "square";
  className?: string;
  style?: CSSProperties;
  width?: number | string;
  height?: number | string;
  title?: string;
  opacity?: number;
};

export function GroundedSymbol({ fill = "currentColor", frame = "tight", className, style, width, height, title, opacity }: Props) {
  const square = frame === "square";
  return (
    <svg
      viewBox={square ? "0 0 100 100" : SYMBOL_VIEWBOX}
      className={className}
      style={{ display: "block", ...style }}
      width={width}
      height={height}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={square ? SYMBOL_PATH_SQUARE : SYMBOL_PATH} fill={fill} opacity={opacity} />
    </svg>
  );
}

/** Any single-path mark on a viewBox (used by the concept and finalist grids). */
export function PathMark({
  d,
  fill = "#000000",
  viewBox = "0 0 100 100",
  width,
  height,
  className,
  style,
  children,
}: {
  d: string;
  fill?: string;
  viewBox?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <svg viewBox={viewBox} width={width} height={height} className={className} style={{ display: "block", ...style }} aria-hidden>
      <path d={d} fill={fill} />
      {children}
    </svg>
  );
}
