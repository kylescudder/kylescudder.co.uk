import { defineConfig } from '@playwright/test'

// `bun run test:e2e` (e2e/run.ts) picks a free port. E2E_BASE_URL points the
// suite at a server started elsewhere, such as the production image in CI.
const externalBaseURL = process.env.E2E_BASE_URL
const port = Number(process.env.E2E_PORT || 44322)
const baseURL = externalBaseURL || `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './e2e',
  forbidOnly: !!process.env.CI,
  retries: 0,
  outputDir: process.env.E2E_OUTPUT_DIR || 'test-results',
  reporter: [
    ['list'],
    [
      'html',
      {
        open: 'never',
        outputFolder: process.env.E2E_REPORT_DIR || 'playwright-report'
      }
    ],
    [
      'json',
      {
        outputFile: process.env.E2E_RESULTS_FILE || 'artifacts/e2e/results.json'
      }
    ]
  ],
  use: {
    baseURL,
    screenshot: 'on',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure'
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } }
  ],
  webServer: externalBaseURL
    ? undefined
    : {
        command: `bun run build && bunx --no-install astro preview --ignore-lock --host 127.0.0.1 --port ${port}`,
        url: baseURL,
        reuseExistingServer: false,
        timeout: 120000
      }
})
