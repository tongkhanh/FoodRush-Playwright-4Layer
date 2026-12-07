const { test, expect } = require('../../fixtures/test');
const { login, post, success } = require('../../core/api');
const { registerCustomer } = require('../../core/customers');
const { pizza } = require('../../data/seed');

const order = { address: 'Isolated FoodRush checkout', payment_method_id: 'cod' };
const placeOrder = (request, fields = {}) => post(request, 'cart-action', 'place_order', { ...order, ...fields });

test('Phiên kết thúc giữa checkout không tạo đơn', async ({ request }) => {
  await registerCustomer(request);
  await success(request, 'cart-action', 'add', pizza);
  expect((await request.get('customer/checkout.php')).url()).toMatch(/checkout\.php$/);
  await request.get('logout.php');
  expect(await placeOrder(request)).toMatchObject({ success: false, message: expect.stringMatching(/sign in/i) });
});

test('Gửi lại đơn sau khi phản hồi thành công không được ứng dụng đọc', async ({ page, ui }) => {
  await registerCustomer(page.request);
  await success(page.request, 'address-action', 'add_address', { label: 'Retry address', address: order.address });
  await success(page.request, 'cart-action', 'add', pizza);
  await ui.checkout.open();
  let accepted;
  await page.route('**/api/cart-action.php', async route => {
    const result = await route.fetch();
    accepted = await result.json();
    await route.abort();
  }, { times: 1 });
  await ui.checkout.clickPlaceOrderButton();
  await expect.poll(() => accepted).toMatchObject({ success: true, order_id: expect.any(Number) });
  expect(await placeOrder(page.request)).toMatchObject({ success: false, message: expect.stringMatching(/cart is empty/i) });
  expect((await page.request.get('customer/tracking.php?order_id=' + accepted.order_id)).url()).toMatch(/tracking\.php/);
});

test('Hai khách tranh voucher một lượt chỉ có một đơn được chấp nhận', async ({ request: admin, playwright, baseURL }) => {
  await login(admin, 'admin');
  const code = 'LASTUSETEST';
  await success(admin, 'admin-action', 'create_voucher', {
    code, type: 'fixed', discount: 1, max_uses: 1, expiry: '2099-12-31'
  });
  const customers = await Promise.all([1, 2].map(() => playwright.request.newContext({ baseURL })));
  try {
    for (const request of customers) {
      await registerCustomer(request);
      await success(request, 'cart-action', 'add', pizza);
    }
    const before = await success(admin, 'admin-action', 'get_stats');
    const outcomes = await Promise.all(customers.map(request => placeOrder(request, { voucher_code: code })));
    expect(outcomes.filter(outcome => outcome.success)).toHaveLength(1);
    expect(outcomes.find(outcome => !outcome.success)).toMatchObject({ message: expect.stringContaining('usage limit') });
    const after = await success(admin, 'admin-action', 'get_stats');
    expect(after.orders).toBe(before.orders + 1);
  } finally {
    await Promise.all(customers.map(request => request.dispose()));
  }
});
