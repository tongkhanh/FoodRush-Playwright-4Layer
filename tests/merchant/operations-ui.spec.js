const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');
const { clickAndReload } = require('../../core/actions');
const { createCashOrder, deliverOrder } = require('../../core/orders');

test('Merchant chuẩn bị, giao, hoàn tất và hủy đơn qua dashboard', async ({ page, request, ui }) => {
  const order = await createCashOrder(request);
  const cancelledOrder = await createCashOrder(request);
  await login(page.request, 'merchant');
  await ui.merchant_dashboard.open();
  const action = (id, status) => ui.merchant_dashboard.buttonOnclickUpdateOrderStatusIdStatus(id, status);
  for (const status of ['Preparing', 'Shipping', 'Delivered']) {
    await clickAndReload(page, action(order, status));
  }
  await clickAndReload(page, action(cancelledOrder, 'Cancelled'));
  const tracking = await request.get('customer/tracking.php?order_id=' + order);
  const cancelled = await request.get('customer/tracking.php?order_id=' + cancelledOrder);
  expect(await tracking.text()).toContain('Delivered');
  expect(await cancelled.text()).toContain('Cancelled');
});

test('Merchant viết và sửa phản hồi đánh giá từ form', async ({ page, request, merchantRequest, ui }) => {
  const order = await createCashOrder(request);
  await deliverOrder(merchantRequest, order);
  const comment = 'Merchant reply browser workflow';
  await success(request, 'review-action', 'submit_review', { order_id:order, restaurant_id:1, rating:5, comment });
  await login(page.request, 'merchant');
  await ui.merchant_reviews.open();
  const review = ui.merchant_reviews.divCardP5().filter({ hasText: comment });
  for (const reply of ['Cảm ơn bạn đã đánh giá', 'Cảm ơn bạn, FoodRush đã ghi nhận']) {
    await ui.merchant_reviews.clickButtonOnclickOpenReplyModal(ui.merchant_reviews.buttonOnclickOpenReplyModal(review));
    await ui.merchant_reviews.fillReplyText(reply);
    await clickAndReload(page, ui.merchant_reviews.replyFormButtonTypeSubmit());
    await expect(review).toContainText(reply);
  }
});
