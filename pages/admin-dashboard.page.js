const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class AdminDashboardPage {
  demoVoucherHeading() { return this.page.getByRole('heading', { name: 'Voucher Management' }); }

  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'admin/admin-panel.php' + query); }

  revPeriod(period) {
    return this.page.locator('#rev-' + period);
  }

  clickChartTab(control) {
    return action.click(control);
  }

  navVouchers() {
    return this.page.locator('#nav-vouchers');
  }

  clickTab(control) {
    return action.click(control);
  }

  titleAutoGenerate() {
    return this.page.locator('[title="Auto-generate"]');
  }

  clickTitleAutoGenerate() {
    return action.click(this.titleAutoGenerate());
  }

  vCode() {
    return this.page.locator('#v-code');
  }

  vType() {
    return this.page.locator('#v-type');
  }

  selectOptionVType(value) {
    return action.selectOption(this.vType(), value);
  }

  vDiscLabel() {
    return this.page.locator('#v-disc-label');
  }

  vDisc() {
    return this.page.locator('#v-disc');
  }

  fillVDisc(value) {
    return action.fill(this.vDisc(), value);
  }

  vExpiry() {
    return this.page.locator('#v-expiry');
  }

  fillVExpiry(value) {
    return action.fill(this.vExpiry(), value);
  }

  trDataCodeCodeToLowerCase(code) {
    return this.page.locator('tr[data-code="' + code.toLowerCase() + '"]');
  }

  clickLocator(control) {
    return action.click(control);
  }

  createVoucher() {
    return this.page.getByRole('button', { name: 'Create Voucher', exact: true });
  }

  inputOninputSearchVouchers() {
    return this.page.locator('input[oninput*="searchVouchers"]');
  }

  fillSearch(control, value) {
    return action.fill(control, value);
  }

  disable(scope) {
    return scope.getByRole('button', { name: 'Disable', exact: true });
  }

  enable(scope) {
    return scope.getByRole('button', { name: 'Enable', exact: true });
  }

  buttonOnclickDeleteVoucher(scope) {
    return scope.locator('button[onclick^="deleteVoucher"]');
  }

  async openWithChartStub() {
    await this.page.route('https://cdn.jsdelivr.net/npm/chart.js', route => route.fulfill({
      contentType: 'application/javascript',
      body: 'window.Chart = class { constructor(_canvas, options) { this.data = options.data; } update() {} };'
    }));
    await this.open();
  }

  openVoucherPanel() { return action.click(this.page.locator('#nav-vouchers')); }

  async copyVoucher(code) {
    const row = this.page.locator(`tr[data-code="${code.toLowerCase()}"]`);
    this.page.once('dialog', dialog => dialog.accept());
    await action.click(row.getByRole('button', { name: 'Copy' }));
  }

  readClipboard() { return this.page.evaluate(() => navigator.clipboard.readText()); }


}

module.exports = { AdminDashboardPage };
