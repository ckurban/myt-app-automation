const {v4: uuidv4} = require('uuid');
const {join} = require('path');
const i18n = require('i18n');

let TAG_EXPRESSION = (process.env.TAG ? `${process.env.TAG} and ` : '') + 'not @defect and not @manual and not @wip and not @local';

exports.config = {
    // ====================
    // Runner and framework
    // Configuration
    // ====================
    // runner: 'local',
    // port: 4723,
    framework: 'cucumber',
    specFileRetries: 1,

    cucumberOpts: {
        require: ['./tests/step_definitions/**/*.js'], // <string[]> (file/dir) require files before executing features
        backtrace: true, // <boolean> show full backtrace for errors
        compiler: [], // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        dryRun: false, // <boolean> invoke formatters without executing steps
        failFast: true, // <boolean> abort the run on first failure
        format: ['pretty'], // <string[]> (type[:path]) specify the output format, optionally supply PATH to redirect formatter output (repeatable)
        colors: true, // <boolean> disable colors in formatter output
        snippets: false, // <boolean> hide step definition snippets for pending steps
        source: false, // <boolean> hide source uris
        profile: [], // <string[]> (name) specify the profile to use
        strict: false, // <boolean> fail if there are any undefined or pending steps
        tagExpression: TAG_EXPRESSION,
        timeout: 600000, // <number> timeout for step definitions
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },

    sync: true,
    logLevel: 'silent', // trace | debug | info | warn | error | silent
    deprecationWarnings: false,
    bail: 0,
    baseUrl: '',
    waitforTimeout: 30000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 2,
    reporters: ['spec', ['allure', {
        outputDir: './test-report/screenShots/actual/allure-result/',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true
    }],
        ['junit', {
            outputDir: './test-report/junitReport',
            outputFileFormat: function (options) { // optional
                return `junitResults${uuidv4()}.xml`;
            }
        }]
    ],

    // Saves a screenshot to a given path if a command fails.
    screenshotPath: './test-report/screenShots/actual/errorShots/',

    // ====================
    // Appium Configuration
    // ====================
    // services:
    // Uncomment to run tests with Selenium Standalone, if you have JDK installed.
    // ['appium'],

    // appium: {
    //     // For options see
    //     // https://github.com/webdriverio/webdriverio/tree/master/packages/wdio-appium-service
    //     args: {
    //         // For arguments see
    //         // https://github.com/webdriverio/webdriverio/tree/master/packages/wdio-appium-service
    //     },
    //     command: 'appium'
    // },
    appium: {
        command: 'appium'
    },

    // ====================
    // Some hooks
    // ====================
    onPrepare: () => {
    },

    beforeSession: (config, capabilities, specs) => {
        require('@babel/register');
    },

    before: () => { // eslint-disable-line object-shorthand
        i18n.configure({
            locales: ['en', 'es'],
            directory: 'tests/locales',
            objectNotation: true
        });
        const chai = require('chai'); // eslint-disable-line no-var
        global.i18n = i18n;
        global.logger = require('winston');
    },
};
