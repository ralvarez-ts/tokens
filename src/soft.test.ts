import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { softChipH, softColors, softColorsFor, softFontSize, softGapCard, softRadius } from "./soft";
import type { ThemeColors, ThemeMode } from "./tokens";

const base = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("./soft.css", import.meta.url), "utf8");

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
// The rule block of soft.css for a mode: dark is the `:not([data-theme="light"])` block, light the other.
const block = (mode: ThemeMode) => {
  const head =
    mode === "dark"
      ? ':root[data-style="soft"]:not([data-theme="light"])'
      : ':root[data-style="soft"][data-theme="light"]';
  const start = layer.indexOf(head);
  expect(start, `${mode} block`).toBeGreaterThan(-1);

  return layer.slice(start, layer.indexOf("}", start));
};

describe("soft layer", () => {
  it("adds no custom property the base tokens do not have", () => {
    const names = new Set(layer.match(/--[a-z0-9-]+(?=:)/g));
    for (const name of names) expect(base, name).toContain(`${name}:`);
  });

  it("matches its typed mirror, colour by colour", () => {
    for (const mode of ["dark", "light"] as const) {
      const css = block(mode);
      for (const [key, value] of Object.entries(softColors[mode])) {
        // the dark layer aliases field to elevated, so it has no literal to find
        if (mode === "dark" && key === "field") continue;
        expect(css, `${mode} ${key}`).toContain(`--color-${kebab(key)}: ${value};`);
      }
    }
  });

  it("matches its typed mirror for radius, chip, type and gap", () => {
    const css = layer.slice(0, layer.indexOf(':not([data-theme="light"])'));
    for (const [key, px] of Object.entries(softRadius)) {
      if (key === "chip") expect(css).toContain("--radius-chip: 999px;");
      else expect(css, key).toContain(`--radius-${key}: ${px}px;`);
    }
    expect(css).toContain(`--chip-h: ${softChipH / 16}rem;`);
    expect(css).toContain(`--text-body: ${softFontSize.body / 16}rem;`);
    expect(css).toContain(`--text-kpi: ${softFontSize.kpi / 16}rem;`);
    expect(css).toContain(`--gap-card: ${softGapCard}px;`);
  });

  it("leaves the control boundary and the status tones to the base", () => {
    for (const forbidden of [
      "--color-border-strong",
      "--color-control-border",
      "--color-danger",
      "--color-success",
      "--color-warning",
    ]) {
      expect(layer, forbidden).not.toContain(`${forbidden}:`);
    }
  });

  // The same contrast claims the base tokens make, on the soft surfaces.
  for (const mode of ["dark", "light"] as const) {
    const c = (): ThemeColors => softColorsFor(mode);

    it(`keeps text, muted and faint above 4.5:1 on every ${mode} surface`, () => {
      const t = c();
      for (const surface of [t.bg, t.surface, t.card, t.elevated, t.field]) {
        for (const tier of ["text", "muted", "faint"] as const) {
          expect(ratio(t[tier], surface), `${mode} ${tier} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it(`keeps status text and accent text above 4.5:1 on the ${mode} card and elevated surfaces`, () => {
      const t = c();
      for (const tone of ["dangerText", "successText", "warningText", "accentText"] as const) {
        for (const surface of [t.card, t.elevated]) {
          expect(ratio(t[tone], surface), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it(`keeps the ${mode} filled-accent label above 4.5:1`, () => {
      const t = c();
      expect(ratio(t.onAccent, t.accentSolid), `${mode} on-accent on accent-solid`).toBeGreaterThanOrEqual(4.5);
    });
  }
});
