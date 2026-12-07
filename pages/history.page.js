const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class HistoryPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'customer/history-reviews.php' + query); }

  buttonOnclickFilterOrdersCancelled() {
    return this.page.locator('button[onclick^="filterOrders(\'cancelled\'"]');
  }

  clickButtonOnclickFilterOrdersCancelled() {
    return action.click(this.buttonOnclickFilterOrdersCancelled());
  }

  orderCardVisible() {
    return this.page.locator('.order-card:visible');
  }

  buttonTitleSearchOrders() {
    return this.page.locator('button[title="Search orders"]');
  }

  clickButtonTitleSearchOrders() {
    return action.click(this.buttonTitleSearchOrders());
  }

  searchBarInput() {
    return this.page.locator('#search-bar input');
  }

  fillSearchBarInput(value) {
    return action.fill(this.searchBarInput(), value);
  }

  orderCardDataNameThePizzaLab() {
    return this.page.locator('.order-card[data-name="The Pizza Lab"]');
  }

  reorder(scope) {
    return scope.getByRole('link', { name: 'Reorder', exact: true });
  }

  clickReorder(control) {
    return action.click(control);
  }

  buttonOnclickOpenReview() {
    return this.page.locator('button[onclick^="openReview"]');
  }

  buttonOnclickId(id) {
    return this.page.locator('button[onclick*=", ' + id + ',"]');
  }

  clickButton(control) {
    return action.click(control);
  }

  starBtnDataVal5() {
    return this.page.locator('.star-btn[data-val="5"]');
  }

  clickStarBtnDataVal5() {
    return action.click(this.starBtnDataVal5());
  }

  catStarDataCatCatDataVal(cat) {
    return this.page.locator('.cat-star[data-cat="' + cat + '"][data-val="4"]');
  }

  clickCatStarDataCatCatDataVal(control) {
    return action.click(control);
  }

  reviewTextField() {
    return this.page.locator('#review-text');
  }

  fillReviewTextField(value) {
    return action.fill(this.reviewTextField(), value);
  }

  quickTagsTagChip() {
    return this.page.locator('#quick-tags .tag-chip');
  }

  clickQuickTagsTagChip() {
    return action.click(this.quickTagsTagChip().first());
  }

  reviewPhotoField() {
    return this.page.locator('#photo-input');
  }

  setInputFilesReviewPhotoField(value) {
    return action.setInputFiles(this.reviewPhotoField(), value);
  }

  photoPreviewImg() {
    return this.page.locator('#photo-preview img');
  }

  submitReviewButton() {
    return this.page.locator('#submit-review-btn');
  }

  clickSubmitReviewButton() {
    return action.click(this.submitReviewButton());
  }

  reviewed() {
    return this.page.getByRole('button', { name: 'Reviewed', exact: true });
  }

  clickReviewed() {
    return action.click(this.reviewed().first());
  }

  orderCardDataStatusReviewed() {
    return this.page.locator('.order-card[data-status="reviewed"]');
  }

  content() {
    return this.page.locator('body');
  }

}

module.exports = { HistoryPage };
