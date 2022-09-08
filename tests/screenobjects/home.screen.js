import AppScreen from "./app.screen";

const SELECTORS = {
    ANDROID: {
        HOME_SCREEN: "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_indicator",
        LOCATION_PERMISSION:
            "id=com.android.permissioncontroller:id/permission_allow_foreground_only_button",
        CLOSE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/FlowNav_closeIcon",
        CAR_ACTIVATION:
            "id=app.mytoyota.toyota.com.mytoyota:id/activationInitialPage_ConstraintLayout",
        CAR_ACTIVATION_SKIP:
            "id=app.mytoyota.toyota.com.mytoyota:id/activationInitialPage_skip",
        CAR_SECTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Car_Info_Card_Image",
        SCROLLABLE_CAR_SECTION:
            "id=app.mytoyota.toyota.com.mytoyota:id/Recycler_Pager",
        CAR_SECTION_SETTING_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/carSection_carSettings",
        VEHICLE_SETTING_REMOVE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/settingscar_item_delete",
        VEHICLE_DELETE_TITLE:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarDelete_Title",
        VEHICLE_DELETE_SCROLL_CONTAINER:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarDelete_ScrollContainer",
        VEHICLE_DELETE_BUTTON:
            "id=app.mytoyota.toyota.com.mytoyota:id/CarDelete_Delete_Button"
    },
    IOS: {
        HOME_SCREEN: "id=MyServices_Toyota.RegisterVehicleFlowSelectionView",
        LOCATION_PERMISSION: "id=Allow",
        CLOSE_BUTTON: "id=NavigationBar.RightBarButtonItem",
        CAR_ACTIVATION:
            "id=app.mytoyota.toyota.com.mytoyota:id/activationInitialPage_ConstraintLayout",
        CAR_ACTIVATION_SKIP:
            "id=app.mytoyota.toyota.com.mytoyota:id/activationInitialPage_skip",
        CAR_SECTION: "id=CarSection.VehiclesCarousel.InfoSection",
        SCROLLABLE_CAR_SECTION: "id=CarSection.VehiclesCarousel.InfoSection",
        CAR_SECTION_SETTING_BUTTON:
            "id=CarSection.VehiclesCarousel.SettingsButton",
        VEHICLE_SETTING_REMOVE_BUTTON: "id=VehicleSettings.Car.DeleteCarButton",
        VEHICLE_DELETE_TITLE: "id=ScrollableView.Title",
        VEHICLE_DELETE_SCROLL_CONTAINER: "id=ScrollableView.Description",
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

    get carActivationPage() {
        return $(SELECTORS[OS].CAR_ACTIVATION);
    }

    get carActivationSkipButton() {
        return $(SELECTORS[OS].CAR_ACTIVATION_SKIP);
    }

    get carSection() {
        return $(SELECTORS[OS].CAR_SECTION);
    }

    get scrollableCarSection() {
        return $(SELECTORS[OS].SCROLLABLE_CAR_SECTION);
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

    get vehicleDeleteScrollContainer() {
        return $(SELECTORS[OS].VEHICLE_DELETE_SCROLL_CONTAINER);
    }

    get vehicleDeleteButton() {
        return $(SELECTORS[OS].VEHICLE_DELETE_BUTTON);
    }
}

export default new HomeScreen();
