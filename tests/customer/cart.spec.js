const { test, expect } = require('../../fixtures/test');
const { post, success } = require('../../core/api');
const { pizza } = require('../../data/seed');

test('Giỏ hàng thêm, đổi số lượng, xóa và giới hạn một nhà hàng', async ({ request }) => {
  const endpoint = 'cart-action';
  await success(request,endpoint,'add',pizza);
  expect((await success(request,endpoint,'update',{index:0,delta:2})).cart[0].qty).toBe(3);
  expect((await post(request,endpoint,'add',{...pizza,item_id:5,restaurant_id:2})).success).toBe(false);
  expect((await success(request,endpoint,'update',{index:0,delta:-3})).cart).toEqual([]);
  await success(request,endpoint,'add',pizza);
  await success(request,endpoint,'clear');
  expect((await success(request,endpoint,'get')).cart).toEqual([]);
});
