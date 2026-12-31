// The typed mirror of hybrid.css: the structural layer only. Colours come from tokens.css (or
// paper.ts for the warm Ink & Paper palette); `hybridColorsFor` returns the base merge.
// Keep the two files in step by hand; hybrid.test.ts fails when they drift.

import { colorsFor, type ThemeColors, type ThemeMode } from "./tokens";

export const hybridColors: Record<ThemeMode, Partial<ThemeColors>> = {
  dark: {},
  light: {},
};

// Radius (px).
export const hybridRadius = {
  sm: 4,
  md: 6,
  lg: 8,
  card: 8,
  control: 6,
  chip: 6,
  badge: 999,
  pill: 999,
  sheet: 20,
} as const;

// Control heights (px): desktop, compact, card header and the coarse-pointer bump.
export const hybridControl = { h: 36, hSm: 30, cardHeaderH: 44, coarse: 44, gapCard: 12, chipH: 22 } as const;

// Label case (mirrors --label-transform).
export const hybridLabelTransform = "none" as const;

// Calm motion (mirrors --ease-calm and the two durations, ms).
export const hybridMotion = { easeCalm: "cubic-bezier(0.22, 1, 0.36, 1)", micro: 140, panel: 220 } as const;

export function hybridColorsFor(mode: ThemeMode): ThemeColors {
  return { ...colorsFor(mode), ...hybridColors[mode] };
}
