import {google} from 'googleapis';
import {Base64 as base64} from 'js-base64';
import {parse} from 'node-html-parser';
import to from 'await-to-js';
import fs from 'fs';
import {sha256} from 'js-sha256';
import LoginScreen from '../screenobjects/login.screen';
import HomeScreen from '../screenobjects/home.screen';
import AndroidNotification from '../screenobjects/notification.android.screen';
import {
    AUTHORISATION_REQUEST,
    DEFAULT_PAUSE_TIME_10000_MILLISECOND,
    DEFAULT_PAUSE_TIME_2000_MILLISECOND,
    DEFAULT_PAUSE_TIME_5000_MILLISECOND,
    DEFAULT_PAUSE_TIME_500_MILLISECOND,
    FINANCIAL_NOTIFICATION_OF_CASH_WITHDRAWAL,
    FINANCIAL_NOTIFICATION_OF_PURCHASE,
    HAY_AUTO_USER_INVALID_PASSCODE,
    HAY_NO_REPLY_FROM
} from '../constants';
import testData from './testData';
import gmailCredentials from '../utils/gmail/credentials';
import gmailToken from '../utils/gmail/token';
import gesture from '../utils/gestures';
import {
    deleteGooglePayMock,
    getAccountByHayId,
    getaccountNumberByCustomerId,
    getAddressByCustomerId,
    getMobileNumberByCustomerId,
    searchCustomerByEmail
} from '../api/services/customer/customer';
import {amlKycCheck, documentCheck, jumioCheck, sanctionCheck} from '../api/services/document/document';
import {getCardByAccountId, topUpAccountById} from '../api/services/account/account';
import {blockCardById, freezeCardById, unblockCardById, unfreezeCardById} from '../api/services/card/card';
import {gpsTransaction} from '../api/services/card/gpsTransaction';
import {
    accessToken,
    passcodeChallenge,
    passcodeLogin,
    refreshToken,
    verifyEmailRequest,
    verifyOtp
} from '../api/services/auth/auth';
import {updateUserLocation} from '../api/services/graphql/mutations/updateUserLocation/updateUserLocation';
import {logout} from '../api/services/admin/admin';
import SignUpScreen from '../screenobjects/signup.screen';
import cardTransactionGenerator from '../utils/cardTransactionGenerator';
import cardTransactionTravelGenerator from '../utils/cardTransactionTravelGenerator';
import {expect} from 'chai';
import faker from "faker";

const {toJson} = require('xml2json');

const SELECTORS = {
    ANDROID: {
        TEXT: '*//android.widget.TextView',
        TEXT_FIELD: '*//android.widget.EditText',
    },
    IOS: {
        GENERIC_TEXT: null,
        TEXT_ELEMENT: '-ios predicate string:type == \'XCUIElementTypeStaticText\'',
    },
};

const ANDROID_KEY_CODE = {
    '1': 8,
    '2': 9,
    '3': 10,
    '4': 11,
    '5': 12,
    '6': 13,
    '7': 14,
    '8': 15,
    '9': 16,
    '0': 7,
    '*': 227,
    '#': 228
};

const IOS_KEY_CODE = {
    '1': 49,
    '2': 50,
    '3': 51,
    '4': 52,
    '5': 53,
    '6': 54,
    '7': 55,
    '8': 56,
    '9': 57,
    '0': 48,
    '*': 227,
    '#': 35
};
const AML_KYC_CHECK_TXT = 'AML/KYC check approved.';
const DOCUMENT_CHECK_TXT = 'Document check approved.';
const SANCTION_CHECK_TXT = 'Sanction check approved.';
const JUMIO_CHECK_TXT = 'Journey success notification received';
const ACTIVE_USER_APPIAN_ADAPTOR = 'ACTIVE';
const INACTIVE_USER_APPIAN_ADAPTOR = 'INACTIVE';
const CARD_UNFROZEN = 'Card unfrozen';
const CARD_FROZEN = 'Card frozen';
const DEFAULT_TIMEOUT = 60000;

let token;

class Helper {
    constructor() {
        this._timestamp = null;
        this._magicLink = null;
        this._jumioId = null;
        this._userEmail = testData.userEmail;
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
    }

    get timeStamp() {
        return this._timestamp;
    }

    get magicLink() {
        return this._magicLink;
    }

    get jumioId() {
        return this._jumioId;
    }

    get userEmail() {
        return this._userEmail;
    }

    get userFirstName() {
        return this._userFirstName;
    }

    get senderName() {
        return this._senderName;
    }

    get availableBalance() {
        return this._availableBalance;
    }

    get transactionAmount() {
        return this._transactionAmount;
    }

    get lastNotification() {
        return this._lastNotification;
    }

    get accountNumber() {
        return this._accountNumber;
    }

    get countryCodePrefix() {
        return this._countryCodePrefix;
    }

    get numberAfterPrefix() {
        return this._numberAfterPrefix;
    }

    get gpsTransactionXml() {
        return this._gpsTransactionXml;
    }

    get addressLine1() {
        return this._addressLine1;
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

    get randomBSBnumber() {
        return this._randomBSBnumber;
    }

    clickWhitelabelNextButtonIfShown() {
        driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
        if (HomeScreen.whitelabelNextButton.isDisplayed()) {
            HomeScreen.whitelabelNextButton.click();
        }
    }

    setGpsTransactionXml(xml) {
        this._gpsTransactionXml = xml;
    }

    getBillerCode() {
        return this._billerCode;
    }

    getBillerRefNumber() {
        return this._billerRefNumber;
    }

    getHayStackName() {
        return this._hayStackName;
    }

    getHayStackTarget() {
        return this._hayStackTarget;
    }

    getHayStackBalance() {
        return this._hayStackBalance;
    }

    setUserFirstName(firstName) {
        this._userFirstName = firstName;
    }

    setAvailableBalance(balance) {
        this._availableBalance = balance.toFixed(2).toString();
    }

    setTransactionAmount(amount) {
        this._transactionAmount = amount;
    }

    setNotifications(notifications) {
        this._notifications = notifications;
    }

    setLastNotificationElement(element) {
        if (element) {
            const elementLocation = element.getLocation();
            const notificationAppName = AndroidNotification.notificationAppName(element).getText();
            const notificationTime = AndroidNotification.notificationAppName(element).getText();
            const notificationTitle = AndroidNotification.notificationTitle(element).getText();
            const notificationText = AndroidNotification.notificationText(element).getText();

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

    setRefreshToken(refreshToken) {
        this._refreshToken = refreshToken;
    }

    setHotp(hotpCounter = null, hotpSalt = null) {
        if (this._hotp === null) {
            this._hotp = {
                hotpCounter,
                hotpSalt
            };
        } else {
            let {hotpCounter, hotpSalt} = this._hotp;
            this._hotp =
                {
                    'hotpCounter': hotpCounter + 1,
                    hotpSalt
                };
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

    setadministrativeRegion(administrativeRegion) {
        this._administrativeRegion = administrativeRegion;
    }

    setpostcode(postcode) {
        this._postcode = postcode;
    }

    setRandomFirstName(randomFirstName) {
        this._randomFirstName = randomFirstName;
    }

    setBillerCode(billerCode) {
        this._billerCode = billerCode;
    }

    setBillerRefNumber(billerRefNumber) {
        this._billerRefNumber = billerRefNumber;
    }

    setRandomLastName(randomLastName) {
        this._randomLastName = randomLastName;
    }

    setRandomBSBnumber(randomBSBnumber) {
        this._randomBSBnumber = randomBSBnumber;
    }

    setHayStackName() {
        return this._hayStackName = faker.name.firstName();
    }

    setHayStackTarget(target) {
        return this._hayStackTarget = target;
    }

    setHayStackBalance(balance) {
        return this._hayStackTarget = balance;
    }

    getText(element) {
        driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
        return element.getText()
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
                visualText = element.$$(SELECTORS.ANDROID.TEXT).reduce((currentValue, el) => `${currentValue} ${el.getText()}`, '');
            } else {
                const iosElement = isXpath ? element.$$(SELECTORS.IOS.TEXT_ELEMENT) : element;

                if (isXpath) {
                    visualText = element.$$(SELECTORS.IOS.TEXT_ELEMENT).reduce((currentValue, el) => `${currentValue} ${el.getText()}`, '');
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
        console.log('elapsed = ', elapsed, ' seconds');
    }

    tap(selector, x = 5, y = -5) {
        $(selector).touchAction('tap', x, y);
    }

    click(element) {
        this.waitForIsShown(element);
        this.waitForIsEnabled(element);
        element.click();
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
            `Keyboard is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
        );
    }

    waitForIsShown(element) {
        driver.waitUntil(() =>
                element.waitForDisplayed({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: 'Element is not shown',
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
        );
    }

    waitForExist(element) {
        driver.waitUntil(() =>
                element.waitForExist({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: 'Element is not exist',
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not shown after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
        );
    }

    waitForIsDisappeared(element) {
        driver.waitUntil(() =>
                element.isDisplayed({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: 'Element is not appeared',
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }) === false,
            DEFAULT_TIMEOUT,
            `Element is not disappeared after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
        );
    }

    waitForNoExisting(element) {
        driver.waitUntil(() =>
                element.isExisting({timeout: DEFAULT_TIMEOUT}) === false,
            DEFAULT_TIMEOUT,
            `Element is existing after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
        );
    }

    waitForIsEnabled(element) {
        driver.waitUntil(() =>
                element.waitForEnabled({
                    timeout: DEFAULT_TIMEOUT,
                    reverse: false,
                    timeoutMsg: 'Element is not enabled',
                    interval: DEFAULT_PAUSE_TIME_500_MILLISECOND
                }),
            DEFAULT_TIMEOUT,
            `Element is not enabled after default timeout : ${DEFAULT_TIMEOUT} milliseconds`,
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

    enterPasscodeOnLoginScreen(condition = 'valid') {
        if (condition === 'valid') {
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

    enterEmailToEmailInputField(email = 'valid') {
        if (email === 'passcode reset') {
            this.waitForIsShown(LoginScreen.emailInputForgottenPassword);
            this.click(LoginScreen.emailInputForgottenPassword);
            LoginScreen.emailInputForgottenPassword.setValue(this.userEmail);
        } else if (email === 'invalid') {
            this.waitForIsShown(LoginScreen.emailInput);
            this.click(LoginScreen.emailInput);
            LoginScreen.emailInput.setValue(`${email.toString()}${this.userEmail}`);
        } else if (email === 'valid') {
            this.waitForIsShown(LoginScreen.emailInput);
            this.click(LoginScreen.emailInput);
            LoginScreen.emailInput.setValue(this.userEmail);
        } else {
            this.click(LoginScreen.emailInput);
            LoginScreen.emailInput.setValue(this.userEmail);
        }
        this.hideKeyboardIfOpen();
    }

    tapOnNoThanksLinkIfDisplayed() {
        driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
        this.iosAllowNotifications();
        if (SignUpScreen.noThanksLink.isDisplayed()) {
            SignUpScreen.noThanksLink.click();
            this.waitForIsDisappeared(SignUpScreen.noThanksLink);
        }
    }

    enterEmailStep(valid, attempt) {
        let passcode = process.env.HAY_AUTO_USER_PASSCODE.replace(/['"]+/g, '');
        passcode = passcode.split(',');
        for (let count = 0; count < attempt; count++) {
            if (valid === 'invalid') {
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

    // TODO:clean old api calls
    // setToken (tkn = process.env.HEADER_TOKEN) {
    //     token = tkn;
    // }

    getToken() {
        return token;
    }

    getRandomInt(minimum, maximum) {
        return Math.floor(Math.random() * (maximum - minimum)) + minimum;
    }

    getRandomIntDigit(digit = 11) {
        return Math.floor(Math.random().toString().slice(2, (digit + 2)));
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

    setMagicLink(body) {
        this._magicLink = this.getMagicLink(body);
    }

    setJumioId(id) {
        this._jumioId = id;
    }

    setUserEmail(email) {
        let data = {
            userEmail: email
        };
        fs.writeFileSync('./tests/utils/testData.json', JSON.stringify(data));
        this._userEmail = email;
    }

    authorize() {
        const {client_secret, client_id, redirect_uris} = gmailCredentials.installed;
        const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);
        oAuth2Client.setCredentials(gmailToken);
        return oAuth2Client;
    }

    async getLastEmailId(gmail, query) {
        try {
            console.log(`=====  Getting emails for  ${this.userEmail}.  =====\n`);
            const res = await gmail.users.messages.list({
                userId: process.env.HAY_AUTO_USER_EMAIL,
                q: query
            });

            let mails = res.data.messages || [];
            if (mails.length > 0) {
                return mails[0].id;
            } else {
                console.log(`=====  No email found using this query ${query}.  =====\n`);
                return null;
            }
        } catch (error) {
            throw new Error(`=====  ${error}  =====\n`);
        }
    }

    async getEmailById(gmail, id) {
        try {
            const res = await gmail.users.messages.get({
                'userId': process.env.HAY_AUTO_USER_EMAIL,
                'id': id
            });
            return res.data;
        } catch (error) {
            throw new Error(`=====  ${error}  =====\n`);
        }
    }

    getElementFromListOfElementsWithExpectedValue(selector, expectedValue) {
        let elements, elem, found = false;

        expectedValue = expectedValue.toLowerCase();

        driver.waitUntil(function () {
            return $$(selector).length !== 0
        });

        elements = $$(selector);
        elements.forEach((element) => {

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

    getMagicLink(body) {
        const parsed = parse(body);
        const link = parsed.querySelectorAll('a')[0];
        return link.attributes.href.toString();
    }

    async getLatestEmailPayload(gmail, query, attempt = 0, maxAttempt = 10, defaultTimeout = DEFAULT_PAUSE_TIME_10000_MILLISECOND) {
        let lastEmailId, email, internalDate = null;
        do {
            lastEmailId = await this.getLastEmailId(gmail, query);
            if (lastEmailId !== null) {
                email = await this.getEmailById(gmail, lastEmailId);
                internalDate = email.internalDate;
            } else {
                internalDate = this._timeStamp;
            }
            console.log(`=====  Email NOT found. Waiting for ${defaultTimeout} ms...  =====`);
            await new Promise(r => setTimeout(r, defaultTimeout));
            attempt += 1;
        } while (attempt < maxAttempt && internalDate <= this._timeStamp && email !== null);
        if (email === null || email === undefined || internalDate <= this._timeStamp) {
            throw new Error(`=====  Email NOT found.  =====\n`);
        }
        console.log(`=====  Email FOUND: email timestamp ${internalDate}  =====\n`);
        return email.payload;
    }

    async getLatestEmail() {
        const auth = this.authorize();
        const gmail = google.gmail({version: 'v1', auth});
        const query = `from:${HAY_NO_REPLY_FROM} to:${this.userEmail} is:unread`;
        let payload = await this.getLatestEmailPayload(gmail, query);
        let part = payload.parts.filter(function (part) {
            return part.mimeType === 'text/html';
        });
        return base64.decode(part[0].body.data.replace(/-/g, '+').replace(/_/g, '/'));
    }

    androidPressKeyCode(passcode) {
        passcode.split('').forEach(code => {
            if (ANDROID_KEY_CODE[code]) {
                driver.pause(DEFAULT_PAUSE_TIME_2000_MILLISECOND);
                driver.pressKeyCode(ANDROID_KEY_CODE[code]);
            } else {
            }
        });
    }

    iosPressKeyCode(text) {
        text.split('').forEach(code => {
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
                driver.execute('mobile: selectPickerWheelValue', {order: 'previous', offset: 0.2, element: element})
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
        return AndroidNotification.notifications.filter(notification => AndroidNotification.notificationAppName(notification).getText() === 'Hay');

    }

    clearAllHayNotifications(radius) {
        for (let i = 0; i < this._notifications.length; i++) {
            gesture.swipeRightFrom(this._notifications[i].getLocation(), radius);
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

    getLastGpsTransactionDetails() {
        return cardTransactionGenerator.getTransactionDetails(this._gpsTransactionXml);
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
        let offsetFromLocation = {x: fromLocation.x, y: fromLocation.y + 30};
        let toLocation = to.getLocation();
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

    async getUserDetails() {
        const [err, response] = await to(searchCustomerByEmail(this._userEmail));
        if (response) {
            const {hayId, deviceId, personalDetails} = response.data;
            if (hayId) {
                return {
                    'firstName': personalDetails['firstName'],
                    hayId,
                    deviceId
                };
            }
            return {
                hayId,
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async assertUserActive() {
        let active = '';
        let count = 0;
        while (active !== ACTIVE_USER_APPIAN_ADAPTOR && count < 5) {
            const [err, response] = await to(searchCustomerByEmail(this._userEmail));
            if (response) {
                console.log(`=====  User Appian Adaptor status on attempt ` + count + `: ${ACTIVE_USER_APPIAN_ADAPTOR}  =====\n`);
                active = response.data.status.toUpperCase().trim();
            } else if (err) {
                throw new Error(`${err}`);
            }
            count++;
        }
    }

    async approveAmlKycCheck(hayId) {
        const [err, response] = await to(amlKycCheck(hayId));
        if (response) {
            console.log(`=====  ${AML_KYC_CHECK_TXT}  =====\n`);
            expect(response.data.message).to.equal(AML_KYC_CHECK_TXT);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async approveDocumentCheck(hayId) {
        const [err, response] = await to(documentCheck(hayId));
        if (response) {
            console.log(`=====  ${DOCUMENT_CHECK_TXT}  =====\n`);
            expect(response.data.message).to.equal(DOCUMENT_CHECK_TXT);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async approveSanctionCheck(hayId) {
        const [err, response] = await to(sanctionCheck(hayId));
        if (response) {
            console.log(`=====  ${SANCTION_CHECK_TXT}  =====\n`);
            expect(response.data.message).to.equal(SANCTION_CHECK_TXT);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async approveJumioCheck() {
        const [err, response] = await to(jumioCheck(this._jumioId));
        if (response) {
            expect(response.data).to.equal(JUMIO_CHECK_TXT);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async topUpHayAccount(accountId, amountInAud, senderName) {
        if (!senderName && this._senderName === null) {
            senderName = `${this.getRandomIntDigit(1000000)} Postman`;
            this._senderName = senderName;
        }
        const [err, response] = await to(topUpAccountById(accountId, amountInAud, this._senderName));
        if (response) {
            expect(response.status).to.equal(200);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getAccountId(hayId) {
        const [err, response] = await to(getAccountByHayId(hayId));
        if (response) {
            return {
                'accountId': response.data[0].hayId,
                'availableBalance': response.data[0].availableBalance
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async blockCard(cardId) {
        const [err, response] = await to(blockCardById(cardId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data.message).to.equal('Card blocked');
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async logout() {
        const [err, response] = await to(logout(this._userEmail));
        if (response) {
            console.log(`===== User logged out  =====\n`);
            expect(response.data.message).to.equal('User has been logged out.');
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getCardId(accountId) {
        const [err, response] = await to(getCardByAccountId(accountId));
        if (response) {
            let latestCard;
            if (response.data.length) {
                latestCard = response.data.reduce((a, b) => {
                    return new Date(a.issuedDateTimeUtc) > new Date(b.issuedDateTimeUtc) ? a : b;
                });
            }
            return {
                'cardId': latestCard.hayId,
                'cardToken': latestCard.publicToken,
                'status': latestCard.status,
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getCardIdByStatus(accountId, status = 'ACTIVE') {
        let index = 0;
        const [err, response] = await to(getCardByAccountId(accountId));
        if (response) {
            for (index; index < response.data.length; index++) {
                if (response.data[index].status === status.toUpperCase()) {
                    return {
                        'cardId': response.data[index].hayId,
                        'accountHayId': response.data[index].accountLinks[0].accountHayId,
                        'cardToken': response.data[index].publicToken,
                        'status': response.data[index].status
                    };
                }
            }
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async unblockCard(cardId) {
        const [err, response] = await to(unblockCardById(cardId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data.message).to.equal('Card unblocked');
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async freezeCard(cardId) {
        const [err, response] = await to(freezeCardById(cardId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data.message).to.equal('Card frozen');
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async unfreezeCard(cardId) {
        const [err, response] = await to(unfreezeCardById(cardId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data.message).to.equal('Card unfrozen');
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getOtp() {
        const [err, response] = await to(verifyEmailRequest(this._userEmail));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('otp');
            return response.data.otp;
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async verifyOtp(otp) {
        const [err, response] = await to(verifyOtp(otp));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('otp');
            return response.data.otp;
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getAccessToken(otp, deviceId) {
        const [err, response] = await to(accessToken(otp, deviceId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('access_token');
            expect(response.data).to.have.property('refresh_token');
            return response.data.access_token;
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getPasscodeChallenge(accessToken, deviceId) {
        const [err, response] = await to(passcodeChallenge(accessToken, deviceId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('challenge');
            return sha256(sha256(process.env.HAY_AUTO_USER_PASSCODE) + response.data.challenge);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getPasscodeLoginToken(accessToken, challengeResponse, deviceId) {
        const [err, response] = await to(passcodeLogin(accessToken, challengeResponse, deviceId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('access_token');
            expect(response.data).to.have.property('refresh_token');
            return {
                'accessToken': response.data.access_token,
                'refreshToken': response.data.refresh_token,
                'hotpSalt': response.data.hotp_salt,
                'hotpCounter': response.data.hotp_counter,
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getAccountNumber(hayId) {
        const [err, response] = await to(getaccountNumberByCustomerId(hayId));
        if (response) {
            return {
                'accountNumber': response.data[0].accountNumber
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async refreshAccessToken(token, deviceId) {
        const [err, response] = await to(refreshToken(token, deviceId));
        if (response) {
            // TODO: remove hard coded string
            expect(response.data).to.have.property('access_token');
            return response.data.access_token;
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async graphQlAuthorisation() {
        const deviceId = this.getUserDetails();
        const otp = await this.getOtp();
        const verifiedOtp = await this.verifyOtp(otp);
        const token = await this.getAccessToken(verifiedOtp, deviceId);
        const challengeResponse = await this.getPasscodeChallenge(token, deviceId);
        let {
            refreshToken,
            hotpSalt,
            hotpCounter
        } = await this.getPasscodeLoginToken(token, challengeResponse, deviceId);
        this.setRefreshToken(refreshToken);
        this.setHotp(hotpCounter, hotpSalt);
        ({hotpCounter, hotpSalt} = this._hotp);
        const newAccessToken = await this.refreshAccessToken(this._refreshToken, deviceId);
        const hotp = sha256(hotpCounter + sha256(process.env.HAY_AUTO_USER_PASSCODE) + hotpSalt);
        this.setHotp();
        return {
            'accessToken': newAccessToken,
            'elevation': hotp
        };
    }

    async updateUserCurrentLocation(accessToken, countryCode) {
        const [err, response] = await to(updateUserLocation(accessToken, countryCode));
        if (response) {
            console.log(`===== Update user location  =====\n`);
            // TODO: remove hard coded string
            expect(response.data.data.updateUserLocation).to.equal(true);
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getMobileNum(hayId) {
        const [err, response] = await to(getMobileNumberByCustomerId(hayId));
        if (response) {
            return {
                'countryCodePrefix': response.data.primaryPhoneNumber.countryCodePrefix,
                'numberAfterPrefix': response.data.primaryPhoneNumber.numberAfterPrefix
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async getAddressByHayId(hayId) {
        const [err, response] = await to(getAddressByCustomerId(hayId));
        if (response) {
            return {
                'line1': response.data.address.line1,
                'townOrCity': response.data.address.townOrCity,
                'administrativeRegion': response.data.address.administrativeRegion,
                'postcode': response.data.address.postcode
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async deleteGooglePayMock(cardToken) {
        await to(deleteGooglePayMock(cardToken));
        console.log(`===== Deleting Google Pay Mock =====`);
    }

    async gpsAuthorisationRequest({
                                      status,
                                      token,
                                      amount,
                                      authorisedByGps,
                                      txnStatCode,
                                      procCode,
                                      txnCcy,
                                      respCodeDe39
                                  }) {
        const xml = cardTransactionGenerator.getTransaction({
            'requestType': AUTHORISATION_REQUEST,
            'token': token,
            'amount': amount,
            'authorisedByGps': authorisedByGps,
            'txnStatCode': txnStatCode,
            'procCode': procCode,
            'txnCcy': txnCcy,
            'respCodeDe39': respCodeDe39
        });
        const [err, response] = await to(gpsTransaction(xml));
        if (response) {
            expect(response.status).to.equal(200);
            const jsonObject = JSON.parse(toJson(response.data));
            const responseStatus = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Responsestatus'];
            const acknowledgement = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Acknowledgement'];
            expect(responseStatus).to.equal(respCodeDe39);
            expect(acknowledgement).to.equal('1');
            return {
                xml
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async gpsCashWithdrawal({status, token, amount, authorisedByGps, txnStatCode, procCode, txnCcy, respCodeDe39}) {
        const xml = cardTransactionGenerator.getTransaction({
            'requestType': FINANCIAL_NOTIFICATION_OF_CASH_WITHDRAWAL,
            'token': token,
            'amount': amount,
            'authorisedByGps': authorisedByGps,
            'txnStatCode': txnStatCode,
            'procCode': procCode,
            'txnCcy': txnCcy,
            'respCodeDe39': respCodeDe39
        });
        const [err, response] = await to(gpsTransaction(xml));
        if (response) {
            expect(response.status).to.equal(200);
            const jsonObject = JSON.parse(toJson(response.data));
            const responseStatus = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Responsestatus'];
            const acknowledgement = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Acknowledgement'];
            expect(responseStatus).to.equal('00');
            expect(acknowledgement).to.equal('1');
            return {
                xml
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async gpsPurchase({status, token, amount, authorisedByGps, txnStatCode, procCode, txnCcy, respCodeDe39}) {
        const xml = cardTransactionGenerator.getTransaction({
            'requestType': FINANCIAL_NOTIFICATION_OF_PURCHASE,
            'token': token,
            'amount': amount,
            'authorisedByGps': authorisedByGps,
            'txnStatCode': txnStatCode,
            'procCode': procCode,
            'txnCcy': txnCcy,
            'respCodeDe39': respCodeDe39
        });
        const [err, response] = await to(gpsTransaction(xml));
        if (response) {
            expect(response.status).to.equal(200);
            const jsonObject = JSON.parse(toJson(response.data));
            const responseStatus = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Responsestatus'];
            const acknowledgement = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Acknowledgement'];
            expect(responseStatus).to.equal('00');
            expect(acknowledgement).to.equal('1');
            return {
                xml
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async gpsTravelCashWithdrawal({
                                      status,
                                      token,
                                      amount,
                                      authorisedByGps,
                                      txnStatCode,
                                      procCode,
                                      txnCcy,
                                      respCodeDe39
                                  }) {
        const xml = cardTransactionTravelGenerator.getTransaction({
            'requestType': FINANCIAL_NOTIFICATION_OF_CASH_WITHDRAWAL,
            'token': token,
            'amount': amount,
            'authorisedByGps': authorisedByGps,
            'txnStatCode': txnStatCode,
            'procCode': procCode,
            'txnCcy': txnCcy,
            'respCodeDe39': respCodeDe39
        });
        const [err, response] = await to(gpsTransaction(xml));
        if (response) {
            expect(response.status).to.equal(200);
            const jsonObject = JSON.parse(toJson(response.data));
            const responseStatus = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Responsestatus'];
            const acknowledgement = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Acknowledgement'];
            expect(responseStatus).to.equal('00');
            expect(acknowledgement).to.equal('1');
            return {
                xml
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    async gpsTravelPurchase({status, token, amount, authorisedByGps, txnStatCode, procCode, txnCcy, respCodeDe39}) {
        const xml = cardTransactionTravelGenerator.getTransaction({
            'requestType': FINANCIAL_NOTIFICATION_OF_PURCHASE,
            'token': token,
            'amount': amount,
            'authorisedByGps': authorisedByGps,
            'txnStatCode': txnStatCode,
            'procCode': procCode,
            'txnCcy': txnCcy,
            'respCodeDe39': respCodeDe39
        });
        const [err, response] = await to(gpsTransaction(xml));
        if (response) {
            expect(response.status).to.equal(200);
            const jsonObject = JSON.parse(toJson(response.data));
            const responseStatus = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Responsestatus'];
            const acknowledgement = jsonObject['soap:Envelope']['soap:Body']['GetTransactionResponse']['GetTransactionResult']['Acknowledgement'];
            expect(responseStatus).to.equal('00');
            expect(acknowledgement).to.equal('1');
            return {
                xml
            };
        } else if (err) {
            throw new Error(`${err}`);
        }
    }

    launchHayApp() {
        driver.execute('mobile: launchApp', {bundleId: 'com.hay.app'});
    }

    getCurrencyFormatter(value) {
        const formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        })

        return formatter.format(value)
    }

    cleanCommaAndSpaces(value) {
        return value.replace(/[,\s]/g, "").trim();
    }
}

export default new Helper();
