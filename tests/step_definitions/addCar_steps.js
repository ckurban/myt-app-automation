import { Given, Then, When } from "cucumber";
import OnboardingScreen from "../screenobjects/onboarding.screen";
import LoginScreen from "../screenobjects/login.screen";
import AddCarScreen from "../screenobjects/addCar.screen";
import HomeScreen from "../screenobjects/home.screen";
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

Then(/^I approve T&C for IOS$/, () => {
    if (driver.isIOS) {
        helper.click(AddCarScreen.addCarFoundTAndCSkipButton);
    }
});

When(/^I add the car to my account$/, () => {
    helper.click(AddCarScreen.addCarFoundConfirmationButton);
    driver.pause(5000);
});

Then(/^I approve T&C if is shown$/, () => {
    driver.pause(10000);
    helper.waitForIsShown(AddCarScreen.addCarFoundTAndCSkipButton);
    helper.click(AddCarScreen.addCarFoundTAndCSkipButton);
});

Then(/^I skip the car activation page if shows up$/, () => {
    if (!driver.isIOS) {
        if (HomeScreen.carActivationPage.isDisplayed()) {
            helper.click(HomeScreen.carActivationSkipButton);
        }
    }
});

Then(/^I validate that the car is added successfully$/, () => {
    driver.pause(10000);
    helper.waitForIsShown(HomeScreen.carSection);
});

Then(/^I select the car section in the home screen$/, () => {
    helper.click(HomeScreen.scrollableCarSection);
});

Then(/^I select the car settings$/, () => {
    helper.click(HomeScreen.carSectionSettingButton);
});

Then(/^I can delete my Car$/, () => {
    helper.waitForIsShown(HomeScreen.vehicleSettingRemoveButton);
    helper.click(HomeScreen.vehicleSettingRemoveButton);
    helper.waitForIsShown(HomeScreen.vehicleDeleteTitle);
    helper.scrollUpFromToOffset(HomeScreen.vehicleDeleteScrollContainer, 900);
    helper.click(HomeScreen.vehicleDeleteButton);
});

Then(/^I validate that the car is deleted successfully$/, () => {
    helper.waitForIsShown(AddCarScreen.addCarButton);
});
