import { Given, Then, When } from "cucumber";
import OnboardingScreen from "../screenobjects/onboarding.screen";
import LoginScreen from "../screenobjects/login.screen";
import AccountCreationScreen from "../screenobjects/accountCreation.screen";
import helper from "../utils/helper";
import { expect } from "chai";
import webView from "../utils/webView";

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
    helper.setValue(
        AccountCreationScreen.lastNameInput,
        process.env.USER_LAST_NAME
    );
    helper.hideKeyboardIfOpen();

    helper.scrollFromTo(
        AccountCreationScreen.emailLabel,
        AccountCreationScreen.description
    );

    helper.click(AccountCreationScreen.emailInput);
    const id = `${Date.now()}`;
    let email =
        process.env.USER_EMAIL_ADDRESS +
        "+" +
        id +
        process.env.USER_EMAIL_CLIENT;
    helper.setUserEmail(email);
    helper.setValue(AccountCreationScreen.emailInput, email);
    helper.hideKeyboardIfOpen();

    helper.click(AccountCreationScreen.passwordInput);
    helper.setValue(
        AccountCreationScreen.passwordInput,
        process.env.USER_PASSWORD
    );
    if (!driver.isIOS) {
        helper.hideKeyboardIfOpen();
    }

    AccountCreationScreen.confirmPasswordInput.setValue(
        process.env.USER_PASSWORD
    );
    if (!driver.isIOS) {
        helper.hideKeyboardIfOpen();
    }
});

When(/^I tap on (.*) button on ACCOUNT_CREATION screen$/, button => {
    switch (button) {
        case "CONTINUE":
            AccountCreationScreen.continueButton.click();
            break;
        default:
            break;
    }
});

When(/^I accept Toyota terms of use for services/, () => {
    helper.waitForIsShown(AccountCreationScreen.termOfUseTitle);
    helper.click(AccountCreationScreen.termOfUse);
});

When(/^I accept the privacy notice/, () => {
    helper.scrollFromTo(
        AccountCreationScreen.privacyNotice,
        AccountCreationScreen.termOfUseTitle
    );
    helper.click(AccountCreationScreen.privacyNotice);
});

When(/^I tap on I agree button on Terms & Conditions screen/, () => {
    helper.click(AccountCreationScreen.termOfUseButton);
});

When(/^I tap on Login button on Activate your account screen/, () => {
    helper.click(AccountCreationScreen.openEmailLoginButton);
});

When(/^I get activation link/, async () => {
    const activationLink = await helper.getMessageMailsac(
        process.env.USER_EMAIL
    );
    helper.setActivationLink(activationLink);
});

Then(/^I click on activation link to login to my account$/, () => {
    driver.startActivity(
        "com.android.chrome",
        "com.google.android.apps.chrome.Main"
    );
    webView.waitForWebsiteLoaded(helper.activationLink);
    webView.switchToNativeContext();
    driver.pause(5000);
    driver.launchApp();
    driver.pause(5000);
});
