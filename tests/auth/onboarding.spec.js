const { test, expect } = require('../../fixtures/test');

test('Onboarding tiến tới đăng nhập', async ({ page, ui }) => {
  await ui.onboarding.open();
  await ui.onboarding.clickSlide0ButtonOnclickNextSlide();
  await ui.onboarding.clickSlide1ButtonOnclickNextSlide();
  await ui.onboarding.clickSlide2ButtonOnclickGoToAuth();
  await expect(page).toHaveURL(/auth\.(php|html)/, {timeout: 10000});
  expect((await page.reload({waitUntil:'domcontentloaded'})).status(), 'Onboarding phải dẫn tới trang đăng nhập tồn tại').toBe(200);
});
