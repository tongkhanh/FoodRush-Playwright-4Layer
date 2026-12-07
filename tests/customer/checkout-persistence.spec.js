const { test, expect } = require('../../fixtures/test');
const { login, post, success } = require('../../core/api');
const { pizza } = require('../../data/seed');

test('Tổng tiền lưu trong đơn khớp tổng đã giảm tại checkout', async ({ page, playwright, baseURL, ui }) => {
  const admin = await playwright.request.newContext({ baseURL });
  try {
    await login(admin, 'admin');
    await success(admin, 'admin-action', 'create_voucher', {
      code: 'PERSISTVOUCHER10', type: 'percent', discount: 10, min_spend: 1, max_uses: 1, expiry: '2099-12-31'
    });
    await login(page.request, 'customer');
    await success(page.request, 'cart-action', 'add', pizza);
    await ui.checkout.open();
    const total = ui.checkout.checkoutTotal();
    const original = await total.innerText();
    await ui.checkout.fillVoucherCodeField('PERSISTVOUCHER10');
    await ui.checkout.clickButtonOnclickApplyVoucher();
    await expect(total).not.toHaveText(original);
    const expected = await total.innerText();
    const order = await ui.checkout.submitAndReadOrder();
    expect(order).toMatchObject({ success: true, order_id: expect.any(Number) });
    await expect(page).toHaveURL(/history-reviews\.php/);
    const response = await admin.get('admin/orders.php');
    await page.setContent(await response.text(), { waitUntil: 'domcontentloaded' });
    const newest = ui.admin_orders.orderRow(order.order_id);
    await expect(newest).toContainText('The Pizza Lab');
    const { vouchers } = await success(admin, 'admin-action', 'get_vouchers');
    const used = vouchers.find(voucher => voucher.code === 'PERSISTVOUCHER10');
    expect.soft(Number(used.used_count), 'Luot voucher sau khi dat don').toBe(1);
    const reused = await post(admin, 'voucher-validate', null, { code: 'PERSISTVOUCHER10', subtotal: 1299 });
    expect(reused).toMatchObject({ success: false, message: expect.stringContaining('usage limit') });
    await expect(ui.admin_orders.orderTotal(order.order_id), 'Tổng lưu trong đơn sau khi áp voucher').toHaveText(expected);
  } finally {
    await admin.dispose();
  }
});

for (const option of [
  { type: 'Credit Card', provider: 'Visa', account: '4000000000000002', display: '0002' },
  { type: 'E-Wallet', provider: 'Momo', account: '0908675432', display: '432' }
]) {
  test('Đơn hàng với ' + option.type + ' mới lưu phương thức vào hồ sơ', async ({ page, ui }) => {
    await login(page.request, 'customer');
    await success(page.request, 'cart-action', 'add', pizza);
    await ui.checkout.open();
    await ui.checkout.clickDataMethodNew();
    await ui.checkout.selectOptionPmType(option.type);
    await ui.checkout.selectOptionPmProvider(option.provider);
    await ui.checkout.fillPmAccount(option.account);
    if (option.type === 'Credit Card') {
      await ui.checkout.fillPmExpiry('1239');
      await ui.checkout.fillPmCvv('123');
    }
    const order = await ui.checkout.submitAndReadOrder();
    expect(order).toMatchObject({ success: true, order_id: expect.any(Number) });
    await expect(page).toHaveURL(/history-reviews\.php/);
    await ui.profile.open();
    await expect(ui.profile.optionProviderOptionType(option)).toBeVisible();
    await expect(ui.profile.content()).toContainText(option.display);
  });
}
