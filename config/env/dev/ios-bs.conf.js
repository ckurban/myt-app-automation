const {join} = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${new Date().toISOString().split('Z')[0].split('T').join('_')}`;
const dotenv = require('custom-env').env('dev');
const browserstack = require('browserstack-local');

let IOS_APP_BS_URL = process.env.IOS_APP_BS_URL;

exports.config = merge(main.config, {

    specs: [
        // './tests/features/*.feature',
        // './tests/features/login.feature',
        // './tests/features/onboarding.feature',
        // './tests/features/passcodeReset.feature',
        // './tests/features/helpScreen.feature',
        // './tests/features/paymentsScreen.feature',

        // './tests/features/homeScreen.feature',
        './tests/features/insightScreen.feature',
        // './tests/features/eWallet.feature',
        './tests/features/settingsScreen.feature',
        './tests/features/inviteFriends.feature',
        // './tests/features/notifications.feature',

        // './tests/features/onboarding-negative.feature',
        // './tests/features/login-negative.feature',
        // './tests/features/paymentsScreen-negative.feature',
        // './tests/features/passcodeReset-negative.feature',
    ],

    specFileRetries: 0,
    maxInstances: 4,
    logLevel: 'info', // trace | debug | info | warn | error | silent
    snapshotMaxDepth: 200,
    customSnapshotTimeout: 20000,
    includeNonModalElements: true,
    boundElementsByIndex: true,
    specFileRetriesDelay: 60, // Delay in seconds between the feature file retry attempts
    specFileRetriesDeferred: true, //Whether or not retried specfiles should be retried immediately or deferred to the end of the queue. Default : false

    capabilities: [
        {
            // "device": "iPhone 11 Pro Max",
            "device": "iPhone XS",
            "os_version": "13",
            "real_mobile": "true",
            'project': 'Mobile',
            'build': 'iOS',
            'name': `iOS Android Merge`,
            // 'name': `iOS-Dev-Regression ${localIdentifier}`,
            'noReset': false,
            'fullReset': true,
            'clearSystemFiles': true,
            'browserstack.video': true,
            "browserstack.local": true,
            'browserstack.appium_version': '1.17.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            "browserName": "iPhone",
            'browserstack.timezone': 'Sydney',
            'browserstack.debug': true,
            'browserstack.networkLogs': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '6000',
            'app': IOS_APP_BS_URL,
        },
    ],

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
