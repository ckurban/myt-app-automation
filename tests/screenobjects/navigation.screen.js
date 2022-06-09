import AppScreen from './app.screen';

const SELECTORS = {
    HOME_TAB: '~Tab Home button',
    LIST_TAB: '~Tab List button',
    NOTIFICATION_TAB: '~Tab Notification button',
    CHAT_TAB: '~Tab Chat button',
    ACCOUNTS_TAB: '~Tab Accounts button',
};

class NavigationScreen extends AppScreen {
    constructor() {
        super(SELECTORS.HOME_TAB);
    }

    get car() {
        return $(SELECTORS.HOME_TAB);
    }

    get list() {
        return $(SELECTORS.LIST_TAB);
    }

    get notification() {
        return $(SELECTORS.NOTIFICATION_TAB);
    }

    get chat() {
        return $(SELECTORS.CHAT_TAB);
    }

    get user() {
        return $(SELECTORS.ACCOUNTS_TAB);
    }
}

export default new NavigationScreen();
