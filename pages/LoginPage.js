import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { logger } from '../utils/logger.js';

export class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.makeAppointmentBtn = page.locator('#btn-make-appointment');
    this.usernameInput = page.locator('#txt-username');
    this.passwordInput = page.locator('#txt-password');
    this.loginBtn = page.locator('#btn-login');
    this.errorMessage = page.locator('.text-danger');
    this.loginHeading = page.locator('h2', { hasText: 'Login' });
  }

  async clickMakeAppointment() {
    await this.makeAppointmentBtn.click();
  }

  async login(username, password) {
    logger.step('LOGIN ATTEMPT', `User: ${username}`);
    if (username !== null) {
      await this.highlight(this.usernameInput);
      await this.usernameInput.fill(username);
      await this.page.waitForTimeout(1500);
    }
    if (password !== null) {
      await this.highlight(this.passwordInput);
      await this.passwordInput.fill(password);
      await this.page.waitForTimeout(1500);
    }
    await this.highlight(this.loginBtn);
    await this.loginBtn.click();
    await this.page.waitForTimeout(2000);
  }

  async verifyOnLoginPage() {
    // Note: Logout redirects to Home Page, not Login Page directly
    await expect(this.page).toHaveTitle('CURA Healthcare Service');
    await expect(this.makeAppointmentBtn).toBeVisible();
  }

  async verifyErrorMessage(message) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(message);
  }
}
