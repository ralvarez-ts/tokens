// The typed mirror of calm.css: an opt-in layer over the base tokens (see tokens.ts). Only what the layer
// changes is listed; `calmColorsFor` and `calmRadius` return the base value merged with it. Keep the two
// files in step by hand; calm.test.ts fails when they drift.

import { colorsFor, type ThemeColors, type ThemeMode } from './tokens'

export const calmColors: Record<ThemeMode, Partial<ThemeColors>> = {
  dark: {
    bg: '#0c0e11',
    surface: '#12151a',
    card: '#171b21',
    elevated: '#1e232a',
    field: '#1e232a', // the CSS aliases it to elevated
    border: '#282c32',
    cardBorder: '#282c32',
    text: '#eceef1',
    muted: '#a0a7b1',
    faint: '#929aa5',
    accentText: '#2bbbd6',
    accentTint: 'rgba(43, 187, 214, 0.14)',
    accentSolid: '#077a91',
  },
  light: {
    bg: '#f4f5f7',
    surface: '#eceef1',
    card: '#ffffff',
    elevated: '#f4f5f7',
    field: '#ffffff',
    border: '#e3e6ea',
    cardBorder: '#e3e6ea',
    text: '#14171a',
    muted: '#565d66',
    faint: '#5a616b',
    accentText: '#00677d',
    accentTint: 'rgba(0, 117, 140, 0.1)',
    accentSolid: '#00758c',
  },
}

// Radius (px). A pill chip is "as round as it gets", so it is a number large enough to be one.
export const calmRadius = { sm: 8, md: 10, lg: 16, card: 16, control: 10, chip: 999 } as const

// Chip height (px).
export const calmChipH = 22

// Type sizes (px).
export const calmFontSize = { caps: 12, xs: 12, body: 15, kpi: 22 } as const

// Gap between cards (px).
export const calmGapCard = 12

export function calmColorsFor(mode: ThemeMode): ThemeColors {
  return { ...colorsFor(mode), ...calmColors[mode] }
}
