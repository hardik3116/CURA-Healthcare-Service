Feature: Appointment Booking

  Background:
    Given I am logged in to the application

  Scenario: Book a new appointment successfully
    Given I am on the "Make Appointment" page
    When I fill the appointment form with:
      | facility   | Hongkong CURA Healthcare Center |
      | readmission| true                            |
      | program    | Medicaid                        |
      | date       | 25/12/2026                      |
      | comment    | Test BDD comment                |
    And I click the "Book Appointment" button
    Then I should see the "Appointment Confirmation" message
    And the appointment details should match my input
