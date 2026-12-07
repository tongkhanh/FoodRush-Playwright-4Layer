const { test, expect } = require('../../fixtures/test');

test('Trang chủ, danh mục và thực đơn nhà hàng', async ({ page, ui }) => {
  await ui.home.open();
  await expect(ui.home.thePizzaLab().first()).toBeVisible();
  await ui.restaurant.open('?id=1');
  await expect(ui.restaurant.bBQChickenPizza().first()).toBeVisible();
});
