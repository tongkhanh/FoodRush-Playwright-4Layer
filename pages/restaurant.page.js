const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class RestaurantPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'customer/restaurant.php' + query); }

  foodCard() {
    return this.page.locator('.food-card');
  }

  clickFoodCard(control) {
    return action.click(control);
  }

  foodDialog() {
    return this.page.locator('#food-modal');
  }

  modalTotalPrice(scope) {
    return scope.locator('#modal-total-price');
  }

  inputNameSize(scope) {
    return scope.locator('input[name="size"]');
  }

  pressSize(control, value) {
    return action.press(control, value);
  }

  toppingCheck(scope) {
    return scope.locator('.topping-check');
  }

  checkTopping(control) {
    return action.check(control);
  }

  addToCartButton(scope) {
    return scope.locator('#add-to-cart-btn');
  }

  clickAddToCartButton(control) {
    return action.click(control);
  }

  bBQChickenPizza() {
    return this.page.getByText('BBQ Chicken Pizza', {exact:true});
  }

  modalName() {
    return this.page.locator('#modal-name');
  }

  foodModalButtonOnclickChangeQty1() {
    return this.page.locator('#food-modal button[onclick="changeQty(1)"]');
  }

  clickFoodModalButtonOnclickChangeQty1() {
    return action.click(this.foodModalButtonOnclickChangeQty1());
  }

  portionQuantity() {
    return this.page.locator('#modal-qty');
  }

  addToCartButton2() {
    return this.page.locator('#add-to-cart-btn');
  }

  clickAddToCartButton2() {
    return action.click(this.addToCartButton2());
  }

  imgOnclickOpenPhotoLightbox() {
    return this.page.locator('img[onclick^="openPhotoLightbox"]');
  }

  cartQuantity() { return this.page.locator('#cart-badge'); }
  emptyCart() { return this.page.locator('#cart-empty'); }

  changeCartQuantity(index, delta) {
    return action.click(this.page.locator(`#cart-list button[onclick="changeCartQty(${index}, ${delta})"]`));
  }

  reviewLightbox() { return this.page.locator('#photo-lightbox'); }
  reviewLightboxImage() { return this.page.locator('#lightbox-img'); }
  showReviewPhoto(photo) { return action.click(photo); }

  closeReviewPhoto() {
    return action.click(this.reviewLightbox().locator('button[onclick="closePhotoLightbox()"]'));
  }


  proceedToCart() { return action.click(this.page.locator('#cart-summary a[href="cart.php"]')); }
}

module.exports = { RestaurantPage };
