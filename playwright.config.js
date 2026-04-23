import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

// Define BDD config
const bddDir = defineBddConfig({
  features: 'features/*.feature',
  steps: ['steps/*.js', 'tests/setup.js'],
  importTestFrom: 'tests/setup.js',
  outputDir: '.features-gen',
});

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const isCI = !!process.env.CI || !!process.env.GITHUB_ACTIONS;
console.log('--- Playwright Config ---');
console.log(`CI detected: ${isCI}`);
console.log(`Headless: ${isCI}`);
console.log('------------------------');

export default defineConfig({
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: isCI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['list']
  ],
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: process.env.BASE_URL || 'https://katalon-demo-cura.herokuapp.com/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: isCI,
    launchOptions: {
      slowMo: isCI ? 0 : parseInt(process.env.SLOW_MO || '1000'),
    },
  },

  /* Configure projects for major browsers */
  projects: [
    // BDD Tests Project
    {
      name: 'bdd-chromium',
      testDir: bddDir,
      use: { ...devices['Desktop Chrome'] },
    },
    // Standard Tests Project
    {
      name: 'standard-chromium',
      testDir: 'tests',
      testMatch: /.*\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
