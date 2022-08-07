@regression @login @smoke
Feature: Login Positive
    The user should be able to login


    Scenario: Successful login in with valid email and password
        Given I am on MyT app login page
        And  I skip app warning if shows up
        And I select Preview env
        When I enter login feature email ID
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        Then Biometric feature enabling pop-up is displayed turn it OFF
        And  I wait for 5 seconds
        And  I allow location permission if shows up for ANDROID
        Then I tap on SKIP button on ACTIVATION screen
        And  I allow location permission if shows up for IOS
        And Empty Car Section is displayed
        Then I tap on ACCOUNT bottom nav bar
        And I logout from the app
        Then I reset the app

    Scenario: Successful login in with biometrics
        Given I am on MyT app login page
        And  I skip app warning if shows up
        And I select Preview env
        When I enter login feature email ID
        When I enter valid passcode 1 time to login to my account
        Then I tap on LOGIN button on LOGIN screen
        Then Biometric feature enabling pop-up is displayed turn it ON
        And  I allow location permission if shows up for ANDROID
        Then I tap on SKIP button on ACTIVATION screen
        And  I allow location permission if shows up for IOS
        And Empty Car Section is displayed
        Then I tap on ACCOUNT bottom nav bar
        And I tap on SETTINGS button on ACCOUNT screen
        And I validate that Biometrics turned ON
        Then I tap on ACCOUNT bottom nav bar
        And I logout from the app
        Then I reset the app

    Scenario: Successful login in with passcode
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
        Then I tap on ACCOUNT bottom nav bar
        Then I tap on SETTINGS button on ACCOUNT screen
        And  I enable passcode login
        Then I reset the app

