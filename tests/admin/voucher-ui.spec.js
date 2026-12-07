const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');

test('Admin tạo voucher cố định, tìm, tắt và xóa trên giao diện', async ({ page, ui }) => {
  await login(page.request, 'admin');
  await page.route('https://cdn.jsdelivr.net/npm/chart.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: 'window.Chart = class { constructor(_canvas, options) { this.data = options.data; } update() {} };'
  }));
  await ui.admin_dashboard.open();
  for (const period of ['30d', '12m', '7d']) {
    const chartTab = ui.admin_dashboard.revPeriod(period);
    await ui.admin_dashboard.clickChartTab(chartTab);
    await expect(chartTab).toHaveClass(/active/);
  }
  const tab = ui.admin_dashboard.navVouchers();
  await ui.admin_dashboard.clickTab(tab);
  await ui.admin_dashboard.clickTitleAutoGenerate();
  await expect(ui.admin_dashboard.vCode()).toHaveValue(/^[A-Z0-9]{8}$/);
  const code = await ui.admin_dashboard.vCode().inputValue();
  await ui.admin_dashboard.selectOptionVType('fixed');
  await expect(ui.admin_dashboard.vDiscLabel()).toContainText('$');
  await ui.admin_dashboard.fillVDisc('2');
  await ui.admin_dashboard.fillVExpiry('2099-12-31');
  const row = ui.admin_dashboard.trDataCodeCodeToLowerCase(code);
  const waitForReload = async (locator) => {
    const response = page.waitForResponse(r => r.url().endsWith('/admin/admin-panel.php') && r.request().isNavigationRequest());
    await ui.admin_dashboard.clickLocator(locator);
    await response;
    await page.waitForLoadState('domcontentloaded');
    await ui.admin_dashboard.clickTab(tab);
  };
  await waitForReload(ui.admin_dashboard.createVoucher());
  await expect(row).toContainText('$2.00');
  const search = ui.admin_dashboard.inputOninputSearchVouchers();
  await ui.admin_dashboard.fillSearch(search, 'not-this-code');
  await expect(row).toBeHidden();
  await ui.admin_dashboard.fillSearch(search, code);
  await expect(row).toBeVisible();
  await waitForReload(ui.admin_dashboard.disable(row));
  await expect(ui.admin_dashboard.enable(row)).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await waitForReload(ui.admin_dashboard.buttonOnclickDeleteVoucher(row));
  expect((await success(page.request, 'admin-action', 'get_vouchers')).vouchers.some(v => v.code === code)).toBe(false);
});
