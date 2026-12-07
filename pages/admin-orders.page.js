const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class AdminOrdersPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'admin/orders.php' + query); }

  row() {
    return this.page.getByRole('row');
  }

  cell(orderId) {
    return this.page.getByRole('cell', { name: String(orderId), exact: true });
  }

  dataRows() {
    return this.page.locator('table tbody tr');
  }

  td(scope) {
    return scope.locator('td');
  }

  orderRow(orderId) { return this.row().filter({ has: this.cell(orderId) }); }
  orderTotal(orderId) { return this.td(this.orderRow(orderId)).nth(3); }


}

module.exports = { AdminOrdersPage };
