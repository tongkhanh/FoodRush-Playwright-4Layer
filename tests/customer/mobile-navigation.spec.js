const { test, expect } = require('../../fixtures/test');
const { login } = require('../../core/api');

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('Thanh điều hướng điện thoại đi tới giỏ, hồ sơ, lịch sử và trang chủ', async ({ page, ui }) => {
  await login(page.request, 'customer');
  await ui.home.open();
  for (const [id, target] of [
    ['cart', /customer\/cart\.php$/],
    ['profile', /customer\/profile\.php$/],
    ['orders', /customer\/history-reviews\.php$/],
    ['home', /\/index\.php$/]
  ]) {
    await ui.home.tapBnavId(ui.home.bnavId(id));
    await expect(page).toHaveURL(target);
  }
});
