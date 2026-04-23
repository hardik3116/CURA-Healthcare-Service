import { test } from './setup.js';
import { validUser, appointmentData } from '../utils/testData.js';

test.describe('Appointment Booking', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
  });

  test('Should successfully book an appointment', async ({ appointmentPage, summaryPage }) => {
    await appointmentPage.bookAppointment(appointmentData);
    await summaryPage.verifyConfirmation(appointmentData);
  });

  test('Should be able to cancel booking (navigating back)', async ({ appointmentPage, loginPage }) => {
    // Fill some data but don't submit
    await appointmentPage.page.selectOption('#combo_facility', 'Tokyo CURA Healthcare Center');
    await loginPage.goto(); // Navigate away
    await loginPage.clickMakeAppointment();
    // Verify it's reset or at least we are back
    await appointmentPage.verifyOnAppointmentPage();
  });
});
