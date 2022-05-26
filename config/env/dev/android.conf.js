const { join } = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const dotenv = require('custom-env').env('development');

const DEVICE_NAME = process.env.DEVICE_NAME;
const APK_PATH = process.env.APK_PATH;
const PLATFORM_VERSION = process.env.PLATFORM_VERSION;

exports.config = merge(main.config, {
    // ====================
    // Runner and framework
    // Configuration
    // ====================
    runner: 'local',
    port: 4723,

    // ============
    // Specs
    // ============
    specs: [
        //  './tests/features/*.feature',
        './tests/features/onboarding.feature',
        './tests/features/login.feature',
        './tests/features/passcodeReset.feature',
        './tests/features/homeScreen.feature',
        './tests/features/notifications.feature',
        './tests/features/settingsScreen.feature',
        './tests/features/paymentsScreen.feature',
        './tests/features/inviteFriends.feature',
        './tests/features/eWallet.feature',
        './tests/features/helpScreen.feature',
        './tests/features/insightScreen.feature',
        // './tests/features/onboarding-negative.feature',
        // './tests/features/login-negative.feature',
        // './tests/features/paymentsScreen-negative.feature',
        // './tests/features/passcodeReset-negative.feature',
    ],

    // ============
    // Capabilities
    // ============
    // For all capabilities please check
    // http://appium.io/docs/en/writing-running-appium/caps/#general-capabilities
    capabilities: [
        {
            // The defaults you need to have in your config
            platformName: 'Android',
            maxInstances: 1,
            // For W3C the appium capabilities need to have an extension prefix
            // http://appium.io/docs/en/writing-running-appium/caps/
            // This is `appium:` for all Appium Capabilities which can be found here
            'deviceName': DEVICE_NAME,
            // 'udid': '2979a62b05047ece',
            'platformVersion': PLATFORM_VERSION,
            'orientation': 'PORTRAIT',
            // `automationName` will be mandatory, see
            // https://github.com/appium/appium/releases/tag/v1.13.0
            'automationName': 'UiAutomator2',
            // The path to the app
            'app': join(process.cwd(), APK_PATH),
            // Read the reset strategies very well, they differ per platform, see
            // http://appium.io/docs/en/writing-running-appium/other/reset-strategies/
            'noSign': true,
            'noReset': false,
            'autoGrantPermissions': true,
            'newCommandTimeout': 240,
            'appWaitDuration': 18000,
            'appWaitActivity': 'com.hay.app.MainActivity',
            'appPackage': 'com.hay.app',
            'chromedriverExecutableDir': './node_modules/appium-chromedriver/chromedriver/mac',
            // "autoWebview": true,
            // 'chromeOptions': {
            //     'androidPackage': 'com.android.chrome'
            // 'androidUseRunningApp': True
            // }
        },
    ],
    services: [
        // Uncomment to run tests with Selenium Standalone, if you have JDK installed.
        ['appium'],
        ['native-app-compare'],
        ['screenshots-cleanup'],
    ],

    cleanScreenshotsFolder: {
        folder: './test-report/screenShots/actual/allure-result/',
        pattern: '/**/*'
    },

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
    appium: {
        // For options see
        // https://github.com/webdriverio/webdriverio/tree/master/packages/wdio-appium-service
        // args: { 'chromedriver-executable': '' },
        // command: 'appium'
    },
});
