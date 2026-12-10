// The typed mirror of sharp.css: an opt-in layer over the base tokens (see tokens.ts). Only what the
// layer changes is listed; `sharpColorsFor` and `sharpRadius` return the base value merged with it.
// Keep the two files in step by hand; sharp.test.ts fails when they drift.

import { colorsFor, type ThemeColors, type ThemeMode } from "./tokens";

export const sharpColors: Record<ThemeMode, Partial<ThemeColors>> = {
  dark: {
    bg: "#0c0e11",
    surface: "#12151a",
    card: "#171b21",
    elevated: "#1e232a",
    field: "#1e232a", // the CSS aliases it to elevated
    border: "#282c32",
    cardBorder: "#282c32",
    text: "#eceef1",
    muted: "#a0a7b1",
    faint: "#929aa5",
    accentText: "#2bbbd6",
    accentTint: "rgba(43, 187, 214, 0.14)",
    accentSolid: "#077a91",
    primary: "#f1f2f3",
    onPrimary: "#111111",
    focus: "#eceef1",
  },
  light: {
    bg: "#f4f5f7",
    surface: "#eceef1",
    card: "#ffffff",
    elevated: "#f4f5f7",
    field: "#ffffff",
    border: "#e3e6ea",
    cardBorder: "#e3e6ea",
    text: "#14171a",
    muted: "#565d66",
    faint: "#5a616b",
    accentText: "#00677d",
    accentTint: "rgba(0, 117, 140, 0.1)",
    accentSolid: "#00758c",
    primary: "#14171a",
    onPrimary: "#ffffff",
    focus: "#14171a",
  },
};

// Radius (px). Every surface and control is square.
export const sharpRadius = { sm: 0, md: 0, lg: 0, card: 0, control: 0, chip: 0, badge: 0, pill: 0 } as const;

// Chip height (px).
export const sharpChipH = 22;

// Type sizes (px).
export const sharpFontSize = { caps: 12, xs: 12, body: 15, kpi: 22 } as const;

// Gap between cards (px).
export const sharpGapCard = 12;

// Label case (mirrors --label-transform).
export const sharpLabelTransform = "none" as const;

export function sharpColorsFor(mode: ThemeMode): ThemeColors {
  return { ...colorsFor(mode), ...sharpColors[mode] };
}
