import { test } from './setup.js';
import { validUser } from '../utils/testData.js';

test.describe('Logout Tests', () => {
  
  test('Should successfully logout', async ({ loginPage, appointmentPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
    await appointmentPage.verifyOnAppointmentPage();
    
    await appointmentPage.logout();
    await loginPage.verifyOnLoginPage();
  });
});
