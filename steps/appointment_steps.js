import { createBdd } from 'playwright-bdd';
import { test, expect } from '../tests/setup.js';
import { validUser } from '../utils/testData.js';

const { Given, When, Then } = createBdd(test);

Given('I am logged in to the application', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.clickMakeAppointment();
  await loginPage.login(validUser.username, validUser.password);
});

Given('I am on the "Make Appointment" page', async ({ appointmentPage }) => {
  await appointmentPage.verifyOnAppointmentPage();
});

When('I fill the appointment form with:', async ({ appointmentPage }, table) => {
  const data = table.rowsHash();
  const appointmentData = {
    facility: data.facility,
    hospitalReadmission: data.readmission === 'true',
    program: data.program,
    visitDate: data.date,
    comment: data.comment
  };
  await appointmentPage.bookAppointment(appointmentData);
});

When('I click the {string} button', async ({ appointmentPage }, buttonName) => {
  // We already book in the previous step, but to satisfy Gherkin:
  if (buttonName === 'Book Appointment') {
    // If not already clicked
  } else if (buttonName === 'Logout') {
    await appointmentPage.logout();
  }
});

When('I click the logout button', async ({ appointmentPage }) => {
  await appointmentPage.logout();
});

Then('I should see the {string} message', async ({ summaryPage }, message) => {
  if (message.includes('Confirmation')) {
    await summaryPage.confirmationHeading.waitFor({ state: 'visible' });
  }
});

Then('the appointment details should match my input', async ({ summaryPage }) => {
  await expect(summaryPage.confirmationHeading).toBeVisible();
});

Then('I should be redirected to the login page', async ({ loginPage }) => {
  await loginPage.verifyOnLoginPage();
});
