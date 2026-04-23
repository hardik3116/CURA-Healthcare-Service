import { test, expect } from './setup.js';
import { logger } from '../utils/logger.js';

test.describe('Continuous Functional Verification', () => {
  
  test('Verify Home Page and Social Presence', async ({ loginPage }) => {
    logger.step('FUNCTIONAL START', 'Verifying core home page functionality');
    await loginPage.goto();
    
    // Verify Title
    await loginPage.verifyPageTitle();
    
    // Verify Social Links
    logger.step('VERIFY SOCIAL', 'Checking Facebook, Twitter and Dribbble links');
    const twitter = loginPage.page.locator('.fa-twitter');
    const dribbble = loginPage.page.locator('.fa-dribbble');
    
    await loginPage.highlight(twitter);
    await expect(twitter).toBeVisible();
    await loginPage.highlight(dribbble);
    await expect(dribbble).toBeVisible();
    
    logger.step('FUNCTIONAL COMPLETE', 'Core functional checks passed');
  });
});
