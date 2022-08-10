import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        HOME_TAB: "~Tab Home button",
        SERVICES_TAB: "~Tab List button",
        NOTIFICATION_TAB: "~Tab Notification button",
        CHAT_TAB: "~Tab Chat button",
        ACCOUNT_TAB:
            '(//androidx.appcompat.widget.LinearLayoutCompat[@resource-id="app.mytoyota.toyota.com.mytoyota:id/BottomNavigation_Container"])[5]'
    },

    IOS: {
        HOME_TAB: "id=TabBar.Button.0",
        SERVICES_TAB: "id=TabBar.Button.1",
        NOTIFICATION_TAB: "id=TabBar.Button.2",
        CHAT_TAB: "id=TabBar.Button.3",
        ACCOUNT_TAB: "id=TabBar.Button.4"
    }
};

const OS = driver.isAndroid ? "ANDROID" : "IOS";

class NavigationScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].HOME_TAB);
    }

    get car() {
        return $(SELECTORS[OS].HOME_TAB);
    }

    get services() {
        return $(SELECTORS[OS].SERVICES_TAB);
    }

    get notification() {
        return $(SELECTORS[OS].NOTIFICATION_TAB);
    }

    get chat() {
        return $(SELECTORS[OS].CHAT_TAB);
    }

    get account() {
        return $(SELECTORS[OS].ACCOUNT_TAB);
    }
}

export default new NavigationScreen();
