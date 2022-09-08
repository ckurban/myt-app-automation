import { google } from "googleapis";
import { Base64 as base64 } from "js-base64";
import to from "await-to-js";
import LoginScreen from "../screenobjects/login.screen";
import AndroidNotification from "../screenobjects/notification.android.screen";
import gmailCredentials from "../utils/gmail/credentials";
import gmailToken from "../utils/gmail/token";
import gesture from "../utils/gestures";
import { logout } from "../api/services/admin/admin";
import { getMessageById, getMessages } from "../api/services/mailsac/mailsac";
import { expect } from "chai";

const { toJson } = require("xml2json");

const SELECTORS = {
    ANDROID: {
        TEXT: "*//android.widget.TextView",
        TEXT_FIELD: "*//android.widget.EditText"
    },
    IOS: {
        GENERIC_TEXT: null,
        TEXT_ELEMENT:
            "-ios predicate string:type == 'XCUIElementTypeStaticText'"
    }
};

const ANDROID_KEY_CODE = {
    "1": 8,
    "2": 9,
    "3": 10,
    "4": 11,
    "5": 12,
    "6": 13,
    "7": 14,
    "8": 15,
    "9": 16,
    "0": 7,
    "*": 227,
    "#": 228,
    caps: 115,
    a: 29,
    b: 30,
    c: 31,
    d: 32,
    e: 33,
    f: 34,
    g: 35,
    h: 36,
    i: 37,
    j: 38,
    k: 39,
    l: 40,
    m: 41,
    n: 42,
    o: 43,
    p: 44,
    q: 45,
    r: 46,
    s: 47,
    t: 48,
    u: 49,
    v: 50,
    w: 51,
    x: 52,
    y: 53,
    z: 54
};

const IOS_KEY_CODE = {
    "1": 49,
    "2": 50,
    "3": 51,
    "4": 52,
    "5": 53,
    "6": 54,
    "7": 55,
    "8": 56,
    "9": 57,
    "0": 48,
    "*": 227,
    "#": 35,
    a: 4,
    b: 5,
    c: 6,
    d: 7,
    e: 8,
    f: 9,
    g: 10,
    h: 11,
    i: 12,
    j: 13,
    k: 14,
    l: 15,
    m: 16,
    n: 17,
    o: 18,
    p: 19,
    q: 20,
    r: 21,
    s: 22,
    t: 23,
    u: 24,
    v: 25,
    w: 26,
    x: 27,
    y: 28,
    z: 29
};

const DEFAULT_TIMEOUT = process.env.DEFAULT_TIMEOUT_60000_MILLISECOND;
const DEFAULT_PAUSE_TIME_500_MILLISECOND =
    process.env.DEFAULT_PAUSE_TIME_500_MILLISECOND;
const DEFAULT_PAUSE_TIME_2000_MILLISECOND =
    process.env.DEFAULT_PAUSE_TIME_2000_MILLISECOND;
const DEFAULT_PAUSE_TIME_1000_MILLISECOND =
    process.env.DEFAULT_PAUSE_TIME_1000_MILLISECOND;

let token;

class Helper {
    constructor() {
        this._timestamp = null;
        this._magicLink = null;
        this._jumioId = null;
        this._userFirstName = null;
        this._senderName = null;
        this._availableBalance = null;
        this._transactionAmount = null;
        this._notifications = null;
        this._lastNotification = null;
        this._refreshToken = null;
        this._hotp = null;
        this._accountNumber = null;
        this._countryCodePrefix = null;
        this._numberAfterPrefix = null;
        this._gpsTransactionXml = null;
        this._addressLine1 = null;
        this._townOrCity = null;
        this._administrativeRegion = null;
        this._postcode = null;
        this._billerCode = null;
        this._billerRefNumber = null;
        this._randomFirstName = null;
        this._randomLastName = null;
        this._randomBSBnumber = null;
        this._hayStackName = null;
        this._hayStackTarget = null;
        this._hayStackBalance = null;
        this._activationLink = null;
    }

    get magicLink() {
        return this._magicLink;
    }

    get activationLink() {
        return this._activationLink;
    }

    get userEmail() {
        return this._userEmail;
    }

    get senderName() {
        return this._senderName;
    }

    get availableBalance() {
        return this._availableBalance;
    }

    get lastNotification() {
        return this._lastNotification;
    }

    get countryCodePrefix() {
        return this._countryCodePrefix;
    }

    get numberAfterPrefix() {
        return this._numberAfterPrefix;
    }

    get townOrCity() {
        return this._townOrCity;
    }

    get administrativeRegion() {
        return this._administrativeRegion;
    }

    get postcode() {
        return this._postcode;
    }

    get randomFirstName() {
        return this._randomFirstName;
    }

    get randomLastName() {
        return this._randomLastName;
    }

    setUserFirstName(firstName) {
        this._userFirstName = firstName;
    }

    setAvailableBalance(balance) {
        this._availableBalance = balance.toFixed(2).toString();
    }

    setNotifications(notifications) {
        this._notifications = notifications;
    }

    setMagicLink(body) {
        this._magicLink = this.getMagicLink(body);
    }

    setActivationLink(activationLink) {
        this._activationLink = activationLink;
    }

    setLastNotificationElement(element) {
        if (element) {
            const elementLocation = element.getLocation();
            const notificationAppName = AndroidNotification.notificationAppName(
                element
            ).getText();
            const notificationTime = AndroidNotification.notificationAppName(
                element
            ).getText();
            const notificationTitle = AndroidNotification.notificationTitle(
                element
            ).getText();
            const notificationText = AndroidNotification.notificationText(
                element
            ).getText();

            this._lastNotification = {
                elementLocation,
                notificationAppName,
                notificationTime,
                notificationTitle,
                notificationText
            };
        } else {
            this._lastNotification = null;
        }
    }

    setAccountNumber(accountNumber) {
        this._accountNumber = accountNumber;
    }

    setcountryCodePrefix(countryCodePrefix) {
        this._countryCodePrefix = countryCodePrefix;
    }

    setnumberAfterPrefix(numberAfterPrefix) {
        this._numberAfterPrefix = numberAfterPrefix;
    }

    setAddressLine1(addressLine1) {
        this._addressLine1 = addressLine1;
    }

    settownOrCity(townOrCity) {
        this._townOrCity = townOrCity;
    }

    setRandomFirstName(randomFirstName) {
        this._randomFirstName = randomFirstName;
    }

    setRandomLastName(randomLastName) {
        this._randomLastName = randomLastName;
    }

    getText(element) {
        driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
        return element.getText();
    }

    /**
     * Get the text of an element (including all child elements)
     *
     * @param {element} element
     * @param {boolean} isXpath
     *
     * @return {string}
     */
    getTextOfElement(element, isXpath = false) {
        let visualText;
        try {
            if (driver.isAndroid) {
                visualText = element
                    .$$(SELECTORS.ANDROID.TEXT)
                    .reduce(
                        (currentValue, el) => `${currentValue} ${el.getText()}`,
                        ""
                    );
            } else {
                const iosElement = isXpath
                    ? element.$$(SELECTORS.IOS.TEXT_ELEMENT)
                    : element;

                if (isXpath) {
                    visualText = element
                        .$$(SELECTORS.IOS.TEXT_ELEMENT)
                        .reduce(
                            (currentValue, el) =>
                                `${currentValue} ${el.getText()}`,
                            ""
                        );
                } else {
                    visualText = iosElement.getText();
                }
            }
        } catch (e) {
            visualText = element.getText();
        }

        return visualText.trim();
    }

    /**
     * Get the time difference in seconds
     *
     * @param {number} start    the time in milliseconds
     * @param {number} end      the time in milliseconds
     */
    timeDifference(start, end) {
        const elapsed = (end - start) / 1000;
        console.log("elapsed = ", elapsed, " seconds");
    }

    tap(selector, x = 5, y = -5) {
        $(selector).touchAction("tap", x, y);
    }

    click(element) {
        driver.pause(DEFAULT_PAUSE_TIME_1000_MILLISECOND);
        this.waitForIsShown(element);
        this.waitForIsEnabled(element);
        element.click();
        driver.pause(DEFAULT_PAUSE_TIME_1000_MILLISECOND);
    }

    setValue(element, value) {
        driver.pause(DEFAULT_PAUSE_TIME_1000_MILLISECOND);
        this.waitForIsShown(element);
        this.waitForIsEnabled(element);
        element.setValue(value);
        driver.pause(DEFAULT_PAUSE_TIME_1000_MILLISECOND);
    }

    clearValue(element) {
        element.clearValue();
        driver.pause(DEFAULT_PAUSE_TIME_500_MILLISECOND);
        element.clearValue();
    }

    waitUntilKeyboardIsShown() {
        driver.waitUntil(
            () => driver.isKeyboardShown(),
            DEFAULT_TIMEOUT,
            `Keyboard is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    waitForIsShown(element) {
        driver.waitUntil(
            () =>
                element.waitForDisplayed({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: "Element is not shown",
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    waitForExist(element) {
        driver.waitUntil(
            () =>
                element.waitForExist({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: "Element is not exist",
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    waitForIsDisappeared(element) {
        driver.waitUntil(
            () =>
                element.isDisplayed({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: "Element is not appeared",
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }) === false,
            DEFAULT_TIMEOUT,
            `Element is not disappeared after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    waitForNoExisting(element) {
        driver.waitUntil(
            () => element.isExisting({ timeout: DEFAULT_TIMEOUT }) === false,
            DEFAULT_TIMEOUT,
            `Element is existing after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    waitForIsEnabled(element) {
        driver.waitUntil(
            () =>
                element.waitForEnabled({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: "Element is not enabled",
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not enabled after default timeout : ${DEFAULT_TIMEOUT} milliseconds`
        );
    }

    hideKeyboardIfOpen() {
        driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
        if (driver.isKeyboardShown()) {
            if (driver.isIOS) {
                driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
                driver.hideKeyboard();
            } else {
                driver.hideKeyboard();
            }
        }
    }

    enterPasscodeOnLoginScreen(condition = "valid") {
        if (condition === "valid") {
            this.click(SignUpScreen.passcodeInput);
            this.waitUntilKeyboardIsShown();
            this.androidPressKeyCode(process.env.HAY_AUTO_USER_PASSCODE);
        } else {
            this.click(SignUpScreen.passcodeInput);
            this.waitUntilKeyboardIsShown();
            this.androidPressKeyCode(HAY_AUTO_USER_INVALID_PASSCODE);
        }
        this.tapOnNoThanksLinkIfDisplayed();
    }

    enterEmailToEmailInputField(email = "valid") {
        if (email === "passcode reset") {
            this.waitForIsShown(LoginScreen.emailInputForgottenPassword);
            this.click(LoginScreen.emailInputForgottenPassword);
            LoginScreen.emailInputForgottenPassword.setValue(this.userEmail);
        } else if (email === "invalid") {
            this.waitForIsShown(LoginScreen.emailInput);
            this.click(LoginScreen.emailInput);
            LoginScreen.emailInput.setValue(
                `${email.toString()}${this.userEmail}`
            );
        } else if (email === "valid") {
            this.waitForIsShown(LoginScreen.emailInput);
            this.click(LoginScreen.emailInput);
            LoginScreen.emailInput.setValue(this.userEmail);
        } else {
            this.click(LoginScreen.emailInput);
            this.clearValue(LoginScreen.emailInput);
            this.click(LoginScreen.emailInput);
            driver.pause(2000);
            this.setValue(LoginScreen.emailInput, this.userEmail);
            // LoginScreen.emailInput.setValue(this.userEmail);
        }
        this.hideKeyboardIfOpen();
    }

    enterEmailStep(valid, attempt) {
        let passcode = process.env.HAY_AUTO_USER_PASSCODE.replace(/['"]+/g, "");
        passcode = passcode.split(",");
        for (let count = 0; count < attempt; count++) {
            if (valid === "invalid") {
                passcode[0] = passcode[1];
            }
            for (let count = 0; count < passcode.length; count++) {
                driver.pressKeyCode(parseInt(passcode[count]));
            }
            driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
            if (HomeScreen.faceIdQuestionOptionNo.isDisplayed()) {
                HomeScreen.faceIdQuestionOptionNo.click();
            }
        }
        if (parseInt(attempt) >= 3) {
            expect(LoginScreen.passcodeErrorText.getText());
        }
    }

    getRandomInt(minimum, maximum) {
        return Math.floor(Math.random() * (maximum - minimum)) + minimum;
    }

    getRandomIntDigit(digit = 11) {
        return Math.floor(
            Math.random()
                .toString()
                .slice(2, digit + 2)
        );
    }

    getRandomPhoneNumber() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    getCurrentTimeStamp() {
        return new Date().valueOf();
    }

    setCurrentTimeStamp() {
        this._timeStamp = new Date().valueOf();
    }

    setUserEmail(email) {
        let data = {
            userEmail: email
        };
        this._userEmail = email;
    }

    authorize() {
        const {
            client_secret,
            client_id,
            redirect_uris
        } = gmailCredentials.installed;
        const oAuth2Client = new google.auth.OAuth2(
            client_id,
            client_secret,
            redirect_uris[0]
        );
        oAuth2Client.setCredentials(gmailToken);
        return oAuth2Client;
    }

    async getLastEmailId(gmail, query) {
        try {
            console.log(
                `=====  Getting emails for  ${this.userEmail}.  =====\n`
            );
            const res = await gmail.users.messages.list({
                userId: process.env.HAY_AUTO_USER_EMAIL,
                q: query
            });

            let mails = res.data.messages || [];
            if (mails.length > 0) {
                return mails[0].id;
            } else {
                console.log(
                    `=====  No email found using this query ${query}.  =====\n`
                );
                return null;
            }
        } catch (error) {
            throw new Error(`=====  ${error}  =====\n`);
        }
    }

    async getEmailById(gmail, id) {
        try {
            const res = await gmail.users.messages.get({
                userId: process.env.HAY_AUTO_USER_EMAIL,
                id: id
            });
            return res.data;
        } catch (error) {
            throw new Error(`=====  ${error}  =====\n`);
        }
    }

    getElementFromListOfElementsWithExpectedValue(selector, expectedValue) {
        let elements,
            elem,
            found = false;

        expectedValue = expectedValue.toLowerCase();

        driver.waitUntil(function() {
            return $$(selector).length !== 0;
        });

        elements = $$(selector);
        elements.forEach(element => {
            let actual = element.getText();
            actual = actual.toLowerCase().trim();

            if (actual === expectedValue && found === false) {
                found = true;
                elem = element;
                return element;
            }
        });
        return elem;
    }

    async getLatestEmailPayload(
        gmail,
        query,
        attempt = 0,
        maxAttempt = 10,
        defaultTimeout = DEFAULT_PAUSE_TIME_10000_MILLISECOND
    ) {
        let lastEmailId,
            email,
            internalDate = null;
        do {
            lastEmailId = await this.getLastEmailId(gmail, query);
            if (lastEmailId !== null) {
                email = await this.getEmailById(gmail, lastEmailId);
                internalDate = email.internalDate;
            } else {
                internalDate = this._timeStamp;
            }
            console.log(
                `=====  Email NOT found. Waiting for ${defaultTimeout} ms...  =====`
            );
            await new Promise(r => setTimeout(r, defaultTimeout));
            attempt += 1;
        } while (
            attempt < maxAttempt &&
            internalDate <= this._timeStamp &&
            email !== null
        );
        if (
            email === null ||
            email === undefined ||
            internalDate <= this._timeStamp
        ) {
            throw new Error(`=====  Email NOT found.  =====\n`);
        }
        console.log(
            `=====  Email FOUND: email timestamp ${internalDate}  =====\n`
        );
        return email.payload;
    }

    async getLatestEmail() {
        const auth = this.authorize();
        const gmail = google.gmail({ version: "v1", auth });
        const query = `from:${HAY_NO_REPLY_FROM} to:${this.userEmail} is:unread`;
        let payload = await this.getLatestEmailPayload(gmail, query);
        let part = payload.parts.filter(function(part) {
            return part.mimeType === "text/html";
        });
        return base64.decode(
            part[0].body.data.replace(/-/g, "+").replace(/_/g, "/")
        );
    }

    androidPressKeyCode(passcode) {
        passcode.split("").forEach(code => {
            if (ANDROID_KEY_CODE[code]) {
                driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
                driver.pressKeyCode(ANDROID_KEY_CODE[code]);
            } else {
            }
        });
    }

    iosPressKeyCode(text) {
        text.split("").forEach(code => {
            if (IOS_KEY_CODE[code]) {
                driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
                driver.pressKeyCode(IOS_KEY_CODE[code]);
            } else {
            }
        });
    }

    yearPicker(element, age) {
        for (let i = 0; i < age; i++) {
            if (driver.isIOS) {
                driver.execute("mobile: selectPickerWheelValue", {
                    order: "previous",
                    offset: 0.2,
                    element: element
                });
            } else {
                this.tap(element);
            }
        }
    }

    openNotifications() {
        driver.openNotifications();
    }

    closeNotifications() {
        driver.pressKeyCode(4);
    }

    getLatestHayNotifications() {
        return AndroidNotification.notifications.filter(
            notification =>
                AndroidNotification.notificationAppName(
                    notification
                ).getText() === "Hay"
        );
    }

    clearAllHayNotifications(radius) {
        for (let i = 0; i < this._notifications.length; i++) {
            gesture.swipeRightFrom(
                this._notifications[i].getLocation(),
                radius
            );
        }
    }

    clickOnHayNotification(index) {
        this._notifications[index].click();
    }

    waitForHayNotifications() {
        let results = this.getLatestHayNotifications();
        let maxAttempt = 10;
        while (results.length === 0 && maxAttempt !== 0) {
            driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
            results = this.getLatestHayNotifications();
            maxAttempt -= 1;
        }
        if (results.length > 0) {
            this.setNotifications(results);
            this.setLastNotificationElement(results[0]);
        } else {
            throw new Error(`=====  Notification not found.  =====\n`);
        }
    }

    iosAllowNotifications() {
        driver.pause(DEFAULT_PAUSE_TIME_5000_MILLISECOND);
        if (SignUpScreen.iosNativePopUpAllowButton.isDisplayed()) {
            SignUpScreen.iosNativePopUpAllowButton.click();
        }
    }

    iosAllowPermission() {
        driver.pause(DEFAULT_PAUSE_TIME_5000_MILLISECOND);
        if (SignUpScreen.iosNativePopUpOKButton.isDisplayed()) {
            SignUpScreen.iosNativePopUpOKButton.click();
        }
    }

    scrollFromTo(from, to) {
        let fromLocation = from.getLocation();
        let toLocation = to.getLocation();
        gesture.swipe(fromLocation, toLocation);
    }

    scrollFromToOffset(from, to) {
        let fromLocation = from.getLocation();
        let offsetFromLocation = { x: fromLocation.x, y: fromLocation.y + 30 };
        let toLocation = to.getLocation();
        gesture.swipe(offsetFromLocation, toLocation);
    }

    scrollUpFromToOffset(from, offset) {
        let fromLocation = from.getLocation();
        let offsetFromLocation = {
            x: fromLocation.x,
            y: fromLocation.y + offset
        };
        let toLocation = from.getLocation();
        gesture.swipe(offsetFromLocation, toLocation);
    }

    swipeUpFrom(from) {
        let fromLocation = from.getLocation();
        gesture.swipeUpFrom(fromLocation);
    }

    swipeDownFrom(from) {
        let fromLocation = from.getLocation();
        gesture.swipeDownFrom(fromLocation);
    }

    swipeLeftFrom(from) {
        let fromLocation = from.getLocation();
        gesture.swipeLeftFrom(fromLocation);
    }

    async getUserDetails() {
        const [err, response] = await to(
            searchCustomerByEmail(this._userEmail)
        );
        if (response) {
            const { hayId, deviceId, personalDetails } = response.data;
            if (hayId) {
                return {
                    firstName: personalDetails["firstName"],
                    hayId,
                    deviceId
                };
            }
            return {
                hayId
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async logout() {
        const [err, response] = await to(logout(this._userEmail));
        if (response) {
            console.log(`===== User logged out  =====\n`);
            expect(response.data.message).to.equal("User has been logged out.");
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    launchMyTApp() {
        driver.execute("mobile: launchApp", { bundleId: "com.myt.app" });
    }

    cleanCommaAndSpaces(value) {
        return value.replace(/[,\s]/g, "").trim();
    }

    async getMessageMailsac(email) {
        const [err, response] = await to(getMessages(email));
        if (response) {
            console.log(`===== Getting emails from Mailsac  =====\n`);
            const emails = response.data;
            const email = emails.slice(-1)[0];
            const activationLink = email["links"];
            console.log(activationLink[1]);
            return activationLink[1];
        } else if (err) {
            throw new Error(`${err}`);
        }
    }
}

export default new Helper();
