const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');
const { pizza } = require('../../data/seed');

test.beforeEach(async ({ page, ui }) => {
  await login(page.request, 'customer');
  await success(page.request, 'cart-action', 'add', pizza);
});

test('Thêm địa chỉ và xác nhận địa chỉ mới được chọn tại checkout', async ({ page, ui }) => {
  await ui.checkout.open();
  await ui.checkout.clickButtonOnclickToggleAddAddressForm();
  await ui.checkout.fillNewAddrLabel('Browser checkout');
  await ui.checkout.fillNewAddrFull('88 Playwright Street');
  await ui.checkout.clickSaveAddress();
  await expect(ui.checkout.inputNameAddressChecked()).toHaveValue('88 Playwright Street');
  const { addresses } = await success(page.request,'address-action','get_addresses');
  expect(addresses.some(address => address.full_address === '88 Playwright Street')).toBe(true);
});

test('Voucher hợp lệ giảm tổng hiển thị và mã sai khôi phục giá', async ({ page, playwright, baseURL, ui }) => {
  const admin = await playwright.request.newContext({ baseURL });
  try {
    await login(admin, 'admin');
    await success(admin, 'admin-action', 'create_voucher', {
      code:'UIVOUCHER10', type:'percent', discount:10, min_spend:1, expiry:'2099-12-31'
    });
  } finally { await admin.dispose(); }
  await ui.checkout.open();
  const total = ui.checkout.checkoutTotal();
  const original = await total.innerText();
  await ui.checkout.fillVoucherCodeField('UIVOUCHER10');
  await ui.checkout.clickButtonOnclickApplyVoucher();
  await expect(total).not.toHaveText(original);
  await expect(ui.checkout.voucherDiscount()).not.toHaveText('-$0.00');
  await ui.checkout.fillVoucherCodeField('NOTAREALCODE');
  await ui.checkout.clickButtonOnclickApplyVoucher();
  await expect(total).toHaveText(original);
  await expect(ui.checkout.voucherMessage()).toContainText(/not found/i);
});

test('Chọn thẻ đã lưu, thẻ mới và ví điện tử trên checkout', async ({ page, ui }) => {
  await success(page.request,'profile-action','add_payment_method',{
    type:'Credit Card',provider:'Checkout Card',account:'4111111111111111',expiry:'12/39'
  });
  await ui.checkout.open();
  const saved = ui.checkout.dataMethodSaved().filter({ hasText:'Checkout Card' });
  await ui.checkout.clickSaved(saved);
  await expect(ui.checkout.inputNamePaymentChecked()).toHaveValue(/^\d+$/);
  await ui.checkout.clickDataMethodNew();
  await expect(ui.checkout.newPaymentForm()).not.toHaveClass(/\bhidden\b(?<!overflow-hidden)/);
  await ui.checkout.fillPmAccount('4111111111111111');
  await expect(ui.checkout.pmAccount()).toHaveValue('4111 1111 1111 1111');
  await ui.checkout.selectOptionPmType('E-Wallet');
  await expect(ui.checkout.pmProviderOption()).toHaveCount(4);
  await expect(ui.checkout.pmExpiryWrap()).toHaveClass(/(?:^|\s)hidden(?:\s|$)/);
  await ui.checkout.clickDataMethodCod();
  await expect(ui.checkout.inputNamePaymentChecked()).toHaveValue('cod');
});
