import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { colors, colorsFor, fontSize, heatFor, labelTransform, landingBreakpoints, radius, tracking } from "./tokens";

describe("tokens", () => {
  it("exposes both neutral themes", () => {
    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      expect(c.bg).toBeTruthy();
      expect(c.accent).toBeTruthy();
      expect(c.danger).toBeTruthy();
      expect(c.success).toBeTruthy();
      expect(c.warning).toBeTruthy();
      // domain-specific roles are deliberately absent from the neutral kit
      expect(c).not.toHaveProperty("income");
    }
  });

  it("returns the mode-specific colour set and heat ramp", () => {
    expect(colorsFor("light")).toBe(colors.light);
    expect(heatFor("dark")).toHaveLength(5);
  });

  // The tone badges draw their text in the tone colour over a 10% tint of itself on
  // whatever surface they sit on. Keep that readable (WCAG 1.4.3) on every surface.
  it("keeps tone text above 4.5:1 on its own tint, on every surface, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };
    const tint = (tone: string, surface: string) => {
      const mixed = rgb(tone).map((v, i) => Math.round(v * 0.1 + (rgb(surface)[i] ?? 0) * 0.9));

      return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    };

    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      for (const tone of ["success", "warning", "danger"] as const) {
        for (const surface of [c.bg, c.surface, c.card]) {
          expect(ratio(c[tone], tint(c[tone], surface)), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  // WCAG 1.4.11 non-text contrast: control boundaries must clear 3:1 on raised card surfaces.
  it("keeps the control boundary at or above 3:1 on card and elevated, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };
    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      for (const surface of [c.card, c.elevated]) {
        expect(ratio(c.borderStrong, surface), `${mode} border-strong on ${surface}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  // A filled button's hover mixes 12% of the page text colour into its fill (see ui-core's
  // Button). The label must stay readable on it.
  it("keeps the filled button label above 4.5:1 on hover, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (rgbv: number[]) => {
      const [r, g, b] = rgbv.map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: number[], b: number[]) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };

    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      for (const fill of ["accent", "danger"] as const) {
        const hover = rgb(c[fill]).map((v, i) => v * 0.88 + (rgb(c.text)[i] ?? 0) * 0.12);
        expect(ratio(rgb(c.bg), hover), `${mode} ${fill} hover`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  // The three text tiers claim AA on every surface, so `faint` must clear 4.5:1
  // on the lightest surface it sits on (elevated/field), not only on the page.
  it("keeps faint text above 4.5:1 on every surface, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };

    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      for (const surface of [c.bg, c.surface, c.card, c.elevated, c.field]) {
        expect(ratio(c.faint, surface), `${mode} faint on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  // Status text uses the `*Text` tones (not the fills) so it clears AA on the
  // card surface where chips and error copy sit.
  it("keeps status text tones above 4.5:1 on the card surface, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };

    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      for (const tone of ["dangerText", "successText", "warningText"] as const) {
        for (const surface of [c.card, c.elevated]) {
          expect(ratio(c[tone], surface), `${mode} ${tone} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  // The solid accent fill carries white; the pair is the primary button/brand fill.
  it("keeps white above 4.5:1 on the solid accent, in both themes", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
    const lum = (hex: string) => {
      const [r, g, b] = rgb(hex).map((v) => {
        const c = v / 255;

        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }) as [number, number, number];

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];

      return (hi + 0.05) / (lo + 0.05);
    };

    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      expect(ratio(c.onAccent, c.accentSolid), `${mode} on-accent`).toBeGreaterThanOrEqual(4.5);
    }
  });

  // The base roles a style layer repaints. Their defaults must reproduce today's look.
  it("ships the primary, focus, pill and label roles with today's values", () => {
    for (const mode of ["dark", "light"] as const) {
      const c = colorsFor(mode);
      expect(c.primary, `${mode} primary`).toBe(c.accentSolid);
      expect(c.onPrimary, `${mode} on-primary`).toBe(c.onAccent);
      expect(c.focus, `${mode} focus`).toBe(c.accent);
    }
    expect(radius.pill).toBe(999);
    expect(labelTransform).toBe("uppercase");

    const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
    expect(css).toContain("--color-primary: var(--color-accent-solid);");
    expect(css).toContain("--color-on-primary: var(--color-on-accent);");
    expect(css).toContain("--color-focus: var(--color-accent);");
    expect(css).toContain("--radius-pill: 999px;");
    expect(css).toContain("--label-transform: uppercase;");
  });

  // Nothing below 11px, and caps tracking stays legible.
  it("keeps the smallest type size at 11px and caps tracking at or under 0.07em", () => {
    expect(fontSize.caps).toBe(11);
    expect(fontSize.hero).toBe(38);
    expect(tracking.caps).toBe(0.06);
  });
  // The CSS is what the browser reads, so guard its syntax too: 0.1.13 shipped
  // doubled values (0.6875rem6875rem, #868a90...), which made every affected
  // declaration invalid and fell back to inherited sizes and colours.
  it("publishes valid CSS values for type, tracking and faint", () => {
    const css = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");

    expect(css).not.toMatch(/#[0-9a-f]{9,}/i);
    expect(css).not.toMatch(/(\d+(?:px|rem|em))\1/);
    expect(css).toContain("--color-faint: #868a90;");
    expect(css).toContain("--text-3xs: 0.6875rem;");
    expect(css).toContain("--text-2xs: 0.6875rem;");
    expect(css).toContain("--text-caps: 0.6875rem;");
    expect(css).toContain("--tracking-caps: 0.06em;");
  });

  it("ships landing layout/motion tokens with reduced-motion collapse", () => {
    const css = readFileSync(new URL("./landing.css", import.meta.url), "utf8");
    for (const token of [
      "--measure: 1200px;",
      "--container: var(--measure);",
      "--gutter: clamp(16px, 4vw, 48px);",
      "--bp-mobile: 640px;",
      "--bp-tablet: 900px;",
      "--bp-desktop: 1000px;",
      "--bp-wide: 1360px;",
      "--type-caption: var(--text-3xs);",
      "--type-small: 14px;",
      "--type-body: 16px;",
      "--type-lede: clamp(17px, 1.6vw, 20px);",
      "--type-display-sm: clamp(34px, 4.4vw, 56px);",
      "--type-display: clamp(48px, 8vw, 104px);",
      "--accent-product: var(--color-accent-text);",
      "--space-9: 112px;",
      "--duration-1: 160ms;",
      "--duration-4: 1100ms;",
      "--ease-out:",
      "--ease-in-out:",
      "--ease-spring:",
      "--specular-color: var(--text-strong);",
    ]) {
      expect(css).toContain(token);
    }
    expect(landingBreakpoints).toEqual({ mobile: 640, tablet: 900, desktop: 1000, wide: 1360 });
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*--duration-1: 0s;/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*--duration-4: 0s;/);
  });

  it("exposes shared SPA chrome aliases in roles.css", () => {
    const css = readFileSync(new URL("./roles.css", import.meta.url), "utf8");
    for (const token of [
      "--control-h: var(--control-height);",
      "--control-h-sm: var(--control-height-sm);",
      "--card-title-tracking: 0;",
      "--card-title-transform: none;",
      "--nav-radius: 0;",
      "--nav-active-color: var(--color-text);",
      "--nav-active-weight: 600;",
      "--nav-active-shadow: none;",
      "--preview-dark-bg: var(--color-bg);",
      "--preview-dark-bar: var(--color-border-strong);",
      "--preview-dark-accent: var(--color-accent);",
      "--preview-light-bg: #f4f6f8;",
      "--preview-light-bar: #d3d8de;",
      "--preview-light-accent: var(--color-accent);",
      "--page-title-size: 2rem;",
      "--page-title-leading: 1.1;",
      "--page-title-tracking: -0.03em;",
      "--page-title-weight: 650;",
    ]) {
      expect(css).toContain(token);
    }
  });
});
