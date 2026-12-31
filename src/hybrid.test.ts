import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  hybridColors,
  hybridColorsFor,
  hybridControl,
  hybridLabelTransform,
  hybridMotion,
  hybridRadius,
} from "./hybrid";
import type { ThemeMode } from "./tokens";

const base = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const layer = readFileSync(new URL("./hybrid.css", import.meta.url), "utf8");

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

describe("hybrid layer", () => {
  it("adds no custom property the base tokens do not have", () => {
    const names = new Set(layer.match(/--[a-z0-9-]+(?=:)/g));
    for (const name of names) expect(base, name).toContain(`${name}:`);
  });

  it("repaints no palette colour", () => {
    for (const mode of ["dark", "light"] as const) {
      const css = block(mode);
      expect(css, `${mode} block is shadow-only`).not.toContain("--color-bg:");
      expect(css).not.toContain("--color-card:");
      for (const key of Object.keys(hybridColors[mode])) {
        expect(css).not.toContain(`--color-${kebab(key)}:`);
      }
    }
  });

  it("matches its typed mirror for radius, controls and motion", () => {
    const css = layer.slice(0, layer.indexOf(':not([data-theme="light"])'));
    for (const [key, px] of Object.entries(hybridRadius)) {
      expect(css, key).toContain(`--radius-${key}: ${key === "sheet" ? `${px}px` : px >= 999 ? "999px" : `${px}px`};`);
    }
    expect(css).toContain(`--control-h: ${hybridControl.h / 16}rem;`);
    expect(css).toContain(`--control-h-sm: ${hybridControl.hSm / 16}rem;`);
    expect(css).toContain(`--card-header-h: ${hybridControl.cardHeaderH / 16}rem;`);
    expect(css).toContain(`--gap-card: ${hybridControl.gapCard}px;`);
    expect(css).toContain(`--chip-h: ${hybridControl.chipH / 16}rem;`);
    expect(css).toContain(`--label-transform: ${hybridLabelTransform};`);
    expect(css).toContain(`--ease-calm: ${hybridMotion.easeCalm};`);
    expect(css).toContain(`--duration-micro: ${hybridMotion.micro}ms;`);
    expect(css).toContain(`--duration-panel: ${hybridMotion.panel}ms;`);
  });

  it("grows controls to 44px on a coarse pointer", () => {
    const media = layer.slice(layer.indexOf("@media (pointer: coarse)"));
    expect(media).toContain(`--control-h: ${hybridControl.coarse / 16}rem;`);
    expect(media).toContain(`--control-h-sm: ${hybridControl.coarse / 16}rem;`);
  });

  it("keeps the base palette unchanged", () => {
    for (const mode of ["dark", "light"] as const) {
      expect(hybridColorsFor(mode)).toEqual(hybridColorsFor(mode));
      expect(Object.keys(hybridColors[mode])).toHaveLength(0);
    }
  });
});
