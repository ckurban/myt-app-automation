import { Given, Then, When } from "cucumber";
import OnboardingScreen from "../screenobjects/onboarding.screen";
import LoginScreen from "../screenobjects/login.screen";
import HomeScreen from "../screenobjects/home.screen";
import AddCarScreen from "../screenobjects/addCar.screen";
import NavigationScreen from "../screenobjects/navigation.screen";
import AccountScreen from "../screenobjects/account.screen";
import helper from "../utils/helper";
import { expect } from "chai";

Given(/^I am on dummy page/, () => {
    //    Skip the line
});

When(/^Do nothing/, () => {
    //    Skip the line
});

Then(/^Check nothing/, () => {
    //    Skip the line
});

Given(/^I am on MyT app login page$/, () => {
    if (driver.isIOS) {
        // driver.updateSettings({snapshotMaxDepth: process.env.DEFAULT_ELEMENT_100_LEVEL_DEPTH});
        // driver.updateSettings({customSnapshotTimeout: process.env.DEFAULT_PAUSE_TIME_20000_MILLISECOND});
        //Accept all iOS alerts automatically if they pop up. This includes privacy access permission alerts (e.g., location, contacts, photos). Default is false.
        // driver.updateSettings({autoAcceptAlerts: true});
    }
    OnboardingScreen.waitForIsShown(true);
    helper.waitForIsShown(OnboardingScreen.animation);
    helper.waitForIsShown(OnboardingScreen.title);
    helper.click(OnboardingScreen.getStartedButton);
});

Given(/^I select Preview env/, () => {
    helper.waitForIsShown(LoginScreen.switchEnvButton);
    helper.click(LoginScreen.switchEnvButton);
    helper.click(LoginScreen.getPreviewEnv);
    helper.click(LoginScreen.saveEnvSelectionButton);
});

Given(/^I am on login passcode screen/, () => {
    helper.waitForIsShown(LoginScreen.passwordInput);
    expect(LoginScreen.passwordInput.isDisplayed()).to.equal(true);
});

Given(
    /^I tap on "Log into a different account" link on login passcode screen/,
    () => {
        // helper.click(LoginScreen.logoutLink);
    }
);

When(/^I enter (.+) feature email ID$/, feature => {
    helper.click(LoginScreen.emailInput);
    switch (feature) {
        case "login":
            helper.setValue(
                LoginScreen.emailInput,
                process.env.REGISTERED_USER_EMAIL
            );
            break;
        case "onboarding":
            helper.setValue(LoginScreen.emailInput, helper.userEmail);
            break;
        default:
            break;
    }
    helper.hideKeyboardIfOpen();
});

Then(/^I validate that the email is populated properly$/, email => {
    helper.click(LoginScreen.emailInput);
    helper.setValue(LoginScreen.emailInput, helper.userEmail);
    helper.hideKeyboardIfOpen();
});

When(
    /^I enter (valid|invalid|valid resend|passcode reset) email ID$/,
    email => {
        helper.setUserEmail(process.env.REGISTERED_USER_EMAIL);
        helper.enterEmailToEmailInputField(email);
        helper.setCurrentTimeStamp();
        if (email === "valid") {
            helper.click(LoginScreen.loginButton);
            helper.waitForIsShown(LoginScreen.openEmailClientButton);
        } else if (email === "valid resend") {
            helper.click(LoginScreen.resendEmailButton);
            helper.waitForIsShown(LoginScreen.openEmailClientButton);
        } else {
            if (driver.isAndroid) {
                helper.click(LoginScreen.forgottenPasswordNextButton);
                helper.waitForIsEnabled(LoginScreen.forgottenPasswordOpenEmail);
            }
        }
    }
);

// When(/^I tap on Log in button on (.*)$/, page => {
//     // helper.click(LoginScreen.loginButton);
// });

When(/^I allow location permission if shows up for (.*)$/, os => {
    if ((driver.isIOS && os === "IOS") || (!driver.isIOS && os === "ANDROID")) {
        driver.pause(20000);
        // driver.pause(20000)
        if (HomeScreen.allowLocationPermissionButton.isDisplayed()) {
            helper.click(HomeScreen.allowLocationPermissionButton);
        }
    }
});

When(/^I allow precise location permission if shows up for IOS$/, () => {
    if (driver.isIOS) {
        if (HomeScreen.allowPreciseLocationPermissionButton.isDisplayed()) {
            helper.click(HomeScreen.allowPreciseLocationPermissionButton);
        }
    }
});

When(/^I allow notification permission if shows up for IOS$/, () => {
    if (driver.isIOS) {
        if (HomeScreen.allowNotificationPermissionButton.isDisplayed()) {
            helper.click(HomeScreen.allowNotificationPermissionButton);
        }
    }
});

When(/^I skip app warning if shows up$/, () => {
    if (LoginScreen.issueModalButton.isDisplayed()) {
        helper.click(LoginScreen.issueModalButton);
    }
});

// When(/^I tap on Skip button on activation screen$/, () => {
//     helper.waitForIsShown(HomeScreen.closeButton);
//     helper.click(HomeScreen.closeButton);
// });

When(/^Empty Car Section is displayed$/, () => {
    helper.waitForIsShown(AddCarScreen.addCarButton);
});

When(/^I tap on (.*) bottom nav bar$/, page => {
    switch (page) {
        case "Home":
            helper.click(NavigationScreen.car);
            break;
        case "SERVICES":
            helper.click(NavigationScreen.services);
            break;
        case "NOTIFICATION":
            helper.click(NavigationScreen.notification);
            break;
        case "CHAT":
            helper.click(NavigationScreen.chat);
            break;
        case "ACCOUNT":
            if (driver.isIOS) {
                helper.click(NavigationScreen.account);
            } else {
                const location = NavigationScreen.account.getLocation();
                console.log("location", location);
                browser.touchAction({
                    action: "tap",
                    x: location.x,
                    y: location.y
                });
            }

            break;
        default:
            break;
    }
});

When(/^I tap on (.*) button on ACCOUNT screen$/, button => {
    switch (button) {
        case "PERSONAL_DETAILS":
            break;
        case "ADDRESS":
            break;
        case "SETTINGS":
            helper.click(AccountScreen.settings);
            // driver.pause(5000);
            break;
        case "PRIVACY_POLICY":
            break;
        case "LOG_OUT":
            break;
        default:
            break;
    }
});

When(/^I tap on (.*) button on LOGIN screen$/, button => {
    switch (button) {
        case "LOGIN":
            if (!driver.isIOS) {
                helper.click(LoginScreen.loginButton);
            }
            driver.pause(20000);
            break;
        default:
            break;
    }
});

When(/^I tap on (.*) button on ACTIVATION screen$/, button => {
    driver.pause(5000);
    switch (button) {
        case "SKIP":
            if (HomeScreen.closeButton.isDisplayed()) {
                helper.click(HomeScreen.closeButton);
            }
            break;
        default:
            driver.pause(5000);
            break;
    }
});

When(/^I enable passcode login$/, () => {
    driver.pause(5000);
    helper.waitForIsShown(AccountScreen.settingsHeader);
    helper.click(AccountScreen.settingsPasscodeToggle);

    helper.waitForIsShown(AccountScreen.createPinHeader);
    if (driver.isIOS) {
        helper.click(AccountScreen.createPinInput);
        helper.setValue(AccountScreen.createPinInput, process.env.PASSCODE);

        driver.pause(1000);
        helper.click(AccountScreen.createPinInput);
        helper.setValue(AccountScreen.createPinInput, process.env.PASSCODE);
    } else {
        helper.click(AccountScreen.createPinInput);
        helper.androidPressKeyCode(process.env.PASSCODE);

        driver.pause(1000);
        helper.click(AccountScreen.createPinInput);
        helper.androidPressKeyCode(process.env.PASSCODE);
    }
});

When(/^I reset the app$/, () => {
    driver.reset();
    driver.launchApp();
});

When(/^I logout from the app$/, () => {
    AccountScreen.waitForIsShown(true);
    helper.click(AccountScreen.logout);
});

Then(
    /^I enter (valid|invalid) passcode (.+) time to login to my account$/,
    (condition, attempt) => {
        if (condition === "valid") {
            helper.click(LoginScreen.passwordInput);
            helper.waitUntilKeyboardIsShown();
            helper.setValue(
                LoginScreen.passwordInput,
                process.env.REGISTERED_USER_PASSWORD
            );
        } else {
            helper.click(LoginScreen.passwordInput);
            helper.waitUntilKeyboardIsShown();
            helper.setValue(
                LoginScreen.passwordInput,
                process.env.INVALID_USER_PASSWORD
            );
        }
        helper.hideKeyboardIfOpen();
    }
);

Then(/^I click the "I've forgotten my passcode" link on the screen$/, () => {
    helper.click(LoginScreen.forgottenPasswordLink);
});

Then(/^I click on "I haven't got the email" link on the screen$/, () => {
    helper.click(LoginScreen.noEmailReceivedLink);
});

Then(/^I click on "I've changed my number" link on the screen$/, () => {
    helper.waitForIsShown(LoginScreen.phoneChangedLink);
    helper.click(LoginScreen.phoneChangedLink);
    helper.click(LoginScreen.phoneChangedLink);
});

Then(/^I should see invalid (passcode|attempt) error message$/, errorType => {
    LoginScreen.passcodeErrorText.waitForDisplayed(
        DEFAULT_POLL_INTERVAL_SECOND * 1000
    );
    helper.waitForIsShown(LoginScreen.passcodeErrorText);
    let actualText = LoginScreen.passcodeErrorText.getText();
    if (errorType === "passcode") {
        expect(actualText).to.equal(PASSCODE_VALIDATION_ERROR_MESSAGE);
    } else {
        expect(actualText).to.equal(PASSCODE_ATTEMPT_ERROR_MESSAGE);
    }
});

Then(
    /^I should see invalid email error message for below written invalid emails$/,
    data => {
        data.raw().map(subarray => {
            for (let count = 0; count < subarray.length; count++) {
                helper.setUserEmail(subarray[count]);
                helper.enterEmailToEmailInputField(subarray[count]);
                helper.click(LoginScreen.loginButton);
                helper.click(LoginScreen.loginButton);
            }
        });
        expect(LoginScreen.emailErrorText.getText()).to.equal(
            EMAIL_VALIDATION_ERROR_MESSAGE
        );
    }
);

Then(/^I wait for (.*) seconds$/, timeToWait => {
    let time = parseInt(timeToWait) * 1000;
    driver.pause(time);
});

Then(/^I click on Start chat button on the screen$/, () => {
    helper.click(LoginScreen.startChatButton);
});

Then(
    /^Biometric feature enabling pop-up is displayed turn it (.*)$/,

    condition => {
        // driver.pause(5000);
        if (condition === "YES") {
            helper.click(LoginScreen.yesEnableBiometricsButton);
        } else {
            helper.click(LoginScreen.noEnableBiometricsButton);
        }
    }
);

Then(/^I validate that Biometrics turned (.*)$/, condition => {
    // if (!driver.isIOS) {
    helper.click(AccountScreen.settingsFaceIdToggle);
    driver.pause(3000);
    helper.click(AccountScreen.settingsFaceIdToggle);
    driver.back();
    // }
    //TODO: find the elements when rrot check removed

    // let actualText = AccountScreen.settingsBiometricsText.getText();
    // if (condition === 'ON') {
    //     expect(actualText).to.equal('ON');
    // } else if (condition === 'OFF') {
    //     expect(actualText).to.equal('OFF');
    // } else {
    //     console.log('NO TEST');
    // }
});
