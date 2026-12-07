const { test, expect } = require('../../fixtures/test');
const { post, success } = require('../../core/api');
const { createCashOrder, deliverOrder } = require('../../core/orders');

test('Khách đánh giá đơn đã giao và cửa hàng phản hồi', async ({ request: r, merchantRequest }) => {
  const order_id = await createCashOrder(r);
  const fields = { order_id, restaurant_id: 1, rating: 5, comment: 'Playwright delivery review' };
  expect((await post(r, 'review-action', 'submit_review', fields)).success).toBe(false);
  await deliverOrder(merchantRequest, order_id);
  await success(r, 'review-action', 'submit_review', fields);
  expect((await post(r, 'review-action', 'submit_review', fields)).success).toBe(false);
  const dashboard = await merchantRequest.get('merchant/merchant-reviews.php');
  expect(await dashboard.text()).toContain('Playwright delivery review');
  const reviewHtml = await dashboard.text();
  const textPosition = reviewHtml.indexOf('Playwright delivery review');
  const idMatch = reviewHtml.slice(textPosition).match(/openReplyModal\((\d+),/);
  expect(idMatch, 'Nút phản hồi của đánh giá vừa tạo').not.toBeNull();
  await success(merchantRequest,'merchant-action','reply_review',{review_id:idMatch[1],reply_text:'Thank you from FoodRush'});
  expect(await (await merchantRequest.get('merchant/merchant-reviews.php')).text()).toContain('Thank you from FoodRush');

});
