import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class SummaryPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.confirmationHeading = page.getByText('Appointment Confirmation');
    this.facilityValue = page.locator('#facility');
    this.hospitalReadmissionValue = page.locator('#hospital_readmission');
    this.programValue = page.locator('#program');
    this.visitDateValue = page.locator('#visit_date');
    this.commentValue = page.locator('#comment');
    this.goToHomepageBtn = page.locator('a', { hasText: 'Go to Homepage' });
  }

  async verifyConfirmation(data) {
    await this.verifyPageTitle();
    await this.confirmationHeading.waitFor({ state: 'visible', timeout: 15000 });
    await expect(this.confirmationHeading).toBeVisible();
    await expect(this.facilityValue).toHaveText(data.facility);
    await expect(this.hospitalReadmissionValue).toHaveText(data.hospitalReadmission ? 'Yes' : 'No');
    await expect(this.programValue).toHaveText(data.program);
    await expect(this.visitDateValue).toHaveText(data.visitDate);
    await expect(this.commentValue).toHaveText(data.comment);
  }

  async goToHomepage() {
    await this.goToHomepageBtn.click();
  }
}
