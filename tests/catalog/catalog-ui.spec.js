const { test, expect } = require('../../fixtures/test');

test('Tìm kiếm trên trang chủ, lọc và mở nhà hàng từ kết quả', async ({ page, ui }) => {
  await ui.home.open();
  const match = page.waitForResponse(response => response.url().includes('search-action.php') &&
    new URL(response.url()).searchParams.get('search') === 'The Pizza Lab');
  await ui.home.fillHeroSearch('The Pizza Lab');
  await match;
  const cards = ui.home.restaurantGridRestaurantCard();
  await expect(cards).toHaveCount(1);
  const freeDelivery = page.waitForResponse(response => response.url().includes('filter=free_delivery'));
  await ui.home.clickDataFilterFreeDelivery();
  await freeDelivery;
  await expect(cards.first()).toContainText('The Pizza Lab');
  await ui.home.clickView(cards.first());
  await expect(page).toHaveURL(/restaurant\.php\?id=1/);
});
