import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        ADD_CAR_SCREEN:
            "id=app.mytoyota.toyota.com.mytoyota:id/action_bar_root",
        ADD_CAR_BUTTON: "id=app.mytoyota.toyota.com.mytoyota:id/addCar_image",
        ADD_CAR_BOTTOM_NAVIGATION:
            '(//androidx.appcompat.widget.LinearLayoutCompat[@resource-id="app.mytoyota.toyota.com.mytoyota:id/BottomNavigation_Container"])[1]'
    },
    IOS: {
        ADD_CAR_SCREEN: "id=MyServices_Toyota.VehiclesRootView",
        ADD_CAR_BUTTON: "id=AddCar",
        ADD_CAR_BOTTOM_NAVIGATION: "id=	TabBar.Button.0"
    }
};

const OS = driver.isAndroid ? "ANDROID" : "IOS";
class AddCarScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].ADD_CAR_SCREEN);
    }

    get addCarButton() {
        return $(SELECTORS[OS].ADD_CAR_BUTTON);
    }

    get addCarBottomNavigation() {
        return $(SELECTORS[OS].ADD_CAR_BOTTOM_NAVIGATION);
    }
}

export default new AddCarScreen();
