import { describe, expect, it } from 'vitest'
import { colors, colorsFor, fontSize, heatFor, tracking } from './tokens'

describe('tokens', () => {
  it('exposes both neutral themes', () => {
    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      expect(c.bg).toBeTruthy()
      expect(c.accent).toBeTruthy()
      expect(c.danger).toBeTruthy()
      expect(c.success).toBeTruthy()
      expect(c.warning).toBeTruthy()
      // domain-specific roles are deliberately absent from the neutral kit
      expect(c).not.toHaveProperty('income')
    }
  })

  it('returns the mode-specific colour set and heat ramp', () => {
    expect(colorsFor('light')).toBe(colors.light)
    expect(heatFor('dark')).toHaveLength(5)
  })

  // The tone badges draw their text in the tone colour over a 10% tint of itself on
  // whatever surface they sit on. Keep that readable (WCAG 1.4.3) on every surface.
  it('keeps tone text above 4.5:1 on its own tint, on every surface, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }
    const tint = (tone: string, surface: string) => {
      const mixed = rgb(tone).map((v, i) => Math.round(v * 0.1 + (rgb(surface)[i] ?? 0) * 0.9))

      return `#${mixed.map((v) => v.toString(16).padStart(2, '0')).join('')}`
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const tone of ['success', 'warning', 'danger'] as const) {
        for (const surface of [c.bg, c.surface, c.card]) {
          expect(ratio(c[tone], tint(c[tone], surface)), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5)
        }
      }
    }
  })

  // A filled button's hover mixes 12% of the page text colour into its fill (see ui-core's
  // Button). The label must stay readable on it.
  it('keeps the filled button label above 4.5:1 on hover, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (rgbv: number[]) => {
      const [r, g, b] = rgbv.map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: number[], b: number[]) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const fill of ['accent', 'danger'] as const) {
        const hover = rgb(c[fill]).map((v, i) => v * 0.88 + (rgb(c.text)[i] ?? 0) * 0.12)
        expect(ratio(rgb(c.bg), hover), `${mode} ${fill} hover`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  // The three text tiers claim AA on every surface, so `faint` must clear 4.5:1
  // on the lightest surface it sits on (elevated/field), not only on the page.
  it('keeps faint text above 4.5:1 on every surface, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const surface of [c.bg, c.surface, c.card, c.elevated, c.field]) {
        expect(ratio(c.faint, surface), `${mode} faint on ${surface}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  // Status text uses the `*Text` tones (not the fills) so it clears AA on the
  // card surface where chips and error copy sit.
  it('keeps status text tones above 4.5:1 on the card surface, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const tone of ['dangerText', 'successText', 'warningText'] as const) {
        for (const surface of [c.card, c.elevated]) {
          expect(ratio(c[tone], surface), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5)
        }
      }
    }
  })

  // The solid accent fill carries white; the pair is the primary button/brand fill.
  it('keeps white above 4.5:1 on the solid accent, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      expect(ratio(c.onAccent, c.accentSolid), `${mode} on-accent`).toBeGreaterThanOrEqual(4.5)
    }
  })

  // Nothing below 11px, and caps tracking stays legible.
  it('keeps the smallest type size at 11px and caps tracking at or under 0.07em', () => {
    expect(fontSize.caps).toBeGreaterThanOrEqual(11)
    expect(tracking.caps).toBeLessThanOrEqual(0.07)
  })

  // The three text tiers claim AA on every surface, so `faint` must clear 4.5:1
  // on the lightest surface it sits on (elevated/field), not only on the page.
  it('keeps faint text above 4.5:1 on every surface, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const surface of [c.bg, c.surface, c.card, c.elevated, c.field]) {
        expect(ratio(c.faint, surface), `${mode} faint on ${surface}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  // Status text uses the `*Text` tones (not the fills) so it clears AA on the
  // card surface where chips and error copy sit.
  it('keeps status text tones above 4.5:1 on the card surface, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      for (const tone of ['dangerText', 'successText', 'warningText'] as const) {
        for (const surface of [c.card, c.elevated]) {
          expect(ratio(c[tone], surface), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5)
        }
      }
    }
  })

  // The solid accent fill carries white; the pair is the primary button/brand fill.
  it('keeps white above 4.5:1 on the solid accent, in both themes', () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      }) as [number, number, number]

      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number]

      return (hi + 0.05) / (lo + 0.05)
    }

    for (const mode of ['dark', 'light'] as const) {
      const c = colorsFor(mode)
      expect(ratio(c.onAccent, c.accentSolid), `${mode} on-accent`).toBeGreaterThanOrEqual(4.5)
    }
  })

  // Nothing below 11px, and caps tracking stays legible.
  it('keeps the smallest type size at 11px and caps tracking at or under 0.07em', () => {
    expect(fontSize.caps).toBeGreaterThanOrEqual(11)
    expect(tracking.caps).toBeLessThanOrEqual(0.07)
  })
})
