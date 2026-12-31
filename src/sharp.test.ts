import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sharpChipH, sharpColors, sharpColorsFor, sharpFontSize, sharpGapCard, sharpRadius } from "./sharp";
import type { ThemeColors, ThemeMode } from "./tokens";

const base = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("./sharp.css", import.meta.url), "utf8");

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
// The colour block of sharp.css for a mode: dark is the `:not([data-theme="light"])` block, light the other.
const block = (mode: ThemeMode) => {
  const head =
    mode === "dark"
      ? ':root[data-style="sharp"]:not([data-theme="light"]) {'
      : ':root[data-style="sharp"][data-theme="light"] {';
  const start = layer.indexOf(head);
  expect(start, `${mode} block`).toBeGreaterThan(-1);

  return layer.slice(start, layer.indexOf("}", start));
};

describe("sharp layer", () => {
  it("adds no custom property the base tokens do not have", () => {
    const names = new Set(layer.match(/--[a-z0-9-]+(?=:)/g));
    for (const name of names) expect(base, name).toContain(`${name}:`);
  });

  it("matches its typed mirror, colour by colour", () => {
    for (const mode of ["dark", "light"] as const) {
      const css = block(mode);
      for (const [key, value] of Object.entries(sharpColors[mode])) {
        // the dark layer aliases field to elevated, so it has no literal to find
        if (mode === "dark" && key === "field") continue;
        // focus is an alias of the text colour, not a literal
        if (key === "focus") {
          // declared once in the base block, as an alias of the text colour
          expect(layer, `${mode} focus`).toContain("--color-focus: var(--color-text);");
          continue;
        }
        expect(css, `${mode} ${key}`).toContain(`--color-${kebab(key)}: ${value};`);
      }
    }
  });

  it("squares every radius and removes every shadow", () => {
    const css = layer.slice(0, layer.indexOf(':not([data-theme="light"])'));
    for (const key of Object.keys(sharpRadius)) {
      expect(css, key).toContain(`--radius-${key}: 0;`);
    }
    for (const shadow of ["card", "panel", "glow", "inset-glow"]) {
      expect(css, shadow).toContain(`--shadow-${shadow}: none;`);
    }
  });

  it("matches its typed mirror for chip, type and gap", () => {
    const css = layer.slice(0, layer.indexOf(':not([data-theme="light"])'));
    expect(css).toContain(`--chip-h: ${sharpChipH / 16}rem;`);
    expect(css).toContain(`--text-body: ${sharpFontSize.body / 16}rem;`);
    expect(css).toContain(`--text-kpi: ${sharpFontSize.kpi / 16}rem;`);
    expect(css).toContain(`--gap-card: ${sharpGapCard}px;`);
    expect(css).toContain("--label-transform: none;");
  });

  it("leaves the figures font to the app", () => {
    const declarations = layer.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(declarations).not.toContain("--font-values:");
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

  // The same contrast claims the base tokens make, on the sharp surfaces.
  for (const mode of ["dark", "light"] as const) {
    const c = (): ThemeColors => sharpColorsFor(mode);

    it(`keeps text, muted and faint above 4.5:1 on every ${mode} surface`, () => {
      const t = c();
      for (const surface of [t.bg, t.surface, t.card, t.elevated, t.field]) {
        for (const tier of ["text", "muted", "faint"] as const) {
          expect(ratio(t[tier], surface), `${mode} ${tier} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });

    it(`keeps the ${mode} primary label above 4.5:1`, () => {
      const t = c();
      expect(ratio(t.onPrimary, t.primary), `${mode} on-primary`).toBeGreaterThanOrEqual(4.5);
    });

    it(`keeps the ${mode} control boundary at or above 3:1 on card and elevated (WCAG 1.4.11)`, () => {
      const t = c();
      for (const surface of [t.card, t.elevated]) {
        expect(ratio(t.borderStrong, surface), `${mode} border-strong on ${surface}`).toBeGreaterThanOrEqual(3);
      }
    });
    it(`keeps the ${mode} ink focus ring above 3:1 on bg, surface and card`, () => {
      const t = c();
      for (const surface of [t.bg, t.surface, t.card]) {
        expect(ratio(t.focus, surface), `${mode} focus on ${surface}`).toBeGreaterThanOrEqual(3);
      }
    });
  }
});
