import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Emscripten emits a large, machine-generated runtime bundle here. It is
  // shipped as a static asset and must never be linted as application code.
  globalIgnores([".next/**", "out/**", "public/game/**", "next-env.d.ts"]),
]);
