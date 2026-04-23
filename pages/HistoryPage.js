import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class HistoryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.historyHeading = page.locator('h2', { hasText: 'History' });
    this.appointmentItems = page.locator('.panel');
    this.noAppointmentMsg = page.locator('p', { hasText: 'No appointment' });
  }

  async goto() {
    await super.goto('/history.php#history');
  }

  async verifyOnHistoryPage() {
    await this.verifyPageTitle();
    await expect(this.historyHeading).toBeVisible();
  }

  async verifyAppointmentExists(facility, date) {
    await this.appointmentItems.first().waitFor({ state: 'visible', timeout: 10000 });
    const appointment = this.page.locator('.panel', { hasText: date }).filter({ hasText: facility });
    await expect(appointment).toBeVisible();
  }

  async verifyNoAppointments() {
    await expect(this.noAppointmentMsg).toBeVisible();
  }
}
