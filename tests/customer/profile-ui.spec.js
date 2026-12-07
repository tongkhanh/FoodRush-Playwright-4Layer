const { registerCustomer } = require('../../core/customers');
const { test, expect } = require('../../fixtures/test');

test('Sửa và lưu tên từ hồ sơ; đổi công tắc tùy chọn tại chỗ', async ({ page, ui }) => {
  await registerCustomer(page.request);
  await ui.profile.open();
  const name = ui.profile.nameField();
  await expect(name).toBeDisabled();
  await ui.profile.clickEditBtn();
  await ui.profile.fillName(name, 'Profile Browser Customer');
  page.once('dialog', dialog => dialog.accept());
  await ui.profile.clickSaveChanges();
  await expect(name).toBeDisabled();
  await expect(name).toHaveValue('Profile Browser Customer');
  for (const [title, checked] of [['Order Notifications', true], ['Promo Emails', false]]) {
    const control = ui.profile.inputTypeCheckbox(ui.profile.divFlexItemsCenterJustifyBetween()
      .filter({ has: ui.profile.title(title) }));
    await expect(control).toBeChecked({ checked });
    await ui.profile.pressControl(control, 'Space');
    await expect(control).toBeChecked({ checked: !checked });
  }
});
