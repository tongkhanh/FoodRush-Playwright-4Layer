const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');

test('Tìm kiếm và các bộ lọc', async ({ request }) => {
  for (const filter of ['', 'top_rated','under_30','free_delivery','deals']) {
    const response = await request.get('api/search-action.php', { params: { search:'Pizza', filter } });
    expect(response.ok()).toBe(true);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.restaurants)).toBe(true);
    if (!filter) expect(body.restaurants).toEqual(expect.arrayContaining([expect.objectContaining({ name: 'The Pizza Lab' })]));
    if (filter === 'free_delivery') expect(body.restaurants.every(restaurant => restaurant.delivery_fee === 0)).toBe(true);
  }
});
 
test('Danh mục Pizza và từ khóa không có kết quả', async ({ request }) => {
  const category = await request.get('api/search-action.php', { params: { category: 1 } });
  const { restaurants } = await category.json();
  expect(restaurants.length).toBeGreaterThan(0);
  expect(restaurants.every(restaurant => restaurant.category_id === 1)).toBe(true);
  const unknown = await request.get('api/search-action.php', { params: { search: 'no-foodrush-result-38124' } });
  expect((await unknown.json()).restaurants).toEqual([]);
});
