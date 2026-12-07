const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class CartPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'customer/cart.php' + query); }

  margheritaClassic() {
    return this.page.getByText('Margherita Classic', { exact: true });
  }

  buttonOnclickUpdateQty01() {
    return this.page.locator('button[onclick="updateQty(0, 1)"]');
  }

  clickButtonOnclickUpdateQty01() {
    return action.click(this.buttonOnclickUpdateQty01());
  }

  buttonOnclickRemoveItem0() {
    return this.page.locator('button[onclick="removeItem(0)"]');
  }

  clickButtonOnclickRemoveItem0() {
    return action.click(this.buttonOnclickRemoveItem0());
  }

  proceedToCheckout() { return action.click(this.page.locator('#checkout-btn')); }
}

module.exports = { CartPage };
