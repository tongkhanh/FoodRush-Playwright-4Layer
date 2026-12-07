const { action, clickAndReload } = require('../core/actions');
const { open } = require('../core/navigation');

class MerchantDashboardPage {
  prepareDemoOrder(id) {
    return clickAndReload(this.page, this.buttonOnclickUpdateOrderStatusIdStatus(id, 'Preparing'));
  }

  orderShippingButton(id) {
    return this.buttonOnclickUpdateOrderStatusIdStatus(id, 'Shipping');
  }

  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'merchant/merchant-dashboard.php' + query); }

  buttonOnclickUpdateOrderStatusIdStatus(id, status) {
    return this.page.locator(`button[onclick="updateOrderStatus(${id}, '${status}')"]`);
  }

}

module.exports = { MerchantDashboardPage };
