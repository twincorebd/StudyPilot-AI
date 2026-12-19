import { defineConfig, devices } from '@playwright/test'

// End-to-end tests run against the Vite dev server on its own port, so they never
// clash with a dev server you already have open on :5173. Every test gets a fresh
// browser context, which means fresh localStorage and the seeded demo data.
const PORT = Number(process.env.E2E_PORT ?? 5180)
const baseURL = process.env.E2E_BASE_URL ?? `http://127.0.0.1:${PORT}`

export default defineConfig({
  testDir: './e2e',
  testMatch: /.*\.e2e\.ts$/,
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } }, testIgnore: /mobile\.e2e\.ts/ },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] }, testMatch: /mobile\.e2e\.ts/ },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `npx vite --host 127.0.0.1 --port ${PORT} --strictPort`,
        url: baseURL,
        // Never borrow a server another run started: that run stops it when it
        // finishes, which breaks this one halfway. A second run at the same time
        // fails at once with "already used" instead (use E2E_PORT for a second run).
        reuseExistingServer: false,
        timeout: 120_000,
      },
})
