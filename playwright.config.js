const { defineConfig } = require('@playwright/test');
const { local } = require('./resources/config.json');
const browserName = process.env.FOODRUSH_BROWSER || 'chromium';

const demo = process.env.FOODRUSH_DEMO === '1';
const demoSlowMo = Number(process.env.FOODRUSH_DEMO_SLOW_MS ?? 450);
if (demo && (!Number.isInteger(demoSlowMo) || demoSlowMo < 0 || demoSlowMo > 2000)) {
  throw new Error('FOODRUSH_DEMO_SLOW_MS must be an integer between 0 and 2000.');
}

module.exports = defineConfig({
  testDir: './tests',
  testIgnore: [
    ...(process.env.FOODRUSH_PERF === '1' ? [] : ['**/quality/**']),
    ...(demo ? [] : ['**/demo/**'])
  ],
  globalSetup: './infra/validate-environment.cjs',
  workers: 1,
  timeout: demo ? Math.max(local.timeout, 90000) : local.timeout,
  reporter: [['list'], process.env.FOODRUSH_REPORT_MODE === 'blob' ? ['blob'] : ['html', { open: 'never' }], ['junit', { outputFile: process.env.PLAYWRIGHT_JUNIT_OUTPUT_FILE || 'reports/junit.xml' }]],
  use: {
    baseURL: process.env.FOODRUSH_TEST_URL,
    browserName,
    ...(demo ? { headless: false, viewport: { width: 1440, height: 900 }, launchOptions: { slowMo: demoSlowMo } } : {}),
    ...(browserName === 'chromium' ? { channel: process.env.FOODRUSH_BROWSER_CHANNEL || local.channel } : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  }
});
