/* eslint-disable @next/next/no-img-element -- static export serves original SVG files as-is */
import { asset } from "@/lib/assets";

export type LogoConfig = "horizontal" | "stacked" | "symbol";
export type LogoColour = "Charcoal" | "Ivory" | "Black" | "White";

const FOLDER: Record<LogoConfig, [string, string]> = {
  horizontal: ["01_HORIZONTAL", "Logo_Horizontal"],
  stacked: ["02_STACKED", "Logo_Stacked"],
  symbol: ["03_STANDALONE_ICON", "Symbol"],
};

/** Library path of an approved logo file. */
export function logoPath(config: LogoConfig, colour: LogoColour, ext: "svg" | "png" = "svg"): string {
  const [folder, name] = FOLDER[config];
  const file = ext === "svg" ? `HARY_${name}_${colour}_v01.svg` : `HARY_${name}_${colour}_Transparent_1600px_v01.png`;
  return `02_LOGO_VARIATIONS/${folder}/${colour}/${file}`;
}

/** The approved outlined logo, rendered from the library file. */
export function Logo({ config = "horizontal", colour = "Charcoal", height, width, className, style }: {
  config?: LogoConfig;
  colour?: LogoColour;
  height?: number | string;
  width?: number | string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <img
      src={asset(logoPath(config, colour))}
      alt="Hary"
      className={className}
      style={{ display: "block", height, width, ...style }}
      draggable={false}
    />
  );
}
