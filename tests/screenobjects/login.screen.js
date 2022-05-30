import AppScreen from './app.screen';
import NativeAlert from '../utils/native/NativeAlert';

const SELECTORS = {
    LOGIN_SCREEN: '~Login-screen',
    YOUVE_GOT_MAIL_TEXT: `~You’ve got mail`,
    OPEN_EMAIL_CLIENT_BUTTON: `~Open mail button`,
    GMAIL_SUBJECT_FIELD: '~com.google.android.gm:id/subject',
    GMAIL_OPTION: '//hierarchy/android.widget.FrameLayout/android.widget.LinearLayout/android.widget.FrameLayout/android.widget.FrameLayout/android.widget.ScrollView/android.widget.ListView/android.widget.LinearLayout/android.widget.LinearLayout[3]/android.widget.FrameLayout/android.widget.ImageView',
    LOGIN_BUTTON: '~button-LOGIN',
    LOGOUT_LINK: '~Logout link',
    SIGN_UP_BUTTON: '~button-SIGN UP',
    CONTINUE_BUTTON: '~Continue button',
    INPUT: '~Email input',
    EMAIL_INPUT_FORGOTTEN_PASSWORD: '~Enter your email address input',
    ERROR_TEXT_EMAIL: '~Email input_Error',
    ERROR_TEXT_PASSCODE: '//android.widget.TextView[3]',
    REPEAT_PASSWORD: '~',
    FORGOTTEN_PASSWORD_LINK: '~Forgotten passcode link',
    FORGOTTEN_PASSWORD_NEXT_BUTTON: `~Next button`,
    FORGOTTEN_PASSWORD_OPEN_EMAIL_BUTTON: `~Open mail app button content`,
    FORGOTTEN_PASSWORD_EMAIL_IS_GOOD: `~Next Button`,
    URL_LINK: `a[id='hay-app-link']`,
    NO_EMAIL_RECEIVED_LINK: `//android.view.ViewGroup[@content-desc="I haven’t got the email link"]`,
    RESEND_SMS_LINK: '~Resend SMS link',
    PHONE_CHANGED_LINK: '~Phone Changed link',
    CHAT_BUTTON: `~Chat Button text`,
    RESEND_EMAIL_BUTTON: `~Resend email button content`

};

class LoginScreen extends AppScreen {
    constructor() {
        super(SELECTORS.LOGIN_SCREEN);
    }

    get gmailSubjectField() {
        return $(SELECTORS.GMAIL_SUBJECT_FIELD);
    }

    get openEmailClientButton() {
        return $(SELECTORS.OPEN_EMAIL_CLIENT_BUTTON);
    }

    get youHaveGotMailText() {
        return $(SELECTORS.YOUVE_GOT_MAIL_TEXT);
    }

    get loginButton() {
        return $(SELECTORS.LOGIN_BUTTON);
    }

    get logoutLink() {
        return $(SELECTORS.LOGOUT_LINK);
    }

    get signUpButton() {
        return $(SELECTORS.SIGN_UP_BUTTON);
    }

    get continueButton() {
        return $(SELECTORS.CONTINUE_BUTTON);
    }

    get emailInput() {
        return $(SELECTORS.INPUT);
    }

    get emailInputForgottenPassword() {
        return $(SELECTORS.EMAIL_INPUT_FORGOTTEN_PASSWORD);
    }

    get gmailOption() {
        return $(SELECTORS.GMAIL_OPTION);
    }

    get emailErrorText() {
        return $(SELECTORS.ERROR_TEXT_EMAIL);
    }

    get passcodeErrorText() {
        return $(SELECTORS.ERROR_TEXT_PASSCODE);
    }

    get repeatPassword() {
        return $(SELECTORS.REPEAT_PASSWORD);
    }

    get urlLink() {
        return $(SELECTORS.URL_LINK);
    }

    get alert() {
        return NativeAlert;
    }

    get forgottenPasswordLink() {
        return $(SELECTORS.FORGOTTEN_PASSWORD_LINK);
    }

    get forgottenPasswordNextButton() {
        return $(SELECTORS.FORGOTTEN_PASSWORD_NEXT_BUTTON);
    }

    get forgottenPasswordOpenEmail() {
        return $(SELECTORS.FORGOTTEN_PASSWORD_OPEN_EMAIL_BUTTON);
    }

    get forgottenPasswordEmailButton() {
        return $(SELECTORS.FORGOTTEN_PASSWORD_EMAIL_IS_GOOD);
    }

    get noEmailReceivedLink() {
        return $(SELECTORS.NO_EMAIL_RECEIVED_LINK);
    }

    get resendSmsLink() {
        return $(SELECTORS.RESEND_SMS_LINK);
    }

    get phoneChangedLink() {
        return $(SELECTORS.PHONE_CHANGED_LINK);
    }

    get startChatButton() {
        return $(SELECTORS.CHAT_BUTTON);
    }

    get resendEmailButton() {
        return $(SELECTORS.RESEND_EMAIL_BUTTON);
    }
}

export default new LoginScreen();
