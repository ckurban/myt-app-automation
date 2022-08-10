import AppScreen from './app.screen';

const SELECTORS = {
    SKIP_BUTTON: '~activationInitialPage_skip',


};

class ActivationScreen extends AppScreen {
    constructor() {
        super(SELECTORS.LOGIN_SCREEN);
    }

    get skipButton() {
        return $(SELECTORS.SKIP_BUTTON);
    }
}

export default new ActivationScreen();
