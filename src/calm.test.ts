import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// `calm` is the old name of `soft`; the alias is kept for one release.
const alias = readFileSync(new URL('./calm.css', import.meta.url), 'utf8')

describe('calm alias', () => {
  it('imports soft.css instead of restating values', () => {
    expect(alias).toContain('@import "./soft.css";')
    expect(alias).not.toContain('--radius-')
  })

  it('re-exports the old JS names', async () => {
    const mod = await import('./calm')
    expect(typeof mod.calmColorsFor).toBe('function')
    expect(mod.calmRadius.control).toBe(mod.softRadius.control)
  })
})
