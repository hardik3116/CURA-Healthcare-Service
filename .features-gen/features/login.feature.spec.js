// Generated from: features\login.feature
import { test } from "../../tests/setup.js";

test.describe('Login Functionality', () => {

  test('Successful login with valid credentials', async ({ Given, When, Then, And, appointmentPage, loginPage, page }) => { 
    await Given('I am on the home page', null, { loginPage }); 
    await And('I click on the "Make Appointment" button', null, { loginPage }); 
    await When('I enter valid username and password', null, { loginPage }); 
    await And('I click the Login button', null, { page }); 
    await Then('I should be redirected to the "Make Appointment" page', null, { appointmentPage }); 
  });

  test('Unsuccessful login with invalid credentials', async ({ Given, When, Then, And, loginPage, page }) => { 
    await Given('I am on the login page', null, { loginPage }); 
    await When('I enter invalid credentials', null, { loginPage }); 
    await And('I click the Login button', null, { page }); 
    await Then('I should see an error message "Login failed! Please ensure the username and password are valid."', null, { loginPage }); 
  });

  test.describe('Login validation for multiple users', () => {

    test('Example #1', async ({ Given, When, Then, And, loginPage, page }) => { 
      await Given('I am on the login page', null, { loginPage }); 
      await When('I enter username "user1" and password "pass1"', null, { loginPage }); 
      await And('I click the Login button', null, { page }); 
      await Then('I should see an error message "Login failed! Please ensure the username and password are valid."', null, { loginPage }); 
    });

    test('Example #2', async ({ Given, When, Then, And, loginPage, page }) => { 
      await Given('I am on the login page', null, { loginPage }); 
      await When('I enter username "" and password ""', null, { loginPage }); 
      await And('I click the Login button', null, { page }); 
      await Then('I should see an error message "Login failed! Please ensure the username and password are valid."', null, { loginPage }); 
    });

    test('Example #3', async ({ Given, When, Then, And, loginPage, page }) => { 
      await Given('I am on the login page', null, { loginPage }); 
      await When('I enter username "admin" and password "1234"', null, { loginPage }); 
      await And('I click the Login button', null, { page }); 
      await Then('I should see an error message "Login failed! Please ensure the username and password are valid."', null, { loginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I am on the home page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And I click on the \"Make Appointment\" button","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I enter valid username and password","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I click the Login button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the \"Make Appointment\" page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":10,"tags":[],"steps":[{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I enter invalid credentials","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I click the Login button","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Login failed! Please ensure the username and password are valid.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Login failed! Please ensure the username and password are valid.\"","children":[{"start":31,"value":"Login failed! Please ensure the username and password are valid.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":23,"pickleLine":24,"tags":[],"steps":[{"pwStepLine":24,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I enter username \"user1\" and password \"pass1\"","stepMatchArguments":[{"group":{"start":17,"value":"\"user1\"","children":[{"start":18,"value":"user1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":38,"value":"\"pass1\"","children":[{"start":39,"value":"pass1","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I click the Login button","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Login failed! Please ensure the username and password are valid.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Login failed! Please ensure the username and password are valid.\"","children":[{"start":31,"value":"Login failed! Please ensure the username and password are valid.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":30,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":31,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I enter username \"\" and password \"\"","stepMatchArguments":[{"group":{"start":17,"value":"\"\"","children":[{"start":18,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":33,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I click the Login button","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Login failed! Please ensure the username and password are valid.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Login failed! Please ensure the username and password are valid.\"","children":[{"start":31,"value":"Login failed! Please ensure the username and password are valid.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":37,"pickleLine":26,"tags":[],"steps":[{"pwStepLine":38,"gherkinStepLine":17,"keywordType":"Context","textWithKeyword":"Given I am on the login page","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When I enter username \"admin\" and password \"1234\"","stepMatchArguments":[{"group":{"start":17,"value":"\"admin\"","children":[{"start":18,"value":"admin","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":38,"value":"\"1234\"","children":[{"start":39,"value":"1234","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":40,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And I click the Login button","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then I should see an error message \"Login failed! Please ensure the username and password are valid.\"","stepMatchArguments":[{"group":{"start":30,"value":"\"Login failed! Please ensure the username and password are valid.\"","children":[{"start":31,"value":"Login failed! Please ensure the username and password are valid.","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end