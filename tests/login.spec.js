import { test, expect } from './setup.js';
import { validUser, invalidUser, messages } from '../utils/testData.js';

test.describe('Login Tests', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
  });

  test('Valid login - Positive', async ({ loginPage, appointmentPage }) => {
    await loginPage.login(validUser.username, validUser.password);
    await appointmentPage.verifyOnAppointmentPage();
  });

  test('Invalid credentials - Negative', async ({ loginPage }) => {
    await loginPage.login(invalidUser.username, invalidUser.password);
    await loginPage.verifyErrorMessage(messages.loginFailed);
  });

  test('SQL Injection attempt - Negative', async ({ loginPage }) => {
    await loginPage.login("' OR '1'='1", "' OR '1'='1");
    await loginPage.verifyErrorMessage(messages.loginFailed);
  });
});
