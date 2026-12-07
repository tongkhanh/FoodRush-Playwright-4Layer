const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');

test('Chọn kích cỡ và topping cập nhật giá giỏ', async ({ page, ui }) => {
  await ui.restaurant.open('?id=1');
  await ui.restaurant.clickFoodCard(ui.restaurant.foodCard().filter({ hasText: 'Margherita Classic' }).first());
  const modal = ui.restaurant.foodDialog();
  const total = ui.restaurant.modalTotalPrice(modal);
  const base = Number((await total.innerText()).replace('$', ''));
  const size = ui.restaurant.inputNameSize(modal).last();
  await ui.restaurant.pressSize(size, 'Space');
  const topping = ui.restaurant.toppingCheck(modal).first();
  await ui.restaurant.checkTopping(topping);
  const extra = Number(await size.getAttribute('data-price')) + Number(await topping.getAttribute('data-price'));
  await expect(total).toHaveText('$' + (base + extra).toFixed(2));
  await ui.restaurant.clickAddToCartButton(ui.restaurant.addToCartButton(modal));
  await expect.poll(async () => Number((await success(page.request,'cart-action','get')).cart[0]?.price)).toBeCloseTo(base + extra);
});
