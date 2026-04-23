import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { logger } from '../utils/logger.js';

export class AppointmentPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.facilitySelect = page.locator('#combo_facility');
    this.hospitalReadmissionCheck = page.locator('#chk_hospotal_readmission');
    this.medicareRadio = page.locator('#radio_program_medicare');
    this.medicaidRadio = page.locator('#radio_program_medicaid');
    this.noneRadio = page.locator('#radio_program_none');
    this.visitDateInput = page.locator('#txt_visit_date');
    this.commentInput = page.locator('#txt_comment');
    this.bookAppointmentBtn = page.locator('#btn-book-appointment');
    this.appointmentHeading = page.locator('h2', { hasText: 'Make Appointment' });
  }

  async verifyOnAppointmentPage() {
    await this.verifyPageTitle();
    await expect(this.appointmentHeading).toBeVisible();
  }

  async bookAppointment(data) {
    logger.step('START BOOKING', `Facility: ${data.facility}, Date: ${data.visitDate}`);
    await this.highlight(this.facilitySelect);
    await this.facilitySelect.selectOption({ label: data.facility });
    await this.page.waitForTimeout(1500);
    
    if (data.hospitalReadmission) {
      logger.info('Hospital readmission: YES');
      await this.highlight(this.hospitalReadmissionCheck);
      await this.hospitalReadmissionCheck.check();
      await this.page.waitForTimeout(1500);
    }
    
    logger.info(`Program: ${data.program}`);
    switch (data.program.toLowerCase()) {
      case 'medicare':
        await this.highlight(this.medicareRadio);
        await this.medicareRadio.check();
        break;
      case 'medicaid':
        await this.highlight(this.medicaidRadio);
        await this.medicaidRadio.check();
        break;
      case 'none':
        await this.highlight(this.noneRadio);
        await this.noneRadio.check();
        break;
    }
    await this.page.waitForTimeout(1500);

    await this.highlight(this.visitDateInput);
    await this.visitDateInput.pressSequentially(data.visitDate);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(1500);
    
    logger.info(`Comment: ${data.comment}`);
    await this.highlight(this.commentInput);
    await this.commentInput.fill(data.comment);
    await this.page.waitForTimeout(1500);
    
    await this.highlight(this.bookAppointmentBtn);
    await this.bookAppointmentBtn.click({ force: true });
    await this.page.waitForTimeout(2000);
    logger.step('BOOKING SUBMITTED', 'Waiting for confirmation...');
  }
}
