const { test, expect } = require('../../fixtures/test');
const { success, login } = require('../../core/api');

test('Admin thêm, đổi trạng thái và xóa nhà hàng, món ăn', async ({ request: r }) => {
  await login(r, 'admin');
  const restaurant=await success(r,'admin-action','add_restaurant',{name:'E2E Restaurant',owner_id:2,category_id:1,address:'1 Test Street'});
  await success(r,'admin-action','toggle_restaurant',{id:restaurant.id,is_open:0});
  const item=await success(r,'admin-action','add_menu_item',{name:'E2E Item',restaurant_id:restaurant.id,category_id:1,price:999});
  await success(r,'admin-action','toggle_menu_item',{id:item.id,is_available:0});
  await success(r,'admin-action','delete_menu_item',{id:item.id});
  await success(r,'admin-action','delete_restaurant',{id:restaurant.id});
});
