import AppScreen from "./app.screen";
import NativeAlert from "../helpers/NativeAlert";

const SELECTORS = {
    ANDROID: {
        CREATE_ACCOUNT_SCREEN:
            "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Container",
        CREATE_ACCOUNT_SCROLL_CONTAINER:
            "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Scroll_Container",
        TITLE: "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Title",
        DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Description",
        FIRST_NAME_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint" and @text="First name"])[1]',
        FIRST_NAME_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[1]',
        LAST_NAME_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint" and @text="Last name"])[1]',
        LAST_NAME_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[2]',
        COUNTRY_OF_RESIDENCE_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/label" and @text="Country of residence"])[1] ',
        COUNTRY_OF_RESIDENCE_DROPDOWN:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/itemText"] and @text="United Kingdom"])[1]',
        COUNTRY_OF_RESIDENCE_SPINNER:
            "id=app.mytoyota.toyota.com.mytoyota:id/spinner",
        EMAIL_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint" and @text="Email"])[1]',
        EMAIL_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[3]',
        CLEAR_EMAIL_INPUT:
            '(//android.widget.ImageButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/text_input_end_icon"])[1]',
        PASSWORD_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint" and @text="Password"])[1]',
        PASSWORD_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[4]',
        CONFIRM_PASSWORD_LABEL:
            '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint" and @text="Confirm password."])[1]',
        CONFIRM_PASSWORD_INPUT:
            '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[5]',
        CONTINUE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Continue",
        TERMS_OF_USE_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/TermsOfUse_Title",
        TERMS_OF_USE:
            '(//android.widget.CheckBox[@resource-id="app.mytoyota.toyota.com.mytoyota:id/TermsOfUse_CheckBox" and @text="I have read and accept the Toyota terms of use for services."])[1]',
        PRIVACY_NOTICE:
            '(//android.widget.CheckBox[@resource-id="app.mytoyota.toyota.com.mytoyota:id/TermsOfUse_CheckBox" and @text="I accept the privacy notice."])[1]',
        TERMS_OF_USE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/TermsOfUse_Agree_Button",
        OPEN_EMAIL_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/Open_Email_Title",
        OPEN_EMAIL_LOGIN_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/Open_Email_Login_Button"
    },

    IOS: {
        CREATE_ACCOUNT_SCREEN: "id=MyServices_Toyota.CreateAccountView",
        CREATE_ACCOUNT_SCROLL_CONTAINER:
            "id=app.mytoyota.toyota.com.mytoyota:id/Create_Account_Scroll_Container",
        TITLE: "id=CreateAccount.TitleLabel",
        DESCRIPTION: "id=CreateAccount.DescriptionLabel",
        FIRST_NAME_LABEL: "id=First name",
        FIRST_NAME_INPUT: "id=CreateAccount.FirstNameInput",
        LAST_NAME_LABEL: "id=Last name",
        LAST_NAME_INPUT: "id=CreateAccount.LastNameInput",
        COUNTRY_OF_RESIDENCE_LABEL: "",
        COUNTRY_OF_RESIDENCE_DROPDOWN: "",
        COUNTRY_OF_RESIDENCE_SPINNER: "",
        EMAIL_LABEL: "id=Email",
        EMAIL_INPUT: "id=CreateAccount.EmailInput",
        CLEAR_EMAIL_INPUT: "",
        PASSWORD_LABEL: "id=Password",
        PASSWORD_INPUT: "id=CreateAccount.PasswordInput",
        CONFIRM_PASSWORD_LABEL: "id=Confirm password.",
        CONFIRM_PASSWORD_INPUT: "id=CreateAccount.ConfirmPasswordInput",
        CONTINUE_BUTTON: "id=CreateAccount.ContinueButton",
        TERMS_OF_USE_TITLE: "id=Terms.Title.0",
        TERMS_OF_USE: "id=TermsOfUse.Checkbox.0",
        PRIVACY_NOTICE: "id=TermsOfUse.PrivacyPolicy.Checkbox.1",
        TERMS_OF_USE_BUTTON: "id=TermsOfUse.CreateAccountButton",
        OPEN_EMAIL_TITLE: "id=Activate your account.",
        OPEN_EMAIL_LOGIN_BUTTON: "id=Resend.LoginButton"
    }
};

const OS = driver.isAndroid ? "ANDROID" : "IOS";
class AccountCreationScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].CREATE_ACCOUNT_SCREEN);
    }

    get createAccountScrollContainer() {
        return $(SELECTORS[OS].CREATE_ACCOUNT_SCROLL_CONTAINER);
    }
    get title() {
        return $(SELECTORS[OS].TITLE);
    }

    get description() {
        return $(SELECTORS[OS].DESCRIPTION);
    }
    get firstNameLabel() {
        return $(SELECTORS[OS].FIRST_NAME_LABEL);
    }

    get firstNameInput() {
        return $(SELECTORS[OS].FIRST_NAME_INPUT);
    }

    get lastNameLabel() {
        return $(SELECTORS[OS].LAST_NAME_LABEL);
    }

    get lastNameInput() {
        return $(SELECTORS[OS].LAST_NAME_INPUT);
    }

    get countryOfResidenceLabel() {
        return $(SELECTORS[OS].COUNTRY_OF_RESIDENCE_LABEL);
    }

    get countryOfResidenceInput() {
        return $(SELECTORS[OS].COUNTRY_OF_RESIDENCE__DROPDOWN);
    }

    get countryOfResidenceSpinner() {
        return $(SELECTORS[OS].COUNTRY_OF_RESIDENCE_SPINNER);
    }

    get emailLabel() {
        return $(SELECTORS[OS].EMAIL_LABEL);
    }

    get emailInput() {
        return $(SELECTORS[OS].EMAIL_INPUT);
    }

    get passwordLabel() {
        return $(SELECTORS[OS].PASSWORD_LABEL);
    }

    get passwordInput() {
        return $(SELECTORS[OS].PASSWORD_INPUT);
    }

    get confirmPasswordLabel() {
        return $(SELECTORS[OS].CONFIRM_PASSWORD_LABEL);
    }

    get confirmPasswordInput() {
        return $(SELECTORS[OS].CONFIRM_PASSWORD_INPUT);
    }

    get continueButton() {
        return $(SELECTORS[OS].CONTINUE_BUTTON);
    }

    get termOfUseTitle() {
        return $(SELECTORS[OS].TERMS_OF_USE_TITLE);
    }

    get termOfUse() {
        return $(SELECTORS[OS].TERMS_OF_USE);
    }

    get privacyNotice() {
        return $(SELECTORS[OS].PRIVACY_NOTICE);
    }

    get termOfUseButton() {
        return $(SELECTORS[OS].TERMS_OF_USE_BUTTON);
    }

    get openEmailTitle() {
        return $(SELECTORS[OS].OPEN_EMAIL_TITLE);
    }

    get openEmailLoginButton() {
        return $(SELECTORS[OS].OPEN_EMAIL_LOGIN_BUTTON);
    }
}

export default new AccountCreationScreen();
