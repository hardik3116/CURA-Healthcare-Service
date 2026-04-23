Feature: Login Functionality

  Scenario: Successful login with valid credentials
    Given I am on the home page
    And I click on the "Make Appointment" button
    When I enter valid username and password
    And I click the Login button
    Then I should be redirected to the "Make Appointment" page

  Scenario: Unsuccessful login with invalid credentials
    Given I am on the login page
    When I enter invalid credentials
    And I click the Login button
    Then I should see an error message "Login failed! Please ensure the username and password are valid."

  Scenario Outline: Login validation for multiple users
    Given I am on the login page
    When I enter username "<username>" and password "<password>"
    And I click the Login button
    Then I should see an error message "Login failed! Please ensure the username and password are valid."

    Examples:
      | username | password |
      | user1    | pass1    |
      |          |          |
      | admin    | 1234     |
