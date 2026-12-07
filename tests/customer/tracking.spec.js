const { test, expect } = require('../../fixtures/test');
const { createCashOrder, deliverOrder } = require('../../core/orders');

test('Lịch sử và theo dõi đơn sau khi cửa hàng cập nhật', async ({ page, merchantRequest, ui }) => {
  const orderId = await createCashOrder(page.request);
  await ui.tracking.open('?order_id=' + orderId);
  await expect(ui.history.content()).toContainText(/pending|placed/i);
  await deliverOrder(merchantRequest, orderId);
  await ui.tracking.open('?order_id=' + orderId);
  await expect(ui.history.content()).toContainText(/delivered/i);
  await ui.history.open();
});
