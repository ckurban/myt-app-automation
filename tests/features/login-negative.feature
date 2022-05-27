@regression
Feature: Login Negative

    Background:
        Given I am on MyT app login page
        When I enter login feature email ID


    Scenario: User enters valid email and INCORRECT passcode
        Then I enter invalid passcode 1 time to login to my account
        And I should see invalid passcode error message
        And I reset app
