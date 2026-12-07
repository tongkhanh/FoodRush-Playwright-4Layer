const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');

test('Nút sao chép voucher ghi đúng mã vào clipboard', async ({ page, ui, context, baseURL }) => {
  const code = 'COPYTEST10';
  await login(page.request, 'admin');
  await success(page.request, 'admin-action', 'create_voucher', {
    code, type: 'fixed', discount: 1, expiry: '2099-12-31'
  });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(baseURL).origin });
  await ui.admin_dashboard.openWithChartStub();
  await ui.admin_dashboard.openVoucherPanel();
  await ui.admin_dashboard.copyVoucher(code);
  await expect.poll(() => ui.admin_dashboard.readClipboard()).toBe(code);
});
