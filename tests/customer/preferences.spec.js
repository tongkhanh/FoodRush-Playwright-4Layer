const { test, expect } = require('../../fixtures/test');
const { login } = require('../../core/api');

test('Dark Mode áp dụng và gỡ bộ lọc trên trang hồ sơ', async ({ page, ui }) => {
  await login(page.request, 'customer');
  await ui.profile.open();
  const toggle = ui.profile.inputOnchangeToggleDarkMode();
  await ui.profile.pressToggle(toggle, 'Space');
  await expect(ui.profile.content()).toHaveCSS('filter', 'invert(1) hue-rotate(180deg)');
  await ui.profile.pressToggle(toggle, 'Space');
  await expect(ui.profile.content()).toHaveCSS('filter', 'none');
});
