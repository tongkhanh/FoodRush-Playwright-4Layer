const { test, expect } = require('../../fixtures/test');
const { login, post, success } = require('../../core/api');
const cases = require('../../resources/voucher-cases.json');

for (const data of cases) {
  test('Quy tắc voucher từ JSON: ' + data.id, async ({ request }) => {
    const code = 'DATATEST' + data.id.toUpperCase();
    if (data.type) {
      await login(request, 'admin');
      const { id } = await success(request, 'admin-action', 'create_voucher', {
        code, type: data.type, discount: data.discount, min_spend: data.min,
        expiry: data.expiry ?? '2099-12-31'
      });
      if (data.disabled) await success(request, 'admin-action', 'toggle_voucher', { id });
    }
    const response = await post(request, 'voucher-validate', null, {
      code: ' ' + code.toLowerCase() + ' ', subtotal: data.subtotal
    });
    if (data.error) {
      expect(response.success).toBe(false);
      expect(response.message).toContain(data.error);
    } else {
      expect(response).toMatchObject(data.result);
    }
  });
}
