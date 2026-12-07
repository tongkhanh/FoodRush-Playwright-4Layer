const { test, expect } = require('../../fixtures/test');
const { createCashOrder, deliverOrder } = require('../../core/orders');
const { success } = require('../../core/api');

test('Lịch sử lọc theo trạng thái và tìm theo tên nhà hàng', async ({ page, merchantRequest, ui }) => {
  const order = await createCashOrder(page.request);
  await success(merchantRequest,'merchant-action','order_status',{order_id:order,status:'Cancelled'});
  await ui.history.open();
  await ui.history.clickButtonOnclickFilterOrdersCancelled();
  const rows = ui.history.orderCardVisible();
  await expect(rows.first()).toContainText('Cancelled');
  await ui.history.clickButtonTitleSearchOrders();
  await ui.history.fillSearchBarInput('never-match-123');
  await expect(rows).toHaveCount(0);
  await ui.history.fillSearchBarInput('The Pizza Lab');
  await expect(rows.first()).toContainText('The Pizza Lab');
});

test('Reorder từ đơn đã giao mở thực đơn đúng nhà hàng', async ({ page, merchantRequest, ui }) => {
  const order = await createCashOrder(page.request);
  await deliverOrder(merchantRequest, order);
  await ui.history.open();
  await ui.history.clickReorder(ui.history.reorder(ui.history.orderCardDataNameThePizzaLab().first()));
  await expect(page).toHaveURL(/restaurant\.php\?id=1/);
});
