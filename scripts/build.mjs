import { build } from "esbuild";

// Bundle to a single ESM file so the published entry has no extensionless
// relative imports (which Node's ESM resolver rejects).
await build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  format: "esm",
  sourcemap: true,
  outfile: "dist/index.js",
  logLevel: "info",
});
