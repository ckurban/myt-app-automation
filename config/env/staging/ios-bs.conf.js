const {join} = require('path');
const main = require('../../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${new Date().toISOString().split('Z')[0].split('T').join('_')}`;
const dotenv = require('custom-env').env('staging');
const browserstack = require('browserstack-local');

let APP_BS_URL = process.env.IOS_APP_BS_URL;

exports.config = merge(main.config, {

    specs: [
        './tests/features/*.feature',
    ],

    suites: {
        positive1: [
            './tests/features/login.feature',
        ],
        positive2: [
            './tests/features/account-creation.feature',
        ],
        positive3: [
            './tests/features/add-car.feature',
        ],
        negative: [
            './tests/features/login-negative.feature',
        ]
    },

    specFileRetries: 0,
    specFileRetriesDelay: 60,
    logLevel: 'info', // trace | debug | info | warn | error | silent

    capabilities: [
        {
            'device': 'iPhone XS',
            'os_version': '13',
            'real_mobile': 'true',
            'project': 'Mobile',
            'build': 'iOS',
            'name': `iOS`,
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
            'browserstack.networkLogs': false,
            'unicodeKeyboard': true,
            'resetKeyboard': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': '6000',
            'browserstack.autoGrantPermissions': 'true',
            'browserstack.enableBiometric': true,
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
