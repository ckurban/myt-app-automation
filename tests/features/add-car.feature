Feature: Add Car
    As a user should be able to add car to my MyT account
    So that I can manage my car via MyT app

    Scenario: Successfully Add Car
        Given I am logged in to MyT account
        And Empty Car Section is displayed
        When Plus button is clicked
        Then Add Car screen is displayed
        When VIN option is chosen
        Then Add Car by VIN screen is displayed
        When I enter Full VIN on xx screen
        And I tap on Continue button on xx screen
        Then Car found screen is displayed
        And I add the car to my account
