const {join} = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${new Date().toISOString().split('Z')[0].split('T').join('_')}`;
const dotenv = require('custom-env').env('staging');
const browserstack = require('browserstack-local');

let APP_BS_URL = process.env.IOS_APP_BS_URL;

exports.config = merge(main.config, {

    specs: [
        // './tests/features/*.feature',
        // './tests/features/login.feature',
        // './tests/features/onboarding.feature',
        // './tests/features/passcodeReset.feature',
        // './tests/features/helpScreen.feature',
        // './tests/features/paymentsScreen.feature',
        // './tests/features/homeScreen.feature',
        // './tests/features/hayStack.feature',
        // './tests/features/eWallet.feature',
        // './tests/features/insightScreen.feature',
        // './tests/features/settingsScreen.feature',
        // './tests/features/inviteFriends.feature',
        // './tests/features/notifications.feature',
        // './tests/features/bpay.feature',
        // './tests/features/onboarding-negative.feature',
        // './tests/features/login-negative.feature',
        // './tests/features/paymentsScreen-negative.feature',
        // './tests/features/passcodeReset-negative.feature',
    ],

    suites: {
        positive1: [
            './tests/features/login.feature',
            './tests/features/onboarding.feature',
            './tests/features/hayStack.feature',
            './tests/features/insightScreen.feature',
            './tests/features/bpay.feature',
        ],
        positive2: [
            './tests/features/helpScreen.feature',
            './tests/features/eWallet.feature',
            './tests/features/paymentsScreen.feature',
            './tests/features/passcodeReset.feature',
        ],
        positive3: [
            './tests/features/notifications.feature',
            './tests/features/inviteFriends.feature',
            './tests/features/settingsScreen.feature',
            './tests/features/homeScreen.feature',
        ],
        negative: [
            './tests/features/onboarding-negative.feature',
            './tests/features/login-negative.feature',
            './tests/features/passcodeReset-negative.feature',
            './tests/features/paymentsScreen-negative.feature',
            './tests/features/bpay-negative.feature',
        ]
    },

    specFileRetries: 2,
    specFileRetriesDelay: 60,
    logLevel: 'silent', // trace | debug | info | warn | error | silent

    capabilities: [
        {
            'device': 'iPhone XS',
            'os_version': '13',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'iOS',
            'name': `iOS Regression`,
            'noReset': false,
            'fullReset': true,
            'clearSystemFiles': true,
            'browserstack.video': true,
            'browserstack.local': true,
            'browserstack.appium_version': '1.17.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            'browserName': 'iPhone',
            'browserstack.timezone': 'London',
            'browserstack.debug': true,
            'browserstack.networkLogs': true,
            'unicodeKeyboard': true,
            'resetKeyboard': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '6000',
            'app': APP_BS_URL,
            maxInstances: 4,
        }],

    user: process.env.BROWSERSTACK_HAYUSER,
    key: process.env.BROWSERSTACK_HAYKEY,

    services: [['browserstack']],

    onPrepare() {
        // eslint-disable-next-line no-console
        console.log('Connecting BrowserStack Local...');
        return new Promise(function (resolve, reject) {
            exports.bs_local = new browserstack.Local();
            exports.bs_local.start({
                'key': exports.config.key,
                'force': 'true',
                'localIdentifier': localIdentifier
                // eslint-disable-next-line consistent-return
            }, function (error) {
                if (error) return reject(error);
                resolve();
            });
        });
    },

    // Code to stop browserstack local after end of test
    // eslint-disable-next-line no-unused-vars
    onComplete(capabilties, specs) {
        exports.bs_local.stop(function () {
        });
    }

});
