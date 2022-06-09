import {Given, Then, When} from 'cucumber';
import MainScreen from '../screenobjects/main.screen';
import LoginScreen from '../screenobjects/login.screen';
import ActivationScreen from '../screenobjects/activation.screen';
import helper from '../utils/helper';
import webView from '../utils/webView';
import {expect} from 'chai';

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
        driver.updateSettings({snapshotMaxDepth: process.env.DEFAULT_ELEMENT_100_LEVEL_DEPTH});
        driver.updateSettings({customSnapshotTimeout: process.env.DEFAULT_PAUSE_TIME_20000_MILLISECOND});
        //Accept all iOS alerts automatically if they pop up. This includes privacy access permission alerts (e.g., location, contacts, photos). Default is false.
        driver.updateSettings({autoAcceptAlerts: true});
    }
    helper.click(MainScreen.getStartedLink);
});

Given(/^I am on login passcode screen/, () => {
    helper.waitForIsShown(LoginScreen.passwordInput);
    expect(LoginScreen.passwordInput.isDisplayed()).to.equal(true);
});

Given(/^I tap on "Log into a different account" link on login passcode screen/, () => {
    helper.click(LoginScreen.logoutLink);
});

When(/^I enter (.+) feature email ID$/, (email) => {
    switch (email.toLowerCase().trim()) {
        case 'login':
            helper.setUserEmail(process.env.REGISTERED_USER_EMAIL);
            break;

        default:
            helper.setUserEmail(process.env.REGISTERED_USER_EMAIL);
            break;
    }

    helper.enterEmailToEmailInputField(email);
    helper.setCurrentTimeStamp();
    driver.pause((Math.floor(Math.random() * 6) + 1) * 1000);
});

When(/^I enter (valid|invalid|valid resend|passcode reset) email ID$/, (email) => {
    helper.setUserEmail(process.env.REGISTERED_USER_EMAIL);
    helper.enterEmailToEmailInputField(email);
    helper.setCurrentTimeStamp();
    if (email === 'valid') {
        helper.click(LoginScreen.loginButton);
        helper.waitForIsShown(LoginScreen.openEmailClientButton);
    } else if (email === 'valid resend') {
        helper.click(LoginScreen.resendEmailButton);
        helper.waitForIsShown(LoginScreen.openEmailClientButton);
    } else {
        if (driver.isAndroid) {
            helper.click(LoginScreen.forgottenPasswordNextButton);
            helper.waitForIsEnabled(LoginScreen.forgottenPasswordOpenEmail);
        }
    }
});

When(/^I tap on Log in button on (.*)$/, (page) => {
    if (page.trim().toLowerCase() === 'email page') {
        helper.waitForIsShown(LoginScreen.forgottenPasswordEmailButton);
        helper.click(LoginScreen.forgottenPasswordEmailButton);
    } else {
        helper.click(LoginScreen.loginButton);
    }
});

When(/^I allow location permission if shows up$/, () => {
    if (LoginScreen.allowLocationPermissionButton.isDisplayed()) {
        helper.click(LoginScreen.allowLocationPermissionButton);
    }
});

When(/^I tap on Skip button on activation screen$/, () => {
    helper.click(ActivationScreen.skipButton);
});

Then(/^I get magic link$/, async () => {
    let htmlBody = await helper.getLatestEmail();
    helper.setMagicLink(htmlBody);
});

Then(/^I click on magic link to login to my account$/, () => {
    if (driver.isIOS) {
        // Launch Safari to open the magic link
        driver.execute('mobile: launchApp', {bundleId: 'com.apple.mobilesafari'});

        if (driver.isIOS) {
            // Launch Safari to open the deep link
            driver.execute('mobile: launchApp', {bundleId: 'com.apple.mobilesafari'});

            // Add the deep link url in Safari in the `URL`-field
            // This can be 2 different elements, or the button, or the text field
            // Use the predicate string because  the accessibility label will return 2 different types
            // of elements making it flaky to use. With predicate string we can be more precise
            const urlButtonSelector = 'type == \'XCUIElementTypeButton\' && name CONTAINS \'URL\'';
            const urlFieldSelector = 'type == \'XCUIElementTypeTextField\' && name CONTAINS \'URL\'';
            const urlButton = $(`-ios predicate string:${urlButtonSelector}`);
            const urlField = $(`-ios predicate string:${urlFieldSelector}`);

            // Wait for the url button to appear and click on it so the text field will appear
            // iOS 13 now has the keyboard open by default because the URL field has focus when opening the Safari browser
            if (!driver.isKeyboardShown()) {
                urlButton.waitForDisplayed({timeout: DEFAULT_TIMEOUT_MILLISECOND});
                urlButton.click();
            }

            // Submit the url and add a break
            urlField.setValue(`${helper.magicLink}\uE007`);

            // Wait for the notification and accept it
            const openSelector = 'type == \'XCUIElementTypeButton\' && name CONTAINS \'Open\'';
            const openButton = $(`-ios predicate string:${openSelector}`);
            openButton.waitForDisplayed({timeout: DEFAULT_TIMEOUT_MILLISECOND});

            return openButton.click();
        }

    } else {
        driver.startActivity('com.android.chrome', 'com.google.android.apps.chrome.Main');
        driver.pause(process.env.DEFAULT_PAUSE_TIME_5000_MILLISECOND);
        webView.waitForWebsiteLoaded(helper.magicLink);
    }
    webView.switchToNativeContext();
});

Then(/^I enter (valid|invalid) passcode (.+) time to login to my account$/, (condition, attempt) => {
    if (condition === 'valid') {
        helper.click(LoginScreen.passwordInput);
        helper.waitUntilKeyboardIsShown();
        if (driver.isIOS) {
            helper.waitForIsEnabled(LoginScreen.passwordInput);
            LoginScreen.passwordInput.addValue(process.env.HAY_AUTO_USER_PASSCODE);
            helper.iosAllowNotifications();
        } else {
            helper.androidPressKeyCode(process.env.HAY_AUTO_USER_PASSCODE);
        }
    } else {
        helper.click(LoginScreen.passwordInput);
        helper.waitUntilKeyboardIsShown();
        if (driver.isIOS) {
            LoginScreen.passwordInput.addValue(HAY_AUTO_USER_INVALID_PASSCODE);
        } else {
            helper.androidPressKeyCode(HAY_AUTO_USER_INVALID_PASSCODE);
        }
    }
    helper.hideKeyboardIfOpen();
});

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

Then(/^I should see invalid (passcode|attempt) error message$/, (errorType) => {
    LoginScreen.passcodeErrorText.waitForDisplayed(DEFAULT_POLL_INTERVAL_SECOND * 1000);
    helper.waitForIsShown(LoginScreen.passcodeErrorText);
    let actualText = LoginScreen.passcodeErrorText.getText();
    if (errorType === 'passcode') {
        expect(actualText).to.equal(PASSCODE_VALIDATION_ERROR_MESSAGE);
    } else {
        expect(actualText).to.equal(PASSCODE_ATTEMPT_ERROR_MESSAGE);
    }
});

Then(/^I should see invalid email error message for below written invalid emails$/, (data) => {
    data.raw().map((subarray) => {
        for (let count = 0; count < subarray.length; count++) {
            helper.setUserEmail(subarray[count]);
            helper.enterEmailToEmailInputField(subarray[count]);
            helper.click(LoginScreen.loginButton);
            helper.click(LoginScreen.loginButton);
        }
    });
    expect(LoginScreen.emailErrorText.getText()).to.equal(EMAIL_VALIDATION_ERROR_MESSAGE);
});

Then(/^I wait for (.*) seconds$/, (timeToWait) => {
    let time = parseInt(timeToWait) * 1000;
    driver.pause(time);
});

Then(/^I click on Start chat button on the screen$/, () => {
    helper.click(LoginScreen.startChatButton);
});
