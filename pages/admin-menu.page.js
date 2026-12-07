const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class AdminMenuPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'admin/menu-items.php' + query); }

  addItem() {
    return this.page.getByRole('button', { name: 'Add Item' });
  }

  clickAddItem() {
    return action.click(this.addItem());
  }

  nameField() {
    return this.page.locator('#f-name');
  }

  fillNameField(value) {
    return action.fill(this.nameField(), value);
  }

  restaurantField() {
    return this.page.locator('#f-restaurant');
  }

  selectOptionRestaurantField(value) {
    return action.selectOption(this.restaurantField(), value);
  }

  categoryField() {
    return this.page.locator('#f-category');
  }

  selectOptionCategoryField(value) {
    return action.selectOption(this.categoryField(), value);
  }

  priceField() {
    return this.page.locator('#f-price');
  }

  fillPriceField(value) {
    return action.fill(this.priceField(), value);
  }

  imageField() {
    return this.page.locator('#f-image');
  }

  setInputFilesImageField(value) {
    return action.setInputFiles(this.imageField(), value);
  }

  createItem() {
    return this.page.getByRole('button', { name: 'Create Item' });
  }

  row() {
    return this.page.getByRole('row');
  }

  inputOninputSearchItems() {
    return this.page.locator('input[oninput*="searchItems"]');
  }

  fillSearch(control, value) {
    return action.fill(control, value);
  }

  hide(scope) {
    return scope.getByRole('button', { name: 'Hide', exact: true });
  }

  show(scope) {
    return scope.getByRole('button', { name: 'Show', exact: true });
  }

  buttonOnclickDeleteItem(scope) {
    return scope.locator('button[onclick^="deleteItem"]');
  }

}

module.exports = { AdminMenuPage };
