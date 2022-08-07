import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        HOME_SCREEN: "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_indicator",
        LOCATION_PERMISSION:
            "id=com.android.permissioncontroller:id/permission_allow_foreground_only_button",
        CLOSE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_closeIcon",
        CAR_SECTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Car_Info_Card_Image",
        CAR_SECTION_SETTING_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/carSection_carSettings",
        VEHICLE_SETTING_REMOVE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/settingscar_item_delete",
        VEHICLE_DELETE_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarDelete_Title",
        VEHICLE_DELETE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarDelete_Delete_Button"
    },
    IOS: {
        HOME_SCREEN: "id=MyServices_Toyota.RegisterVehicleFlowSelectionView",
        LOCATION_PERMISSION: "id=Allow",
        CLOSE_BUTTON: "id=NavigationBar.RightBarButtonItem",
        CAR_SECTION: "id=Connected Services Center",
        CAR_SECTION_SETTING_BUTTON:
            "id=CarSection.VehiclesCarousel.SettingsButton",
        VEHICLE_SETTING_REMOVE_BUTTON: "id=VehicleSettings.Car.DeleteCarButton",
        VEHICLE_DELETE_TITLE: "id=ScrollableView.Title",
        VEHICLE_DELETE_BUTTON: "id=ScrollableView.ConfirmButton",
        PRECISE_LOCATION_PERMISSION: "id=Allow While Using App",
        NOTIFICATION_PERMISSION: "id=Allow"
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

    get allowPreciseLocationPermissionButton() {
        return $(SELECTORS[OS].PRECISE_LOCATION_PERMISSION);
    }

    get allowNotificationPermissionButton() {
        return $(SELECTORS[OS].NOTIFICATION_PERMISSION);
    }

    get closeButton() {
        return $(SELECTORS[OS].CLOSE_BUTTON);
    }

    get carSection() {
        return $(SELECTORS[OS].CAR_SECTION);
    }

    get carSectionSettingButton() {
        return $(SELECTORS[OS].CAR_SECTION_SETTING_BUTTON);
    }

    get vehicleSettingRemoveButton() {
        return $(SELECTORS[OS].VEHICLE_SETTING_REMOVE_BUTTON);
    }

    get vehicleDeleteTitle() {
        return $(SELECTORS[OS].VEHICLE_DELETE_TITLE);
    }

    get vehicleDeleteButton() {
        return $(SELECTORS[OS].VEHICLE_DELETE_BUTTON);
    }
}

export default new HomeScreen();
