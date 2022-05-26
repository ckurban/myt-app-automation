const {join} = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${new Date().toISOString().split('Z')[0].split('T').join('_')}`;
const dotenv = require('custom-env').env('staging');
const browserstack = require('browserstack-local');
const {SelectRandomAndroidDevice} = require('../../deviceList');
let {APP_BS_URL, PLATFORM_VERSION, DEVICE_NAME} = process.env;

// ============
// BS AUTOMATED ANDROID DEVICE SELECTION BY ANDROID VERSION
// ============
// Please select any of the following android versions : 11.0, 10.0, 9.0, 8.0, 8.1, 7.0, 7.1
let androidVersion = `${PLATFORM_VERSION}` || '9.0';
let device = `${DEVICE_NAME}` || SelectRandomAndroidDevice(androidVersion);

exports.config = merge(main.config, {

    // ============ Specs ============
    specs: [
         './tests/features/*.feature',
        // './tests/features/onboarding.feature',
        // './tests/features/login.feature',
        // './tests/features/passcodeReset.feature',
        // './tests/features/homeScreen.feature',
        // './tests/features/notifications.feature',
        // './tests/features/settingsScreen.feature',
        // './tests/features/paymentsScreen.feature',
        // './tests/features/inviteFriends.feature',
        // './tests/features/eWallet.feature',
        // './tests/features/helpScreen.feature',
        // './tests/features/insightScreen.feature',
        // './tests/features/hayStack.feature',
        // './tests/features/onboarding-negative.feature',
        // './tests/features/login-negative.feature',
        // './tests/features/paymentsScreen-negative.feature',
        // './tests/features/passcodeReset-negative.feature',
        // './tests/features/bpay.feature',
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

    specFileRetries: 5,
    specFileRetriesDelay: 60,
    logLevel: 'error', // trace | debug | info | warn | error | silent

    // ============ Capabilities ============

    capabilities: [
        {
            // 'device': device,
            // 'os_version': `${androidVersion}`,
            'device': 'Samsung Galaxy S10',
            'os_version': '9.0',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'Android',
            'name': `Staging Regression`,
            'noReset': false,
            'fullReset': true,
            'clearSystemFiles': true,
            'autoGrantPermissions': true,
            'disableAnimations': true,
            'browserstack.video': true,
            'browserstack.local': true,
            'browserstack.appium_version': '1.17.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            'browserName': 'Android',
            'browserstack.timezone': 'London',
            'browserstack.debug': true,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '6000',
            'app': APP_BS_URL,
            maxInstances: 5,

        }
    ],

    user: process.env.BROWSERSTACK_HAYUSER,
    key: process.env.BROWSERSTACK_HAYKEY,

    services: ['browserstack'],

    // The options
    // nativeAppCompare: {
    //     baselineFolder: join(process.cwd(), './test-report/screenShots/baseline'),
    //     screenshotPath: join(process.cwd(), './test-report/screenShots/actual'),
    //     imageNameFormat: '{tag}-{deviceName}-{platformName}-{platformVersion}',
    //     savePerDevice: true,
    //     autoSaveBaseline: true,
    //     blockOutStatusBar: true,
    //     blockOutToolBar: true,
    //     rawMisMatchPercentage: true
    // },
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
