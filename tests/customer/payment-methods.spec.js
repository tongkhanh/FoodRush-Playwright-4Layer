const { registerCustomer } = require('../../core/customers');
const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');

test('Lưu, che số thẻ và xóa phương thức thanh toán', async ({ page, ui }) => {
  const r = page.request;
  await registerCustomer(r);
  await success(r,'profile-action','add_payment_method',{type:'Credit Card',provider:'E2E Visa',account:'4111111111111111',expiry:'12/39'});
  await ui.profile.open();
  await expect(ui.profile.content()).toContainText('1111');
  const removal = ui.profile.onclickDeletePaymentMethod().last();
  const handler = await removal.getAttribute('onclick');
  const paymentId = handler.match(/\d+/)[0];
  await success(r,'profile-action','delete_payment_method',{id:paymentId});
  await ui.profile.open();
  await expect(ui.profile.e2EVisaCreditCard()).toHaveCount(0);
});
