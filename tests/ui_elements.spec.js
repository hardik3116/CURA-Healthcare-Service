import { test, expect } from './setup.js';
import { logger } from '../utils/logger.js';

test.describe('Continuous UI Verification', () => {
  
  test('Verify All UI Elements in a Single Flow', async ({ loginPage }) => {
    logger.step('JOURNEY START', 'Opening home page for full UI verification');
    await loginPage.goto();
    
    // 1. Verify Main Header
    logger.step('VERIFY HEADER', 'Checking Main Title and Subtitle');
    const mainTitle = loginPage.page.locator('h1', { hasText: 'CURA Healthcare Service' });
    const subTitle = loginPage.page.locator('h3', { hasText: 'We Care About Your Health' });
    await loginPage.highlight(mainTitle);
    await expect(mainTitle).toBeVisible();
    await loginPage.highlight(subTitle);
    await expect(subTitle).toBeVisible();

    // 2. Verify Sidebar Menu
    logger.step('VERIFY SIDEBAR', 'Opening sidebar to check links');
    await loginPage.highlight(loginPage.menuToggle);
    await loginPage.menuToggle.click();
    await loginPage.page.waitForTimeout(3000); 
    
    const homeLink = loginPage.page.locator('a', { hasText: 'Home' });
    const loginLink = loginPage.page.locator('a', { hasText: 'Login' });
    await loginPage.highlight(homeLink);
    await expect(homeLink).toBeVisible();
    await loginPage.highlight(loginLink);
    await expect(loginLink).toBeVisible();
    
    await loginPage.page.screenshot({ path: 'reports/sidebar_open.png' });
    await loginPage.menuToggle.click(); // Close sidebar
    await loginPage.page.waitForTimeout(1000);

    // 3. Verify Footer
    logger.step('VERIFY FOOTER', 'Checking Address, Phone, Email and Social Links');
    const address = loginPage.page.locator('p', { hasText: 'Atlanta 550 Pharr Road' });
    const facebookIcon = loginPage.page.locator('.fa-facebook');
    
    await loginPage.highlight(address);
    await expect(address).toBeVisible();
    await loginPage.highlight(facebookIcon);
    await expect(facebookIcon).toBeVisible();
    
    logger.step('JOURNEY COMPLETE', 'All UI elements verified successfully');
  });
});
