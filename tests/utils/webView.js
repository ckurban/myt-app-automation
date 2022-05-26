import {
    DEFAULT_PAUSE_TIME_5000_MILLISECOND,
    DEFAULT_PAUSE_TIME_2000_MILLISECOND,
    DEFAULT_TIMEOUT_MILLISECOND
} from "../constants";

export const CONTEXT_REF = {
    NATIVE: 'native',
    WEBVIEW: 'webview',
};
let webContext;

const DOCUMENT_READY_STATE = {
    COMPLETE: 'complete',
    INTERACTIVE: 'interactive',
    LOADING: 'loading',
};

class WebView {
    /**
     * Wait for the webview context to be loaded
     *
     * By default you have `NATIVE_APP` as the current context. If a webview is loaded it will be
     * added to the current contexts and will looks something like this
     * `["NATIVE_APP","WEBVIEW_28158.2"]`
     * The number behind `WEBVIEW` can be any string
     */
    waitForWebViewContextLoaded() {
        driver.waitUntil(
            () => {
                const currentContexts = this.getCurrentContexts();
                driver.pause(DEFAULT_PAUSE_TIME_5000_MILLISECOND);
                webContext = currentContexts.length > 1 && currentContexts.find(context => context.toLowerCase().includes(CONTEXT_REF.WEBVIEW));
                return webContext;
            },
            DEFAULT_TIMEOUT_MILLISECOND,
            'Webview context not loaded',
            DEFAULT_PAUSE_TIME_2000_MILLISECOND
        );
    }

    /**
     * Switch to native or webview context
     *
     * @param {string} context should be native of webview
     */
    switchToContext(context) {
        driver.switchContext(this.getCurrentContexts()[context.toLowerCase().includes(CONTEXT_REF.WEBVIEW) ? 1 : 0]);
    }

    switchToNativeContext() {
        this.switchToContext(CONTEXT_REF.NATIVE);
    }

    switchToWebViewContext() {
        this.switchToContext(webContext);
    }

    /**
     * Returns an object with the list of all available contexts
     *
     * @return {object} An object containing the list of all available contexts
     */
    getCurrentContexts() {
        return driver.getContexts();
    }

    /**
     * Wait for the document to be full loaded
     */
    waitForDocumentFullyLoaded() {
        driver.waitUntil(
            () => driver.execute(() => document.readyState) === DOCUMENT_READY_STATE.COMPLETE,
            DEFAULT_TIMEOUT_MILLISECOND,
            'Website not loaded',
            DEFAULT_PAUSE_TIME_2000_MILLISECOND
        );
    }

    /**
     * Wait for the website in the webview to be loaded
     */
    waitForWebsiteLoaded(url) {
        this.waitForWebViewContextLoaded();
        driver.pause(DEFAULT_PAUSE_TIME_5000_MILLISECOND);
        this.switchToContext(webContext);
        driver.pause(DEFAULT_PAUSE_TIME_5000_MILLISECOND);
        this.waitForDocumentFullyLoaded();
        driver.url(url);
    }
}

export default new WebView();
