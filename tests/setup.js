import { test as base } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';
import { SummaryPage } from '../pages/SummaryPage.js';
import { HistoryPage } from '../pages/HistoryPage.js';
import { ProfilePage } from '../pages/ProfilePage.js';
import mcpHelper from '../utils/mcpHelper.js';

// Extend base test with our fixtures
export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  appointmentPage: async ({ page }, use) => {
    await use(new AppointmentPage(page));
  },
  summaryPage: async ({ page }, use) => {
    await use(new SummaryPage(page));
  },
  historyPage: async ({ page }, use) => {
    await use(new HistoryPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  mcp: async ({ page }, use) => {
    await mcpHelper.init();
    await use(mcpHelper);
  },
});

export const expect = base.expect;
