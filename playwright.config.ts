import { defineConfig } from '@playwright/test';

const url = 'http://localhost:5288';

/** Runs in the Chrome that is installed on this computer. */
export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  timeout: 20_000,
  expect: { timeout: 3_000 },
  reporter: 'list',
  use: {
    baseURL: url,
    channel: 'chrome',
    viewport: { width: 390, height: 664 },
    contextOptions: { reducedMotion: 'reduce' },
  },
  // The built app, as a reviewer gets it.
  webServer: { command: 'npx vite build && npx vite preview --port 5288 --strictPort', url },
});
