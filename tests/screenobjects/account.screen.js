import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        ACCOUNT: "",
        PERSONAL_DETAILS: "",
        ADDRESS: "",
        SETTINGS: "",
        PRIVACY_POLICY: "",
        LOG_OUT: ""
    },
    IOS: {
        ACCOUNT: "id=Account",
        PERSONAL_DETAILS: "id=Profile.DetailsButton",
        ADDRESS: "id=Profile.AddressButton",
        SETTINGS: "id=Profile.SettingsButton",
        PRIVACY_POLICY: "id=Profile.PrivacyButton",
        LOG_OUT: "id=Profile.Logout.Button"
    }
};

const OS = driver.isAndroid ? "ANDROID" : "IOS";
class AccountScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].ACCOUNT);
    }

    get personalDetails() {
        return $(SELECTORS[OS].PERSONAL_DETAILS);
    }

    get address() {
        return $(SELECTORS[OS].ADDRESS);
    }

    get settings() {
        return $(SELECTORS[OS].SETTINGS);
    }

    get privacyPolicy() {
        return $(SELECTORS[OS].PRIVACY_POLICY);
    }

    get logout() {
        return $(SELECTORS[OS].LOG_OUT);
    }
}

export default new AccountScreen();
