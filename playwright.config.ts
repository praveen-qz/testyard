import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/scripts',
  fullyParallel: true,
  workers: 4,
  timeout: 60_000,
  // The site is on shared hosting, so allow for slow API responses.
  expect: { timeout: 15_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://testyard.onrender.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Uses the installed Google Chrome, so no browser download is needed.
    { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
  ],
});
