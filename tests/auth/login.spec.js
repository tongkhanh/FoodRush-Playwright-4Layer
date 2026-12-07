const { test, expect } = require('../../fixtures/test');
const { roles, password } = require('../../data/seed');

for (const [role, target] of Object.entries({
  customer: /\/(index\.php)?$/, merchant: /merchant-dashboard\.php/, admin: /admin-panel\.php/
})) {
  test('Đăng nhập qua giao diện và đăng xuất: ' + role, async ({ page, ui }) => {
    await ui.login.signIn(roles[role], password);
    await expect(page).toHaveURL(target);
    await page.goto('logout.php');
    await page.goto(role === 'admin' ? 'admin/admin-panel.php' : role === 'merchant' ? 'merchant/merchant-dashboard.php' : 'customer/profile.php');
    await expect(page).toHaveURL(/auth\.php/);
  });
}
