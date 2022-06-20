import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        ONBOARDING_SCREEN:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Container",
        ONBOARDING_ANIMATION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Animation",
        ONBOARDING_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Page_Title",
        ONBOARDING_DESCRIPTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Page_Description",
        ONBOARDING_INDICATOR:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Indicator",
        GET_STARTED_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Continue",
        GET_STARTED_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/S_TextView",
        GET_STARTED_ICON_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_ImageView"
    },
    IOS: {
        ONBOARDING_SCREEN: "id=Onboarding.Animation",
        ONBOARDING_ANIMATION: "id=Onboarding.Animation",
        ONBOARDING_TITLE: "id=Onboarding.TitleLabel",
        ONBOARDING_DESCRIPTION: "id=Onboarding.DescriptionLabel",
        ONBOARDING_INDICATOR:
            "id=app.mytoyota.toyota.com.mytoyota:id/Onboarding_Indicator",
        GET_STARTED_BUTTON: "id=Onboarding.ContinueButton",
        GET_STARTED_TEXT: "id=app.mytoyota.toyota.com.mytoyota:id/S_TextView",
        GET_STARTED_ICON_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/S_ImageView"
    }
};
const OS = driver.isAndroid ? "ANDROID" : "IOS";
class OnboardingScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].ONBOARDING_SCREEN);
    }

    get animation() {
        return $(SELECTORS[OS].ONBOARDING_ANIMATION);
    }

    get title() {
        return $(SELECTORS[OS].ONBOARDING_TITLE);
    }

    get description() {
        return $(SELECTORS[OS].ONBOARDING_DESCRIPTION);
    }

    get indicator() {
        return $(SELECTORS[OS].ONBOARDING_INDICATOR);
    }

    get getStartedButton() {
        return $(SELECTORS[OS].GET_STARTED_BUTTON);
    }

    get getStartedButtonText() {
        return $(SELECTORS[OS].GET_STARTED_TEXT);
    }

    get getStartedButtonIcon() {
        return $(SELECTORS[OS].GET_STARTED_ICON_BUTTON);
    }
}

export default new OnboardingScreen();
