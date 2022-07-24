import { Given, Then, When } from "cucumber";
import OnboardingScreen from "../screenobjects/onboarding.screen";
import LoginScreen from "../screenobjects/login.screen";
import AddCarScreen from "../screenobjects/addCar.screen";
import AccountCreationScreen from "../screenobjects/accountCreation.screen";
import helper from "../utils/helper";
import { expect } from "chai";
import webView from "../utils/webView";

When(/^Plus button is clicked/, () => {
    helper.click(AddCarScreen.addCarButton);
});

Then(/^Add Car screen is displayed$/, () => {
    helper.waitForIsShown(AddCarScreen.addCarTitle);
});

When(/^VIN option is chosen/, () => {
    helper.click(AddCarScreen.addCarVinButton);
});

Then(/^Add Car by VIN screen is displayed/, () => {
    helper.waitForIsShown(AddCarScreen.addCarVinRegistrationTitle);
});

When(/^I enter Full VIN on xx screen/, () => {
    const element = AddCarScreen.addCarVinRegistrationInput;
    helper.click(element);
    if (driver.isIOS) {
        element.setValue(process.env.VIN);
    } else {
        helper.androidPressKeyCode(process.env.VIN.toLowerCase());
    }
});

When(/^I tap on Continue button on xx screen/, () => {
    helper.click(AddCarScreen.addCarVinRegistrationButton);
});

Then(/^Car found screen is displayed$/, () => {
    driver.pause(5000);
    helper.waitForIsShown(AddCarScreen.addCarFoundTitle);
    helper.waitForIsShown(AddCarScreen.addCarFoundVehicle);
});

Then(/^I add the car to my account$/, () => {
    // helper.click(AddCarScreen.addCarFoundConfirmationButton);
});
