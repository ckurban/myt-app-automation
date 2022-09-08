# MyT App Automation

> **NOTE:**

The MyT App AutomationFramework project to run Appium tests together with WebdriverIO for:

- iOS/Android Native Apps
- iOS/Android Hybrid Apps
- Android Chrome and iOS Safari browser ([check here](./README.md#automating-chrome-or-safari))

> Before running tests, please download the app (apk and ipa files) and move them into a `./apps` directory

![webdriverio-demo-app-ios.ios](./docs/assets/appium-tests.gif)

## Based on

This project is currently based on:

- **WebdriverIO:** `6.4.#`
- **Appium:** `1.18.#`
- **Node:** `12.4.#`
- **Nvm:** `0.35.#`
- **Npm:** `6.14.#`

## Installing Appium on a local machine

See [Installing Appium on a local machine](./docs/APPIUM.md)

## Setting up Android and iOS on a local machine

To setup your local machine to use an Android emulator and an iOS simulator
see [Setting up Android and iOS on a local machine](./docs/ANDROID_IOS_SETUP.md)

## Quick start

Choose one of the following options:

1. Clone the git repo — `git clone https://gitlab.com/neobank/app/hay-test-framework.git`

2. Then run `npm run install`

3. Run the tests for iOS with `npm run ios` and for Android with `npm run android`

## Config

This project uses a specific config for iOS and Android, see [configs](./config/) and are based on `main.conf.js`. This
shared config holds all the defaults so the iOS and Android configs only need to hold the capabilities and specs that
are needed for running on iOS and or Android (app or browser).

> The new `@wdio/appium-service` is now also integrated in this boilerplate so you don't need to start an Appium server yourself, WebdriverIO will do that for you.

Since we do not have Appium installed as part of this package, this has been configured to use the global Appium
installation. This is configured in main.conf.js

```
appium: {
    command : 'appium'
},
```

## Locator strategy for native apps

The locator strategy for this project is to use `accessibilityID`'s, see also
the [WebdriverIO docs](http://webdriver.io/guide/usage/selectors.html#Accessibility-ID) or this newsletter
on [AppiumPro](https://appiumpro.com/editions/20).
`accessibilityID`'s make it easy to script once and run on iOS and Android because most of the apps already have
some `accessibilityID`'s.

If `accessibilityID`'s can't be used and for example only XPATH is only available then the following setup could be used
to make cross-platform selectors

```js
const SELECTORS = {
    WEB_VIEW_SCREEN: browser.isAndroid
        ? '*//android.webkit.WebView'
        : '*//XCUIElementTypeWebView',
};
```

## Automating Chrome or Safari

Mobile web automation is almost the same as writing tests for desktop browsers. The only difference can be found in the
configuration that needs to be used. Click [here](config/ios.browser.conf.js) to find the config for iOS Safari
and [here](config/android.browser.conf.js) for Android Chrome. For Android be sure that the latest version of Chrome is
installed, see also [here](./docs/FAQ.md#i-get-the-error-no-chromedriver-found-that-can-automate-chrome-).

For this project the test cases are written in Cucumber BDD format.

## Cloud vendors

### BrowserStack (Fill it later)

## FAQ

See [FAQ](./docs/FAQ.md)

## Tips and Tricks

See [Tips and Tricks](./docs/TIPS_TRICKS.md)

