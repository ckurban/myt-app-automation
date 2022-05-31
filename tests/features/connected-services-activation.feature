Feature: Connected Services Activation
    The user should be able to connect services activation

    Scenario: Connected Services Activation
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
        When Rejection button is clicked
        Then Add Car by VIN screen is displayed with previously entered VIN prefilled
        When Continue button is clicked
        Then Car is assigned to the user's account
        When Activation reminder flag is enabled
        Then Welcome screen is displayed
        When Skip button is clicked
        Then Car Section is displayed with the unconnected car added
        And  Welcome screen is displayed
        When Continue button is clicked
        Then CS Terms of Use screen is displayed
        When All the terms and conditions are accepted (checkboxes are active)
        Then Continue button is enabled
        When Continue button is clicked
        Then Connect to your car screen is displayed
        When Confirmation button is clicked
        Then Turn on your car screen is displayed
        When The car has been turned on and the connection between the DCM and Toyota backend has been established
        Then Mileage comparison screen is displayed
        When Mileage is entered
        Then Continue button is enabled
        When Continue button is clicked
        Then Mileage comparison is performed
        When Mileage comparison is successful
        Then Confirmation screen is displayed
        When Continue button is clicked
        Then Connected Services Activation processing screen is displayed
        When The Connected Services are activated
        Then Confirmation screen is displayed
        When Continue button is clicked
        Then Car Section is displayed with the connected car
