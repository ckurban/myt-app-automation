@regression
Feature: Login Positive

    Background:
        Given I am on MyT app login page
        When I enter login feature email ID

    @smoke
    Scenario: User logs in with valid email and password
        Then I enter valid passcode 1 time to login to my account
        And I check that my card is active
        And I should be able to navigate between the menu tabs
        Then I log out from my account via api
        And I reset app
