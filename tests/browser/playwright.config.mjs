// Antz Design System browser tests (TD-004). Uses the Google Chrome already installed: no browser downloads.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.mjs',
  reporter: 'list',
  use: { channel: 'chrome', headless: true },
});
