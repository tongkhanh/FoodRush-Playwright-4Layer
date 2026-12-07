const { test, expect } = require('../../fixtures/test');
const { post, success } = require('../../core/api');
const { registerCustomer } = require('../../core/customers');
const { pizza } = require('../../data/seed');

test('Địa chỉ và đơn của khách A không xuất hiện với khách B', async ({ request: owner, playwright, baseURL }) => {
  await registerCustomer(owner);
  const address = { label: 'Owner address', address: '42 Ownership Test Street' };
  const { id } = await success(owner, 'address-action', 'add_address', address);
  await success(owner, 'cart-action', 'add', pizza);
  const { order_id } = await success(owner, 'cart-action', 'place_order', address);
  const other = await playwright.request.newContext({ baseURL });
  try {
    await registerCustomer(other);
    expect((await success(other, 'address-action', 'get_addresses')).addresses).toEqual([]);
    expect((await post(other, 'address-action', 'delete_address', { id })).success).toBe(false);
    const response = await other.get('customer/tracking.php?order_id=' + order_id);
    expect(response.url()).toMatch(/history-reviews\.php$/);
    expect(await response.text()).not.toContain(address.address);
    expect((await success(owner, 'address-action', 'get_addresses')).addresses).toEqual(
      expect.arrayContaining([expect.objectContaining({ full_address: address.address })])
    );
  } finally {
    await other.dispose();
  }
});
