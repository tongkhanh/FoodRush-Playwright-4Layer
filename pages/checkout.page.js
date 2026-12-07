const { expect } = require('@playwright/test');
const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.cod = page.locator('[data-method="cod"]');
    this.submit = page.locator('#place-order-btn');
  }

  async placeCashOrder() {
    await open(this.page, 'customer/checkout.php');
    await action.click(this.cod);
    return this.submitAndReadOrder();
  }

  open(query = '') { return open(this.page, 'customer/checkout.php' + query); }

  buttonOnclickToggleAddAddressForm() {
    return this.page.locator('button[onclick="toggleAddAddressForm()"]');
  }

  clickButtonOnclickToggleAddAddressForm() {
    return action.click(this.buttonOnclickToggleAddAddressForm().first());
  }

  newAddrLabel() {
    return this.page.locator('#new-addr-label');
  }

  fillNewAddrLabel(value) {
    return action.fill(this.newAddrLabel(), value);
  }

  newAddrFull() {
    return this.page.locator('#new-addr-full');
  }

  fillNewAddrFull(value) {
    return action.fill(this.newAddrFull(), value);
  }

  saveAddress() {
    return this.page.getByRole('button', { name: 'Save Address' });
  }

  clickSaveAddress() {
    return action.click(this.saveAddress());
  }

  inputNameAddressChecked() {
    return this.page.locator('input[name="address"]:checked');
  }

  checkoutTotal() {
    return this.page.locator('#checkout-total');
  }

  voucherCodeField() {
    return this.page.locator('#voucher-input');
  }

  fillVoucherCodeField(value) {
    return action.fill(this.voucherCodeField(), value);
  }

  buttonOnclickApplyVoucher() {
    return this.page.locator('button[onclick="applyVoucher()"]');
  }

  clickButtonOnclickApplyVoucher() {
    return action.click(this.buttonOnclickApplyVoucher());
  }

  voucherDiscount() {
    return this.page.locator('#discount-val');
  }

  voucherMessage() {
    return this.page.locator('#voucher-msg');
  }

  dataMethodSaved() {
    return this.page.locator('[data-method^="saved-"]');
  }

  clickSaved(control) {
    return action.click(control);
  }

  inputNamePaymentChecked() {
    return this.page.locator('input[name="payment"]:checked');
  }

  dataMethodNew() {
    return this.page.locator('[data-method="new"]');
  }

  clickDataMethodNew() {
    return action.click(this.dataMethodNew());
  }

  newPaymentForm() {
    return this.page.locator('#new-payment-form');
  }

  pmAccount() {
    return this.page.locator('#pm-account');
  }

  fillPmAccount(value) {
    return action.fill(this.pmAccount(), value);
  }

  pmType() {
    return this.page.locator('#pm-type');
  }

  selectOptionPmType(value) {
    return action.selectOption(this.pmType(), value);
  }

  pmProviderOption() {
    return this.page.locator('#pm-provider option');
  }

  pmExpiryWrap() {
    return this.page.locator('#pm-expiry-wrap');
  }

  dataMethodCod() {
    return this.page.locator('[data-method="cod"]');
  }

  clickDataMethodCod() {
    return action.click(this.dataMethodCod());
  }

  placeOrderButton() {
    return this.page.locator('#place-order-btn');
  }

  clickPlaceOrderButton() {
    return action.click(this.placeOrderButton());
  }

  pmProvider() {
    return this.page.locator('#pm-provider');
  }

  selectOptionPmProvider(value) {
    return action.selectOption(this.pmProvider(), value);
  }

  pmExpiry() {
    return this.page.locator('#pm-expiry');
  }

  fillPmExpiry(value) {
    return action.fill(this.pmExpiry(), value);
  }

  pmCvv() {
    return this.page.locator('#pm-cvv');
  }

  fillPmCvv(value) {
    return action.fill(this.pmCvv(), value);
  }

  async submitAndReadOrder() {
    let order;
    await this.page.route('**/api/cart-action.php', async route => {
      const response = await route.fetch();
      order = await response.json();
      await route.fulfill({ response });
    }, { times: 1 });
    await action.click(this.submit);
    await expect.poll(() => order).toBeTruthy();
    return order;
  }


  deliveryAddress(label) {
    return this.page.getByRole('radio', { name: new RegExp(label) });
  }

  chooseAddressWithKeyboard(label) {
    return action.press(this.deliveryAddress(label), 'Space');
  }

  focusNextFromAddress(label) {
    return action.press(this.deliveryAddress(label), 'Tab');
  }
}

module.exports = { CheckoutPage };
