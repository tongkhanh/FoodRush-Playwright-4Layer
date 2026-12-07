const { test, expect } = require('../../fixtures/test');
const { registerCustomer } = require('../../core/customers');
const { success } = require('../../core/api');
const { pizza } = require('../../data/seed');

test('Checkout có nhãn địa chỉ, chọn bằng bàn phím và focus rời trường', async ({ page, ui }) => {
  await registerCustomer(page.request);
  for (const label of ['Keyboard Home', 'Keyboard Office']) {
    await success(page.request, 'address-action', 'add_address', { label, address: '123 ' + label });
  }
  await success(page.request, 'cart-action', 'add', pizza);
  await ui.checkout.open();
  const office = ui.checkout.deliveryAddress('Keyboard Office');
  await expect(office).toHaveAccessibleName(/Keyboard Office/);
  await ui.checkout.chooseAddressWithKeyboard('Keyboard Office');
  await expect(office).toBeChecked();
  await expect(office).toBeFocused();
  await ui.checkout.focusNextFromAddress('Keyboard Office');
  await expect(office).not.toBeFocused();
});
