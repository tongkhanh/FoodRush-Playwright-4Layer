const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class ProfilePage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'customer/profile.php' + query); }

  foodRushBrowserCustomer() {
    return this.page.getByText('FoodRush Browser Customer', { exact: true });
  }

  optionProviderOptionType(option) {
    return this.page.locator('div.rounded-xl').filter({ has: this.page.locator('button[onclick^=deletePaymentMethod]') }).filter({ hasText: option.provider + ' ' + option.type }).filter({ hasText: option.display });
  }

  content() {
    return this.page.locator('body');
  }

  onclickDeletePaymentMethod() {
    return this.page.locator('[onclick*="deletePaymentMethod"]');
  }

  e2EVisaCreditCard() {
    return this.page.getByText('E2E Visa Credit Card', { exact: true });
  }

  inputOnchangeToggleDarkMode() {
    return this.page.locator('input[onchange*="toggleDarkMode"]');
  }

  pressToggle(control, value) {
    return action.press(control, value);
  }

  nameField() {
    return this.page.locator('#f-name');
  }

  editBtn() {
    return this.page.locator('#edit-btn');
  }

  clickEditBtn() {
    return action.click(this.editBtn());
  }

  fillName(control, value) {
    return action.fill(control, value);
  }

  saveChanges() {
    return this.page.getByRole('button', { name:'Save Changes' });
  }

  clickSaveChanges() {
    return action.click(this.saveChanges());
  }

  divFlexItemsCenterJustifyBetween() {
    return this.page.locator('div.flex.items-center.justify-between');
  }

  title(title) {
    return this.page.getByText(title, { exact:true });
  }

  inputTypeCheckbox(scope) {
    return scope.locator('input[type="checkbox"]');
  }

  pressControl(control, value) {
    return action.press(control, value);
  }

}

module.exports = { ProfilePage };
