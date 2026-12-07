const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class LoginPage {
  registrationForm() { return this.page.locator('#form-register'); }

  observeOtpRejection() {
    return action.evaluate(this.otpContainer(), container => {
      const observer = new MutationObserver(records => {
        if (container.classList.contains('shake') ||
            records.some(record => (record.oldValue ?? '').split(/\s+/).includes('shake'))) {
          container.dataset.otpRejectionObserved = 'yes';
          observer.disconnect();
        }
      });
      observer.observe(container, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
    });
  }
  constructor(page) {
    this.page = page;
    this.email = page.locator('#login-email');
    this.password = page.locator('#login-password');
    this.submit = page.locator('#login-btn');
  }

  async signIn(email, password) {
    await open(this.page, 'auth.php');
    await action.fill(this.email, email);
    await action.fill(this.password, password);
    await action.click(this.submit);
  }

  open(query = '') { return open(this.page, 'auth.php' + query); }

  tabRegister() {
    return this.page.locator('#tab-register');
  }

  clickTabRegister() {
    return action.click(this.tabRegister());
  }

  regName() {
    return this.page.locator('#reg-name');
  }

  fillRegName(value) {
    return action.fill(this.regName(), value);
  }

  regEmail() {
    return this.page.locator('#reg-email');
  }

  fillRegEmail(value) {
    return action.fill(this.regEmail(), value);
  }

  regPhone() {
    return this.page.locator('#reg-phone');
  }

  fillRegPhone(value) {
    return action.fill(this.regPhone(), value);
  }

  registrationPassword() {
    return this.page.locator('#reg-password');
  }

  fillRegistrationPassword(value) {
    return action.fill(this.registrationPassword(), value);
  }

  tosCheck() {
    return this.page.locator('#tos-check');
  }

  checkTosCheck() {
    return action.check(this.tosCheck());
  }

  formRegisterButtonOnclickDoRegister() {
    return this.page.locator('#form-register button[onclick="doRegister()"]');
  }

  clickFormRegisterButtonOnclickDoRegister() {
    return action.click(this.formRegisterButtonOnclickDoRegister());
  }

  forgotPassword() {
    return this.page.getByRole('button', { name: 'Forgot Password?' });
  }

  clickForgotPassword() {
    return action.click(this.forgotPassword());
  }

  viewForgot() {
    return this.page.locator('#view-forgot');
  }

  forgotEmail() {
    return this.page.locator('#forgot-email');
  }

  fillForgotEmail(value) {
    return action.fill(this.forgotEmail(), value);
  }

  buttonOnclickSendReset() {
    return this.page.locator('button[onclick="sendReset()"]');
  }

  clickButtonOnclickSendReset() {
    return action.click(this.buttonOnclickSendReset());
  }

  forgotSuccess() {
    return this.page.locator('#forgot-success');
  }

  backToSignIn(scope) {
    return scope.getByRole('button', { name: 'Back to Sign In' });
  }

  clickBackToSignIn(control) {
    return action.click(control);
  }

  viewMain() {
    return this.page.locator('#view-main');
  }

  buttonOnclickViewOtpRequest() {
    return this.page.locator('button[onclick*="view-otp-request"]');
  }

  clickButtonOnclickViewOtpRequest() {
    return action.click(this.buttonOnclickViewOtpRequest().first());
  }

  otpPhone() {
    return this.page.locator('#otp-phone');
  }

  fillOtpPhone(value) {
    return action.fill(this.otpPhone(), value);
  }

  buttonOnclickSendOTP() {
    return this.page.locator('button[onclick="sendOTP()"]');
  }

  clickButtonOnclickSendOTP() {
    return action.click(this.buttonOnclickSendOTP());
  }

  otpSentTo() {
    return this.page.locator('#otp-sent-to');
  }

  resendBtn() {
    return this.page.locator('#resend-btn');
  }

  verifyBtn() {
    return this.page.locator('#verify-btn');
  }

  clickVerifyBtn() {
    return action.click(this.verifyBtn());
  }

  otpContainer() {
    return this.page.locator('#otp-container');
  }

  clickResendBtn() {
    return action.click(this.resendBtn());
  }

  otpInput() {
    return this.page.locator('.otp-input');
  }

  fillOtpInput(control, value) {
    return action.fill(control, value);
  }

  formLoginButtonSocialBtn() {
    return this.page.locator('#form-login button.social-btn');
  }

  clickFormLoginButtonSocialBtn(control) {
    return action.click(control);
  }

}

module.exports = { LoginPage };
