const { test, expect } = require('../../fixtures/test');

test('Onboarding tự đổi trang, dùng bàn phím, kéo chuột và vuốt', async ({ page, ui }) => {
  await page.clock.install();
  await ui.onboarding.open();
  await page.clock.fastForward(5100);
  await expect(ui.onboarding.slide1()).toHaveClass(/active/);
  await ui.onboarding.pressKeyboard(page.keyboard, 'ArrowLeft');
  await expect(ui.onboarding.slide0()).toHaveClass(/active/);
  await ui.onboarding.pressKeyboard(page.keyboard, 'Enter');
  await expect(ui.onboarding.slide1()).toHaveClass(/active/);
  const slide = ui.onboarding.slides();
  await ui.onboarding.dispatchEventSlide(slide, 'mousedown', { clientX: 320 });
  await ui.onboarding.dispatchEventSlide(slide, 'mouseup', { clientX: 150 });
  await expect(ui.onboarding.slide2()).toHaveClass(/active/);
  await expect(ui.onboarding.skipButton()).toBeHidden();
  await ui.onboarding.evaluateSlide(slide, target => {
    const start = new Touch({ identifier: 1, target, clientX: 150 });
    const end = new Touch({ identifier: 1, target, clientX: 320 });
    target.dispatchEvent(new TouchEvent('touchstart', { touches: [start], bubbles: true }));
    target.dispatchEvent(new TouchEvent('touchend', { changedTouches: [end], bubbles: true }));
  });
  await expect(ui.onboarding.slide1()).toHaveClass(/active/);
});
