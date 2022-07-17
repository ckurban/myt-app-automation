Feature: Create Account
    As a user should be able to create a MyT account
    So that I can manage my car via MyT app

    @smoke
    Scenario: Successfully Create Account
        Given I am on MyT app login page
        And  I skip app warning if shows up
        And I select Preview env
        When I am on Create a MyT account screen
        When I enter my all my details
        And I tap on CONTINUE button on ACCOUNT_CREATION screen
        And I accept Toyota terms of use for services
        And I accept the privacy notice
        And I tap on I agree button on Terms & Conditions screen
        And I tap on Login button on Activate your account screen
        And I get activation link
        Then I click on activation link to login to my account
        And  I skip app warning if shows up
        And I select Preview env
        When I enter onboarding feature email ID
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        And  I allow location permission if shows up for ANDROID
        Then I tap on SKIP button on ACTIVATION screen
        And  I allow location permission if shows up for IOS
        And Empty Car Section is displayed

