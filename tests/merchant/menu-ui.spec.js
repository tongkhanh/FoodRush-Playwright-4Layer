const { test, expect } = require('../../fixtures/test');
const { login } = require('../../core/api');
const { png } = require('../../data/seed');

test('Merchant tạo món có ảnh, giá khuyến mãi và sửa tên món', async ({ page, ui }) => {
  await login(page.request, 'merchant');
  await ui.merchant_menu.open();
  await ui.merchant_menu.clickButtonOnclickOpenModalAdd();
  await ui.merchant_menu.fillNameField('Merchant Picture Pizza');
  await ui.merchant_menu.selectOptionCategoryField('1');
  await ui.merchant_menu.fillPriceField('1299');
  await ui.merchant_menu.fillDiscountPriceField('999');
  await ui.merchant_menu.setInputFilesImageField(png);
  const form = ui.merchant_menu.itemForm();
  await ui.merchant_menu.clickSaveItem(ui.merchant_menu.saveItem(form));
  const row = ui.merchant_menu.row().filter({ hasText:'Merchant Picture Pizza' });
  await expect(row).toContainText('$9.99');
  const src = await ui.merchant_menu.img(row).getAttribute('src');
  expect((await page.request.get(new URL(src, page.url()).href)).ok()).toBe(true);
  await ui.merchant_menu.clickButtonOnclickOpenModal(ui.merchant_menu.buttonOnclickOpenModal(row));
  await ui.merchant_menu.fillNameField('Merchant Picture Pizza Updated');
  await ui.merchant_menu.clickSaveItem(ui.merchant_menu.saveItem(form));
  await expect(ui.merchant_menu.row().filter({ hasText:'Merchant Picture Pizza Updated' })).toHaveCount(1);
});
