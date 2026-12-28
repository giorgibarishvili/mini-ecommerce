import { defineConfig } from "vitest/config";
import { testDatabaseUrl } from "./tests/test-database.js";

export default defineConfig({
  test: {
    env: { DATABASE_URL: testDatabaseUrl },
    globalSetup: "./tests/global-setup.ts",
  },
});
