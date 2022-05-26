@regression
Feature: Login

    Background:
        Given I am on Hay app login page
        When I enter login feature email ID
        And I get magic link
        And I click on magic link to login to my account

    @smoke
    Scenario: Customer logs in with valid email and passcode and Available Balance shown 0
        Then I enter valid passcode 1 time to login to my account
        And I check that my card is active
        And I should be able to navigate between the menu tabs
        Then I log out from my account via api
        And I reset app

    Scenario: Customer enters valid email and INCORRECT passcode
        Then I enter invalid passcode 1 time to login to my account
        And I should see invalid passcode error message
        And I reset app
