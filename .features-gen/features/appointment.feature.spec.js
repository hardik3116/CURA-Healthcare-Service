// Generated from: features\appointment.feature
import { test } from "../../tests/setup.js";

test.describe('Appointment Booking', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I am logged in to the application', null, { loginPage }); 
  });
  
  test('Book a new appointment successfully', async ({ Given, When, Then, And, appointmentPage, summaryPage }) => { 
    await Given('I am on the "Make Appointment" page', null, { appointmentPage }); 
    await When('I fill the appointment form with:', {"dataTable":{"rows":[{"cells":[{"value":"facility"},{"value":"Hongkong CURA Healthcare Center"}]},{"cells":[{"value":"readmission"},{"value":"true"}]},{"cells":[{"value":"program"},{"value":"Medicaid"}]},{"cells":[{"value":"date"},{"value":"25/12/2026"}]},{"cells":[{"value":"comment"},{"value":"Test BDD comment"}]}]}}, { appointmentPage }); 
    await And('I click the "Book Appointment" button', null, { appointmentPage }); 
    await Then('I should see the "Appointment Confirmation" message', null, { summaryPage }); 
    await And('the appointment details should match my input', null, { summaryPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\appointment.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":6,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am logged in to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given I am on the \"Make Appointment\" page","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When I fill the appointment form with:","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And I click the \"Book Appointment\" button","stepMatchArguments":[{"group":{"start":12,"value":"\"Book Appointment\"","children":[{"start":13,"value":"Book Appointment","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then I should see the \"Appointment Confirmation\" message","stepMatchArguments":[{"group":{"start":17,"value":"\"Appointment Confirmation\"","children":[{"start":18,"value":"Appointment Confirmation","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"And the appointment details should match my input","stepMatchArguments":[]}]},
]; // bdd-data-end