// Neutral, domain-agnostic design tokens. App-specific roles — brand marks and
// finance/money semantics — are intentionally NOT here; a consuming app layers
// them on top (see finance-platform's money tokens). This file is the typed
// mirror of tokens.css; keep the two in step by hand.

export type ThemeMode = "dark" | "light";

export interface ThemeColors {
  bg: string;
  surface: string;
  card: string;
  elevated: string;
  border: string;
  cardBorder: string;
  borderStrong: string;
  field: string;
  text: string;
  muted: string;
  faint: string;
  accent: string;
  accentText: string;
  accentTint: string;
  // A fill safe behind `onAccent` text (white), and that label colour.
  accentSolid: string;
  onAccent: string;
  overlay: string;
  // Status is self-contained (not derived from a domain role); an app maps its
  // own semantics onto these. The fills are for surfaces/swatches; the `*Text`
  // tones are the AA-safe colours for status text and chips.
  danger: string;
  success: string;
  warning: string;
  dangerText: string;
  successText: string;
  warningText: string;
  // Primary action fill and its label. Aliases of accentSolid/onAccent by default;
  // a style layer may repaint them without touching the accent.
  primary: string;
  onPrimary: string;
  // The focus-ring colour (the accent by default).
  focus: string;
}

export const colors: Record<ThemeMode, ThemeColors> = {
  dark: {
    bg: "#0b0c0d",
    surface: "#101112",
    card: "#141516",
    elevated: "#1a1b1d",
    border: "#232527",
    cardBorder: "#232527",
    borderStrong: "#6a6f75",
    field: "#1a1b1d",
    text: "#d6d8da",
    muted: "#9a9ea3",
    faint: "#868a90",
    accent: "#0090ab",
    accentText: "#27b5d0",
    accentTint: "rgba(0, 144, 171, 0.16)",
    accentSolid: "#007d94",
    onAccent: "#ffffff",
    overlay: "rgba(0, 0, 0, 0.7)",
    danger: "#f04b42",
    success: "#1f9e5c",
    warning: "#b8860f",
    dangerText: "#ff8a83",
    successText: "#4cc789",
    warningText: "#e0b04a",
    primary: "#007d94",
    onPrimary: "#ffffff",
    focus: "#0090ab",
  },
  light: {
    bg: "#f1f2f3",
    surface: "#e8e9ea",
    card: "#ffffff",
    elevated: "#f6f7f8",
    border: "#d9dbdd",
    cardBorder: "#d9dbdd",
    borderStrong: "#7a7e83",
    field: "#ffffff",
    text: "#1b1d1f",
    muted: "#4f5358",
    faint: "#5d6166",
    accent: "#007085",
    accentText: "#005566",
    accentTint: "rgba(0, 112, 133, 0.12)",
    accentSolid: "#007085",
    onAccent: "#ffffff",
    overlay: "rgba(27, 29, 31, 0.45)",
    danger: "#ae322b",
    success: "#166e40",
    warning: "#7c5a0b",
    dangerText: "#9d2a24",
    successText: "#135c36",
    warningText: "#6b4d08",
    primary: "#007085",
    onPrimary: "#ffffff",
    focus: "#007085",
  },
};

// Heatmap magnitude ramp, weakest -> strongest. Single-hue sequential, so it
// is domain-neutral; an app can override it.
export const heat: Record<ThemeMode, readonly string[]> = {
  dark: ["#17191b", "#0d3b46", "#00596b", "#0090ab", "#6fdcf0"],
  light: ["#eef1f2", "#cfe6ea", "#9fd3dc", "#4fb6c8", "#007085"],
};

// Radius (px).
export const radius = {
  sm: 3,
  md: 6,
  lg: 6,
  card: 6,
  control: 4,
  chip: 3,
  badge: 8,
  pill: 999,
  sheet: 16,
} as const;

// Control height ladder (px).
export const control = { h: 40, hSm: 32, cardHeaderH: 44 } as const;

// Motion durations (ms) and the calm easing curve.
export const calmMotion = { easeCalm: "cubic-bezier(0.22, 1, 0.36, 1)", micro: 140, panel: 220 } as const;

// Chip height (px) — status chips / tags.
export const chipH = 17;

// Label case for nav group / palette group / status-popover headings (mirrors --label-transform).
export const labelTransform = "uppercase" as const;

// Card footer floor heights (px).
export const footerH = { stats: 44, summary: 36, pager: 32 } as const;

// Type sizes (px).
export const fontSize = {
  caps: 11,
  xs: 12,
  kpi: 18,
  title: 20,
  hero: 38,
} as const;

// Named landing breakpoints (px) — mirrors --bp-* in landing.css.
export const landingBreakpoints = {
  mobile: 640,
  tablet: 900,
  desktop: 1000,
  wide: 1360,
} as const;

// Layout (px).
export const layout = {
  kpi: 76,
  row1: 300,
  rail: 300,
  railSm: 260,
  gap: 10,
  sidebarW: 200,
  sidebarRailW: 52,
  mobileNavH: 56,
  chartMinH: 420,
  chartMinHTall: 480,
} as const;

// Motion durations (ms) — mirrors the --duration-* tokens.
export const motion = { fast: 100, base: 150, slow: 250, pulse: 1500, spin: 700 } as const;

// Caps/label tracking (em) — mirrors --tracking-label.
export const tracking = { label: 0.02, caps: 0.06 } as const;

// KPI sparkline size (px).
export const spark = { w: 56, h: 22 } as const;

// Chart plot band (px).
export const chartPlot = { min: 160, max: 190, axis: 16 } as const;

// Expanded table sub-row floor (px).
export const rowHExpanded = 28;

// Installment ribbon block (px).
export const ribbon = { block: 10, gap: 2, radius: 1 } as const;

export function colorsFor(mode: ThemeMode): ThemeColors {
  return mode === "light" ? colors.light : colors.dark;
}

export function heatFor(mode: ThemeMode): readonly string[] {
  return mode === "light" ? heat.light : heat.dark;
}
