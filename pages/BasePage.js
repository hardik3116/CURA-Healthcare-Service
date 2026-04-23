import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.menuToggle = page.locator('#menu-toggle');
    this.sidebarNav = page.locator('#sidebar-wrapper');
    this.logoutLink = page.locator('a', { hasText: 'Logout' });
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  async verifyPageTitle(title = 'CURA Healthcare Service') {
    await expect(this.page).toHaveTitle(title);
  }

  async verifyHeading(headingText) {
    const heading = this.page.locator('h2', { hasText: headingText });
    await expect(heading).toBeVisible();
  }

  async logout() {
    logger.step('LOGOUT START', 'Attempting to sign out from the application');
    await this.highlight(this.menuToggle);
    await this.menuToggle.click();
    await this.page.waitForTimeout(3000); // 3 seconds to see the sidebar
    await this.highlight(this.logoutLink);
    await this.logoutLink.waitFor({ state: 'visible', timeout: 5000 });
    await this.logoutLink.click();
    logger.step('LOGOUT SUCCESS', 'Redirected to home page');
  }

  async highlight(locator) {
    await locator.evaluate(node => {
      node.style.border = '5px solid #007bff';
      node.style.backgroundColor = '#e0f7fa';
    });
    await this.page.waitForTimeout(500);
  }
}
