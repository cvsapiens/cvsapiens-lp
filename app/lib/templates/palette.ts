import type { ColorSchemeSpec, ResumeTemplateSpec } from "./types";

/**
 * Light professional colour schemes from CV Sapiens (src/components/shared/design-panel/constants.ts).
 * Colour scheme names stay in English as product names per docs/i18n-glossary.md.
 */
export const COLOR_SCHEMES: readonly ColorSchemeSpec[] = [
  {
    id: "classic-white",
    name: "Classic White",
    primary: "#1F2937",
    secondary: "#F3F4F6",
    background: "#FFFFFF",
    textColor: "#1F2937",
  },
  {
    id: "navy-professional",
    name: "Navy Professional",
    primary: "#1E3A5F",
    secondary: "#E8EDF3",
    background: "#FFFFFF",
    textColor: "#1E3A5F",
  },
  {
    id: "corporate-blue",
    name: "Corporate Blue",
    primary: "#1E40AF",
    secondary: "#DBEAFE",
    background: "#FFFFFF",
    textColor: "#1E3A5F",
  },
  {
    id: "charcoal-elegant",
    name: "Charcoal Elegant",
    primary: "#374151",
    secondary: "#F9FAFB",
    background: "#FFFFFF",
    textColor: "#111827",
  },
  {
    id: "warm-terracotta",
    name: "Warm Terracotta",
    primary: "#9A3412",
    secondary: "#FFF7ED",
    background: "#FFFBF5",
    textColor: "#2B1914",
    detailColor: "#9A3412",
    mutedTextColor: "#431407",
  },
  {
    id: "forest-green",
    name: "Forest Green",
    primary: "#166534",
    secondary: "#DCFCE7",
    background: "#FFFFFF",
    textColor: "#102017",
    detailColor: "#166534",
    mutedTextColor: "#14532D",
  },
  {
    id: "soft-teal",
    name: "Soft Teal",
    primary: "#0F766E",
    secondary: "#CCFBF1",
    background: "#FFFFFF",
    textColor: "#142423",
    detailColor: "#0F766E",
    mutedTextColor: "#134E4A",
  },
  {
    id: "slate",
    name: "Slate",
    primary: "#475569",
    secondary: "#E2E8F0",
    background: "#F8FAFC",
    textColor: "#334155",
  },
  {
    id: "burgundy",
    name: "Burgundy",
    primary: "#991B1B",
    secondary: "#FEE2E2",
    background: "#FFFFFF",
    textColor: "#241517",
    detailColor: "#991B1B",
    mutedTextColor: "#450A0A",
  },
  {
    id: "plum",
    name: "Plum",
    primary: "#7E22CE",
    secondary: "#F3E8FF",
    background: "#FFFFFF",
    textColor: "#24192F",
    detailColor: "#7E22CE",
    mutedTextColor: "#581C87",
  },
] as const;

export function getColorScheme(id?: string): ColorSchemeSpec {
  return COLOR_SCHEMES.find((scheme) => scheme.id === id) ?? COLOR_SCHEMES[0];
}

export interface ResumePalette {
  accent: string;
  text: string;
  muted: string;
  hairline: string;
  chip: string;
}

export interface ResumePalettes {
  page: string;
  main: ResumePalette;
  side: ResumePalette;
  sideBackground?: string;
  tint: string;
  band: ResumePalette;
  bandBackground: string;
}

const WHITE = "#FFFFFF";

function channels(hex: string): [number, number, number] | null {
  const match = /^#([0-9a-f]{6})/i.exec(hex);
  if (!match) return null;
  const value = parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const linear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function toHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b]
    .map((c) => Math.round(c).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

export function withAlpha(color: string, alpha: number): string {
  const rgb = channels(color);
  if (!rgb) return color;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

export function darkenForWhiteText(fill: string): string {
  const rgb = channels(fill);
  if (!rgb) return fill;
  let current = rgb;
  for (let step = 0; step < 12 && 1.05 / (luminance(current) + 0.05) < 4.5; step++) {
    current = current.map((c) => c * 0.92) as [number, number, number];
  }
  return toHex(current);
}

function inkOnFill(scheme: ColorSchemeSpec): ResumePalette {
  const text = scheme.isDark ? scheme.textColor : WHITE;
  return {
    accent: scheme.isDark ? scheme.primary : WHITE,
    text,
    muted: withAlpha(text, 0.8),
    hairline: withAlpha(text, 0.3),
    chip: withAlpha(text, 0.14),
  };
}

/**
 * Resolves region palettes identically to CV Sapiens's PDF and preview renderer.
 */
export function resolveResumePalettes(
  template: ResumeTemplateSpec,
  scheme: ColorSchemeSpec,
): ResumePalettes {
  const accent = scheme.primary;
  const text = scheme.textColor;
  const main: ResumePalette = {
    accent,
    text,
    muted: scheme.mutedTextColor ?? withAlpha(text, scheme.isDark ? 0.72 : 0.7),
    hairline: withAlpha(text, scheme.isDark ? 0.28 : 0.2),
    chip: scheme.secondary,
  };
  const solidFill = scheme.isDark ? scheme.secondary : darkenForWhiteText(accent);
  const tint = scheme.isDark ? scheme.secondary : withAlpha(accent, 0.07);

  const fill = template.style.sidebar?.fill;
  const sideBackground =
    fill === "solid" ? solidFill : fill === "tint" ? tint : undefined;

  return {
    page: scheme.background || WHITE,
    main,
    side: fill === "solid" ? inkOnFill(scheme) : main,
    sideBackground,
    tint,
    band: inkOnFill(scheme),
    bandBackground: solidFill,
  };
}

/**
 * Two layered waves across a width, matching src/utils/pdf/layout-utils.ts.
 */
export function wavePaths(
  width: number,
  height: number,
  from: "top" | "bottom",
): { back: string; front: string } {
  const x = (share: number) => (share * width).toFixed(1);
  const y = (share: number) =>
    ((from === "top" ? share : 1 - share) * height).toFixed(1);
  const edge = from === "top" ? 0 : height;
  const wave = (
    right: number,
    crest: number,
    trough: number,
    middle: number,
    dip: number,
    left: number,
  ) =>
    `M 0 ${edge} H ${x(1)} V ${y(right)} C ${x(0.8)} ${y(dip)} ${x(0.6)} ${y(crest)} ${x(0.38)} ${y(middle)} S ${x(0.1)} ${y(trough)} 0 ${y(left)} Z`;
  return {
    back: wave(0.62, 0.3, 1, 0.72, 1, 0.8),
    front: wave(0.3, 0.05, 0.85, 0.45, 0.85, 0.45),
  };
}
