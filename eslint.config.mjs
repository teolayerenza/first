import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Copiado de node_modules en predev/prebuild (scripts/copy-maplibre-worker.mjs).
    "public/maplibre-gl-worker.mjs",
    // Proyectos aparte que viven en este repo (tienen su propia configuración).
    "viajes-marcelo/**",
    "reels/**",
  ]),
]);

export default eslintConfig;
