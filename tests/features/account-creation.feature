Feature: Create Account
    As a user should be able to create a MyT account
    So that I can manage my car via MyT app

    @smoke
    Scenario: Successfully Create Account
        Given I am on Create a MyT account screen
        When I enter my all my details
        And I tap on Continue button on account creation screen
        And I accept Toyota terms of use for services
        And I accept the privacy notice
        And I tap on I agree button on Terms & Conditions screen
        # And I tap on Check your email button on Activate your account screen
        # And The app redirects user to an email app
        # And I tap on the activation link in the email
        # Then Login screen is displayed with the created account's email prefilled
        # When I enter valid passcode 1 time to login to my account
        # Then I tap on LOGIN button on LOGIN screen
        # And  I allow location permission if shows up
        # Then I tap on SKIP button on ACTIVATION screen
        # And  I allow location permission if shows up
        # And Empty Car Section is displayed

