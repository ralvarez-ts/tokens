import { defineConfig } from 'vitest/config'

// Pure token objects + CSS; node is enough.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
