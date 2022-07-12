// import { Given, Then, When } from "cucumber";
// import LoginScreen from "../screenobjects/login.screen";
// import AccountCreationScreen from "../screenobjects/accountCreation.screen";
// import helper from "../utils/helper";
// import { expect } from "chai";

// Given(/^I am on Create a MyT account screen/, () => {
//     helper.waitForIsShown(LoginScreen.signUpButton);
//     helper.click(LoginScreen.signUpButton);
// });

// When(/^I enter my all my details/, () => {
//     AccountCreationScreen.waitForIsShown(true);

//     helper.click(AccountCreationScreen.firstNameInput);
//     helper.setValue(
//         AccountCreationScreen.firstNameInput,
//         helper.randomFirstName
//     );
//     helper.hideKeyboardIfOpen();

//     helper.click(AccountCreationScreen.lastNameInput);
//     helper.setValue(AccountCreationScreen.lastNameInput, helper.randomLastName);
//     helper.hideKeyboardIfOpen();

//     helper.scrollFromTo(
//         AccountCreationScreen.emailLabel,
//         AccountCreationScreen.description
//     );

//     helper.click(AccountCreationScreen.emailInput);
//     helper.setValue(
//         AccountCreationScreen.emailInput,
//         "alt.t7-fo2m9mfr@yopmail.com"
//     );
//     helper.hideKeyboardIfOpen();

//     helper.click(AccountCreationScreen.passwordInput);
//     helper.setValue(AccountCreationScreen.passwordInput, "alt.t7-fo2m9mfr");
//     if (!driver.isIOS) {
//         helper.hideKeyboardIfOpen();
//     }

//     AccountCreationScreen.confirmPasswordInput.setValue("alt.t7-fo2m9mfr");
//     if (!driver.isIOS) {
//         helper.hideKeyboardIfOpen();
//     }
// });

// When(/^I tap on Continue button on account creation screen/, () => {
//     AccountCreationScreen.continueButton.click();
// });

// When(/^I accept Toyota terms of use for services/, () => {
//     helper.waitForIsShown(AccountCreationScreen.termOfUseTitle);
//     helper.click(AccountCreationScreen.termOfUse);
// });

// When(/^I accept the privacy notice/, () => {
//     helper.click(AccountCreationScreen.privacyNotice);
// });

// When(/^I tap on I agree button on Terms & Conditions screen/, () => {
//     helper.click(AccountCreationScreen.termOfUseButton);
// });
