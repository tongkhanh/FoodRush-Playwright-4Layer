const { test, expect } = require('../../fixtures/test');
const { login, post, success } = require('../../core/api');

test('Voucher hết hạn bị từ chối, mức giảm cố định bị giới hạn theo tiền món', async ({ request }) => {
  await login(request,'admin');
  const fixed = { type:'fixed', discount:20, min_spend:0 };
  await success(request,'admin-action','create_voucher',{...fixed, code:'EXPIREDCHECK', expiry:'2000-01-01'});
  const expired = await post(request,'voucher-validate',null,{code:'EXPIREDCHECK',subtotal:1200});
  expect(expired.success).toBe(false);
  expect(expired.message).toMatch(/expired/i);
  await success(request,'admin-action','create_voucher',{...fixed, code:'CAPPEDCHECK', expiry:'2099-12-31'});
  const valid = await success(request,'voucher-validate',null,{code:'  cappedcheck  ',subtotal:1200});
  expect(valid).toMatchObject({ code:'CAPPEDCHECK', discount:1200, type:'fixed' });
});
