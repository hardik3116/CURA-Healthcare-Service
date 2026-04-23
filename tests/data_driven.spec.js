import { test } from './setup.js';
import { validUser } from '../utils/testData.js';
import appointments from '../utils/appointments.json' assert { type: 'json' };

test.describe('Data Driven Appointment Booking', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
  });

  for (const data of appointments) {
    test(`Should book appointment for ${data.facility}`, async ({ appointmentPage, summaryPage }) => {
      const appointmentData = {
        facility: data.facility,
        hospitalReadmission: data.readmission,
        program: data.program,
        visitDate: data.date,
        comment: data.comment
      };
      
      await appointmentPage.bookAppointment(appointmentData);
      await summaryPage.verifyConfirmation(appointmentData);
      await summaryPage.goToHomepage();
      await appointmentPage.verifyOnAppointmentPage();
    });
  }
});
