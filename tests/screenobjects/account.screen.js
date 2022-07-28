import AppScreen from "./app.screen";
const SELECTORS = {
    ANDROID: {
        ACCOUNT: "id=app.mytoyota.toyota.com.mytoyota:id/S_ToolbarTitle",
        PERSONAL_DETAILS: '(//android.widget.FrameLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Profile_Item_Button"])[1]',
        ADDRESS: '(//android.widget.FrameLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Profile_Item_Button"])[2]',
        SETTINGS: '(//android.widget.FrameLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Profile_Item_Button"])[3]',
        PRIVACY_POLICY: '(//android.widget.FrameLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Profile_Item_Button"])[4]',
        LOG_OUT: '(//android.widget.FrameLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Profile_Item_Button"])[5]',
        SETTINGS_HEADER: "id=app.mytoyota.toyota.com.mytoyota:id/S_ToolbarTitle",
        SETTINGS_FACE_ID_TOGGLE: '(//android.widget.CompoundButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Settings_Toggle_ToggleButton"])[1]',
        SETTINGS_PASSCODE_TOGGLE: '(//android.widget.CompoundButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/Settings_Toggle_ToggleButton"])[2]',
        CREATE_PIN_HEADER: "id=app.mytoyota.toyota.com.mytoyota:id/S_ToolbarTitle",
        CREATE_PIN_INPUT: "id=app.mytoyota.toyota.com.mytoyota:id/SPinView_PinLayout",
        CREATE_PIN_BACK_BUTTON: "",
        CREATE_PIN_DESCRIPTION: "id=app.mytoyota.toyota.com.mytoyota:id/ScreenPinCodeSet_Message",
        SETTINGS_BIOMETRICS_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/ScreenPinCodeSet_Message"
    },
    IOS: {
        ACCOUNT: "id=Account",
        PERSONAL_DETAILS: "id=Profile.DetailsButton",
        ADDRESS: "id=Profile.AddressButton",
        SETTINGS: "id=Profile.SettingsButton",
        PRIVACY_POLICY: "id=Profile.PrivacyButton",
        LOG_OUT: "id=Profile.Logout.Button",
        SETTINGS_HEADER: "id=Settings",
        SETTINGS_FACE_ID_TOGGLE: "id=GeneralSettings.FaceId.Toggle",
        SETTINGS_PASSCODE_TOGGLE: "id=GeneralSettings.PinCode.Toggle",
        CREATE_PIN_HEADER: "id=Create PIN",
        CREATE_PIN_INPUT: "id=PinSettings.PinInput.0",
        CREATE_PIN_BACK_BUTTON: "id=Settings",
        CREATE_PIN_DESCRIPTION: "id=PinSettings.DescriptionLabel",
        SETTINGS_BIOMETRICS_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/ScreenPinCodeSet_Message"
    }
};
// Please confirm your new 4-digit PIN.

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

    get settingsHeader() {
        return $(SELECTORS[OS].SETTINGS_HEADER);
    }

    get settingsFaceIdToggle() {
        return $(SELECTORS[OS].SETTINGS_FACE_ID_TOGGLE);
    }

    get settingsPasscodeToggle() {
        return $(SELECTORS[OS].SETTINGS_PASSCODE_TOGGLE);
    }

    get createPinHeader() {
        return $(SELECTORS[OS].CREATE_PIN_HEADER);
    }

    get createPinInput() {
        return $(SELECTORS[OS].CREATE_PIN_INPUT);
    }

    get createPinBackButton() {
        return $(SELECTORS[OS].CREATE_PIN_BACK_BUTTON);
    }

    get createPinDescription() {
        return $(SELECTORS[OS].CREATE_PIN_DESCRIPTION);
    }
    get settingsBiometricsText() {
        return $(SELECTORS[OS].SETTINGS_BIOMETRICS_TEXT);
    }
}

export default new AccountScreen();
