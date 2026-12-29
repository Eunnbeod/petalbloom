
import { generateShapeQR } from "shield-qr-styler";

type HeartQRConfig = {
  value: string;
  color?: string;
  background?: string;
  moduleSize?: number;
};

// Outline otomatis mengikuti warna QR.
function getOutlineColor(color: string): string {
  const hex = color.replace("#", "");

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return color;
  }

  const r = Math.round(parseInt(hex.slice(0, 2), 16) * 0.75);
  const g = Math.round(parseInt(hex.slice(2, 4), 16) * 0.75);
  const b = Math.round(parseInt(hex.slice(4, 6), 16) * 0.75);

  return (
    "#" +
    [r, g, b]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
  );
}

export async function generateHeartQR({
  value,
  color = "#EC6F9D",
  background = "#FFFFFF",
}: HeartQRConfig): Promise<string> {
  const outline = getOutlineColor(color);

  return generateShapeQR(value, {
    shapeCategory: "heart",
    shapeVariation: "classic",

    moduleStyle: "roundedSquare",
    moduleScale: 0.95,
    errorCorrection: "H",

    colors: {
    background,
    foreground: color,
    outline: getOutlineColor(color),
    finderOuter: getOutlineColor(color),
    finderInner: color,
    outlineWidth: 5,
    },

    decorativeFill: true,
    decorativeDensity: 0.5,
    decorativeOpacity: 0.55,
    decorativeScale: 0.9,
  });
}
