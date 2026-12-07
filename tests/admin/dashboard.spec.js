const { test, expect } = require('../../fixtures/test');
const { success, login } = require('../../core/api');
const { open } = require('../../core/navigation');

test('Admin truy cập các trang quản lý và tải thống kê', async ({ page }) => {
  const r = page.request;
  await login(r, 'admin');
  for (const route of ['admin/admin-panel.php','admin/users.php','admin/restaurants.php','admin/orders.php','admin/menu-items.php']) await open(page,route);
  const stats=await success(r,'admin-action','get_stats');
  expect(stats).toEqual(expect.objectContaining({ users: expect.any(Number), orders: expect.any(Number), revenue: expect.any(Number), restaurants: expect.any(Number) }));
 });
