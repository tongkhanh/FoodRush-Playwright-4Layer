const { test, expect } = require('../../fixtures/test');
const { post, success, login } = require('../../core/api');

test('Phân quyền giữa khách, chủ quán, Admin và khách chưa đăng nhập', async ({request}) => {
  expect((await post(request,'address-action','get_addresses')).success).toBe(false);
  await login(request,'customer');
  expect((await post(request,'admin-action','get_vouchers')).success).toBe(false);
  expect((await post(request,'merchant-action','toggle_store',{is_open:0})).success).toBe(false);
  expect((await post(request,'merchant-menu-action','delete_item',{id:1})).success).toBe(false);
});
