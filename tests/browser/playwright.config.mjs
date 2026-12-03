// Antz Design System browser tests (TD-004). Uses the Google Chrome already installed: no browser downloads.
// Visual baselines are made on macOS; fonts render differently on other systems, so CI on Linux needs its own baselines.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.mjs',
  reporter: 'list',
  timeout: 60_000, // the installed Chrome sometimes takes over 30s to start a context on a busy laptop
  workers: 4, // more parallel Chrome instances made context setup time out on a laptop
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002 } },
  use: { channel: 'chrome', headless: true, viewport: { width: 1280, height: 900 } },
});
