const { test: base, expect } = require('@playwright/test');
const { createPages } = require('../pages');
const { login } = require('../core/api');

const test = base.extend({
  ui: async ({ page }, use) => use(createPages(page)),
  page: async ({ page, baseURL }, use) => {
    if (process.env.FOODRUSH_DEMO === '1') {
      await use(page);
      return;
    }
    const host = new URL(baseURL).origin;
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === host) return route.continue();
      if (url.pathname.includes('/lucide') && url.pathname.endsWith('.js')) {
        return route.fulfill({ contentType: 'application/javascript', body: 'window.lucide = { createIcons() {} };' });
      }
      return route.abort();
    });
    await use(page);
  },
  merchantRequest: async ({ playwright, baseURL }, use) => {
    const request = await playwright.request.newContext({ baseURL });
    try {
      await login(request, 'merchant');
      await use(request);
    } finally {
      await request.dispose();
    }
  }
});

module.exports = { test, expect };
