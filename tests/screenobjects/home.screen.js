import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        HOME_SCREEN: "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_indicator",
        LOCATION_PERMISSION:
            "id=com.android.permissioncontroller:id/permission_allow_foreground_only_button",
        CLOSE_BUTTON: "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_closeIcon"
    },
    IOS: {
        HOME_SCREEN: "id=MyServices_Toyota.RegisterVehicleFlowSelectionView",
        LOCATION_PERMISSION:
            "id=com.android.permissioncontroller:id/permission_allow_foreground_only_button",
        CLOSE_BUTTON: "id=NavigationBar.RightBarButtonItem"
    }
};
const OS = driver.isAndroid ? "ANDROID" : "IOS";
class HomeScreen extends AppScreen {
    constructor() {
        super(SELECTORS[OS].HOME_SCREEN);
    }

    get allowLocationPermissionButton() {
        return $(SELECTORS[OS].LOCATION_PERMISSION);
    }

    get closeButton() {
        return $(SELECTORS[OS].CLOSE_BUTTON);
    }
}

export default new HomeScreen();
