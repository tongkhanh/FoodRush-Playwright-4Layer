const { test, expect } = require('../../fixtures/test');
const { login } = require('../../core/api');
const { clickAndReload } = require('../../core/actions');
const { png } = require('../../data/seed');

test('Admin tạo, đóng, mở và xóa nhà hàng từ giao diện', async ({ page, ui }) => {
  await login(page.request, 'admin');
  await ui.admin_restaurants.open();
  await ui.admin_restaurants.clickAddRestaurant();
  await ui.admin_restaurants.fillNameField('Admin Browser Restaurant');
  await ui.admin_restaurants.fillAddressField('12 Test Street');
  await ui.admin_restaurants.selectOptionOwnerField('2');
  await ui.admin_restaurants.selectOptionCategoryField('1');
  await ui.admin_restaurants.fillFFee('250');
  await clickAndReload(page, ui.admin_restaurants.createRestaurant());
  const row = ui.admin_restaurants.row().filter({ hasText: 'Admin Browser Restaurant' });
  await expect(row).toContainText('12 Test Street');
  await clickAndReload(page, ui.admin_restaurants.close(row));
  await clickAndReload(page, ui.admin_restaurants.openRestaurantButton(row));
  page.once('dialog', dialog => dialog.accept());
  await clickAndReload(page, ui.admin_restaurants.buttonOnclickDeleteRestaurant(row));
  await expect(row).toHaveCount(0);
});

test('Admin tạo món có ảnh, tìm, ẩn, hiện và xóa', async ({ page, ui }) => {
  await login(page.request, 'admin');
  await ui.admin_menu.open();
  await ui.admin_menu.clickAddItem();
  await ui.admin_menu.fillNameField('Admin Browser Pizza');
  await ui.admin_menu.selectOptionRestaurantField('1');
  await ui.admin_menu.selectOptionCategoryField('1');
  await ui.admin_menu.fillPriceField('599');
  await ui.admin_menu.setInputFilesImageField(png);
  await clickAndReload(page, ui.admin_menu.createItem());
  const row = ui.admin_menu.row().filter({ hasText: 'Admin Browser Pizza' });
  const search = ui.admin_menu.inputOninputSearchItems();
  await ui.admin_menu.fillSearch(search, 'nothing-here-123');
  await expect(row).toBeHidden();
  await ui.admin_menu.fillSearch(search, 'Admin Browser Pizza');
  await expect(row).toBeVisible();
  await clickAndReload(page, ui.admin_menu.hide(row));
  await clickAndReload(page, ui.admin_menu.show(row));
  page.once('dialog', dialog => dialog.accept());
  await clickAndReload(page, ui.admin_menu.buttonOnclickDeleteItem(row));
  await expect(row).toHaveCount(0);
});
