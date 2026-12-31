import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { paperColors, paperColorsFor } from "./paper";
import type { ThemeColors, ThemeMode } from "./tokens";

const base = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("./paper.css", import.meta.url), "utf8");

const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
const lum = ([r, g, b]: [number, number, number]) => {
  const [lr, lg, lb] = [r, g, b].map((v) => {
    const c = v / 255;

    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];

  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(rgb(a)), lum(rgb(b))].sort((x, y) => y - x) as [number, number];

  return (hi + 0.05) / (lo + 0.05);
};

const kebab = (k: string) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const block = (mode: ThemeMode) => {
  const head =
    mode === "dark"
      ? ':root[data-style="hybrid"]:not([data-theme="light"]) {'
      : ':root[data-style="hybrid"][data-theme="light"] {';
  const start = layer.indexOf(head);
  expect(start, `${mode} block`).toBeGreaterThan(-1);

  return layer.slice(start, layer.indexOf("}", start));
};

describe("paper palette", () => {
  it("adds no custom property the base tokens do not have", () => {
    const names = new Set(layer.match(/--[a-z0-9-]+(?=:)/g));
    for (const name of names) expect(base, name).toContain(`${name}:`);
  });

  it("matches its typed mirror, colour by colour", () => {
    for (const mode of ["dark", "light"] as const) {
      const css = block(mode);
      for (const [key, value] of Object.entries(paperColors[mode])) {
        expect(css, `${mode} ${key}`).toContain(`--color-${kebab(key)}: ${value};`);
      }
      expect(css, `${mode} sets the figures font`).toContain("--font-values: var(--font-mono);");
    }
  });

  for (const mode of ["dark", "light"] as const) {
    const c = (): ThemeColors => paperColorsFor(mode);

    it(`keeps text, muted and faint above 4.5:1 on every ${mode} surface`, () => {
      const t = c();
      for (const surface of [t.bg, t.surface, t.card, t.elevated, t.field]) {
        for (const tier of ["text", "muted", "faint"] as const) {
          expect(ratio(t[tier], surface), `${mode} ${tier} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it(`keeps the ${mode} control boundary at or above 3:1 on card and elevated (WCAG 1.4.11)`, () => {
      const t = c();
      for (const surface of [t.card, t.elevated]) {
        expect(ratio(t.borderStrong, surface), `${mode} border-strong on ${surface}`).toBeGreaterThanOrEqual(3);
      }
    });

    it(`keeps the ${mode} primary label above 4.5:1`, () => {
      const t = c();
      expect(ratio(t.onPrimary, t.primary), `${mode} on-primary`).toBeGreaterThanOrEqual(4.5);
    });

    it(`keeps the ${mode} ink focus ring above 3:1 on bg, surface and card`, () => {
      const t = c();
      for (const surface of [t.bg, t.surface, t.card]) {
        expect(ratio(t.focus, surface), `${mode} focus on ${surface}`).toBeGreaterThanOrEqual(3);
      }
    });
  }
});
