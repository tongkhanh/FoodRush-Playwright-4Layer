const { test, expect } = require('../../fixtures/test');
const { createCashOrder } = require('../../core/orders');

test('Công tắc báo giao hàng thay đổi và hiện xác nhận mô phỏng', async ({ page, ui }) => {
  const id = await createCashOrder(page.request);
  await ui.tracking.open('?order_id=' + id);
  const toggle = ui.tracking.inputOnchangeNotificationPreferenceSaved();
  await expect(toggle).toBeChecked();
  const message = page.waitForEvent('dialog');
  const press = ui.tracking.pressToggle(toggle, 'Space');
  const dialog = await message;
  expect(dialog.message()).toBe('Notification preference saved!');
  await dialog.accept();
  await press;
  await expect(toggle).not.toBeChecked();
});
