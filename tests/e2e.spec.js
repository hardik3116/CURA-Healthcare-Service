import { test } from './setup.js';
import { validUser, appointmentData } from '../utils/testData.js';

test.describe('End-to-End Flow', () => {
  
  test('Complete Flow: Login -> Book Appointment -> Logout', async ({ loginPage, appointmentPage, summaryPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
    
    await appointmentPage.bookAppointment(appointmentData);
    await summaryPage.verifyConfirmation(appointmentData);
    
    await appointmentPage.logout();
    await loginPage.verifyOnLoginPage();
  });
});
