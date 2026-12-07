const { test, expect } = require('../../fixtures/test');
const { success, login } = require('../../core/api');

test('Thêm, sửa, ẩn và xóa món qua hai luồng thực đơn', async ({ page, ui }) => {
  const r = page.request;
  await login(r, 'merchant');
  const item={name:'Playwright Pizza',description:'Temporary test item',price:999,category_id:1};
  const {id}=await success(r,'merchant-menu-action','create_item',item);
  await success(r,'merchant-menu-action','update_item',{...item,id,price:1099});
  await success(r,'merchant-menu-action','toggle_availability',{id,is_available:0});
  await success(r,'merchant-menu-action','delete_item',{id});
  await success(r,'menu-action','add',{name:'Legacy Pizza',price:999,cat_name:'Pizza'});
  await ui.merchant_menu.open();
  const editHandler = await ui.merchant_menu.onclickLegacyPizza().first().getAttribute('onclick');
  const legacy = JSON.parse(editHandler.slice(editHandler.indexOf('{'),editHandler.lastIndexOf('}')+1));
  await success(r,'menu-action','edit',{id:legacy.id,name:'Legacy Pizza Updated',price:1099,cat_name:'Pizza'});
  await success(r,'menu-action','toggle_avail',{id:legacy.id,avail:0});
  await success(r,'menu-action','delete',{id:legacy.id});
});
