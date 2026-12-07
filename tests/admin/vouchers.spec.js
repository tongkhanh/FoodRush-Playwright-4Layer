const { test, expect } = require('../../fixtures/test');
const { post, success, login } = require('../../core/api');

test('Vòng đời voucher và kiểm tra áp dụng', async ({ request: r }) => {
  await login(r, 'admin');
  const code='PLAYWRIGHT10';
  const {id}=await success(r,'admin-action','create_voucher',{code,type:'percent',discount:10,min_spend:10,max_uses:5,expiry:'2099-12-31'});
  expect((await success(r,'admin-action','get_vouchers')).vouchers.some(v=>v.code===code)).toBe(true);
  expect((await success(r,'voucher-validate',null,{code,subtotal:2000})).discount).toBe(200);
  expect((await post(r,'voucher-validate',null,{code,subtotal:500})).success).toBe(false);
  await success(r,'admin-action','toggle_voucher',{id});
  expect((await post(r,'voucher-validate',null,{code,subtotal:2000})).success).toBe(false);
  await success(r,'admin-action','delete_voucher',{id});
 });
