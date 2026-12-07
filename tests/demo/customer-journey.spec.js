const { test, expect } = require('../../fixtures/test');
const { roles, password } = require('../../data/seed');
const { createCashOrder } = require('../../core/orders');

test('Demo khách hàng: đăng ký, chọn món và đặt đơn COD', async ({ page, ui }) => {
  await test.step('Từ đăng nhập mở form đăng ký và tạo tài khoản', async () => {
    await ui.login.open();
    await expect(ui.login.registrationForm(), 'Tailwind phải ẩn form đăng ký trước khi chuyển tab').toBeHidden();
    await ui.login.clickTabRegister();
    await ui.login.fillRegName('FoodRush Demo Customer');
    await ui.login.fillRegEmail('demo-customer@example.test');
    await ui.login.fillRegPhone('0908765432');
    await ui.login.fillRegistrationPassword('FoodRushDemo123');
    await ui.login.checkTosCheck();
    await ui.login.clickFormRegisterButtonOnclickDoRegister();
    await expect(page).toHaveURL(/index\.php$/);
  });

  await test.step('Chọn nhà hàng, món và số lượng', async () => {
    await ui.home.openRestaurantFromCatalog(1);
    await expect(page).toHaveURL(/restaurant\.php\?id=1$/);
    await ui.restaurant.clickFoodCard(ui.restaurant.foodCard().filter({ hasText: 'Margherita Classic' }).first());
    await expect(ui.restaurant.modalName()).toHaveText('Margherita Classic');
    await ui.restaurant.clickFoodModalButtonOnclickChangeQty1();
    await expect(ui.restaurant.portionQuantity()).toHaveText('2');
    await ui.restaurant.clickAddToCartButton2();
    await expect(ui.restaurant.cartQuantity()).toHaveText('2');
    await ui.restaurant.proceedToCart();
    await expect(ui.cart.margheritaClassic().first()).toBeVisible();
    await ui.cart.proceedToCheckout();
    await expect(page).toHaveURL(/checkout\.php$/);
  });

  await test.step('Thêm địa chỉ, thanh toán khi nhận và xem đơn vừa đặt', async () => {
    await ui.checkout.clickButtonOnclickToggleAddAddressForm();
    await ui.checkout.fillNewAddrLabel('Nhà');
    await ui.checkout.fillNewAddrFull('25 FoodRush Street');
    await ui.checkout.clickSaveAddress();
    await expect(ui.checkout.inputNameAddressChecked()).toHaveValue('25 FoodRush Street');
    await ui.checkout.clickDataMethodCod();
    const order = await ui.checkout.submitAndReadOrder();
    expect(order).toMatchObject({ success: true, order_id: expect.any(Number) });
    await expect(page).toHaveURL(/history-reviews\.php$/);
    await expect(ui.history.orderCardDataNameThePizzaLab().first()).toContainText('Pending');
  });
});

test('Demo chủ quán: đăng nhập và chuẩn bị đơn', async ({ page, ui, request }) => {
  const orderId = await createCashOrder(request);
  await ui.login.signIn(roles.merchant, password);
  await expect(page).toHaveURL(/merchant-dashboard\.php$/);
  await ui.merchant_dashboard.prepareDemoOrder(orderId);
  await expect(ui.merchant_dashboard.orderShippingButton(orderId)).toBeVisible();
});

test('Demo quản trị: đăng nhập và mở danh sách voucher', async ({ page, ui }) => {
  await ui.login.signIn(roles.admin, password);
  await expect(page).toHaveURL(/admin-panel\.php$/);
  await ui.admin_dashboard.openVoucherPanel();
  await expect(ui.admin_dashboard.demoVoucherHeading()).toBeVisible();
});
