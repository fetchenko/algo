import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts", "*.test.ts"],
    coverage: {
      include: ["**/*.ts"],
      exclude: ["**/*.test.ts"],
    },
  },
});
