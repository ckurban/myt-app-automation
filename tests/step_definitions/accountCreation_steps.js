import { Given, Then, When } from "cucumber";
import LoginScreen from "../screenobjects/login.screen";
import AccountCreationScreen from "../screenobjects/accountCreation.screen";
import helper from "../utils/helper";
import { expect } from "chai";

Given(/^I am on Create a MyT account screen/, () => {
    helper.waitForIsShown(LoginScreen.signUpButton);
    helper.click(LoginScreen.signUpButton);
});

When(/^I enter my all my details/, () => {
    AccountCreationScreen.waitForIsShown(true);

    helper.click(AccountCreationScreen.firstNameInput);
    helper.setValue(
        AccountCreationScreen.firstNameInput,
        process.env.USER_FIRST_NAME
    );
    helper.hideKeyboardIfOpen();

    helper.click(AccountCreationScreen.lastNameInput);
    helper.setValue(AccountCreationScreen.lastNameInput, process.env.USER_LAST_NAME);
    helper.hideKeyboardIfOpen();

    helper.scrollFromTo(
        AccountCreationScreen.emailLabel,
        AccountCreationScreen.description
    );

    helper.click(AccountCreationScreen.emailInput);
    helper.setValue(
        AccountCreationScreen.emailInput,
        process.env.USER_EMAIL
    );
    helper.hideKeyboardIfOpen();

    helper.click(AccountCreationScreen.passwordInput);
    helper.setValue(AccountCreationScreen.passwordInput, process.env.PASSCODE);
    if (!driver.isIOS) {
        helper.hideKeyboardIfOpen();
    }

    AccountCreationScreen.confirmPasswordInput.setValue(process.env.PASSCODE);
    if (!driver.isIOS) {
        helper.hideKeyboardIfOpen();
    }
});

When(/^I tap on Continue button on account creation screen/, () => {
    AccountCreationScreen.continueButton.click();
});

When(/^I accept Toyota terms of use for services/, () => {
    helper.waitForIsShown(AccountCreationScreen.termOfUseTitle);
    helper.click(AccountCreationScreen.termOfUse);
});

When(/^I accept the privacy notice/, () => {
    helper.click(AccountCreationScreen.privacyNotice);
});

When(/^I tap on I agree button on Terms & Conditions screen/, () => {
    helper.click(AccountCreationScreen.termOfUseButton);
});
