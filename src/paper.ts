// The typed mirror of paper.css: warm Ink & Paper colour overrides for the hybrid style layer.
// Keep the two files in step by hand; paper.test.ts fails when they drift.

import { colorsFor, type ThemeColors, type ThemeMode } from "./tokens";

export const paperColors: Record<ThemeMode, Partial<ThemeColors>> = {
  dark: {
    bg: "#131311",
    surface: "#1b1b18",
    card: "#1f1f1c",
    elevated: "#282724",
    field: "#1f1f1c",
    border: "#2c2b26",
    cardBorder: "#2c2b26",
    borderStrong: "#77735f",
    text: "#efebe0",
    muted: "#a39e90",
    faint: "#979284",
    accent: "#efebe0",
    accentText: "#efebe0",
    accentTint: "rgba(239, 235, 224, 0.12)",
    accentSolid: "#efebe0",
    onAccent: "#131311",
    primary: "#efebe0",
    onPrimary: "#131311",
    focus: "#efebe0",
  },
  light: {
    bg: "#f3efe6",
    surface: "#fbf9f4",
    card: "#fbf9f4",
    elevated: "#e8e3d6",
    field: "#fbf9f4",
    border: "#d8d2c2",
    cardBorder: "#d8d2c2",
    borderStrong: "#85806f",
    text: "#16150f",
    muted: "#575346",
    faint: "#665f50",
    accent: "#16150f",
    accentText: "#16150f",
    accentTint: "rgba(22, 21, 15, 0.08)",
    accentSolid: "#16150f",
    onAccent: "#f3efe6",
    primary: "#16150f",
    onPrimary: "#f3efe6",
    focus: "#16150f",
  },
};

export function paperColorsFor(mode: ThemeMode): ThemeColors {
  return { ...colorsFor(mode), ...paperColors[mode] };
}
