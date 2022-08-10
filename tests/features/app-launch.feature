Feature: App Launch
    The user should be able to launch the app

    Scenario: App launches successfully
        Given The app is installed
        When The app is launched
        Then The app starts and a splash screen is displayed
        And the splash screen is displayed
        And The app meets the version requirement
        And Login screen is displayed
