const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class HomePage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'index.php' + query); }

  heroSearch() {
    return this.page.locator('#hero-search');
  }

  fillHeroSearch(value) {
    return action.fill(this.heroSearch(), value);
  }

  restaurantGridRestaurantCard() {
    return this.page.locator('#restaurant-grid .restaurant-card');
  }

  dataFilterFreeDelivery() {
    return this.page.locator('[data-filter="free_delivery"]');
  }

  clickDataFilterFreeDelivery() {
    return action.click(this.dataFilterFreeDelivery());
  }

  clickView(control) {
    return action.click(control);
  }

  thePizzaLab() {
    return this.page.getByText('The Pizza Lab', {exact:true});
  }

  bnavId(id) {
    return this.page.locator('#bnav-' + id);
  }

  tapBnavId(control) {
    return action.tap(control);
  }

  openRestaurantFromCatalog(id) { return action.click(this.page.locator('#restaurant-grid a[href="customer/restaurant.php?id=' + id + '"]')); }
}

module.exports = { HomePage };
