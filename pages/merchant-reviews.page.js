const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class MerchantReviewsPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'merchant/merchant-reviews.php' + query); }

  divCardP5() {
    return this.page.locator('div.card.p-5');
  }

  buttonOnclickOpenReplyModal(scope) {
    return scope.locator('button[onclick^="openReplyModal"]');
  }

  clickButtonOnclickOpenReplyModal(control) {
    return action.click(control);
  }

  replyText() {
    return this.page.locator('#reply-text');
  }

  fillReplyText(value) {
    return action.fill(this.replyText(), value);
  }

  replyFormButtonTypeSubmit() {
    return this.page.locator('#reply-form button[type="submit"]');
  }

}

module.exports = { MerchantReviewsPage };
