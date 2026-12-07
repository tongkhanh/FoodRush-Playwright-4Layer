const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');
const { pizza } = require('../../data/seed');

test('Giỏ tại nhà hàng tăng, giảm và xóa món khi về 0', async ({ page, ui }) => {
  await success(page.request, 'cart-action', 'add', pizza);
  await ui.restaurant.open('?id=1');
  await expect(ui.restaurant.cartQuantity()).toHaveText('1');
  await ui.restaurant.changeCartQuantity(0, 1);
  await expect(ui.restaurant.cartQuantity()).toHaveText('2');
  await ui.restaurant.changeCartQuantity(0, -1);
  await expect(ui.restaurant.cartQuantity()).toHaveText('1');
  await ui.restaurant.changeCartQuantity(0, -1);
  await expect(ui.restaurant.cartQuantity()).toHaveText('0');
  await expect(ui.restaurant.emptyCart()).toBeVisible();
  expect((await success(page.request, 'cart-action', 'get')).cart).toEqual([]);
});
