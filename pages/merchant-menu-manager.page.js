const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class MerchantMenuManagerPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'merchant/menu-manager.php' + query); }

}

module.exports = { MerchantMenuManagerPage };
