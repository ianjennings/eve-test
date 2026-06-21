import { defineConfig } from "vitest/config";
import { config } from "dotenv";

config();

export default defineConfig({
  test: {
    // TestDriver needs long timeouts for sandbox provisioning,
    // cleanup, and recording uploads.
    testTimeout: 900000,
    hookTimeout: 900000,
  },
});
