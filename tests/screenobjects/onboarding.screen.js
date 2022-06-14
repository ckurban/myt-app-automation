import AppScreen from './app.screen';

const SELECTORS = {
    ONBOARDING_SCREEN: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Container',
    ONBOARDING_ANIMATION: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Animation',
    ONBOARDING_TITLE: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Page_Title',
    ONBOARDING_DESCRIPTION: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Page_Description',
    ONBOARDING_INDICATOR: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Indicator',
    GET_STARTED_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Continue',
    GET_STARTED_TEXT: 'id=app.mytoyota.toyota.com.mytoyota:id/S_TextView',
    GET_STARTED_ICON_BUTTON: 'id=app.mytoyota.toyota.com.mytoyota:id/S_ImageView'
};

class OnboardingScreen extends AppScreen {
    constructor () {
        super(SELECTORS.ONBOARDING_SCREEN);
    }

    get animation () {
        return $(SELECTORS.ONBOARDING_ANIMATION);
    }

    get title () {
        return $(SELECTORS.ONBOARDING_TITLE);
    }

    get description () {
        return $(SELECTORS.ONBOARDING_DESCRIPTION);
    }

    get indicator () {
        return $(SELECTORS.ONBOARDING_INDICATOR);
    }

    get getStartedButton () {
        return $(SELECTORS.GET_STARTED_BUTTON);
    }

    get getStartedButtonText () {
        return $(SELECTORS.GET_STARTED_TEXT);
    }
    
    get getStartedButtonIcon () {
        return $(SELECTORS.GET_STARTED_ICON_BUTTON);
    }
}

export default new OnboardingScreen();
