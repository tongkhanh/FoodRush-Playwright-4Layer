const { registerCustomer } = require('../../core/customers');
const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');
const { png } = require('../../data/seed');

test('Cập nhật hồ sơ và tải ảnh đại diện', async ({ page, ui }) => {
  const r = page.request;
  const customer = await registerCustomer(r);
  await success(r,'profile-action','update_profile',{name:'FoodRush E2E Customer',email:customer.email,phone:customer.phone,addr:'123 Nguyen Hue'});
  await success(r,'profile-action','upload_avatar',{avatar:png},true);
  await ui.profile.open();
  await expect(ui.profile.content()).toContainText('FoodRush E2E Customer');
});
