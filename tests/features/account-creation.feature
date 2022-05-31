Feature: Create Account
        The user should be able to create account
    Scenario: Successfully Create Account
        Given the login scree is displayed
        When Account creation entry point (section button) is clicked
        Then Account creation screen is displayed
        And  All the input fields are properly filled and validated
        And  Continue button is enabled
        When Continue button is clicked
        Then Terms and Conditions screen is displayed
        When All the terms and conditions are accepted (checkboxes are active)
        Then Continue button is enabled
        When Continue button is clicked
        Then Account activation screen is displayed
        When Check email button is clicked
        Then The app redirects user to an email app
        And  Account activation screen is displayed
        When Log in redirection section button is clicked
        Then Login screen is displayed with the created account's email prefilled
