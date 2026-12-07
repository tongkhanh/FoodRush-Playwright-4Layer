const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');
const { createCashOrder, deliverOrder } = require('../../core/orders');

test('Danh sách Admin hiển thị tài khoản vừa tạo và đúng vai trò', async ({ page, request, ui }) => {
  const email = 'admin-visible-user@example.test';
  await success(request, 'auth-action', 'register', { name: 'Admin Visible Customer', email, phone: '0908123942', password: 'TestPassword123' });
  await login(page.request, 'admin');
  await ui.admin_users.open();
  const row = ui.admin_users.row().filter({ hasText: email });
  await expect(row).toContainText('Admin Visible Customer');
  await expect(row).toContainText('Customer');
});

test('Danh sách đơn Admin phản ánh trạng thái từ luồng chủ quán', async ({ page, request, merchantRequest, ui }) => {
  const orderId = await createCashOrder(request);
  await login(page.request, 'admin');
  await ui.admin_orders.open();
  const row = ui.admin_orders.row().filter({ has: ui.admin_orders.cell(orderId) });
  await expect(row).toContainText('The Pizza Lab');
  await expect(row).toContainText('Pending');
  await deliverOrder(merchantRequest, orderId);
  await ui.admin_orders.open();
  await expect(row).toContainText('Delivered');
});
