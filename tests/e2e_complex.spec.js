import { test, expect } from './setup.js';
import { validUser, appointmentData } from '../utils/testData.js';

test.describe('Complex End-to-End Flows', () => {
  
  test('Complete Cycle: Book -> Verify History -> Logout -> Verify Restricted Access', async ({ 
    loginPage, appointmentPage, summaryPage, historyPage, profilePage 
  }) => {
    // 1. Login
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
    await appointmentPage.verifyOnAppointmentPage();
    
    // 2. Book Appointment
    const uniqueComment = `E2E-TRANS-${Date.now()}`;
    const myAppointment = { ...appointmentData, comment: uniqueComment };
    await appointmentPage.bookAppointment(myAppointment);
    await summaryPage.verifyConfirmation(myAppointment);
    
    // 3. Verify in History
    await historyPage.goto();
    await historyPage.verifyAppointmentExists(myAppointment.facility, myAppointment.visitDate);
    
    // 4. Logout via Profile Page
    await profilePage.goto();
    await profilePage.verifyOnProfilePage();
    await profilePage.clickLogout();
    
    // 5. Explicitly wait for redirect to Home/Login
    await loginPage.page.waitForURL('**/'); // Redirects to index.php
    
    // 6. Verify access is restricted again
    // Attempting to go to history while logged out should redirect to home/login
    await historyPage.goto();
    await loginPage.verifyOnLoginPage();
  });

  test('Book Multiple Appointments and Verify List', async ({ loginPage, appointmentPage, historyPage }) => {
    await loginPage.goto();
    await loginPage.clickMakeAppointment();
    await loginPage.login(validUser.username, validUser.password);
    
    // Book 1
    await appointmentPage.bookAppointment(appointmentData);
    await loginPage.goto(); // Go back home
    
    // Book 2 (Different facility)
    const secondAppt = { ...appointmentData, facility: 'Tokyo CURA Healthcare Center', comment: 'Second booking' };
    await loginPage.clickMakeAppointment(); 
    await appointmentPage.bookAppointment(secondAppt);
    
    // Verify both in History
    await historyPage.goto();
    await expect(historyPage.appointmentItems).toHaveCount(2);
  });
});
