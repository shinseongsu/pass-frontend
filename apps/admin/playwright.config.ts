import { defineConfig } from '@playwright/test';

// ADMIN_TEST_PORT lets tests run beside a dev server that already uses 3003.
const port = Number(process.env.ADMIN_TEST_PORT ?? 3003);
const url = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL: url, headless: true, screenshot: 'only-on-failure' },
  webServer: {
    command: `pnpm exec next dev --hostname 127.0.0.1 --port ${port}`,
    url,
    reuseExistingServer: true,
    timeout: 120000,
  },
});
