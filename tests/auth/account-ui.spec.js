const { test, expect } = require('../../fixtures/test');

test('Tạo tài khoản từ form đăng ký', async ({ page, ui }) => {
  await ui.login.open();
  await ui.login.clickTabRegister();
  await ui.login.fillRegName('FoodRush Browser Customer');
  await ui.login.fillRegEmail('browser-register@example.test');
  await ui.login.fillRegPhone('901234567');
  await ui.login.fillRegistrationPassword('FoodRushLocal123');
  await ui.login.checkTosCheck();
  await ui.login.clickFormRegisterButtonOnclickDoRegister();
  await expect(page).toHaveURL(/index\.php/);
  await ui.profile.open();
  await expect(ui.profile.foodRushBrowserCustomer().first()).toBeVisible();
});

test('Quên mật khẩu hiển thị xác nhận mô phỏng', async ({ page, ui }) => {
  await ui.login.open();
  await ui.login.clickForgotPassword();
  await expect(ui.login.viewForgot()).toHaveClass(/active/);
  await ui.login.fillForgotEmail('customer@foodweb.com');
  await ui.login.clickButtonOnclickSendReset();
  await expect(ui.login.forgotSuccess()).not.toHaveClass(/hidden/);
  await ui.login.clickBackToSignIn(ui.login.backToSignIn(ui.login.forgotSuccess()));
  await expect(ui.login.viewMain()).toHaveClass(/active/);
});

test('OTP mô phỏng: nhập thiếu, đếm giờ gửi lại, nhập đủ và chuyển trang', async ({ page, ui }) => {
  await page.clock.install();
  await ui.login.open();
  await ui.login.clickButtonOnclickViewOtpRequest();
  await ui.login.fillOtpPhone('901234567');
  await ui.login.clickButtonOnclickSendOTP();
  await expect(ui.login.otpSentTo()).toContainText('901234567');
  await expect(ui.login.resendBtn()).toBeDisabled();
  await ui.login.observeOtpRejection();
  await ui.login.clickVerifyBtn();
  await expect(ui.login.otpContainer()).toHaveAttribute('data-otp-rejection-observed', 'yes');
  await expect(page).toHaveURL(/auth\.php/);
  await page.clock.fastForward(1000);
  await page.clock.runFor(31000);
  await expect(ui.login.resendBtn()).toBeEnabled();
  page.once('dialog', dialog => dialog.accept());
  await ui.login.clickResendBtn();
  await expect(ui.login.resendBtn()).toBeDisabled();
  for (const [index, digit] of [...'123456'].entries()) {
    await ui.login.fillOtpInput(ui.login.otpInput().nth(index), digit);
  }
  await ui.login.clickVerifyBtn();
  await expect(page).toHaveURL(/index\.php/);
});

for (const provider of ['Google', 'Facebook']) {
  test('Nút ' + provider + ' hiển thị luồng đăng nhập mô phỏng', async ({ page, ui }) => {
    await ui.login.open();
    const dialog = page.waitForEvent('dialog');
    const click = ui.login.clickFormLoginButtonSocialBtn(ui.login.formLoginButtonSocialBtn().filter({ hasText: provider }));
    const message = await dialog;
    expect(message.message()).toContain(provider);
    await message.accept();
    await click;
    await expect(page).toHaveURL(/index\.php/);
  });
}
