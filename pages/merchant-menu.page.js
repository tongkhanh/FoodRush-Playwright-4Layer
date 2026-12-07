const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class MerchantMenuPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'merchant/merchant-menu.php' + query); }

  buttonOnclickOpenModalAdd() {
    return this.page.locator('button[onclick="openModal(\'add\')"]');
  }

  clickButtonOnclickOpenModalAdd() {
    return action.click(this.buttonOnclickOpenModalAdd());
  }

  nameField() {
    return this.page.locator('#f-name');
  }

  fillNameField(value) {
    return action.fill(this.nameField(), value);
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

  discountPriceField() {
    return this.page.locator('#f-discount');
  }

  fillDiscountPriceField(value) {
    return action.fill(this.discountPriceField(), value);
  }

  imageField() {
    return this.page.locator('#f-image');
  }

  setInputFilesImageField(value) {
    return action.setInputFiles(this.imageField(), value);
  }

  itemForm() {
    return this.page.locator('#item-form');
  }

  saveItem(scope) {
    return scope.getByRole('button', { name:'Save Item' });
  }

  clickSaveItem(control) {
    return action.click(control);
  }

  row() {
    return this.page.getByRole('row');
  }

  img(scope) {
    return scope.locator('img');
  }

  buttonOnclickOpenModal(scope) {
    return scope.locator('button[onclick^="openModal"]');
  }

  clickButtonOnclickOpenModal(control) {
    return action.click(control);
  }

  onclickLegacyPizza() {
    return this.page.locator('[onclick*="Legacy Pizza"]');
  }

}

module.exports = { MerchantMenuPage };
