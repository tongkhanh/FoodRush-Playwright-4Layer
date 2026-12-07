const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class TrackingPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'customer/tracking.php' + query); }


  inputOnchangeNotificationPreferenceSaved() {
    return this.page.locator('input[onchange*="Notification preference saved"]');
  }

  pressToggle(control, value) {
    return action.press(control, value);
  }

  etaMinutes() {
    return this.page.locator('#eta-minutes');
  }

  evaluatePage(control, value) {
    return action.evaluate(control, value);
  }

  cancelOrder() {
    return this.page.getByRole('button', { name: 'Cancel Order' });
  }

  clickCancelOrder() {
    return action.click(this.cancelOrder());
  }

}

module.exports = { TrackingPage };
