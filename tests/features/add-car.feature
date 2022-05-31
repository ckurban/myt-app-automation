Feature: Add Car
    The user should add car

    Scenario: Successfully Add Car
        Given Login screen is displayed
        When All the input fields are properly filled and validated
        Then Log in button is enabled
        And  Biometric feature is available in the phone"
        When Log in button is clicked
        Then Biometric feature enabling pop-up is displayed
        When Confirmation button is clicked
        Then User is logged in and biometric login is enabled in the app
        When Rejection button is clicked
        Then User is logged in and biometric login is disabled in the app
        When User is logged in
        Then No vehicles are assigned to the account
        And Empty Car Section is displayed
        When Plus button is clicked
        Then Add Car screen is displayed
        When VIN option is chosen
        Then Add Car by VIN screen is displayed
        When Full VIN is entered properly
        Then Continue button is enabled
        When Continue button is clicked
        Then Car found screen is displayed
