Feature: Add Car
    As a user should be able to add car to my MyT account
    So that I can manage my car via MyT app

    @smoke
    Scenario: Successfully Add Car
        Given I am on MyT app login page
        And  I skip app warning if shows up
        And I select Preview env
        When I enter login feature email ID
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        Then Biometric feature enabling pop-up is displayed turn it OFF
        And  I allow location permission if shows up for ANDROID
        Then I tap on SKIP button on ACTIVATION screen
        And  I allow location permission if shows up for IOS
        And Empty Car Section is displayed
        When Plus button is clicked
        Then Add Car screen is displayed
        When VIN option is chosen
        Then Add Car by VIN screen is displayed
        When I enter Full VIN on xx screen
        And I tap on Continue button on xx screen
        Then Car found screen is displayed
        And I add the car to my account
