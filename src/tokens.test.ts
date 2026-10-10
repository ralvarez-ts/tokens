import { describe, expect, it } from 'vitest'
import { colors, colorsFor, heatFor } from './tokens'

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
})
