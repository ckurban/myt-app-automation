import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        LOGIN_SCREEN: "id=app.mytoyota.toyota.com.mytoyota:id/Login_Content",
        TITLE: "id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_TitleText",
        DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_DescriptionText",
        SWITCH_ENV_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/hiddenPreferencesButton",
        PREVIEW_ENV:
            '(//android.widget.RelativeLayout[@resource-id="app.mytoyota.toyota.com.mytoyota:id/EnvironmentItemBackend_Container"])[2]',
        SAVE_ENV_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/DebugPreferences_SaveButton",
        EMAIL_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint"])[1]',
        EMAIL_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[1]',
        CLEAR_EMAIL_INPUT:
            '(//android.widget.ImageButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/text_input_end_icon"])[1]',
        PASSWORD_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint"])[2]',
        PASSWORD_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[2]',
        SHOW_PASSWORD_INPUT:
            '(//android.widget.ImageButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/text_input_end_icon"])[2]',
        FORGOT_PASSWORD_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_ForgotPasswordButton",
        FORGOT_PASSWORD_TEXT:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_TextView",
        LOGIN_BUTTON: "id=app.mytoyota.toyota.com.mytoyota:id/S_CardView",
        LOGIN_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/S_TextView",
        SIGN_UP_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_TextViwContainer",
        SIGN_UP_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/S_TextView",
        SIGN_UP_ICON_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_ImageView",
        ISSUE_MODAL_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/Dialog_Action_Positive",
        APP_VERSION: "id=app.mytoyota.toyota.com.mytoyota:id/Text_Version",
        YES_ENABLE_BIOMETRICS_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_CardView",
        NO_ENABLE_BIOMETRICS_BUTTON: "id=Dialog_Action_Negative"
    },
    IOS: {
        LOGIN_SCREEN: "id=MyServices_Toyota.LoginView",
        TITLE: "id=Login.TitleLabel",
        DESCRIPTION: "id=Login.SubtitleLabel",
        SWITCH_ENV_BUTTON: "id=hiddenPreferencesButton",
        PREVIEW_ENV: "id=preview",
        SAVE_ENV_BUTTON: "id=Save",
        EMAIL_LABEL: "id=Email",
        EMAIL_INPUT:
            '(//XCUIElementTypeTextField[@type="XCUIElementTypeTextField" ])[1]',
        CLEAR_EMAIL_INPUT: "id=SmallCross",
        PASSWORD_LABEL: "id=Password",
        PASSWORD_INPUT: "(//XCUIElementTypeSecureTextField)",
        SHOW_PASSWORD_INPUT: "Login.PasswordToggle",
        FORGOT_PASSWORD_BUTTON: "id=Login.ForgotPasswordButton",
        FORGOT_PASSWORD_TEXT: "(//XCUIElementTypeStaticText)",
        LOGIN_BUTTON: "id=Login.LoginButton",
        LOGIN_TEXT: "id=Log in",
        SIGN_UP_BUTTON: "id=Login.RegisterButton",
        SIGN_UP_TEXT: "",
        SIGN_UP_ICON_BUTTON: "id=Login.RegisterButton",
        ISSUE_MODAL_BUTTON: "id=PopUp.Button.0",
        APP_VERSION: "id=Login.VersionLabel",
        YES_ENABLE_BIOMETRICS_BUTTON: "id=PopUp.Button.0",
        NO_ENABLE_BIOMETRICS_BUTTON: "id=PopUp.Button.1"
    }
};
const OS = driver.isAndroid ? "ANDROID" : "IOS";
class LoginScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].LOGIN_SCREEN);
    }

    get title() {
        return $(SELECTORS[OS].TITLE);
    }

    get description() {
        return $(SELECTORS[OS].DESCRIPTION);
    }

    get emailLabel() {
        return $(SELECTORS[OS].EMAIL_LABEL);
    }

    get emailInput() {
        return $(SELECTORS[OS].EMAIL_INPUT);
    }

    get clearEmailInput() {
        return $(SELECTORS[OS].CLEAR_EMAIL_INPUT);
    }

    get passwordLabel() {
        return $(SELECTORS[OS].PASSWORD_LABEL);
    }

    get passwordInput() {
        return $(SELECTORS[OS].PASSWORD_INPUT);
    }

    get showPasswordInput() {
        return $(SELECTORS[OS].SHOW_PASSWORD_INPUT);
    }

    get forgotPasswordButton() {
        return $(SELECTORS[OS].FORGOT_PASSWORD_BUTTON);
    }

    get forgotPasswordText() {
        return $(SELECTORS[OS].FORGOT_PASSWORD_TEXT);
    }

    get loginButton() {
        return $(SELECTORS[OS].LOGIN_BUTTON);
    }

    get yesEnableBiometricsButton() {
        return $(SELECTORS[OS].YES_ENABLE_BIOMETRICS_BUTTON);
    }
    get noEnableBiometricsButton() {
        return $(SELECTORS[OS].NO_ENABLE_BIOMETRICS_BUTTON);
    }
    get loginText() {
        return $(SELECTORS[OS].LOGIN_TEXT);
    }

    get signUpButton() {
        return $(SELECTORS[OS].SIGN_UP_BUTTON);
    }

    get signUpText() {
        return $(SELECTORS[OS].SIGN_UP_TEXT);
    }

    get signUpIconButton() {
        return $(SELECTORS[OS].SIGN_UP_ICON_BUTTON);
    }

    get apiVersion() {
        return $(SELECTORS[OS].APP_VERSION);
    }

    get switchEnvButton() {
        return $(SELECTORS[OS].SWITCH_ENV_BUTTON);
    }

    get getPreviewEnv() {
        return $(SELECTORS[OS].PREVIEW_ENV);
    }

    get saveEnvSelectionButton() {
        return $(SELECTORS[OS].SAVE_ENV_BUTTON);
    }

    get issueModalButton() {
        return $(SELECTORS[OS].ISSUE_MODAL_BUTTON);
    }
}

export default new LoginScreen();
