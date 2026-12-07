const { action } = require('../core/actions');
const { open } = require('../core/navigation');

class OnboardingPage {
  constructor(page) { this.page = page; }

  open(query = '') { return open(this.page, 'onboarding.html' + query); }

  slide1() {
    return this.page.locator('#slide-1');
  }

  pressKeyboard(control, value) {
    return action.press(control, value);
  }

  slide0() {
    return this.page.locator('#slide-0');
  }

  slides() {
    return this.page.locator('#slides-wrapper');
  }

  dispatchEventSlide(control, value, value1) {
    return action.dispatchEvent(control, value, value1);
  }

  slide2() {
    return this.page.locator('#slide-2');
  }

  skipButton() {
    return this.page.locator('#skip-btn');
  }

  evaluateSlide(control, value) {
    return action.evaluate(control, value);
  }

  slide0ButtonOnclickNextSlide() {
    return this.page.locator('#slide-0 button[onclick="nextSlide()"]');
  }

  clickSlide0ButtonOnclickNextSlide() {
    return action.click(this.slide0ButtonOnclickNextSlide());
  }

  slide1ButtonOnclickNextSlide() {
    return this.page.locator('#slide-1 button[onclick="nextSlide()"]');
  }

  clickSlide1ButtonOnclickNextSlide() {
    return action.click(this.slide1ButtonOnclickNextSlide());
  }

  slide2ButtonOnclickGoToAuth() {
    return this.page.locator('#slide-2 button[onclick="goToAuth()"]');
  }

  clickSlide2ButtonOnclickGoToAuth() {
    return action.click(this.slide2ButtonOnclickGoToAuth().first());
  }

}

module.exports = { OnboardingPage };
