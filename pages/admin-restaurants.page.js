const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class AdminRestaurantsPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'admin/restaurants.php' + query); }

  addRestaurant() {
    return this.page.getByRole('button', { name: 'Add Restaurant' });
  }

  clickAddRestaurant() {
    return action.click(this.addRestaurant());
  }

  nameField() {
    return this.page.locator('#f-name');
  }

  fillNameField(value) {
    return action.fill(this.nameField(), value);
  }

  addressField() {
    return this.page.locator('#f-address');
  }

  fillAddressField(value) {
    return action.fill(this.addressField(), value);
  }

  ownerField() {
    return this.page.locator('#f-owner');
  }

  selectOptionOwnerField(value) {
    return action.selectOption(this.ownerField(), value);
  }

  categoryField() {
    return this.page.locator('#f-category');
  }

  selectOptionCategoryField(value) {
    return action.selectOption(this.categoryField(), value);
  }

  fFee() {
    return this.page.locator('#f-fee');
  }

  fillFFee(value) {
    return action.fill(this.fFee(), value);
  }

  createRestaurant() {
    return this.page.getByRole('button', { name: 'Create Restaurant' });
  }

  row() {
    return this.page.getByRole('row');
  }

  close(scope) {
    return scope.getByRole('button', { name: 'Close', exact: true });
  }

  openRestaurantButton(scope) {
    return scope.getByRole('button', { name: 'Open', exact: true });
  }

  buttonOnclickDeleteRestaurant(scope) {
    return scope.locator('button[onclick^="deleteRestaurant"]');
  }

}

module.exports = { AdminRestaurantsPage };
