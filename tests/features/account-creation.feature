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
        Then I validate that the email is populated properly
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        And  I allow location permission if shows up for ANDROID
        Then I tap on SKIP button on ACTIVATION screen
        And  I allow location permission if shows up for IOS
        And Empty Car Section is displayed
        Then I tap on ACCOUNT bottom nav bar
        And I logout from the app
        Then I reset the app
        # And The app redirects user to an email app
        # And I tap on the activation link in the email
        # Then Login screen is displayed with the created account's email prefilled
        # When I enter valid passcode 1 time to login to my account
        # Then I tap on LOGIN button on LOGIN screen
        # And  I allow location permission if shows up
        # Then I tap on SKIP button on ACTIVATION screen
        # And  I allow location permission if shows up
        # And Empty Car Section is displayed

