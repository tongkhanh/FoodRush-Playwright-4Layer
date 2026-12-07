const { test, expect } = require('@playwright/test');

// Locator actions use Playwright's actionability waits. Steps appear in traces and reports.
const action = Object.fromEntries([
  'click', 'tap', 'fill', 'press', 'check', 'uncheck', 'selectOption',
  'setInputFiles', 'dispatchEvent', 'evaluate'
].map(method => [method, (target, ...args) => test.step('UI ' + method, () => target[method](...args))]));

async function clickAndReload(page, button) {
  return test.step('Submit change and wait for navigation', async () => {
    const url = page.url();
    const reloaded = page.waitForResponse(response =>
      response.url() === url && response.request().isNavigationRequest());
    await action.click(button);
    expect((await reloaded).ok()).toBeTruthy();
    await page.waitForLoadState('domcontentloaded');
  });
}

module.exports = { action, clickAndReload };
