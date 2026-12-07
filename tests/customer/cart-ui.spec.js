const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');

test('Mở món, chọn số lượng, thêm và chỉnh giỏ trên giao diện', async ({ page, ui }) => {
  await ui.restaurant.open('?id=1');
  await ui.restaurant.clickFoodCard(ui.restaurant.foodCard().filter({ hasText: 'Margherita Classic' }).first());
  await expect(ui.restaurant.modalName()).toHaveText('Margherita Classic');
  await ui.restaurant.clickFoodModalButtonOnclickChangeQty1();
  await expect(ui.restaurant.portionQuantity()).toHaveText('2');
  const added = page.waitForResponse(response => response.url().endsWith('/api/cart-action.php'));
  await ui.restaurant.clickAddToCartButton2();
  await added;
  await ui.cart.open();
  await expect(ui.cart.margheritaClassic().first()).toBeVisible();
  await ui.cart.clickButtonOnclickUpdateQty01();
  await expect.poll(async () => (await success(page.request,'cart-action','get')).cart[0]?.qty).toBe(3);
  await ui.cart.clickButtonOnclickRemoveItem0();
  await expect.poll(async () => (await success(page.request,'cart-action','get')).cart).toEqual([]);
});
