
export default class AppScreen {
    constructor(selector) {
        this.selector = selector;
    }

    /**
     * Wait for the element to be visible
     *
     * @param {boolean} isShown
     * @return {boolean}
     */
    waitForIsShown(isShown = true) {
        return $(this.selector).waitForDisplayed(DEFAULT_TIMEOUT_MILLISECOND, !isShown);
    }

    /**
     * Wait for the element to be enabled
     *
     * @param {boolean} isEnabled
     * @return {boolean}
     */
    waitForIsEnabled(isEnabled = true) {
        return $(this.selector).waitForEnabled(DEFAULT_TIMEOUT_MILLISECOND, !isEnabled);
    }
}
