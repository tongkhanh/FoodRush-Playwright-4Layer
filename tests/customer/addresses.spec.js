const { registerCustomer } = require('../../core/customers');
const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');

test('Thêm, sửa, đặt mặc định và xóa địa chỉ', async ({ request: r }) => {
  await registerCustomer(r);
  const {id} = await success(r,'address-action','add_address',{label:'E2E Home',address:'10 FoodRush Street'});
  await success(r,'address-action','update_address',{id,label:'E2E Office',address:'20 FoodRush Street'});
  await success(r,'address-action','set_default',{id});
  const {addresses} = await success(r,'address-action','get_addresses');
  expect(addresses.find(addr => Number(addr.id) === Number(id)).label).toBe('E2E Office');
  expect(Number(addresses.find(addr => Number(addr.id) === Number(id)).is_default)).toBe(1);
  await success(r,'address-action','delete_address',{id});
  expect((await success(r,'address-action','get_addresses')).addresses.some(addr => Number(addr.id) === Number(id))).toBe(false);
});
