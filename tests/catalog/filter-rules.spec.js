const { test, expect } = require('../../fixtures/test');
const { login, success } = require('../../core/api');

for (const [filter, accepts] of [
  ['top_rated', row => Number(row.rating) >= 4.5],
  ['under_30', row => row.delivery_time <= 30],
  ['free_delivery', row => row.delivery_fee === 0]
]) {
  test('Bộ lọc ' + filter + ' loại đúng nhà hàng không đủ điều kiện', async ({ request }) => {
    const list = async params => {
      const response = await request.get('api/search-action.php', { params });
      expect(response.ok()).toBe(true);
      return response.json();
    };
    const initial = await list({ page: 1 });
    const pages = [initial];
    for (let page = 2; page <= initial.total_pages; page++) pages.push(await list({ page }));
    const all = pages.flatMap(result => result.restaurants);
    expect(all.some(accepts)).toBe(true);
    expect(all.some(row => !accepts(row))).toBe(true);
    const expected = all.filter(accepts).map(row => row.id).sort();
    const filtered = await list({ filter });
    const matches = [filtered];
    for (let page = 2; page <= filtered.total_pages; page++) matches.push(await list({ filter, page }));
    expect(matches.flatMap(result => result.restaurants).map(row => row.id).sort()).toEqual(expected);
    expect(filtered.total).toBe(expected.length);
  });
}

test('Deals chỉ xuất hiện khi có món giảm giá đang bán', async ({ request }) => {
  await login(request, 'admin');
  const name = 'Deals Fixture Restaurant';
  const restaurant = await success(request, 'admin-action', 'add_restaurant', {
    name, owner_id: 2, category_id: 1, address: '21 Fixture Street'
  });
  async function matches() {
    const response = await request.get('api/search-action.php', { params: { search: name, filter: 'deals' } });
    expect(response.ok()).toBe(true);
    return (await response.json()).restaurants.map(row => row.id);
  }
  try {
    expect(await matches()).toEqual([]);
    const item = await success(request, 'admin-action', 'add_menu_item', {
      name: 'Deals Fixture Meal', restaurant_id: restaurant.id, category_id: 1, price: 1200, discount_price: 900
    });
    try {
      expect(await matches()).toEqual([Number(restaurant.id)]);
      await success(request, 'admin-action', 'toggle_menu_item', { id: item.id, is_available: 0 });
      expect(await matches()).toEqual([]);
    } finally {
      await success(request, 'admin-action', 'delete_menu_item', { id: item.id });
    }
  } finally {
    await success(request, 'admin-action', 'delete_restaurant', { id: restaurant.id });
  }
});
