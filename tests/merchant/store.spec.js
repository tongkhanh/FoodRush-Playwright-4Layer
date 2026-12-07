const { test, expect } = require('../../fixtures/test');
const { success, login } = require('../../core/api');
const { open } = require('../../core/navigation');

test('Chủ cửa hàng truy cập trang quản lý và đóng/mở cửa', async ({ page }) => {
  const r = page.request;
  await login(r, 'merchant');
  for (const route of ['merchant/merchant-dashboard.php','merchant/merchant-menu.php','merchant/menu-manager.php','merchant/merchant-reviews.php']) await open(page,route);
  try {
    await success(r,'merchant-action','toggle_store',{is_open:0});
  } finally {
    await success(r,'merchant-action','toggle_store',{is_open:1});
  }
 });
