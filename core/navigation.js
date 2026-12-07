const { expect } = require('@playwright/test');
const path = (url) => new URL(url).pathname;

async function open(page, route) {
  const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
  expect(response.ok()).toBe(true);
  expect(path(page.url())).toBe('/' + route.split('?')[0]);
  expect(await page.content()).not.toMatch(/Fatal error|Uncaught |Lỗi kết nối MySQL|Database chưa được khởi tạo/i);
}

module.exports = { open };
