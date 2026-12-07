const { test, expect } = require('../../fixtures/test');
const { post, success, login } = require('../../core/api');
const { account, password } = require('../../data/seed');

test('Đăng ký, từ chối mật khẩu ngắn/email trùng và đăng nhập sai', async ({ request }) => {
  const fields = { name: 'Playwright Customer', email: account, password };
  expect((await post(request,'auth-action','register',{ ...fields, password: 'short' })).success).toBe(false);
  await success(request,'auth-action','register',fields);
  expect((await post(request,'auth-action','register',fields)).success).toBe(false);
  expect((await post(request,'auth-action','login',{ email: account, password: 'wrong' })).success).toBe(false);
  await login(request, account);
});
