const { HomePage } = require('./home.page');
const { LoginPage } = require('./login.page');
const { OnboardingPage } = require('./onboarding.page');
const { RestaurantPage } = require('./restaurant.page');
const { CartPage } = require('./cart.page');
const { CheckoutPage } = require('./checkout.page');
const { ProfilePage } = require('./profile.page');
const { TrackingPage } = require('./tracking.page');
const { HistoryPage } = require('./history.page');
const { AdminDashboardPage } = require('./admin-dashboard.page');
const { AdminRestaurantsPage } = require('./admin-restaurants.page');
const { AdminMenuPage } = require('./admin-menu.page');
const { AdminOrdersPage } = require('./admin-orders.page');
const { AdminUsersPage } = require('./admin-users.page');
const { MerchantDashboardPage } = require('./merchant-dashboard.page');
const { MerchantMenuPage } = require('./merchant-menu.page');
const { MerchantMenuManagerPage } = require('./merchant-menu-manager.page');
const { MerchantReviewsPage } = require('./merchant-reviews.page');

function createPages(page) {
  return {
    home: new HomePage(page),
    login: new LoginPage(page),
    onboarding: new OnboardingPage(page),
    restaurant: new RestaurantPage(page),
    cart: new CartPage(page),
    checkout: new CheckoutPage(page),
    profile: new ProfilePage(page),
    tracking: new TrackingPage(page),
    history: new HistoryPage(page),
    admin_dashboard: new AdminDashboardPage(page),
    admin_restaurants: new AdminRestaurantsPage(page),
    admin_menu: new AdminMenuPage(page),
    admin_orders: new AdminOrdersPage(page),
    admin_users: new AdminUsersPage(page),
    merchant_dashboard: new MerchantDashboardPage(page),
    merchant_menu: new MerchantMenuPage(page),
    merchant_menu_manager: new MerchantMenuManagerPage(page),
    merchant_reviews: new MerchantReviewsPage(page),
  };
}

module.exports = { createPages };
