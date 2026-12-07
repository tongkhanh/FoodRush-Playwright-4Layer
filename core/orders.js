const { success, login } = require('./api');
const { pizza } = require('../data/seed');

async function createCashOrder(request, customer = 'customer') {
  await login(request, customer);
  await success(request, 'cart-action', 'add', pizza);
  const order = await success(request, 'cart-action', 'place_order', {
    address: '25 FoodRush Street',
    payment_method_id: 'cod'
  });
  return order.order_id;
}

async function deliverOrder(merchantRequest, orderId) {
  for (const status of ['Confirmed', 'Preparing', 'Shipping', 'Delivered']) {
    await success(merchantRequest, 'merchant-action', 'order_status', { order_id: orderId, status });
  }
}
module.exports = { createCashOrder, deliverOrder };
