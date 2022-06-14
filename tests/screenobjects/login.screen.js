import AppScreen from './app.screen';

const SELECTORS = {
    LOGIN_SCREEN: 'id=app.mytoyota.toyota.com.mytoyota:id/Login_Content',
    TITLE: 'id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_TitleText',
    DESCRIPTION: 'id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_DescriptionText',
    PREVIEW_ENV:'id=app.mytoyota.toyota.com.mytoyota:id/EnvironmentItemBackend_Container',
    SAVE_ENV_BUTTON:'id=app.mytoyota.toyota.com.mytoyota:id/S_CardView',
    EMAIL_LABEL: '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint"])[1]',
    EMAIL_INPUT: '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[1]',
    CLEAR_EMAIL_INPUT: '(//android.widget.ImageButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/text_input_end_icon"])[1]',
    PASSWORD_LABEL: '(//android.widget.TextView[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_hint"])[2]',
    PASSWORD_INPUT: '(//android.widget.EditText[@resource-id="app.mytoyota.toyota.com.mytoyota:id/sil_edit_text"])[2]',
    SHOW_PASSWORD_INPUT: '(//android.widget.ImageButton[@resource-id="app.mytoyota.toyota.com.mytoyota:id/text_input_end_icon"])[2]',
    FORGOT_PASSWORD_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/LoginScreen_ForgotPasswordButton',
    FORGOT_PASSWORD_TEXT: 'id=app.mytoyota.toyota.com.mytoyota:id/S_TextView',
    LOGIN_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/S_CardView',
    LOGIN_TEXT: 'id=app.mytoyota.toyota.com.mytoyota:id/S_TextView',
    SIGN_UP_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/S_TextViwContainer',
    SIGN_UP_TEXT: 'id=app.mytoyota.toyota.com.mytoyota:id/S_TextView',
    SIGN_UP_ICON_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/S_ImageView',
    ISSUE_MODAL_BUTTON:'id=app.mytoyota.toyota.com.mytoyota:id/Dialog_Action_Positive',
    APP_VERSION: 'id=app.mytoyota.toyota.com.mytoyota:id/Text_Version',
};

class LoginScreen extends AppScreen {
    constructor () {
        super(SELECTORS.LOGIN_SCREEN);
    }

    get title () {
        return $(SELECTORS.TITLE);
    }

    get description () {
        return $(SELECTORS.DESCRIPTION);
    }

    get emailLabel () {
        return $(SELECTORS.EMAIL_LABEL);
    }

    get emailInput () {
        return $(SELECTORS.EMAIL_INPUT);
    }

    get clearEmailInput () {
        return $(SELECTORS.CLEAR_EMAIL_INPUT);
    }

    get passwordLabel () {
        return $(SELECTORS.PASSWORD_LABEL);
    }

    get passwordInput () {
        return $(SELECTORS.PASSWORD_INPUT);
    }

    get showPasswordInput () {
        return $(SELECTORS.SHOW_PASSWORD_INPUT);
    }

    get forgotPasswordButton () {
        return $(SELECTORS.FORGOT_PASSWORD_BUTTON);
    }

    get forgotPasswordText () {
        return $(SELECTORS.FORGOT_PASSWORD_TEXT);
    }


    get loginButton () {
        return $(SELECTORS.LOGIN_BUTTON);
    }


    get loginText () {
        return $(SELECTORS.LOGIN_TEXT);
    }


    get signUpButton () {
        return $(SELECTORS.SIGN_UP_BUTTON);
    }

    get signUpText () {
        return $(SELECTORS.SIGN_UP_TEXT);
    }


    get signUpIconButton () {
        return $(SELECTORS.SIGN_UP_ICON_BUTTON);
    }

    get apiVersion () {
        return $(SELECTORS.APP_VERSION);
    }

    get getPreviewEnv () {
        return $(SELECTORS.PREVIEW_ENV);
    }

    get saveEnvSelectionButton () {
        return $(SELECTORS.SAVE_ENV_BUTTON);
    }

    get issueModalButton () {
        return $(SELECTORS.ISSUE_MODAL_BUTTON);
    }

}

export default new LoginScreen();
