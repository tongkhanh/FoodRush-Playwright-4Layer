const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class AdminUsersPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'admin/users.php' + query); }

  row() {
    return this.page.getByRole('row');
  }

}

module.exports = { AdminUsersPage };
