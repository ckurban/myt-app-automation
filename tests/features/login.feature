@regression @login
Feature: Login Positive
    The user should be able to login

#    @smoke
#    Scenario: Successful login in with valid email and password
#        Given I am on MyT app login page
#        And  I skip app warning if shows up
#        And I select Preview env
#        When I enter login feature email ID
#        When I enter valid passcode 1 time to login to my account
#        Then I tap on LOGIN button on LOGIN screen
#        And  I allow location permission if shows up for ANDROID
#        Then I tap on SKIP button on ACTIVATION screen
#        And  I allow location permission if shows up for IOS
#        And Empty Car Section is displayed
#        Then I tap on ACCOUNT bottom nav bar
#        And I logout from the app
#        Then I reset the app
#
#    # @smoke
#    Scenario: Successful login in with passcode
#        Given I am on MyT app login page
#        And  I skip app warning if shows up
#        When I enter login feature email ID
#        When I enter valid passcode 1 time to login to my account
#        Then I tap on LOGIN button on LOGIN screen
#        And  I allow location permission if shows up for ANDROID
#        Then I tap on SKIP button on ACTIVATION screen
#        And  I allow location permission if shows up for IOS
#        And Empty Car Section is displayed
#        Then I tap on ACCOUNT bottom nav bar
#        Then I tap on SETTINGS button on ACCOUNT screen
#        And  I enable passcode login
#        Then I reset the app

    @smoke
    Scenario: Successful login in with biometrics
        Given I am on MyT app login page
        And  I skip app warning if shows up
        When I enter login feature email ID
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        And  I allow location permission if shows up for ANDROID
#        Given Login screen is displayed
#        When All the input fields are properly filled and validated
#        Then Log in button is enabled
#        And  Biometric feature is available in the phone"
#        When Log in button is clicked
        Then Biometric feature enabling pop-up is displayed
#        When Confirmation button is clicked
#        Then User is logged in and biometric login is enabled in the app
#        When Rejection button is clicked
#        Then User is logged in and biometric login is disabled in the app
#        When User is logged in
#        Then No vehicles are assigned to the account
#        And Empty Car Section is displayed





