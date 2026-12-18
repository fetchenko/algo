import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@data-structures": fileURLToPath(new URL("./data-structures", import.meta.url)),
      "@shared": fileURLToPath(new URL("./shared", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["**/*.test.ts", "*.test.ts"],
    coverage: {
      include: ["**/*.ts"],
      exclude: ["**/*.test.ts"],
    },
  },
});
