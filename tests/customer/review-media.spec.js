const { test, expect } = require('../../fixtures/test');
const { createCashOrder, deliverOrder } = require('../../core/orders');
const { success } = require('../../core/api');
const { password } = require('../../data/seed');
const photoFixture = require('../../resources/review-photo.json');

test('Gửi đánh giá từ lịch sử với sao, tag và ảnh; mở ảnh đã lưu', async ({ page, merchantRequest, ui }) => {
  const email = 'review-media@example.test';
  await success(page.request, 'auth-action', 'register', {
    name: 'Review Media Customer', email, password, phone: '0908123956'
  });
  const id = await createCashOrder(page.request, email);
  await deliverOrder(merchantRequest, id);
  await ui.history.open();
  const button = ui.history.buttonOnclickOpenReview().filter({
    hasText: 'Write Review'
  }).and(ui.history.buttonOnclickId(id));
  await ui.history.clickButton(button);
  await ui.history.clickStarBtnDataVal5();
  for (const cat of ['food', 'speed', 'pack']) {
    await ui.history.clickCatStarDataCatCatDataVal(ui.history.catStarDataCatCatDataVal(cat));
  }
  await ui.history.fillReviewTextField('FoodRush photo review');
  await ui.history.clickQuickTagsTagChip();
  await ui.history.setInputFilesReviewPhotoField({ name: 'review.png', mimeType: 'image/png', buffer: Buffer.from(photoFixture.base64, 'base64') });
  await expect(ui.history.photoPreviewImg()).toHaveCount(1);
  const saved = page.waitForResponse(response => response.url().endsWith('/api/review-action.php'));
  await ui.history.clickSubmitReviewButton();
  expect((await saved).ok()).toBe(true);
  await expect(button).toHaveCount(0);
  await ui.history.clickReviewed();
  await expect(ui.history.orderCardDataStatusReviewed().first()).toBeVisible();
  await ui.restaurant.open('?id=1');
  const photo = ui.restaurant.imgOnclickOpenPhotoLightbox().first();
  const src = await photo.getAttribute('src');
  await ui.restaurant.showReviewPhoto(photo);
  await expect(ui.restaurant.reviewLightbox()).toHaveClass(/open/);
  await expect(ui.restaurant.reviewLightboxImage()).toHaveAttribute('src', src);
  await ui.restaurant.closeReviewPhoto();
  await expect(ui.restaurant.reviewLightbox()).not.toHaveClass(/open/);
  const image = await page.request.get(new URL(src, page.url()).href);
  expect(image.ok()).toBe(true);
  expect(image.headers()['content-type']).toMatch(/^image\//);
});
