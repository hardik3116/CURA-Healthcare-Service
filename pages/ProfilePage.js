import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ProfilePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.profileHeading = page.locator('h2', { hasText: 'Profile' });
    this.logoutBtn = page.locator('a.btn-default', { hasText: 'Logout' });
  }

  async goto() {
    await super.goto('/profile.php#profile');
  }

  async verifyOnProfilePage() {
    await this.verifyPageTitle();
    await expect(this.profileHeading).toBeVisible();
  }

  async clickLogout() {
    await this.logoutBtn.waitFor({ state: 'visible' });
    await this.logoutBtn.click();
  }
}
