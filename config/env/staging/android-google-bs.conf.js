const {join} = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${new Date().toISOString().split('Z')[0].split('T').join('_')}`;
const dotenv = require('custom-env').env('staging');
const browserstack = require('browserstack-local');

let APP_BS_URL = process.env.APP_BS_URL;

exports.config = merge(main.config, {

    // ============
    // Specs
    // ============
    specs: [
        //  './tests/features/*.feature',
        './tests/features/onboarding.feature',
        // './tests/features/login.feature',
        // './tests/features/passcodeReset.feature',
        // './tests/features/homeScreen.feature',
        // './tests/features/notifications.feature',
        // './tests/features/settingsScreen.feature'
    ],
    specFileRetries: 1,

    // ============
    // Capabilities
    // ============
    // For all capabilities please check
    // http://appium.io/docs/en/writing-running-appium/caps/#general-capabilities
    // App Build : 114428891
    capabilities: [
        {
            'device': 'Google Pixel 2',
            'os_version': '9.0',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'Android',
            'name': `IR - Pixel_2_${localIdentifier}`,
            'noReset': false,
            'fullReset': true,
            'autoGrantPermissions': true,
            'browserstack.video': true,
            'browserstack.local': true,
            'browserstack.appium_version': '1.15.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            'browserName': 'Android',
            'browserstack.timezone': 'Sydney',
            'browserstack.debug': true,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '600',
            'app': APP_BS_URL,
            maxInstances: 1,

        },
        {
            'device': 'Google Pixel 3 XL',
            'os_version': '9.0',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'Android',
            'name': `IR - Pixel_3_XL_${localIdentifier}`,
            'noReset': false,
            'fullReset': true,
            'autoGrantPermissions': true,
            'browserstack.video': true,
            'browserstack.local': true,
            'browserstack.appium_version': '1.15.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            'browserName': 'Android',
            'browserstack.timezone': 'Sydney',
            'browserstack.debug': true,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '600',
            'app': APP_BS_URL,
            maxInstances: 1,

        },
        {
            'device': 'Google Pixel 4 XL',
            'os_version': '10.0',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'Android',
            'name': `IR - Pixel_4_XL_${localIdentifier}`,
            'noReset': false,
            'fullReset': true,
            'autoGrantPermissions': true,
            'browserstack.video': true,
            'browserstack.local': true,
            'browserstack.appium_version': '1.15.0',
            'browserstack.user': `${process.env.BROWSERSTACK_HAYUSER}`,
            'browserstack.key': `${process.env.BROWSERSTACK_HAYKEY}`,
            'browserName': 'Android',
            'browserstack.timezone': 'Sydney',
            'browserstack.debug': true,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '600',
            'app': APP_BS_URL,
            maxInstances: 1,

        }
    ],

    user: process.env.BROWSERSTACK_HAYUSER,
    key: process.env.BROWSERSTACK_HAYKEY,

    services: [
        ['browserstack'],
        // ['native-app-compare']
    ],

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
