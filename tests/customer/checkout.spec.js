const { test, expect } = require('../../fixtures/test');
const { post, success, login } = require('../../core/api');
const { pizza } = require('../../data/seed');
const { open } = require('../../core/navigation');
const { CheckoutPage } = require('../../pages/checkout.page');

test('Đặt đơn COD qua giao diện', async ({ page }) => {
  const r = page.request;
  await login(r, 'customer');
  await success(r, 'address-action', 'add_address', { label: 'E2E Checkout', address: '25 FoodRush Street' });
  await success(r, 'cart-action', 'add', pizza);
  await open(page, 'customer/cart.php');
  const order = await new CheckoutPage(page).placeCashOrder();
  expect(order.success, JSON.stringify(order)).toBe(true);
  await expect(page).toHaveURL(/history-reviews\.php/);
  expect((await success(r, 'cart-action', 'get')).cart).toEqual([]);
  await open(page, 'customer/tracking.php?order_id=' + order.order_id);
});

test('Khách chưa đăng nhập, giỏ rỗng và thiếu địa chỉ bị từ chối', async ({request}) => {
  expect((await post(request,'cart-action','place_order')).success).toBe(false);
  await login(request,'customer');
  expect((await post(request,'cart-action','place_order')).success).toBe(false);
  await success(request,'cart-action','add',pizza);
  expect((await post(request,'cart-action','place_order')).success).toBe(false);
});
