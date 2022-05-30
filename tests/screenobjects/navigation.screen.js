import AppScreen from './app.screen';

const SELECTORS = {
    HOME_TAB: '~Tab Home button',
    PAYMENTS_TAB: '~Tab Payments button',
    INSIGHTS_TAB: '~Tab Insights button',
    SETTINGS_TAB: '~Tab Settings button',
    ACCOUNTS_TAB: '~Tab Accounts button',
};

class NavigationScreen extends AppScreen {
    constructor() {
        super(SELECTORS.HOME_SCREEN);
    }

    get homeTab() {
        return $(SELECTORS.HOME_TAB);
    }

    get paymentsTab() {
        return $(SELECTORS.PAYMENTS_TAB);
    }

    get insightsTab() {
        return $(SELECTORS.INSIGHTS_TAB);
    }

    get settingsTab() {
        return $(SELECTORS.SETTINGS_TAB);
    }

    get accountsTab() {
        return $(SELECTORS.ACCOUNTS_TAB);
    }
}

export default new NavigationScreen();
