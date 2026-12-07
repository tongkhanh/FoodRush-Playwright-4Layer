const { test, expect } = require('../../fixtures/test');
const { success } = require('../../core/api');
const { createCashOrder } = require('../../core/orders');

test('Tracking Shipping cập nhật tọa độ mô phỏng và bộ đếm ETA', async ({ page, merchantRequest, ui }) => {
  const orderId = await createCashOrder(page.request);
  for (const status of ['Confirmed', 'Preparing', 'Shipping']) {
    await success(merchantRequest, 'merchant-action', 'order_status', { order_id: orderId, status });
  }
  await page.clock.install();
  await page.route('**/leaflet.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `
      window.foodRushMap = { markers: [], movements: [], routes: [] };
      const leafletMapStub = { setView() { return this; }, fitBounds() {} };
      const layer = { addTo() { return this; } };
      window.L = {
        map: () => leafletMapStub, tileLayer: () => layer, control: { zoom: () => layer },
        divIcon: icon => icon,
        polyline(points) { foodRushMap.routes.push(points); return layer; },
        marker(coords) {
          foodRushMap.markers.push(coords);
          return { addTo() { return this; }, bindPopup() { return this; }, openPopup() {},
            setLatLng(position) { foodRushMap.movements.push(position); } };
        }
      };
    `
  }));
  await ui.tracking.open('?order_id=' + orderId);
  const initialEta = Number(await ui.tracking.etaMinutes().innerText());
  expect(initialEta).toBeGreaterThan(0);
  const geometry = await ui.tracking.evaluatePage(page, () => window.foodRushMap);
  expect(geometry.markers).toHaveLength(3);
  expect(geometry.routes).toHaveLength(1);
  await page.clock.runFor(31000);
  await expect(ui.tracking.etaMinutes()).toHaveText(String(initialEta - 1));
  expect(await ui.tracking.evaluatePage(page, () => window.foodRushMap.movements.length)).toBeGreaterThan(0);
  await expect(ui.tracking.cancelOrder()).toBeDisabled();
});

test('Yêu cầu hủy ở trạng thái Pending hiển thị xác nhận mô phỏng', async ({ page, ui }) => {
  const orderId = await createCashOrder(page.request);
  await ui.tracking.open('?order_id=' + orderId);
  const messages = [];
  const handleDialog = async dialog => {
    messages.push(dialog.message());
    await dialog.accept();
  };
  page.on('dialog', handleDialog);
  try {
    await ui.tracking.clickCancelOrder();
    await expect.poll(() => messages).toEqual([
      'Cancel order? This may incur a fee.',
      'Order cancellation requested.'
    ]);
  } finally {
    page.off('dialog', handleDialog);
  }
});
