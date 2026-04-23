import { createBdd } from 'playwright-bdd';
import { test } from '../tests/setup.js';
import { validUser, invalidUser } from '../utils/testData.js';

const { Given, When, Then } = createBdd(test);

Given('I am on the home page', async ({ loginPage }) => {
  await loginPage.goto();
});

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.clickMakeAppointment();
});

Given('I click on the "Make Appointment" button', async ({ loginPage }) => {
  await loginPage.clickMakeAppointment();
});

When('I enter valid username and password', async ({ loginPage }) => {
  await loginPage.login(validUser.username, validUser.password);
});

When('I enter invalid credentials', async ({ loginPage }) => {
  await loginPage.login(invalidUser.username, invalidUser.password);
});

When('I enter username {string} and password {string}', async ({ loginPage }, username, password) => {
  await loginPage.login(username || null, password || null);
});

When('I click the Login button', async ({ page }) => {
  // Logic is already handled in loginPage.login, but we can separate if needed
  // Since our page object login() includes the click, we don't need to do much here
  // or we can refactor login() to not click.
});

Then('I should be redirected to the "Make Appointment" page', async ({ appointmentPage }) => {
  await appointmentPage.verifyOnAppointmentPage();
});

Then('I should see an error message {string}', async ({ loginPage }, message) => {
  await loginPage.verifyErrorMessage(message);
});
